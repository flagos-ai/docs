# Requirements

lightx2v-plugin-FL is a plugin, not a distribution: it supplies code that only runs inside an existing LightX2V installation on top of a FlagOS-capable chip. What you need is therefore the host stack plus, optionally, the two FlagOS libraries.

## Software requirements

| Component | Requirement | Declared by the plugin? | Notes |
|---|---|---|---|
| Python | >= 3.10 | Yes — `requires-python` in `pyproject.toml` | |
| PyTorch | The vendor build for your chip | No | The plugin imports `torch` but pins no version — use whatever build your chip's FlagGems and LightX2V stack expect |
| LightX2V | A checkout with `lightx2v_platform` and `lightx2v.utils.registry_factory` | No | `Dockerfile_ppu_flagos` pins commit `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a` |
| FlagGems | A build for your chip, installable as `flag_gems` | No | Optional at install time; required for anything to actually run on FlagGems kernels |
| FlagCX | A build for your chip, importable as `flagcx` | No | Optional; only used for multi-rank collectives |
| loguru | Any version providing `loguru.logger` | No | Every plugin module imports it; it arrives with the LightX2V dependency set |
| pytest | Any recent version | `dev` extra | Only for `pytest -q` |

```{note}
`pyproject.toml` deliberately declares `dependencies = []`. `lightx2v` is the host framework the plugin is installed *alongside*, and `flag_gems` / `flagcx` are vendor-specific builds (per-chip wheels) that cannot be pinned centrally. The plugin degrades to torch reference implementations when they are absent, so an incomplete environment still imports.
```

## Hardware

There is no per-chip list to check. The `flagos` backend delegates kernel selection to FlagGems, which detects the vendor at import time and reports it as `flag_gems.device` / `flag_gems.vendor_name`; the chips reached that way are the ones FlagOS supports — NVIDIA, Ascend, Cambricon, MetaX, MUSA, Kunlun, Iluvatar and others as FlagOS adds them.

The one platform the repository ships a build script for is **PPU-ZW810E** (`Dockerfile_ppu_flagos`). Treat it as the validated combination of versions, not as the limit of the design.

A single card needs no FlagCX. Multi-rank runs need either FlagCX or the vendor CCL that ships with torch.

## Host APIs the plugin depends on

The plugin imports these from the installed LightX2V; they are the contract between the two projects.

| Import | Used for |
|---|---|
| `lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER` / `MM_WEIGHT_REGISTER` / `RMS_WEIGHT_REGISTER` / `LN_WEIGHT_REGISTER` / `ROPE_REGISTER` | Final op registries the plugin writes into |
| `lightx2v_platform.registry_factory.PLATFORM_DEVICE_REGISTER` | Staging device registry, read by `set_ai_device()` |
| `lightx2v_platform.ops.attn.template.AttnWeightTemplate` | Base class of `flagos_flash_attn` |
| `lightx2v_platform.ops.mm.template.MMWeightTemplate`, `MMWeightQuantTemplate` | Base classes of the three MM variants, including `load_fp8_perchannel_sym` / `load_int8_perchannel_sym` |
| `lightx2v_platform.ops.norm.norm_template.RMSWeightTemplate`, `LayerNormWeightTemplate` | Base classes of the two norm ops |
| `lightx2v_platform.ops.rope.rope_template.RopeTemplate` | Base class of `flagos_rope` |
| `lightx2v_platform.base.global_var.AI_DEVICE` | Target device string used by the MM buffer loaders |

```{warning}
These are internal template classes, not a stable public API. A LightX2V revision that renames a template argument will break the plugin at import. Pin LightX2V to the revision your plugin version was tested against.
```
