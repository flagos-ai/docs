# Release Notes

FlagPrism is FlagTree's debugging and profiling tool suite for Triton programs. It ships as part of the FlagTree wheel through the `third_party/FlagPrism` submodule; standalone debugger/profiler wheels are not published.

## v0.1.0

### Added features

- **Debugger** — inspect values, memory access, and op execution inside `@triton.jit` kernels via `flagtree.debugger` and in-kernel `ftl.debug_collect_start/end` markers. Exports statement-level reports, IR op-level reports, and NumPy tensor artifacts, with optional device timelines.
- **Profiler** — profile functions or code regions with `flagtree.profiler`, annotated scopes, and custom metrics. Supports NVIDIA, AMD, Ascend, Moore Threads, and Tianshu backends, provides `flagtree-profiler` and `flagtree-profiler-viewer` CLI tools, and writes Hatchet-compatible JSON (plus Chrome trace output).
- **Vendor adaptation** — documented interfaces and requirements for bringing the Debugger and Profiler to new chip vendors.

### Scope

- v0.1.0 is the first release of the tool set.
- The upstream roadmap table at v0.1.0 covers eight platforms: Ascend, Hygon, MetaX and ILUVATAR enabled, NVIDIA and Enflame in progress, Moore Threads merging, T-Head not available.
- The Profiler ships CUDA/nsys, roctracer/instrumentation, CANN, mthreads and tianshu collection paths; the upstream roadmap still lists the NVIDIA integration as in progress.

- **Release status (release manifest)**
  - FlagPrism `v0.1.0` and FlagTree include the Enflame, MetaX and Hygon integration.
- Source: `release/2.3/release-2.3.yaml` and FEP-0170.
- **Known issues**
  - Kunlunxin and T-Head lack source-correlated debugger results and device profiler timings, and their adapter coverage remains unverified.
