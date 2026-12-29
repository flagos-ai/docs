# Release Notes

This section includes the release information for Torch-FL.

## v2.10.1

Patch release on top of v2.10.0, focused on vendor-specific operator correctness and the Native Host paths.

- **Added features**

  - `aten::convolution` bound to the FlagGems dispatcher.
  - Native Host CUDA Graph C++ interface exposed.
  - Dispatcher outcome recording with enforced vendor routes.

- **Changed features**

  - Hygon: DTK `rocBLAS` / `rocFFT` / `rocPRIM` paths for FP64 reductions, vector sort and Fourier transforms; host random ranges, prefix sums and mask compaction moved on device.
  - Ascend: mean reductions compiled with imported device properties, two-rank FSDP compile parity, conjugate copies restored, Native Host locks initialized on the graph stream.
  - MetaX: BF16 rotary and patch projection preserved under compilation, symbolic graphs skip expensive tiling analysis, disjoint strided copies allowed.
  - Kunlunxin: addmm launch cache kept outside Dynamo tracing, FP32 attention chunk writes kept on device, tuple arguments preserved in Native Host launches.
  - MUSA: boolean multiplication routed through FlagGems, eager Native Host L2 norm, strict CPU fallback in MuDNN kernels, CUDA alias opt-out honored.
  - Apple: Metal event signals isolated when switching queues, non-finite softmax rows propagated.
  - T-Head: pitched device copies; Enflame prebuilt Native Hosts adapted to TOPS 4 headers.

- **Release status (release manifest)**
  - The tag includes software FP8 GEMM and the MetaX FSDP2 regressions; the December 28 Torch-FL tally records 56/56 component checks complete.
  - The BI-V150 runtime, vendor dispatch and wheel build ship with the tag; the Qwen training smoke test checks finite losses and gradients, while the vendor comparison needs a Native Host wheel on that backend.
- Source: `release/2.3/release-2.3.yaml` and FEP-0148, FEP-0149.
- **Known issues**
  - The seven-platform Hugging Face coverage matrix and the paired Qwen3-30B FSDP2 results on MetaX and Hygon are incomplete.
  - Independent inference, gradient and optimizer-update comparisons for the standard BI-V150 wheel are missing.

## v2.10.0

Initial release of Torch-FL as part of FlagOS.

- **One `flagos` device** — a `PrivateUse1`-based PyTorch device plugin; standard PyTorch APIs, tensor methods and storage work unchanged.
- **Per-operator backend routing** — FlagGems Triton kernels, vendor-native operator libraries, CUDA compatibility boxing and explicit CPU fallback behind one device name, with a per-platform routing table and per-operator overrides.
- **Multi-platform support** — NVIDIA CUDA, MetaX, Huawei Ascend, PPU, Hygon DCU, Enflame GCU, Moore Threads MUSA and D-Robotics BPU, each with its own build selector.
- **Training stack** — eager execution and autograd, `torch.autocast("flagos")` and `torch.amp.GradScaler("flagos")`, `torch.compile` integration, and distributed support through `ProcessGroupFlagOS` (collectives and DDP; FSDP2 is validated on selected vendors).
- **Observability** — `torch.profiler` integration with a device timeline and flow arrows, per-operator dispatch and fallback logging, and a wheel compatibility manifest with the `torch-fl-preflight` inspector.
- **Platform compatibility** — CUDA boxing, native ACLNN and topsaten backends, and the FlagGems Python and C++ dispatch paths, with status levels recorded per platform.
