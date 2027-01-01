---
license: apache-2.0
pipeline_tag: text-generation
base_model:
  - Qwen/Qwen4-35B-A3B
base_model_relation: quantized
tags:
  - flagmega
  - flagtree
  - qwen4
  - qwen4_moe
  - quantized
  - moe
---

# Qwen4-35B-A3B (FlagMega)

Precompiled hardware-specific [FlagMega](https://github.com/flagos-ai/FlagMega) artifacts for **Qwen4-35B-A3B**, organized in branch-per-variant layout (`flagmega.hub-index/v1`).

Start an Ollama-, OpenAI-, and Anthropic-compatible local server with automatic hardware detection:

```bash
flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega
```

Or connect Claude Code directly to the local server:

```bash
ANTHROPIC_BASE_URL=http://127.0.0.1:11434 \
ANTHROPIC_API_KEY=local \
ANTHROPIC_MODEL=FlagRelease/Qwen4-35B-A3B-FlagMega \
claude
```

### Available Hardware Variants

| Hardware (`--hardware`) | Target | Quantization | Backend | Branch | Serve Command |
| --- | --- | --- | --- | --- | --- |
| `nvidia-rtx5060ti` | `nvidia-sm120` | `nvfp4` | `triton` | [`nvidia-rtx5060ti-nvfp4`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/nvidia-rtx5060ti-nvfp4) | `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:nvfp4` |
| `amd-ryzen-ai-max-395` | `amd-gfx1151` | `int4-gs32` | `cpp` | [`amd-ryzen-ai-max-395-int4-gs32`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/amd-ryzen-ai-max-395-int4-gs32) | `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:int4-gs32` |
| `spacemit-k3` | `spacemit-k3` | `q4_k_m` | `cpp` | [`spacemit-k3-q4-k-m`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/spacemit-k3-q4-k-m) | `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:q4_k_m` |
| `iluvatar-mr100` | `iluvatar-mr100` | `w4a16` | `triton` | [`iluvatar-mr100-w4a16`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/iluvatar-mr100-w4a16) | `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:w4a16` |
| `qualcomm-x2-elite-extreme` | `hexagon-v81` | `q4_k_m` | `hexagon-ggml` | [`qualcomm-x2-elite-extreme-q4-k-m`](https://huggingface.co/FlagRelease/Qwen4-35B-A3B-FlagMega/tree/qualcomm-x2-elite-extreme-q4-k-m) | `flagmega serve FlagRelease/Qwen4-35B-A3B-FlagMega:q4_k_m` |

### Source models

- Base model: https://huggingface.co/Qwen/Qwen4-35B-A3B
- `Q4_K_M` GGUF (`spacemit-k3`, `qualcomm-x2-elite-extreme`): https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF
- `NVFP4` (`nvidia-rtx5060ti`): https://huggingface.co/RadixArk/Qwen4-35B-A3B-NVFP4
- `INT4-gs32` (`amd-ryzen-ai-max-395`): https://huggingface.co/amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32
- Compiler & serving runtime: https://github.com/flagos-ai/FlagMega

### Notes

- **Architecture**: 35B MoE (3B active, 40 layers = 30 GDN linear attention + 10 QSA sparse attention, 256 routed + 1 shared expert per layer, 4-stream hyper-connections, and 20B per-layer n-gram embedding / PLE table). Current FlagMega artifacts serve the text language backbone with structured thinking and tool calling (without vision encoder / MTP enabled by default).
- **SpacemiT K3 (`spacemit-k3-q4-k-m`)**: Dual-bucket (`decode [1, 1]` + `prefill [2, 512]`) 64K-context native C++/FTT build with 4 KiB-aligned `assets/rdata.bin` (`~21.85 GB`), NVMe SSD host staging for the `IQ4_NL` PLE table and `Q8_0` token embedding, and default-on FP16 GDN state. Runs out of the box on a 32 GiB SpacemiT K3 board with zero extra flags or environment variables. See [`examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m).
- **NVIDIA GeForce RTX 5060 Ti 16 GB (`nvidia-rtx5060ti-nvfp4`)**: Unified tri-bucket (`small_t [1, 16]`, `prefill_short [17, 2048]`, `prefill [2049, 16384]`) pure Triton-TLE build with 662 precompiled direct-launch cubins (Triton-free serving), DFlash2 speculative verification support, and up to 256K INT8-g64 elastic-VMM paged KV context on 16 GB VRAM. See [`examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4).
- **AMD Ryzen AI Max+ 395 (`amd-ryzen-ai-max-395-int4-gs32`)**: 4-bucket (`s1`, `s256`, `s1024`, `s4096`) pure C++ HIP (`amd-gfx1151`) build with `Q4_0X8` packing and automatic GPU-resident Engram on 64+ GiB HIP devices. See [`examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32).
- **Iluvatar MR100 (`iluvatar-mr100-w4a16`)**: 368 precompiled CoreX cubins (CoreX 5.0, no Triton JIT) using the default W4A16 path; allow ~65 GB disk space and host RAM for the 41 GB embedding table plus runtime overhead (`export FLAGMEGA_QKV_PIPELINE=0 FLAGMEGA_QWEN4_MAX_CONTEXT=5120`). See [`examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16).
- **Qualcomm Snapdragon X2 Elite Extreme (`qualcomm-x2-elite-extreme-q4-k-m`)**: Targets Windows 11 ARM64 with the Hexagon v81 NPU (`llama.cpp` + `ggml-flagos` backend), includes the `Q4_K_M` GGUF, supports a 2,048-token context, and uses a test-signed NPU library for development machines. See [`examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m).
- **ModelScope mirror**: https://modelscope.cn/models/FlagRelease/Qwen4-35B-A3B-FlagMega

> [!IMPORTANT]
> Precompiled and published with [FlagMega](https://github.com/flagos-ai/FlagMega) (`flagmega publish`). Only runtime-required files are published per hardware branch; unreferenced raw checkpoint weights are stripped.
