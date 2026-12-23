# Operators

Four modules under `lightx2v_fl/ops/` cover the operator families that dominate a diffusion transformer: attention, matrix multiply, the two normalisations, and rotary position embedding. Each module defines a LightX2V weight-template subclass whose `apply()` tries FlagGems first and falls back to a torch reference.

## Summary

| Module | Registry key | Base template | FlagGems symbol probed | Fallback |
|---|---|---|---|---|
| `ops/attn.py` | `flagos_flash_attn` | `AttnWeightTemplate` | `flag_gems.ops.attention` (or a method of it, or `flag_gems.scaled_dot_product_attention`) | `torch.nn.functional.scaled_dot_product_attention` |
| `ops/mm.py` | `flagos` | `MMWeightTemplate` | none directly — `F.linear` through the global aten patch | plain `F.linear` on torch |
| `ops/mm.py` | `flagos-fp8` | `MMWeightQuantTemplate` | ditto | dequant + plain `F.linear` |
| `ops/mm.py` | `flagos-int8` | `MMWeightQuantTemplate` | ditto | dequant + plain `F.linear` |
| `ops/norm.py` | `flagos_rms_norm` | `RMSWeightTemplate` | `flag_gems.rms_norm` | fp32 RMSNorm in torch |
| `ops/norm.py` | `flagos_layer_norm` | `LayerNormWeightTemplate` | `flag_gems.layer_norm` | `torch.nn.functional.layer_norm` |
| `ops/rope.py` | `flagos_rope` | `RopeTemplate` | `flag_gems.apply_rotary_pos_emb` | interleaved rotary in torch |

## Attention — `flagos_flash_attn`

Layout follows the WAN varlen convention used across `lightx2v_platform`: `q` / `k` / `v` are `[S, H, D]` (or `[B, S, H, D]`), and the output is `[S, H*D]` — the head dimension is folded into a single trailing dimension, which is what the downstream projection expects.

Resolution of the FlagGems entry point happens **once, at module import**, through three probes:

1. `flag_gems.ops.attention` if it is directly callable;
2. otherwise one of its attributes — `scaled_dot_product_attention`, `flash_attention_forward`, `flash_attn_varlen_func`;
3. otherwise the older top-level `flag_gems.scaled_dot_product_attention`.

If none resolves, `_GEMS_ATTN` stays `None` for the life of the process, so a FlagGems install that becomes importable later will not be picked up.

`apply()` accepts `cu_seqlens_q`, `cu_seqlens_kv`, `max_seqlen_q` and `max_seqlen_kv`. The two `max_seqlen_*` values are accepted for signature compatibility and are not used.

| Input | Path |
|---|---|
| `cu_seqlens_q is None`, or a single batch entry | One call over the whole `[S, H, D]` tensor |
| Otherwise | One call per sequence, using `cu_seqlens_q` for Q and `cu_seqlens_kv` (or `cu_seqlens_q` when absent) for K/V, then `torch.cat` on the token axis |

Each call goes through a private `_sdp()` helper that permutes `[1, L, H, D] → [1, H, L, D]` for the kernel, calls it with `(q, k, v)` only, and permutes the result back. Because no scale, mask or causal flag is forwarded, the FlagGems path can only express default attention. A model that needs a custom scale or an explicit mask will not get it from this template.

```{note}
The varlen path is a Python loop with one kernel launch per sequence, not a packed varlen kernel, even when the probed FlagGems symbol is named `flash_attn_varlen_func`. Treat it as correct-but-unoptimised.
```

## Matrix multiply — `flagos`, `flagos-fp8`, `flagos-int8`

The unquantised template (`flagos`) supports the three loading strategies the LightX2V templates use:

| Load mode | Field populated | `apply()` behaviour |
|---|---|---|
| `create_cuda_buffer=True` | `weight_cuda_buffer` / `bias_cuda_buffer` | Use the device buffer directly |
| `create_cpu_buffer=True` | `pin_weight` (pinned host memory) | Copy the pinned tensor to `AI_DEVICE` per call |
| default | `weight` / `bias` on their original device | Use as-is |

The two quantised templates share `_FlagOSQuantMm`, which stores quantised weights (memory saving) and computes in `infer_dtype` after per-channel dequantisation:

- `weight_need_transpose = False` — the transpose is done inside `apply()`;
- `infer_dtype = torch.float16`, fixed in the class, so a bf16 input is cast down to fp16 before the GEMM;
- loading is delegated to `MMWeightQuantTemplate.load_fp8_perchannel_sym` / `load_int8_perchannel_sym`, unchanged;
- the scale tensor is applied per output channel: a 1-D scale broadcasts along the output axis, otherwise `scale.t()` is used;
- after scaling, the weight is transposed to `[out, in]` for `F.linear`.

```{note}
Both of the first two points are deviations from the host default: `MMWeightQuantTemplate` itself sets `weight_need_transpose = True` and `infer_dtype = torch.bfloat16`. The plugin overrides both, so "compute in fp16" is a plugin choice rather than host behaviour — the first thing to change if a model needs bf16 accuracy.
```

All three templates end in `_linear(x, weight, bias)`, which is plain `F.linear`. FlagGems is reached only when the global aten patch is active (`LIGHTX2V_FL_GLOBAL_GEMS=1`); with the knob off, the linear runs on torch even though the flag is named `flagos`. This is the one place where "FlagOS path" is not the same thing as "FlagGems kernel".

## Normalisation — `flagos_rms_norm`, `flagos_layer_norm`

`flagos_rms_norm` tries two call signatures in order, because FlagGems has exposed `rms_norm` both ways:

```{code-block} python
_GEMS_RMS(x, (x.shape[-1],), self.weight, self.eps)   # normalized_shape form
_GEMS_RMS(x, self.weight, self.eps)                   # compact form, on TypeError
```

A `TypeError` triggers the second form; any other exception, or a failure of the second form, drops to the reference:

```{code-block} python
x = x.float()
var = x.pow(2).mean(dim=-1, keepdim=True)
x = x * torch.rsqrt(var + eps)
out = x.to(in_dtype) * weight
```

The reference accumulates in fp32 and casts back before applying the weight, so its result is a reasonable numerical baseline for the kernel — but it is not bit-identical to a fused kernel, which is why the smoke test compares shapes rather than values for this op.

`flagos_layer_norm` only takes the FlagGems route when a weight tensor exists (`_GEMS_LN(x, normalized_shape, weight, bias, eps)`); otherwise, and on any exception, it calls `F.layer_norm`. `eps` defaults to `1e-6` in both constructors.

## Rotary embedding — `flagos_rope`

`apply(xq, xk, cos_sin_cache)` requires both tensors to be 3-D `[S, H, D]` and raises `RuntimeError` otherwise — there is no 4-D batch path.

The cache is accepted in two forms: a complex tensor (real part is cos, imaginary part is sin), or a real tensor whose last dimension is split in half. The FlagGems path then:

1. squeezes a singleton head dimension out of cos/sin (`[S, 1, D/2] → [S, D/2]`), which is what the fallback needs if the kernel later fails;
2. permutes Q/K from `[S, H, D]` to `[B, H, S, D]` with `B=1`;
3. calls the kernel with `rotary_interleaved=True`;
4. permutes back to `[S, H, D]` and casts both outputs to `infer_dtype`.

The fallback is the interleaved (GPT-NeoX-style) rotation on adjacent pairs, in pure torch:

```{code-block} python
x1, x2 = x[..., 0::2], x[..., 1::2]
out[..., 0::2] = x1 * cos - x2 * sin
out[..., 1::2] = x1 * sin + x2 * cos
```

Only the squeeze step is applied inside the FlagGems call; cos/sin keep their original `[S, 1, D/2]` shape for the fallback, so a kernel failure mid-call still lands on a broadcastable reference path.

Two host knobs reach this module without being overridden: `infer_dtype` comes from `RopeTemplate.__init__`, which reads the `DTYPE` environment variable (`BF16` default, `FP16` accepted, anything else trips an assertion at import), and `layout` defaults to `interleaved` because the plugin does not define `__init__`. The `layout` argument is not consulted afterwards — the FlagGems call always passes `rotary_interleaved=True` — so a `split_half` template would still rotate adjacent pairs.

## Telling which backend ran

Both attention and RoPE print their chosen backend for the first calls in a process — 20 for attention, 5 for RoPE — and a warning whenever a FlagGems call raised:

| Print / log | Meaning |
|---|---|
| `[flagos_attn_runtime] backend=FlagGems` | Attention kernel ran |
| `[flagos_attn_runtime] backend=PyTorch (Fallback)` | Torch SDPA ran |
| `[flagos_rope_runtime] backend=FlagGems` | RoPE kernel ran |
| `[flagos_rope_runtime] backend=PyTorch (Fallback)` | Torch rotary ran |
| `[flagos_flash_attn] FlagGems attention failed (…); using torch SDPA.` | Kernel raised; the call fell back |
| `[flagos_rope] FlagGems RoPE failed (…); falling back to torch implementation.` | ditto |

The norm and MM modules print nothing; their fallbacks are silent, which is why the logging in [How the plugin works](../overview/how-plugin-works.md) matters when diagnosing a slow or unexpectedly torch-bound run.

## When an operator falls back

| Cause | Applies to |
|---|---|
| `flag_gems` not importable | All — the kernel symbol resolves to `None` at import |
| The probed symbol missing from your FlagGems version | Attention, norm, RoPE |
| Type or runtime error inside the kernel | Attention, RoPE (warn), norm (silent) |
| No weight tensor on the template | LayerNorm |
| `LIGHTX2V_FL_GLOBAL_GEMS` unset | The three MM keys (they only reach FlagGems through the aten patch) |
