# What's New in FlagOS 2.3

FlagOS 2.3 expands the multi-chip software stack with new operator libraries for computer vision and random number generation, a staged model compiler, a video-generation inference plugin, an edge inference backend for llama.cpp, and a broad set of version upgrades across the existing operator, framework, compiler, and tooling components.

## Highlights

- **New operator libraries:** FlagCV (computer-vision operators) and FlagRAND (random-number generation) join the Multi-Domain Operator Libraries tier.
- **Staged model compiler:** FlagMega is introduced as an agent-driven, multi-backend compiler that lowers a model checkpoint to optimized Triton or C++ megakernels through editable, diff-able pipeline stages.
- **Video-generation inference:** lightx2v-plugin-FL brings the LightX2V video-generation engine to FlagOS's unified multi-chip stack.
- **Edge inference:** ggml-fl is an out-of-tree backend that builds against unmodified `llama.cpp`, extending llama.cpp inference to diverse AI chips.
- **Operator and compiler updates:** FlagGems v5.5.0, FlagTree v0.8.0 (Triton 3.5/3.6/3.7 and CPU v0.2.0), FlagCX v0.15.0, FlagAttention v0.5.0, and broader version upgrades across the library stack.
- **Framework plugin updates:** vLLM-Plugin-FL v0.3.1 / v0.5.0, sglang-plugin-FL v0.4.0, Torch-FL v2.10.1, Megatron-LM-FL v0.4.0, TransformerEngine-FL v0.4.0.
- **FlagScale v2.2.0:** Large-model training and lifecycle management updates.

## New projects

### FlagCV

FlagCV is a computer-vision operator library for the FlagOS multi-chip backend. It provides a runtime, lowering, and backend layer architecture that exposes CV operators through a unified interface across hardware platforms.

### FlagRAND

FlagRAND is a random-number generation library for the FlagOS multi-chip backend. It exposes generator families and output types through a unified API, with hardware acceptance validation producing a `summary.json` report.

### FlagMega

FlagMega is a staged model compiler and runtime built on FlagTree. It imports a model checkpoint into typed Python IR, rewrites the computation graph, selects distribution and kernel implementations for the target hardware, lowers to TIR, and plans runtime buffers.

Each compiler stage ends at a checkpoint that can be read, diff-ed, edited, and resumed — by hand, in CI, or by a coding agent. The pipeline is designed to be auditable: decisions made by the compiler can be inspected and overridden before continuing.

### lightx2v-plugin-FL

lightx2v-plugin-FL is a plugin for the LightX2V video-generation inference engine. It exposes a `flagos` meta-platform backend on FlagOS's unified multi-chip stack, enabling LightX2V workloads to run across diverse AI chips without per-chip modifications to the inference engine itself.

### ggml-fl (Edge AI)

ggml-fl is an out-of-tree backend for `llama.cpp` that builds against the unmodified upstream source. It brings llama.cpp inference to diverse AI chips through FlagOS's unified multi-chip backend, without requiring patches to the llama.cpp codebase.

## Operator and compiler updates

### FlagGems v5.5.0

FlagGems v5.5.0 expands operator coverage and backend support. See the [FlagGems release notes](https://docs.flagos.io/projects/FlagGems/en/v2.3/) for the full changelog.

### FlagTree v0.8.0

FlagTree v0.8.0 supports Triton 3.5, 3.6, and 3.7. FlagTree-CPU advances to v0.2.0 with expanded ARM64 compilation targets.

### FlagCX v0.15.0

FlagCX v0.15.0 extends the Device API to PPU, MUSA (5.2), MetaX, Ascend, Enflame, and KunlunXin platforms; adds XPU NetIO GDA inter-node Device API support; replaces the UniRunner algorithm flags with the numeric `FLAGCX_UNIRUNNER_ALGO` selector; and expands HCCL hetero operation support.

### Other library updates

| Component | v2.2 | v2.3 |
|---|---|---|
| FlagAttention | v0.4.0 | v0.5.0 |
| FlagDNN | v0.3.0 | v0.4.0 |
| FlagBLAS | v0.3.0 | v0.4.0 |
| FlagFFT | v0.2.0 | v0.3.0 |
| FlagSparse | v0.3.0 | v0.4.0 |
| FlagTensor | v0.3.0 | v0.4.0 |
| FlagAudio | v0.3.0 | v0.4.0 |
| FlagGems-vllm | v0.2.0 | v0.3.0 |
| FlagGems-sglang | v0.1.0 | v0.2.0 |

## Framework plugin updates

### vLLM-Plugin-FL

v0.3.1 targets vLLM 0.24.0; v0.5.0 targets vLLM 0.32.0. See the [vLLM-Plugin-FL documentation](https://docs.flagos.io/projects/vllm-plugin-FL/en/v2.3/) for details.

### sglang-plugin-FL v0.4.0

sglang-plugin-FL v0.4.0 targets SGLang 0.5.18.

### Torch-FL v2.10.1

Torch-FL advances to v2.10.1 with expanded backend and operator coverage.

### Training stack

Megatron-LM-FL advances to v0.4.0 and TransformerEngine-FL to v0.4.0. FlagScale advances to v2.2.0.

## Day 0 models and deployment resources

FlagOS 2.3 adds Day 0 model adaptations across the supported hardware platforms. FlagRelease provides model images, model cards, and deployment configurations through public release channels. Platform coverage varies by model; check the relevant channel before use.


FlagOS 2.2 upgrades the multi-chip software stack across model training, inference, operator optimization, and deployment. It strengthens framework and backend integration, expands compiler and operator capabilities, and adds new toolchains for ARM CPU inference, model quantization, kernel development, and large-model delivery.

## Highlights

- **Framework integrations:** Updates to vLLM-Plugin-FL and SGLang-Plugin-FL, and the first FlagOS integration for PyTorch through Torch-FL.
- **Training stack:** Updates to Megatron-LM-FL, TransformerEngine-FL, and FlagScale for model training and lifecycle management.
- **Operator and compiler tooling:** Expanded operator coverage, new SGLang-specific operators, compiler and auto-tuning improvements, and additional routing options.
- **ARM CPU inference:** First release of FlagTree-CPU as an independent compilation component for low-bit ARM64 workloads.
- **Model conversion:** FlagOS-Compressor v0.2.0 (pre-release; not yet officially released upstream) adds calibrated per-module INT4/INT8 quantization and mixed bit width, MXFP8 and NVFP4 checkpoint conversion, and INT8 export paths for DeepSeek V4.1 and MiMo.
- **Kernel development:** First release of FlagPrism for cross-backend Triton debugging and profiling.
- **Model delivery:** Additional Day 0 model adaptations, deployment configurations, and model images through FlagRelease.

## Runtime and framework integrations

### vLLM-Plugin-FL

vLLM-Plugin-FL adds the following capabilities for the FlagOS multi-chip backend:

- Compatibility lines for vLLM 0.20.2 and 0.24.0.
- An expanded **Empty** deployment mode that separates framework construction from device-specific implementation.
- INT8 and W8A8 execution paths.
- Graph execution support for selected non-NVIDIA backends.
- Monitoring for key-value (KV) cache transfers.

These features are intended to let the plugin provide device integration, operators, and communication implementations without requiring each model application to change its standard vLLM interface.

### SGLang-Plugin-FL

SGLang-Plugin-FL expands backend integration for the SGLang runtime across Hygon, Iluvatar CoreX, BANG, Kunlunxin, and Enflame backends.

The update also adds or improves:

- The Empty deployment path.
- Pipeline-parallel communication.
- Separate prefill and decode KV transfer paths.
- Multi-token prediction (MTP) integration.
- Integration with the new FlagGems-SGLang operator library.

### Torch-FL

Torch-FL is introduced as the FlagOS PyTorch adaptation path. It provides a unified virtual device named `FlagOS` and routes operators to FlagOS, vendor implementations, or compatible fallback paths.

The initial release focuses on:

- Multi-chip PyTorch execution.
- Mixed-precision and distributed execution paths.
- Compiler integration.
- Backend additions for Hygon, Moore Threads, BANG, and Enflame environments.
- Integration with FlagGems and vendor operator implementations.

Torch-FL also supports running Qwen-Image-2.1 with a standard Diffusers interface while moving text encoding, denoising, and image decoding to the CPU.

### Training stack and FlagScale

The training-side updates include:

- Megatron-LM-FL updated to MCore 0.18.2.
- TransformerEngine-FL updated to Transformer Engine 2.17.
- Adaptation work for GLM5 DSA, fused RoPE, block-wise cross-entropy, and backend-specific execution paths.
- FlagScale improvements for slow-node detection, training performance monitoring, progress heartbeats, and weight conversion.

These updates improve the observability and portability of multi-chip training jobs.

## Operators and compilation

### Operator library updates

FlagOS 2.2 expands operator coverage for general-purpose, fused, and domain-specific libraries. The release includes operators and execution paths for attention, Mamba state updates, mixture-of-experts (MoE) workloads, LoRA, sampling, quantization, MLA, KDA/GLA/GDN2, TopK, and low-precision computation.

The release also introduces **FlagGems-SGLang** as an SGLang-oriented operator library and updates **FlagGems-vLLM** with additional vLLM operator entry points. Operator totals use component-specific scopes and counting methods, so this page does not publish one aggregate total without a matching version, backend matrix, and counting method.

### Compiler and auto-tuning improvements

The compiler and runtime changes target data movement, kernel launch overhead, synchronization, and shape-dependent execution. The release includes:

- Optional NVIDIA TileIR compilation paths.
- TLE-based layout, shared-memory, and asynchronous-pipeline control.
- FlagTune search for execution configurations.
- Operator fusion and mixed-precision paths.
- Shape-aware routing to select an execution path for a given input.
- Additional compiler and backend integration work in FlagTree.

## ARM CPU inference with FlagTree-CPU

FlagTree-CPU v0.1.0 is introduced as an independent compilation component for CPU targets. The release is based on `triton-cpu 3.7.2` and adds ARM64 compilation paths for:

- SME2.
- SVE2.
- NEON I8MM.

The component generates low-bit operator instructions for W4A8 and W8A8 workloads. In the FlagOS deployment path, FlagTree-CPU works with FlagGems ARM operators and vLLM-Plugin-FL to support ARM CPU inference.

The inference stack adds weight pre-packing, operator fusion, compiled-kernel reuse, prefill matrix multiplication, decode-time weight access, and single-stream scheduling.

## Quantization and model compression

### FlagOS-Compressor

FlagOS-Compressor v0.2.0 (pre-release; not yet officially released upstream) is a cross-backend weight conversion and quantization tool. It reads Hugging Face `safetensors` checkpoints and provides a workflow for selecting modules, converting weights, exporting deployment artifacts, and validating the resulting tensors and configuration.

The v0.2.0 pre-release adds:

- **Calibrated per-module INT4/INT8 quantization:** Bit width is selected per module instead of one width for the whole model, using selector-local mixed bit-width planning.
- **Selector-local mixed quantization settings:** A single run can combine differently quantized module groups.
- **Calibrated GPTQ, AWQ, and native AutoRound quantizers** in addition to the existing MSE-based quantization paths.
- **Multi-device MSE quantization and BF16 conversion.**
- **MXFP8 and NVFP4 checkpoint conversion.**
- **INT8 export with an unselected-weight policy:** weights outside the selected set follow `unselected: convert:bf16` (the default) or `unselected: preserve`, which keeps their source format; any other combination is rejected. Modules classified as non-selectable by name, for example the DeepSeek-V4 attention indexer and compressor, are never quantized.
- **Linear-only INT8 export** for DeepSeek V4.1 and MiMo models.
- **Dynamic-token W8A8 MoE export** for mixture-of-experts checkpoints.

The existing schemes remain available:

- **W4A16:** INT4 weights with 16-bit activations.
- **W8A16:** INT8 weights with 16-bit activations.
- **Dynamic W8A8:** INT8 weights with per-token dynamic INT8 activations.

The quantization scope can be selected by module, including attention, MLP, MoE experts, shared experts, vision encoders, embeddings, normalization, and routing gates. Exported artifacts include quantized weights, scale parameters, shard indexes, runtime configuration, and integrity checks. The exported weight format is `compressed-tensors`.

### Large-model deployment

FlagOS 2.2 adds large-model deployment support through INT8 and W8A8 quantization paths, deployment artifacts, and configurations for BANG, Ascend, Hygon, NVIDIA, and PPU environments.

## Triton debugging and profiling with FlagPrism

FlagPrism is introduced as a cross-backend Triton debugger and profiler integrated with FlagTree. It connects Triton source code, compiler IR operations, and device execution events into one observation workflow.

The Debugger can collect:

- Intermediate values from selected regions of a `@triton.jit` kernel.
- Numerical summaries.
- Memory addresses.
- Complete tensor data.
- Source- and IR-level locations associated with collected values.

The Profiler can collect or derive:

- Call context and execution timelines.
- Operation counts.
- Estimated memory traffic.
- Hardware metrics and vendor profiler data where available.
- Aggregated call-tree and timeline reports.

FlagPrism uses a unified test set of 121 Triton operators and targets NVIDIA, Ascend, Iluvatar CoreX, Moore Threads, and Enflame backends. Debugger and profiler capabilities may differ between backends because collection is implemented by backend-specific adapters.

## Kernel generation and evaluation

FlagOS 2.2 continues the KernelGen workflow for generating and validating operator implementations. In the stated quarterly period, KernelGen generated 1,509 operators and 1,231 operators passed accuracy validation. The FlagGems release comparison also includes 436 KernelGen-tagged pull requests; these are different measures and should not be added together.

KernelGenBench v0.2.0 adds multi-chip baselines, chip identification, token-usage analysis, and anti-cheating checks. It also adds 50 matrix-multiplication shapes in two precisions, for 100 benchmark cases in that release.

## Day 0 models and deployment resources

FlagOS 2.2 adds seven Day 0 model adaptations, with a single model covering up to 12 platforms or devices in the release inventory.

FlagRelease provides more than 300 model images through public release channels. The available image, model-card, and deployment configuration should be checked in the relevant channel before use because platform coverage varies by model.
