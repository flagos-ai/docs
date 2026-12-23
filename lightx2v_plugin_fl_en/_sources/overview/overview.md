# lightx2v-plugin-FL Overview

lightx2v-plugin-FL is an out-of-tree (OOT) backend for [LightX2V](https://github.com/ModelTC/LightX2V), built on the FlagOS unified multi-chip stack: the unified operator library [FlagGems](https://github.com/FlagOpen/FlagGems) for compute and the cross-chip collective communication library [FlagCX](https://github.com/FlagOpen/FlagCX) for distributed traffic. It contributes exactly one thing to LightX2V — a platform called `flagos` — and, behind that platform, a set of weight-template implementations registered under `flagos*` keys.

Nothing in LightX2V is patched. The plugin is an ordinary pip package that writes its device class and its operator templates into LightX2V's own registries — at `import lightx2v_fl` time, or during `import lightx2v` through the `lightx2v.platform_plugins` entry point that upstream's `set_ai_device()` already scans. The same `PLATFORM=flagos` command then runs on every chip FlagOS supports.

## Why a flagos meta-platform

LightX2V already abstracts domestic accelerators through `lightx2v_platform`. But that abstraction is organised per chip: each vendor lives in its own `ops/<attn|mm|norm|rope>/<chip>/` directory with a hand-written kernel set. Supporting a new chip means writing and upstreaming a new directory — N adaptations for N chips.

`flagos` inverts that. It is **one** `PLATFORM` backend that covers *every* chip FlagOS supports, because the two things a backend normally owns are delegated:

- compute goes to FlagGems, which auto-detects the underlying vendor (NVIDIA / Ascend / Cambricon / MetaX / MUSA / Kunlun / Iluvatar / …) and runs one set of Triton kernels across all of them;
- communication goes to FlagCX, which plugs into PyTorch as a `flagcx` `ProcessGroup` backend.

| | Per-chip backend (`ops/<op>/<chip>/`) | `flagos` meta-platform |
|---|---|---|
| Kernel source | Hand-written per vendor | FlagGems Triton kernels, vendor auto-detected |
| Communication | Vendor-native CCL | FlagCX `ProcessGroup` (vendor CCL as fallback) |
| Adding a chip | New directory + kernels + upstream PR | New FlagGems/FlagCX build; no LightX2V or plugin code |
| LightX2V-side code | One package per chip | One backend, one registry key set |

The practical consequence: when FlagOS adds a chip, it becomes usable in LightX2V through this plugin without a new LightX2V adaptation.

## Architecture

```{code-block} text
┌──────────────────────────────────────────────┐
│            LightX2V (host framework)         │
│   registry_factory: MM/ATTN/RMS/ROPE keys    │
└────────────────┬─────────────────────────────┘
                 │ "flagos*" registry keys
┌────────────────▼─────────────────────────────┐
│          lightx2v-plugin-FL (this repo)      │
│  device/  ops/{attn,mm,norm,rope}  enable.py │
└──────────┬────────────────────────┬──────────┘
   compute │                   comm │
┌──────────▼─────────┐   ┌──────────▼──────────┐
│      FlagGems      │   │        FlagCX       │
│  (Triton kernels)  │   │  (ProcessGroup PG)  │
└────────┬───────────┘   └──────────┬──────────┘
   NVIDIA · Ascend · Cambricon · MetaX · MUSA · Kunlun · Iluvatar · …
```

The three bands map onto three directories in the repository:

- `lightx2v_fl/device/` — the `flagos` device: torch-device detection, `torch.distributed` initialisation, and the `flagcx`-vs-vendor-CCL decision.
- `lightx2v_fl/ops/` — one module per operator family (`attn`, `mm`, `norm`, `rope`), each registering a LightX2V weight template that dispatches to FlagGems with a torch reference fallback.
- `lightx2v_fl/enable.py` — the optional global FlagGems aten patch, used for the generic torch ops that never pass through a weight template.

## What the plugin registers

| Registry | Key | Selects |
|---|---|---|
| `PLATFORM_DEVICE_REGISTER` | `flagos` (alias `fl`) | Device class: torch device detection + distributed init |
| `ATTN_WEIGHT_REGISTER` | `flagos_flash_attn` | Attention (FlagGems attention, torch SDPA fallback) |
| `MM_WEIGHT_REGISTER` | `flagos` | Unquantised bf16/fp16 linear |
| `MM_WEIGHT_REGISTER` | `flagos-fp8` | fp8 per-channel symmetric weight, dequant → compute |
| `MM_WEIGHT_REGISTER` | `flagos-int8` | int8 per-channel symmetric weight, dequant → compute |
| `RMS_WEIGHT_REGISTER` | `flagos_rms_norm` | RMSNorm |
| `LN_WEIGHT_REGISTER` | `flagos_layer_norm` | LayerNorm |
| `ROPE_REGISTER` | `flagos_rope` | Rotary position embedding |

These keys are what a config JSON refers to through `self_attn_1_type`, `cross_attn_1_type`, `rms_norm_type`, `layer_norm_type`, `rope_type` and `dit_quant_scheme`. See [Configuration](../user_guide/configuration.md) for the mapping and the bundled configs.

## What the plugin does not do

- It ships **no kernels**. Every compute path is a FlagGems call or a torch reference; selecting a per-chip Triton kernel is FlagGems' job.
- It does **no weight conversion**. The quantised variants reuse the loaders that `MMWeightQuantTemplate` already provides, so weight files produced for the other LightX2V platforms load unchanged.
- It does **not** depend on `flag_gems` or `flagcx` at install time. Both are optional imports; when either is missing the plugin degrades to torch and logs a warning instead of failing.

## Status

The repository is at version 0.1.0 and describes itself as an MVP skeleton: the wiring, the registry keys and the torch fallbacks are in place, and the FlagGems calls are used where the FlagGems API is available. Per-chip kernel selection and numerical alignment — fp8/int8 quantised GEMM in particular — still need validation on real hardware. See [Release Notes](../release_notes/release-notes.md).

```{toctree}
:maxdepth: 2

how-plugin-works.md
project-structure.md
```
