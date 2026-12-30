# Release Notes

This section includes the release information for FlagGems-sglang.

## v0.2.0

## New features

**Added features**:

- `get_last_loc_triton_safe` for Hygon and Ascend, and `kpool_build_ragged_layout`.
- AMD `gfx942` backend, with six operators fixed on that architecture.

**Changed features**:

- 94 Ascend operators optimized past the native baseline; Ascend kernels moved into the vendor backend with shared FP8 cast helpers.
- `next_power_of_2` calls hoisted out of JIT bodies.
- Vectorized `chunk_gated_delta_rule_fwd` reference over (B, H).
- RNG generator factory refactor.

## v0.1.0

## New features

**Added features**:

- 40 operators implemented in Triton for SGLang inference, covering activation and gating, attention, Mamba/SSM, chunked cumulative sums, Mixture-of-Experts, LoRA projections, normalization, INT8 quantization, rotary positional embedding, sampling and speculative decoding.
- Flexible multi-backend support: operators are resolved through a three-level registrar (generic / vendor / architecture), with vendor specializations for KunlunXin, Ascend, Enflame, Iluvatar, MetaX, Hygon, MThreads and NVIDIA, plus Hopper and Ampere architecture folders for NVIDIA.
- Deep performance tuning and Triton kernel call optimization, with per-operator test and benchmark suites and accuracy recording.
