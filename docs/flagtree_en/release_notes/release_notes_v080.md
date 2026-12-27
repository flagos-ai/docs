# FlagTree 0.8.0 Release Notes

- Part of FlagOS 2.3.

- **Added Features**
  - Backends:
    - Added the [intellifusion](https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/) backend integration (Intellifusion, 云天励飞; based on Triton 3.8).
    - Added the [evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/) backend integration (EVAS Intelligence, 奕行智能; based on Triton 3.6). Ordinary `@triton.jit` kernels are lowered through FLIR to Linalg and the vendor SDK before the vendor compiler takes over.
    - Upgraded the following backends to new hardware targets: NVIDIA B200 (SM100) on the [nvidia](/getting_started/multi-backend-prebuilt-docker-image-install/install-nv.md) backend, Iluvatar BI300 on [iluvatar](/getting_started/multi-backend-prebuilt-docker-image-install/install-iluvatar.md), T-Head 890 on [ppu](/getting_started/multi-backend-prebuilt-docker-image-install/install-ppu.md), HYGON BW1100 on [hcu](/getting_started/multi-backend-prebuilt-docker-image-install/install-hcu.md), and Huawei Ascend 950 on [ascend](/getting_started/multi-backend-prebuilt-docker-image-install/install-ascend.md).
  - Triton 3.7 interface compatibility:
    - Analyzed the Python API surface that has to be compatible, and added the Triton 3.7 interfaces required by the next plugin-fl release while keeping the Triton 3.6 interfaces in place.
    - Both interface sets stay available in the same release, so FlagGems operators run without implementation changes.
  - FlagMega v0.1, an end-to-end model-to-megakernel compiler (see [FlagMega](/FlagTree_overview/flagmega.md)):
    - Compiles a full model into a single fused decode kernel, covering the mainstream Qwen3.8 and GLM5.3 Flash models.
    - Targets the batch-one (`bs=1`) decode path and can be integrated into vLLM. Supported targets: NVIDIA, AMD, and Iluvatar (CoreX 5.0).
    - Single-node multi-card is supported; on a 4-card H800 node running GLM5.3 Flash decode, the decode path is more than 5% faster than vLLM.
  - TLE-Raw for domestic backends:
    - TLE-Raw primitives are supported on five domestic backends: Enflame GCU400, Iluvatar BI150, Huawei Ascend 910B, HYGON BW1000, and KLX P800. T-Head is also supported. See [Use TLE-Raw](/user_guide/use-tle-raw.md).
  - TLE distributed primitives:
    - The distributed primitive set is supported on at least four domestic backends, with at least three compute-communication fusion operators per backend, measured against the equivalent torch implementation. See [Use TLE-Lite](/user_guide/use-tle-lite.md).
    - Distributed-primitive kernels support autotuning; the search can be triggered from both graph mode and eager mode.
  - FLIR upgrade:
    - Ascend platform: a Tensor View dialect and its compilation-optimization path, L1 reuse and on-chip memory management, and stronger instruction vectorization. See [FLIR](/FlagTree_overview/compilation_architecture/flir.md).
    - GPGPU platform: layout inference and optimization for domestic GPGPU platforms, a layout cost model, and a Warp dialect with a Tile Op to Warp Op to TTGIR chain.
  - Compiler optimizations and FlagTune:
    - FlagTune ranks the legal configurations of adapted kernels with a model of the kernel on that platform and measures only the kept candidates: `triton.flagtune.flagtune` replaces `triton.autotune` on adapted kernels and is enabled with `FLAGTUNE_ENABLE=1`, while tuning cost and selected-kernel latency are reported as separate measurements. See [Compiler optimizations and FlagTune](/FlagTree_overview/compilation_architecture/compiler-optimizations.md).
    - Enhanced removal of unnecessary layout conversions on NVIDIA, controlled by `FLAGTREE_RLC_ENHANCE` (enabled by default), plus explicit barrier control for warp-specialized tasks, instruction reordering and fusion on selected domestic accelerators, low-precision formats with accumulator reuse, and removal of redundant barriers and waits.
    - The optimizations cover a cumulative twenty operator/device combinations across NVIDIA, T-Head PPU, Hygon, MetaX and Moore Threads, each pair counted once.
