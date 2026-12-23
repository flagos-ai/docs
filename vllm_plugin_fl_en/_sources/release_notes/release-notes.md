# Release Notes

This section includes the vllm-plugin-FL release information.

## v0.5.0 (unreleased; `0.5.0-dev` branch, vLLM 0.32.0)

vllm-plugin-FL v0.5.0 targets [vllm v0.32.0](https://github.com/vllm-project/vllm/tree/v0.32.0) and is the planned main release of FlagOS 2.3. It is developed on the [`0.5.0-dev`](https://github.com/flagos-ai/vllm-plugin-FL/tree/0.5.0-dev) branch and has **not yet been tagged as a release**; `main` continues to target vLLM 0.24.0 (v0.3.0). v0.5.0 follows `0.4.0-dev`, which targets vLLM 0.28.0 and is also an unreleased development branch not covered by this documentation set.

- **Added Features**

  - Support for vLLM 0.32.0 on twelve platforms: NVIDIA, Ascend 910C, MetaX C550, T-Head PPU ZW810E, Iluvatar CoreX BI-V150, Enflame S60, Moore Threads MUSA S5000, Hygon BW1000, Kunlunxin P800, AMD Radeon PRO W7900D (gfx1100), Sunrise PTPU, and Tsingmicro TX8110 / TXDA 81 in eager mode. Each platform has a deployment guide that pins its image, driver, PyTorch, FlagTree, FlagGems, FlagCX and vLLM package; see [Platform deployment guides for vLLM 0.32](../getting_started/platform-deployment-vllm-0.32.md).
  - Operator profiling tools: one profiling run exports the operator and kernel inventory executed by a served model, the input shape and dtype of each kernel, call counts, and kernel time, and can compare the result against a native vLLM baseline. See [Operator profiling](../getting_started/operator-profiling.md).
  - DeepSeek-V4-Flash support with ModelSlim W8A8 weights on Ascend TP8.
  - Optional FlagCX `0.14.1` device collectives for tensor parallelism, including an Ascend wheel layout and the stream handling used for graph capture.

- **Changed**

  - vLLM 0.32.0 becomes the primary release target; component versions are now pinned per platform image instead of being shared across the whole line.
  - NVIDIA deployments use the full official vLLM 0.32 CUDA distribution, including its native extensions, and do not build `vllm_fl._C`.
  - ARM64 CPU inference is not documented on the vLLM 0.32.0 line and remains on vLLM 0.24.0.

```{note}
In the same FlagOS 2.3 cycle, the vLLM 0.24.0 line completes vendor adaptation for
Ascend, Kunlunxin, Enflame, Tsingmicro and Horizon, while Moore Threads, T-Head,
Hygon, MetaX and Iluvatar stay on the 2.2 baseline (FEP 0140). See
[Requirements](../getting_started/requirements.md) for the hardware that the
repository documents on each line.
```

## v0.3.0


vllm-plugin-FL v0.3.0 requires [vllm v0.24.0](https://github.com/vllm-project/vllm/tree/v0.24.0).


- **Added Features**

  - Support for vLLM 0.24.0, including the official vLLM 0.24 CUDA stable-ABI wheels; the FlagCX connector now covers vLLM 0.20-0.24.
  - Vendor backends upgraded to vLLM 0.24.0: MetaX C550, Moore Threads MUSA (MTT S5000), Iluvatar BI-V150, T-Head (PPU) attention backend and empty mode, Sunrise attention backend, Tsingmicro TXDA, and the Hygon workflow.
  - Quantization inference: W8A8 adapted to vLLM 0.24, plus Arm CPU support for Qwen packed W4A8 and GDN.
  - Qwen3.5 text-only runtime compatibility on vLLM 0.24.

## v0.2.2


vllm-plugin-FL v0.2.2 requires [vllm v0.20.2](https://github.com/vllm-project/vllm/tree/v0.20.2). Supported platforms: NVIDIA, Hygon DCU.

- **Added Features**

  - Qwen3.6-35B-A3B model support with text and image inference/serving
  - Qwen3.6-27B model support with text and image inference/serving
  - Hygon DCU platform support with DTK container-based deployment
  - Serving-based test workflow (vllm serve + OpenAI client) for multimodal models

- **Improved Features**

  - Extended NVIDIA platform test matrix with Qwen3.6 model coverage
  - Updated vLLM compatibility to v0.20.x

## v0.1.0

vllm-plugin-FL v0.1.0 requires [vllm v0.13.0](https://github.com/vllm-project/vllm/tree/v0.13.0). Supported platforms: NVIDIA, Ascend, T-Head, MetaX, Iluvatar.

- **Added Features**

  - Initial release of vllm-plugin-FL as a vLLM inference/serving framework plugin
  - Unified multi-chip backend support via FlagGems and FlagCX integration
  - Flexible operator dispatch system with FlagGems, vendor-specific, and PyTorch reference backends
  - End-to-end verified support for Qwen3.5-397B-A17B, Qwen3-Next-80B-A3B, Qwen3-4B, MiniCPM-o 4.5, GLM-5, Qwen3.5-35B-A3B, and BAAI/bge-m3 models
  - Hardware support for NVIDIA, Ascend, T-Head, MetaX, and Iluvatar chips
  - Platform-specific configuration files (ascend.yaml, cuda.yaml) for auto-detected defaults
  - Environment variable-based configuration for backend selection, vendor filtering, and operator control
  - YAML configuration file support for complete dispatch policy override
  - Multi-process safe operator registry with thread-safe cache operations

- **Improved Features**

  - Optimized dispatch flow with caching for resolved operators
  - Fallback mechanism from preferred backend to available alternatives on failure
  - Per-operator backend selection order configuration
  - Whitelist and blacklist support for FlagGems and OOT operators
  - Debug logging mode for dispatch system troubleshooting
