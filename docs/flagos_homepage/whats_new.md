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

[FlagCV documentation →](https://docs.flagos.io/projects/FlagCV/en/v2.3/)

### FlagRAND

FlagRAND is a random-number generation library for the FlagOS multi-chip backend. It exposes generator families and output types through a unified API, with hardware acceptance validation producing a `summary.json` report.

[FlagRAND documentation →](https://docs.flagos.io/projects/FlagRAND/en/v2.3/)

### FlagMega

FlagMega is a staged model compiler and runtime built on FlagTree. It imports a model checkpoint into typed Python IR, rewrites the computation graph, selects distribution and kernel implementations for the target hardware, lowers to TIR, and plans runtime buffers.

Each compiler stage ends at a checkpoint that can be read, diff-ed, edited, and resumed — by hand, in CI, or by a coding agent. The pipeline is designed to be auditable: decisions made by the compiler can be inspected and overridden before continuing.

[FlagMega documentation →](https://docs.flagos.io/projects/FlagMega/en/v2.3/)

### lightx2v-plugin-FL

lightx2v-plugin-FL is a plugin for the LightX2V video-generation inference engine. It exposes a `flagos` meta-platform backend on FlagOS's unified multi-chip stack, enabling LightX2V workloads to run across diverse AI chips without per-chip modifications to the inference engine itself.

[lightx2v-plugin-FL documentation →](https://docs.flagos.io/projects/lightx2v-plugin-fl/en/v2.3/)

### ggml-fl (Edge AI)

ggml-fl is an out-of-tree backend for `llama.cpp` that builds against the unmodified upstream source. It brings llama.cpp inference to diverse AI chips through FlagOS's unified multi-chip backend, without requiring patches to the llama.cpp codebase.

[ggml-fl documentation →](https://docs.flagos.io/projects/ggml-fl/en/v0.1.0/)

## Operator and compiler updates

### FlagGems v5.5.0

FlagGems v5.5.0 expands operator coverage and backend support. See the [FlagGems release notes](https://docs.flagos.io/projects/FlagGems/en/v2.3/) for the full changelog.

### FlagTree v0.8.0

FlagTree v0.8.0 supports Triton 3.5, 3.6, and 3.7. FlagTree-CPU advances to v0.2.0 with expanded ARM64 compilation targets.

[FlagTree documentation →](https://docs.flagos.io/projects/FlagTree/en/v2.3/)

### FlagCX v0.15.0

FlagCX v0.15.0 extends the Device API to PPU, MUSA (5.2), MetaX, Ascend, Enflame, and KunlunXin platforms; adds XPU NetIO GDA inter-node Device API support; replaces the UniRunner algorithm flags with the numeric `FLAGCX_UNIRUNNER_ALGO` selector; and expands HCCL hetero operation support.

[FlagCX documentation →](https://docs.flagos.io/projects/FlagCX/en/v2.3/)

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

[sglang-plugin-FL documentation →](https://docs.flagos.io/projects/sglang-plugin-FL/en/v2.3/)

### Torch-FL v2.10.1

Torch-FL advances to v2.10.1 with expanded backend and operator coverage.

[Torch-FL documentation →](https://docs.flagos.io/projects/torch-FL/en/v2.3/)

### Training stack

Megatron-LM-FL advances to v0.4.0 and TransformerEngine-FL to v0.4.0. FlagScale advances to v2.2.0.

[Megatron-LM-FL documentation →](https://docs.flagos.io/projects/Megatron-LM-FL/en/v2.3/) · [TransformerEngine-FL documentation →](https://docs.flagos.io/projects/TransformerEngine-FL/en/v2.3/) · [FlagScale documentation →](https://docs.flagos.io/projects/FlagScale/en/v2.3/)

## Day 0 models and deployment resources

FlagOS 2.3 delivers Day 0 adaptation — available the day a model is open-sourced — across 31 models and 9 or more hardware platforms. Supported models span MiniCPM, MiniMax, Qwen, GLM, Hunyuan, DeepSeek, Xingchen, and other families; see [Model Support](model_support.md) for the full list.

A key milestone in this release: when GLM-5.4 was open-sourced, FlagOS completed same-day adaptation across 9 chip platforms and shipped a Token Factory edition targeting Ascend 910C for high-concurrency long-context inference. A partner deployed GLM-5.4 inference on Ascend 910C supernodes the same day, achieving over 43 tokens/s on a single 256K-context request and over 280 tokens/s across 8 concurrent requests.

FlagRelease provides model images, model cards, and deployment configurations through public release channels. Platform coverage varies by model; check the relevant channel before use.
