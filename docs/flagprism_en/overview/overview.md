# Overview

FlagPrism is a multi-backend debugging and performance-analysis toolkit for Triton programs. It provides a consistent observability workflow across NVIDIA GPUs and diverse AI accelerators: it observes Triton kernels at both compile time and runtime, connects source-level context with Triton IR operations and device events, and turns the collected data into reports that help developers understand correctness, memory behavior, and performance across heterogeneous backends.

## Components

- **Debugger** (`Debugger/`) — Python and native implementation of `flagtree.debugger`. It captures values, numerical summaries, memory-address summaries, complete tensor data, and statement/operation metadata from selected regions inside `@triton.jit` kernels.
- **Profiler** (`Profiler/`) — Python package, native runtime, and CLI for `flagtree.profiler`. It records execution context, timelines, operation counts, estimated bytes, hardware metrics, and vendor-profiler data, and aggregates them into tree, timeline, Hatchet, metadata, and vendor-specific outputs.
- **`cmake/FlagPrism.cmake`** — central CMake build policy and target integration for both components.
- **`python/flagprism_build.py`** — package, CLI, and CMake argument policy for the unified wheel.

## Backend support

The following matrix describes Debugger and Profiler integration, not the availability of the corresponding FlagTree compiler backend. A supported backend can still have collection limits, and its reports keep those limits explicit instead of reporting absent data as a zero measurement.

| Vendor | Status | Notes |
| --- | --- | --- |
| NVIDIA | Supported | Debugger validated on NVIDIA CUDA; Profiler `nvidia`/`cupti` with instruction sampling and hardware counters. The upstream roadmap table still lists the NVIDIA integration as in progress. |
| Huawei Ascend | Supported | Debugger validated on Ascend/CANN9; Profiler `cann` with Detail and hardware counters. |
| ILUVATAR | Supported | Debugger validated on Tianshu/CoreX 4.4 (LLVM 22); Profiler `tianshu` with the `--ixkn` vendor-metrics path. |
| HYGON | Supported | Profiler `hcu` collects DTK ROCtracer device timing, occupancy and memory/API activities, and `--rocprof` per-dispatch counters; instruction-timeline clock calibration is still open. |
| Moore Threads | Supported | Debugger validated on MUSA/mthreads 4.3.5; Profiler `mthreads` through the native MUPTI interface. |
| Enflame | Supported | Profiler `enflame` records TOPSPTI activity and GCU300 Detail; address collection on GCU300 is limited by the SDK, so the common smoke test collects at address level 0. |
| MetaX | Supported | Profiler `metax` reports device kernel times from MCPTI activity records; instruction timelines and achieved occupancy are unavailable, and hardware-counter ranges are session ranges rather than per-kernel values. |
| Kunlunxin | Not available yet | FlagPrism-enabled XPU builds are not yet accepted by the build allowlist. |
| T-Head | Not available yet | FlagPrism-enabled PPU builds are not yet accepted by the build allowlist. |

This release ships the v0.1.0 tool set. The upstream roadmap table at v0.1.0 covers eight platforms: Ascend, Hygon, MetaX and ILUVATAR are enabled, NVIDIA and Enflame are in progress, Moore Threads is merging, and T-Head is not available. The table above records what the Debugger and Profiler actually collect on each backend, which is why NVIDIA reads as supported here while the upstream roadmap still lists the integration as in progress.

The Debugger dynamic collection and hidden-argument launch path is validated on Ascend/CANN9, Tianshu/CoreX 4.4 (LLVM 22), MUSA/mthreads 4.3.5, and NVIDIA CUDA.

The Profiler supports the `nvidia`, `cupti`, `roctracer`, `instrumentation`, `cann`, `mthreads`, `tianshu`, `metax`, `hcu` and `enflame` backends.

## Relationship to FlagTree

FlagTree is a unified, multi-backend compiler that enables Triton programs to run across diverse AI accelerators. FlagPrism complements FlagTree with observability tools that help developers debug kernel correctness, analyze runtime behavior, identify performance bottlenecks, and optimize Triton workloads.

FlagTree consumes FlagPrism as the `third_party/FlagPrism` submodule. The standalone `flagtree-debugger` and `flagtree-profiler` wheels are no longer published. Running `pip wheel .` from the FlagTree repository builds the core, Debugger, and Profiler in one CMake graph and packages them into a single FlagTree wheel:

- Debugger sources install as `flagtree.debugger`.
- `Profiler/python/flagtree_profiler` installs as `flagtree.profiler`.
- Both components place their `_native` extensions in the same wheel.

The Debugger compiler plugin links into `libtriton`; its runtime transport and decoding live in the standalone `flagtree.debugger._native` extension, which does not link against `libtriton`.

## Build modes

The Python wheel supports exactly two build modes:

1. **Combined build (default)** — Debugger and Profiler built together (`TRITON_BUILD_FLAGPRISM=ON`).
2. **Core-only build** — `TRITON_BUILD_FLAGPRISM=OFF`; neither tool package is included.

The two components cannot be enabled or disabled independently. `TRITON_BUILD_FLAGPRISM` is the only component build switch. A vendor backend can be selected with `FLAGPRISM_BACKEND` (for example `tianshu`).

## Status

FlagPrism is delivered through the FlagTree submodule and installed as part of the FlagTree wheel.
