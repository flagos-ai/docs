# Feature Matrix & Generalization Overview

This hub organizes FlagMega's **45 compiler, runtime, and serving capabilities** across
**8 vertical feature domains**—aligned 1-to-1 with `tests/features/`—so reviewers can
inspect each capability end-to-end (IR → Pass → ABI → Codegen/Target → Runtime/HAL →
Serving), judge its generalization cost for new backends, and jump directly to its
regression tests.

## Feature Domains

| Domain | Features | Regression Suite | Primary Scope |
| --- | --- | --- | --- |
| [**1. Compiler Core, IR & Governance**](compiler-core.md) | 6 | `tests/features/compiler_core/` | Editable Python IR, e-graph fusion, numerical contracts, candidate cost model, static buffer planning, `lint`/`query`/`opt`. |
| [**2. Codegen Backends & Packaging**](backends-and-packaging.md) | 5 | `tests/features/backends/` | Triton/TLE, C++/FTT AOT, embedded `bFLT`/SPERT ELF64 packaging, `--topology`, `--placement`. |
| [**3. Shape, Batching & Serving**](serving-and-batching.md) | 6 | `tests/features/serving/` | Shape bucketing, unified ABI v3 dynamic dimensions, continuous batching, paged KV & prefix cache, hybrid GDN/KDA/DSA states, HTTP serving. |
| [**4. Execution & Hardware Acceleration**](execution-and-acceleration.md) | 8 | `tests/features/execution/` | Cooperative grid megakernels, multi-program DAG, PDL, device graph capture, TMA, matrix engines, L2 prefetch, operator profiling. |
| [**5. Memory & Weight Offloading**](memory-and-offloading.md) | 7 (6 + 1 gap) | `tests/features/memory_offloading/` | Orthogonal `HostHal × DeviceHal`, `mmap` residency, MoE cold-expert staging, device expert LRU cache, host-staged tables, Hexagon chunked `rdata`, direct SSD/NVMe gap. |
| [**6. Speculative Decoding & Sampling**](speculative-and-sampling.md) | 4 | `tests/features/speculative/` | Configurable sampling, MTP speculative decoding, DFlash2 compiled drafter, transactional verify & rollback. |
| [**7. Quantization & Checkpoint Formats**](quantization-and-formats.md) | 7 | `tests/features/quantization/` | Safetensors/GGUF import, Block-FP8, NVFP4, GGUF/K-Quants, IQ4_XS, edge integer group quant, INT8 KV cache. |
| [**8. Multi-Chip Distributed Execution**](distributed.md) | 2 | `tests/features/distributed/` | Mesh tensor parallelism & distributed boxing (`distributed.*`), inter-chip FlagCX collectives & completion rendezvous. |

Run all CPU-eligible feature regressions across all 8 domains with:

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/ -m 'not gpu and not multi_gpu' -q
```

`tests/features/test_feature_matrix_coverage.py` enforces a strict 1-to-1 bijection between
every regression test file under `tests/features/<domain>/` and its corresponding bilingual
feature review page under `docs/features/`.

---

## Generalization Assessment Summary

| Tier | Summary | Representative Features |
| --- | --- | --- |
| **1. High · Zero-effort (L0–L3, L6)** | Works identically on any target with zero hardware branches. Enforced by `arch/abi-and-core-purity`, `arch/portable-template-purity`, and `arch/schedule-config-purity`. | 12-stage editable Python IR, e-graph rewrites, static buffer/pool planning, `abi.package/v1`, Shape Bucketing & unified `ftt::dim_t` Dynamic Dims (C++ ABI v3), numerical verification, `flagmega lint`, `flagmega query`, `flagmega opt`, HTTP serving protocols, Paged KV & prefix cache block manager, zero-copy `mmap` `rdata` residency. |
| **2. Good · Config / Params** | Core engine is portable; unlocking a backend needs mostly declarative parameters or lifting narrow target gates — **highest ROI for improving generalization**. | Candidate cost model (`HardwareModel` / `CostCalibration`), Topology & Mesh Placement, Step Graph Capture (currently `NvidiaDeviceHal` only despite `device_graph_cls` abstracting `NPUGraph`/`GCUGraph`), Cooperative Grid admission, Operator Profiling gates, MTP host loop, DFlash2 compiled pipeline, Host-Staged Lookup Tables, Portable Triton `INT8` KV / `Block-FP8`. |
| **3. Medium · Kernel / HAL** | Shared IR/ABI, but performance or execution requires per-vendor catalogs, microkernels, toolchains, or HAL hooks. | Triton/TLE & C++/FTT backends, Continuous Batching ragged kernels (non-Triton), Hybrid GDN/KDA/DSA tuned kernels, MoE cold-expert indirect-bank microkernels & CLOCK LRU cache, GGUF/IQ4_XS/K-quants microkernels, L2 prefetch partials, Multi-GPU FlagCX collectives. |
| **4. Low · Hardware-Bound** | Requires dedicated silicon instructions or vendor embedded/DSP binary interfaces. Isolated under `compiler/targets/<vendor>/`, `codegen/.../platforms/<vendor>/`, `ftt/arch/<vendor>/`, and `runtime/hal/<vendor>/`. | PDL (`sm90`/`sm120`), TMA hardware tensor maps (`sm90`/`sm120`), NVFP4 Blackwell FP4, HVX/HMX + FastRPC chunked `rdata` (`hexagon`), RVV/IME2/SPERT (`spacemit-k3`), bFLT static runner (`espressif-esp32p4`). |
| **5. N/A · Unimplemented** | Explicit gaps compared to full serving/offloading stacks. | Direct SSD/NVMe async offloading (`O_DIRECT` / `io_uring` / GPUDirect Storage / SSD KV-cache tier; today disk-backed paging relies solely on Linux OS `mmap` page cache), zero-padding single-graph dynamic inference (persistent kernel + device-side `runtime_dims` scalar slot), unified pure C/C++ Native Runtime (shared `abi.package/v1` + `flagmega_launch` loader replacing per-vendor `runner.c` across Linux `.so` and noMMU Linux `bFLT`), preemptive KV swap-out, disaggregated prefill/decode, stochastic speculative decoding. |

---

<a id="legend"></a>
## Legend & Backend Columns

Each domain page embeds a backend support matrix using the ratings and hardware columns below.

### Generalization Assessment Levels

| Rating | Meaning for Adding a New Backend |
| --- | --- |
| **High · Zero-effort** | Completely hardware-agnostic; inherited automatically with zero per-backend code or config. |
| **Good · Config / Params** | Generic compiler/runtime engine already exists; a backend only needs to declare capability flags, `HardwareModel` / `CostCalibration` parameters, topology/placement presets, or enable a HAL/option gate. |
| **Medium · Kernel / HAL** | IR, ABI, and orchestration are portable, but the backend must supply platform microkernels, a device C++ toolchain, or HAL runtime glue. |
| **Low · Hardware-Bound** | Tied to vendor-specific silicon instructions, launch hardware, or embedded binary formats; does not apply to hardware without that silicon. |
| **N/A · Unimplemented** | Not implemented in FlagMega yet. |

### Built-in Hardware Backends (9 Backends · 15 Registered Targets)

| Column | Built-in Targets | Default Backend | Registered HAL |
| --- | --- | --- | --- |
| **NVIDIA** | `nvidia-sm89`, `nvidia-sm90`, `nvidia-sm120` | Triton (`--codegen-backend cpp` supported) | `NvidiaDeviceHal` |
| **AMD** | `amd-gfx1100`, `amd-gfx1151`, `amd-gfx1201` | Triton (`cpp` toolchain on `gfx1151`) | `AmdDeviceHal` |
| **Ascend** | `ascend-910` (`c220`) | Triton | `AscendDeviceHal` |
| **Iluvatar** | `iluvatar-bi-v150`, `iluvatar-mr100` | Triton (`cpp` toolchain on `bi-v150`) | `IluvatarDeviceHal` |
| **Enflame** | `enflame-gcu400` | Triton | `EnflameDeviceHal` |
| **Hexagon** | `hexagon-v73`, `hexagon-v81` | C++/FTT | `HexagonDeviceHal` |
| **CPU** | `cpu-aarch64` | C++/FTT | `CpuDeviceHal` |
| **SpacemiT** | `spacemit-k3` | C++/FTT | `SpacemitDeviceHal` |
| **Espressif** | `espressif-esp32p4` | C++/FTT | `BaseDeviceHal` (host-verified bFLT) |

Symbols used in domain tables:

- **`✓`**: Supported on this backend (scope in parentheses when limited to specific architectures or one codegen route).
- **`✗ (...)`**: Not supported, with the concrete reason (hardware capability absent, toolchain/HAL not wired, or feature not implemented).

---

## Related Surfaces

- [Review Hub](../design/index.md) — entry point pairing vertical feature reviews with horizontal L0–L6 foundations and live Code Atlas.
- [Reviewing changes](../guides/reviewing-changes.md) — PR checklist for ownership, vertical slices, and evidence.
- [Live target and extension matrix](../vendors/matrix.md) — auto-generated inventory of registered targets, policies, and recipes.
