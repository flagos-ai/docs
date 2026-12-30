# Edge AI — On-Device Inference with FlagOS

FlagOS supports running quantized large models directly on edge hardware — no discrete GPU or cloud connection required. Two routes cover the main hardware families, sharing the FlagGems operator ecosystem.

## What is edge inference

Edge inference means the model runs locally on the device rather than sending requests to a remote server. FlagOS supports this via two paths:

- A **C/C++ embedded path** (llama.cpp + ggml-fl) — no Python, minimal runtime, AOT-compiled kernels.
- A **Python service path** (vLLM + FlagGems + FlagTree-CPU) — standard HTTP API, JIT-compiled Triton kernels.

Both paths source their compute kernels from **FlagGems**. The difference is how those kernels are delivered: ahead-of-time compiled binaries for the embedded path, or JIT-compiled at first run for the service path.

## Route comparison

| | llama.cpp + ggml-fl | vLLM on Arm64 |
|---|---|---|
| **Runtime** | C/C++, no Python | Python, vLLM 0.24 CPU |
| **API** | llama.cpp CLI / server | OpenAI-compatible HTTP |
| **Kernel delivery** | AOT precompiled (FlagGems) | JIT via FlagTree-CPU + TLE Raw |
| **Quantization** | ggml Q4/Q8 | W8A8, W4A8-G128 |
| **Multimodal** | — | ✓ (MiniCPM-V validated) |
| **Verified hardware** | SpacemiT K3 (RISC-V), Iluvatar BI-V150 | CIX P1 (Cortex-A720), Apple Mac M5 |
| **Cold start** | Fast (prebuilt) | Slower first run (JIT cache) |

## How to choose

- **RISC-V device, or ggml-integrated accelerator** → [llama.cpp + ggml-fl](ggml-fl.md)
- **Arm64 device, need an HTTP service or multimodal input** → [vLLM on Arm64](vllm-arm64.md)
- **Arm64, single-process scripting, no service layer needed** → call FlagGems + FlagTree-CPU directly from Triton kernels; see the [FlagTree TLE-CPU guide](https://docs.flagos.io/projects/FlagTree/en/latest/).

```{toctree}
:maxdepth: 1
:hidden:

ggml-fl.md
vllm-arm64.md
```
