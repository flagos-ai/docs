# Requirements

`ggml-fl` builds a single dynamically loaded ggml backend (`libggml-fl.so`) plus per-vendor hardware provider plugins against unmodified upstream `llama.cpp`. Stock `llama.cpp` binaries load it at runtime through `GGML_BACKEND_PATH`, so no fork of the runtime or the model loader is needed.

> **ggml-fl v0.1.0 hardware acceptance covered cloud SpacemiT K3 only.** The release includes the Iluvatar CoreX provider for BI-V150 as a work in progress (WIP). CoreX integration was checked with a mock driver on the host; BI-V150 hardware was outside this round.

## Common requirements

Every build of `ggml-fl` needs the following, regardless of which provider you enable.

| Requirement | Notes |
| --- | --- |
| Unmodified `llama.cpp` | Pinned to release tag `v1.2.0` (`b13368`) and checked out as the `llama.cpp/` git submodule. Reuse an existing local checkout at `v1.2.0` with `-DFLAGOS_LLAMA_CPP_DIR=/path/to/llama.cpp` instead of the submodule. |
| CMake | 3.18 or later (`cmake_minimum_required(VERSION 3.18)`). |
| Ninja | Used as the generator for the hardware builds (`-G Ninja`). |
| Python | 3.8 or later, for the provider acceptance harnesses. |
| Host | Linux or macOS. |
| Host test devices | Both providers ship host test devices — a multi-tile K3 simulator and a below-plugin `PROT_NONE` mock CoreX driver that catches any accidental host dereference of device memory — so core, loader and op-dispatch tests run without accelerator hardware. |

## SpacemiT K3

| Requirement | Notes |
| --- | --- |
| GCC | GCC >= 15 with SpacemiT IME2 instructions (`-march=rv64gcv_zfh_zvfh_zba_zicbop_xsmtvdotii`). |
| spine-runtime | [SpacemiT spine-runtime 0.7.2](https://github.com/spacemit-com/spine-runtime/releases/tag/0.7.2) (`libspert`) for ggml-fl v0.1.0. Earlier tests also used `0.6.3`. |
| `FLAGOS_SPACEMIT_SPERT_DIR` | Set to the SDK installation prefix. The build example assumes you extracted the Linux riscv64 SDK under `$HOME`; for a system installation, set it to the prefix, such as `/usr/local`. |
| Mutually exclusive option | Do not combine `GGML_FLAGOS_SPACEMIT=ON` with `GGML_CPU_RISCV64_SPACEMIT=ON` in the same build: both claim K3 TCM resources. |

## Iluvatar BI-V150

**Status:** the Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP). CoreX integration was checked with a mock driver on the host; BI-V150 hardware was outside the ggml-fl v0.1.0 round.

| Requirement | Notes |
| --- | --- |
| Iluvatar CoreX SDK | Default `/usr/local/corex`, tested against `4.5.0`. Override with `-DFLAGOS_ILUVATAR_COREX_DIR=/path/to/corex`. |
| Link scope | The plugin links only `libcuda.so` (zero `libcublas`, zero `libcudart`). |
| Kernel build environment | A Python environment on the CoreX host with [FlagTree](https://github.com/flagos-ai/FlagTree), [FlagGems](https://github.com/flagos-ai/FlagGems) (`_iluvatar` backend; optionally `FlagGems-vllm` for `GATED_DELTA_NET` and MoE routing) and PyTorch, used to compile and autotune the offline AOT `.cubin` kernel bundle via `triton.compile`. |
| Pinned runtime | Matching the [FlagOS `iluvatar-corex4.5.0` runtime](https://flagos-ai.github.io/release-info/runtime/iluvatar-corex4.5.0/): `torch==2.10.0+corex.4.5.0`, `flag_gems==5.4.0`, `flagtree==0.7.1a1+iluvatar3.6` / `triton==3.6.0`, or upstream `FlagGems` `master`. |
