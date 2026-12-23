# Supported Hardware

FlagRAND reaches accelerators through backend adapters. The platforms below have
documented runs in the repository; a platform appears here only because its
material exists, not because every API on it is comparable against a native
library.

| Platform | Backend | SDK / runtime | Coverage | Baseline | Status |
| --- | --- | --- | --- | --- | --- |
| NVIDIA H20 | `nvidia` | node CUDA, Hopper/GH100, compute capability `9.0` | seven Philox APIs | native cuRAND (`libcurand.so`) | Standard CUDA backend and the first formally validated hardware; the seven-API matrix is 300 API/shape points |
| Iluvatar BI-V150 | `iluvatar` | CoreX 4.4.0, torch `2.7.1+corex.4.4.0`, Triton `3.1.0+corex.4.4.0` | seven Philox APIs implemented; four comparable against the native library | CoreX host RNG, `libcurand.so` version `10102` | Partial: FP64 uniform has no native comparison, FP64 normal and log-normal are outside the implemented matrix |
| PPU-ZW810E | `thead` | PPU SDK 2.0.0, FlagTree `0.6.0+ppu3.6`, torch `2.9.0+ppu2.0.0.oe`, Triton `3.5.0+ppu2.0.0.oe` | seven Philox APIs, four-generator and Poisson paths | `ppu_acrand` (`libacrand.so`) | Implemented; ACRAND's MTGP32 APIs are unimplemented, so that family has no native speedup |
| Huawei Ascend 910C | `ascend-cann900` | CANN 9.0.0, Python 3.11, torch `2.10.0+cpu`, `torch-npu 2.10.0`, Triton `3.5.0`, `triton_ascend 3.2.1` | seven Philox APIs | CANN random operators (ACLNN) | Implemented; the three FP64 APIs are baseline compatibility paths |
| MetaX C550 | `metax` | MACA AI 3.7.0.107, torch `2.8.0+metax3.7.0.7`; Triton `3.1.0` in the Philox round and `3.6.0` with FlagTree `0.7.0.post2+metax3.6` in the four-generator round | seven Philox APIs, four generators plus Poisson | mcRAND, `libmcrand.so` version `100000` | 216-record matrix passed on the pre-main branch; the main integration needs a re-measurement on C550 |
| Hygon BW1000 | `hygon` | DTK 26.10, HIP `7.2.26365`, torch `2.13.0+dtk2610.2610261432.gefb4e1`, Python `3.12.13`, Triton `3.6.0` / FlagTree `0.7.1a1+hcu3.6`, target `hip / gfx936 / warp_size=64`; DTK 26.04 (HIP `6.3.26113`, torch `2.10.0`) remains supported | seven Philox APIs | hipRAND, `libhiprand.so` version `400200` on DTK 26.10 and `300200` on DTK 26.04 | 300 API/shape pairs and 600 records passed; all seven API means reached target after optimization |
| Iluvatar BI-V100 | `iluvatar` | IX-ML 3.2.3 with CoreX 3.2.3 and an independent Triton 3.1.0 | adaptation experiment only | none established | Not validated: no native baseline, several kernels failed to compile, and no acceleration ratio is claimed |

## Recorded measurements

The per-API ratio is `native total_ms_median / FlagRAND total_ms_median`; larger
is faster. Rows are copied from the repository round they belong to and are not
comparable across rounds, because the shape sets and source revisions differ.

| Platform and round | API means |
| --- | --- |
| Hygon BW1000, optimized baseline round | raw32 `1.072x`, uniform_f32 `1.517x`, uniform_f64 `1.290x`, normal_f32 `1.138x`, normal_f64 `1.008x`, lognormal_f32 `0.984x`, lognormal_f64 `1.001x` |
| Iluvatar BI-V150, CoreX 4.4.0 round | raw32 `2.191x`, uniform_f32 `1.563x`, normal_f32 `1.370x`, lognormal_f32 `1.431x` over all configured shapes; no FP64 comparison |
| MetaX C550, Philox round | raw32 `1.916x`, uniform_f32 `1.880x`, uniform_f64 `1.785x`, normal_f32 `1.532x`, normal_f64 `1.524x`, lognormal_f32 `1.549x`, lognormal_f64 `1.574x`; 7/7 APIs at target |
| MetaX C550, four-generator delivery | 32 APIs and 1,888 paired points, 32/32 at a shape geometric mean of `0.95`; Poisson geometric mean `1.588938`, MTGP32 `1.614291` |

An API mean is an average over that API's configured shapes. Individual shapes
can stay below `1.0x`: the Hygon round reports raw32 at `0.471x` for
`N=1,048,575` and normal_f32 at `0.857x` for `N=16,777,216`, with 36 of 42
normal_f32 shapes below parity despite the `1.138x` API mean. The repository keeps
those records rather than filtering them.

## What each entry summarizes

Each row condenses the platform's own document to the chip, the SDK or CANN
version, the generators covered, the comparison baseline and the verdict. The
full acceptance matrices, per-shape timings, compiler and launch-policy notes and
failure records stay in the repository:

- [NVIDIA H20](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/nvidia-h20.md):
  environment, cuRAND correctness contract, preflight, smoke and the 300-point
  matrix.
- [Iluvatar BI-V150](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/bi-v150.md)
  and the
  [BI-V150 implementation report](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/Iluvatar_BI_V150_FlagRAND_%E6%80%A7%E8%83%BD%E6%AD%A3%E7%A1%AE%E6%80%A7%E4%B8%8E%E5%AE%9E%E7%8E%B0%E8%AF%B4%E6%98%8E.md):
  CoreX reference behaviour, the per-API table and the FP64 gaps.
- [Iluvatar BI-V100](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/Iluvatar_BI_V100_%E9%80%82%E9%85%8D%E5%AE%9E%E9%AA%8C%E4%B8%8E%E5%A4%B1%E8%B4%A5%E8%AF%B4%E6%98%8E.md):
  the five adaptation attempts and why no baseline could be established.
- [PPU-ZW810E](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ppu.md):
  PPU SDK environment, `ppu-llc` namespace normalization, preflight and the
  ACRAND comparison.
- [Ascend 910C](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ascend-910c.md):
  per-API implementation table, block sizes, the host fast path and the common
  failure modes.
- [MetaX C550](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/muxi.md),
  the [C550 environment](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-environment.md)
  and the [C550 acceptance record](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-acceptance-20261021.md):
  container recipe, mcRAND baseline, the 32-API delivery and its metrics file.
- [Hygon BW1000](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/hygon.md):
  offline delivery, the full matrix, and the launch-configuration optimization
  with its before/after numbers.
