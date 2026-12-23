# Project structure

The repository is small by design: one Python package with four operator modules, two config JSONs, one test file, and the design note for the upstream hook.

```{code-block} text
lightx2v-plugin-FL/
├── pyproject.toml                    # Package metadata + the lightx2v.platform_plugins entry point
├── README.md
├── LICENSE                           # Apache-2.0
├── Dockerfile_ppu_flagos             # Reference image: PPU-ZW810E + FlagOS (FlagGems + optional FlagCX)
├── docs/
│   └── upstream-entrypoint-hook.md   # Proposal for ModelTC/LightX2V (adapted in this doc set)
├── lightx2v_fl/
│   ├── __init__.py                   # register(), auto-register guard, LIGHTX2V_FL_AUTO_REGISTER
│   ├── enable.py                     # Optional global aten patching (flag_gems.enable)
│   ├── device/
│   │   └── __init__.py               # FlagOSDevice: detection, is_available, parallel env init
│   ├── ops/
│   │   ├── __init__.py               # register_ops(): imports the four op modules
│   │   ├── attn.py                   # flagos_flash_attn
│   │   ├── mm.py                     # flagos, flagos-fp8, flagos-int8
│   │   ├── norm.py                   # flagos_rms_norm, flagos_layer_norm
│   │   └── rope.py                   # flagos_rope
│   └── configs/
│       ├── wan_t2v_flagos.json       # WAN 2.1 T2V, unquantised DiT
│       └── wan_t2v_flagos_fp8.json   # WAN 2.1 T2V, fp8 per-channel DiT
└── tests/
    └── test_smoke.py                 # CPU-only wiring and fallback-correctness tests
```

## What lives where

| Path | Responsibility | Loaded when |
|---|---|---|
| `lightx2v_fl/__init__.py` | The single registration entry point. Calls `register()` on import unless `LIGHTX2V_FL_AUTO_REGISTER=0`. | `import lightx2v_fl`, or the `lightx2v.platform_plugins` entry point |
| `lightx2v_fl/device/__init__.py` | `FlagOSDevice`, registered into `PLATFORM_DEVICE_REGISTER` as `flagos` and `fl`. Torch-device detection, `is_available()`, `init_device_env()`, `init_parallel_env()`. | Imported by `register()` |
| `lightx2v_fl/ops/attn.py` | `FlagOSFlashAttnWeight(AttnWeightTemplate)` — FlagGems attention with an `F.scaled_dot_product_attention` fallback. | Imported by `register_ops()` |
| `lightx2v_fl/ops/mm.py` | `FlagOSMmWeight` plus `FlagOSFp8MmWeight` / `FlagOSInt8MmWeight`, all `MMWeightTemplate` subclasses. | Imported by `register_ops()` |
| `lightx2v_fl/ops/norm.py` | `FlagOSRmsNormWeight`, `FlagOSLayerNormWeight`. | Imported by `register_ops()` |
| `lightx2v_fl/ops/rope.py` | `FlagOSRope(RopeTemplate)` — interleaved rotary embedding. | Imported by `register_ops()` |
| `lightx2v_fl/enable.py` | `enable_global_flaggems()` — process-wide aten patching. | Only from `register()` when `LIGHTX2V_FL_GLOBAL_GEMS=1` |
| `lightx2v_fl/configs/*.json` | Ready-to-use LightX2V configs pointing every op field at a `flagos*` key. Shipped as package data (`configs/**/*.json`). | Passed to `infer.py` by the user |
| `tests/test_smoke.py` | Four CPU tests: device registration, op keys, attention fallback vs SDPA, RMSNorm fallback. | `pytest -q` |
| `Dockerfile_ppu_flagos` | Reference build recipe: pinned LightX2V, torch left to the platform environment, optional FlagGems/FlagCX, import self-check. | Only when building the reference environment |

## What is deliberately absent

- **No kernel sources.** Every compute path is a FlagGems call guarded by a torch fallback; there is no `triton` code in the repository.
- **No vendored LightX2V.** The plugin imports `lightx2v.utils.registry_factory`, `lightx2v_platform.registry_factory`, `lightx2v_platform.base.global_var` and the template classes from the installed host; `pyproject.toml` declares no dependencies at all.
- **No platform allow-list.** Nothing enumerates supported chips; the supported set is whatever FlagOS supports, discovered at runtime by FlagGems.

```{note}
Because the plugin subclasses host templates (`AttnWeightTemplate`, `MMWeightTemplate`, `MMWeightQuantTemplate`, `RMSWeightTemplate`, `LayerNormWeightTemplate`, `RopeTemplate`), it is coupled to LightX2V's internal template signatures rather than to a public API. The `Dockerfile_ppu_flagos` pins LightX2V to a fixed commit for exactly this reason; when working from a different LightX2V revision, expect template signature drift.
```
