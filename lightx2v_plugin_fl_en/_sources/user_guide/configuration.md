# Configuration

Two things are configurable: which implementation each LightX2V operator slot resolves to (a registry key in a config JSON), and how the plugin itself behaves (environment variables).

## Registry keys

Every key below is written by the plugin at registration time; using the key in a config field is what routes an operator to FlagOS.

| Registry | Key | Config field(s) that select it | Implementation |
|---|---|---|---|
| `PLATFORM_DEVICE_REGISTER` | `flagos` (alias `fl`) | `PLATFORM` env var | `FlagOSDevice` — device detection + distributed init |
| `ATTN_WEIGHT_REGISTER` | `flagos_flash_attn` | `self_attn_1_type`, `cross_attn_1_type`, `cross_attn_2_type` | `FlagOSFlashAttnWeight` |
| `MM_WEIGHT_REGISTER` | `flagos` | `dit_quant_scheme` (bf16/fp16 path) | `FlagOSMmWeight` |
| `MM_WEIGHT_REGISTER` | `flagos-fp8` | `dit_quant_scheme` with `dit_quantized: true` | `FlagOSFp8MmWeight` |
| `MM_WEIGHT_REGISTER` | `flagos-int8` | `dit_quant_scheme` with `dit_quantized: true` | `FlagOSInt8MmWeight` |
| `RMS_WEIGHT_REGISTER` | `flagos_rms_norm` | `rms_norm_type` | `FlagOSRmsNormWeight` |
| `LN_WEIGHT_REGISTER` | `flagos_layer_norm` | `layer_norm_type` | `FlagOSLayerNormWeight` |
| `ROPE_REGISTER` | `flagos_rope` | `rope_type` | `FlagOSRope` |

```{note}
`flagos` (unquantised) is a MM key, not a platform name, even though the string is the same. `PLATFORM=flagos` picks the device; `dit_quant_scheme: "flagos"` would pick the bf16/fp16 linear template.
```

## Bundled configs

### `wan_t2v_flagos.json`

WAN 2.1 text-to-video, unquantised DiT.

| Field | Value | Effect |
|---|---|---|
| `infer_steps` | `20` | Denoising steps |
| `target_video_length` | `33` | Frames generated |
| `text_len` | `512` | Text token budget |
| `target_height` / `target_width` | `480` / `832` | Output resolution |
| `self_attn_1_type` | `flagos_flash_attn` | Self-attention → plugin |
| `cross_attn_1_type`, `cross_attn_2_type` | `flagos_flash_attn` | Both cross-attention slots → plugin |
| `rms_norm_type` | `flagos_rms_norm` | RMSNorm → plugin |
| `layer_norm_type` | `flagos_layer_norm` | LayerNorm → plugin |
| `rope_type` | `flagos_rope` | RoPE → plugin |
| `sample_guide_scale` | `6` | CFG guide scale |
| `sample_shift` | `8` | Sampling shift |
| `enable_cfg` | `true` | Classifier-free guidance on |
| `cpu_offload` | `false` | Keep DiT weights on device |
| `t5_cpu_offload` | `true` | Keep the T5 text encoder on CPU |
| `use_tiling_vae` | `true` | Tiled VAE decode |
| `modulate_type` | `torch` | Modulation stays on torch — not routed to FlagOS |

### `wan_t2v_flagos_fp8.json`

Same pipeline and the same six `flagos*` keys, plus quantisation. Only the differing fields are listed:

| Field | Value | Effect |
|---|---|---|
| `dit_quantized` | `true` | Enable the quantised DiT path |
| `dit_quant_scheme` | `flagos-fp8` | Selects `MM_WEIGHT_REGISTER["flagos-fp8"]` |
| `cpu_offload` | `true` | DiT weights can live on CPU between uses |
| `lazy_load` | `true` | Weights are loaded on demand rather than up front |

The quantised templates reuse `load_fp8_perchannel_sym` / `load_int8_perchannel_sym` from `MMWeightQuantTemplate`, i.e. the same weight layout as the other LightX2V platforms: fp8 or int8 storage with a per-channel symmetric scale named `<weight_name without .weight>.weight_scale`.

```{note}
The unquantised config does not set `dit_quant_scheme` at all; it relies on LightX2V's default (unquantised) MM path. If your LightX2V revision requires the field, set it to `flagos` to select `FlagOSMmWeight` explicitly.
```

## Environment variables

| Variable | Default | Read by | Effect |
|---|---|---|---|
| `PLATFORM` | `cuda` (LightX2V default) | LightX2V `set_ai_device()` | Must be `flagos` (or `fl`) to select this backend |
| `LIGHTX2V_FL_AUTO_REGISTER` | `1` | `lightx2v_fl/__init__.py`, at import | When `1`/`true`, `import lightx2v_fl` calls `register()`. Set `0` to control registration manually |
| `LIGHTX2V_FL_GLOBAL_GEMS` | `0` | `lightx2v_fl.register()` | When `1`/`true`, runs `flag_gems.enable()` to lower generic aten ops process-wide |
| `LIGHTX2V_FL_GEMS_UNUSED` | unset (empty) | `lightx2v_fl/enable.py` | Comma-separated aten op names excluded from the global patch, passed as `unused=[...]`. Only meaningful with `LIGHTX2V_FL_GLOBAL_GEMS=1` |
| `LIGHTX2V_FL_DISABLE_FLAGCX` | `0` | `lightx2v_fl/device/__init__.py` | When `1`/`true`, skip FlagCX and use the vendor-native collective backend |
| `RANK` | `0` | `FlagOSDevice.init_parallel_env()` | Rank used for `init_process_group(backend=...)` and for `set_device(rank % device_count())` |
| `SKIP_PLATFORM_CHECK` | unset (`False`) | LightX2V `check_ai_device()` | Read by the host, not the plugin. When `1`/`True`, a platform whose `is_available()` is false only logs a warning; without it, `PLATFORM=flagos` cannot start unless FlagGems imports |
| `DTYPE` | `BF16` | `RopeTemplate` (host) | Output dtype of `flagos_rope` (`BF16` or `FP16`, anything else fails an assertion at import) |

```{warning}
`LIGHTX2V_FL_AUTO_REGISTER` and `LIGHTX2V_FL_GLOBAL_GEMS` are read at *import* time of `lightx2v_fl`; `LIGHTX2V_FL_GEMS_UNUSED` is read when the aten patch is applied; `LIGHTX2V_FL_DISABLE_FLAGCX` is read when the parallel environment is initialised. Set them in the process environment before launch — changing them later in the same process has no effect.
```

## Common combinations

| Goal | Settings |
|---|---|
| Full FlagOS path, one card | `PLATFORM=flagos`, default config |
| Also lower generic torch ops | add `LIGHTX2V_FL_GLOBAL_GEMS=1` |
| Exclude a regressing aten op | add `LIGHTX2V_FL_GEMS_UNUSED=<op>` |
| Compare against vendor CCL | add `LIGHTX2V_FL_DISABLE_FLAGCX=1` |
| Register by hand (no auto-register) | `LIGHTX2V_FL_AUTO_REGISTER=0`, then call `lightx2v_fl.register()` yourself |

## Related pages

- What each key's implementation does, and when it falls back to torch: [Operators](operators.md)
- Why `PLATFORM=flagos` has to be visible before LightX2V loads: [How the plugin works](../overview/how-plugin-works.md)
