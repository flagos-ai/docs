# Quick start

A first end-to-end run: WAN 2.1 text-to-video on `PLATFORM=flagos`, using one of the two configs bundled with the plugin.

## Run WAN 2.1 text-to-video

```{code-block} shell
PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan \
    --config_json lightx2v_fl/configs/wan_t2v_flagos.json
```

Three arguments carry all the FlagOS-specific meaning:

| Argument | Value | Meaning |
|---|---|---|
| `PLATFORM` (env) | `flagos` | Selects the plugin's device instead of a vendor platform |
| `--model_cls` | `wan2.1` | The WAN 2.1 text-to-video pipeline |
| `--config_json` | `lightx2v_fl/configs/wan_t2v_flagos.json` | Points every operator field at a `flagos*` registry key |

```{note}
`lightx2v/infer.py` lives in the LightX2V checkout while `lightx2v_fl/configs/…` lives in the plugin repository, so the two paths resolve from different roots. Run the command from a directory where both are reachable, or pass absolute paths — the plugin does not relocate the configs at runtime.
```

## What the config selects

`wan_t2v_flagos.json` routes the whole WAN 2.1 denoiser through the plugin:

| Config field | Value | Registry key used |
|---|---|---|
| `self_attn_1_type` | `flagos_flash_attn` | `ATTN_WEIGHT_REGISTER["flagos_flash_attn"]` |
| `cross_attn_1_type` | `flagos_flash_attn` | ditto |
| `cross_attn_2_type` | `flagos_flash_attn` | ditto |
| `rms_norm_type` | `flagos_rms_norm` | `RMS_WEIGHT_REGISTER["flagos_rms_norm"]` |
| `layer_norm_type` | `flagos_layer_norm` | `LN_WEIGHT_REGISTER["flagos_layer_norm"]` |
| `rope_type` | `flagos_rope` | `ROPE_REGISTER["flagos_rope"]` |

Everything else in the file is ordinary WAN 2.1 inference settings — 20 steps, 33 frames, 480×832, CFG on with guide scale 6 and shift 8, tiling VAE, T5 on CPU. `modulate_type` stays `torch`, so the modulation path is not routed through FlagOS. The full field-by-field description is in [Configuration](../user_guide/configuration.md).

## Quantised variant

For an fp8 DiT, switch to the second bundled config:

```{code-block} shell
PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan-fp8 \
    --config_json lightx2v_fl/configs/wan_t2v_flagos_fp8.json
```

It differs from the unquantised config in four fields: `dit_quantized: true`, `dit_quant_scheme: "flagos-fp8"`, `cpu_offload: true` and `lazy_load: true`. The quantised weights are stored fp8 and dequantised per channel before the GEMM, so the weight files are the same ones the other LightX2V platforms consume.

## Optional: patch generic torch ops too

The template path covers attention, linear, the two norms and RoPE. To lower the remaining generic torch ops (softmax, elementwise, reductions) to FlagGems as well:

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py \
    --model_cls wan2.1 \
    --model_path /path/to/wan \
    --config_json lightx2v_fl/configs/wan_t2v_flagos_fp8.json
```

## Activating the plugin

With the package installed normally, the entry point does the work: `lightx2v_platform/set_ai_device.py` scans the `lightx2v.platform_plugins` group before it looks up the platform, so nothing has to be imported by hand.

```{code-block} shell
pip install -e .        # registers the lightx2v.platform_plugins entry point
PLATFORM=flagos python lightx2v/infer.py ...
```

If you run the plugin from a source directory instead — `PYTHONPATH` only, no distribution metadata — import it before the framework:

```{code-block} python
import lightx2v_fl   # registers the flagos device + all flagos* op keys
import lightx2v      # host framework starts with PLATFORM=flagos resolvable
```

Either way `PLATFORM=flagos` must be set in the environment; importing the plugin does not set it. See [How the plugin works](../overview/how-plugin-works.md) for what each path guarantees.

## Expected output

On startup, before any kernel runs:

```{code-block} text
[lightx2v-fl] FlagOS backend registered (PLATFORM=flagos).
[lightx2v-fl] FlagOS platform initialising on torch device '<device>'.
[lightx2v-fl] FlagGems vendor='<vendor>' device='<device>'.
```

During inference the operator modules report which implementation they took. Attention prints for its first 20 calls and RoPE for its first 5:

```{code-block} text
[flagos_attn_runtime] backend=FlagGems q=(...) k=(...) out=(...)
[flagos_rope_runtime] backend=FlagGems xq=(...) xk=(...) cos=(...)
```

`backend=PyTorch (Fallback)` in the same position means FlagGems was unavailable or raised, and the torch reference is running instead. Both are correct output; only the second means you are not exercising the chip-specific kernels.

## Smoke tests

Before pointing at a model, the wiring can be checked with no accelerator at all:

```{code-block} shell
pytest -q
```

The four tests in `tests/test_smoke.py` assert that the device and every op key are registered, that the attention fallback matches `torch.nn.functional.scaled_dot_product_attention` to `atol=1e-4`, and that the RMSNorm fallback preserves shape. They verify *wiring and fallback maths*, not kernel correctness or performance.
