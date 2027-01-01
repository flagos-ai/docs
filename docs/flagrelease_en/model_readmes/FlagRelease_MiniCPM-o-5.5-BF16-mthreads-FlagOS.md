---
license: apache-2.0
language:
- zh
- en
---

# Introduction
MiniCPM-o 5.5, an omni-modal agent model open-sourced by ModelBest, natively supports full-duplex audio-visual interaction. On release day, the FlagOS community completed adaptation for 11 chips from vendors including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Kunlunxin, Hygon, Iluvatar CoreX, Apple, and AMD, with download links available on ModelScope and Hugging Face. In benchmarks, running four full-duplex voice sessions simultaneously on a single NVIDIA H100 reduced FlagOS’s audio-unit processing latency P95 by 46% compared with the native implementation.

At the framework level, FlagOS delivers a Skydive-like real-time multimodal interaction experience, supporting synchronized continuous video and audio input, bidirectional voice interaction, and real-time tool calling. The model can continuously receive visual context during a conversation, accepting up to 60 video frames per one-second audio unit, which enables reasoning for real-time visual assistants and interactive agents. Building on these capabilities, FlagOS has open-sourced FlagDive, a desktop agent based on MiniCPM-o 5.5.

MiniCPM-o 5.5 uses a Mixture-of-Experts (MoE) architecture with 35 billion total parameters and approximately 3 billion activated per inference. It supports full-duplex audio-visual interaction, detects user interruptions and visual changes in real time, and allows users to revise instructions at any point while tools are running. Its OmniAgent-Flow mechanism prioritizes speech generation and uses the remaining time for reasoning and tool calling. ModelBest’s evaluation results show scores of 76.6 on Omni-StreamingEval, an average of 86.4 across the four speech tasks in FDB v1.5, 60.0% Pass@1 on real-time tool calling, and 35.0 on OmniLiveAct.


### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Mthreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Mthreads-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 80.5                                 |
| FDB-V3-Full（工具选择F1） | 84.1                           | 87.2                                 |
# User Guide

## Environment Setup

| Item | Version |
|---|---|
| Operating System | Linux AMD64 |
| Accelerator | Moore Threads S5000 |
| Host driver | 5.2.0-server |
| Device SDK | MUSA 4.3.8 |
| Python | 3.10.12 |
| PyTorch | 2.9.0, torch_musa 2.9.0 |
| SGLang / Transformers | 1.0.0 / 5.19.0 |

## Operation Steps

### Download FlagOS Image

```bash
IMAGE="harbor.baai.ac.cn/flagrelease-public/flagrelease-mthreads-release-model_minicpm-o5.5-tree_none-gems_5.3.6.dev0.g8ea5925-cx_none-python_3.10.12-torch_musa-2.9.0-pcp_musa4.3.8-gpu_mthreads001-arc_amd64-driver_5.2.0-server:202612291900"
docker pull "$IMAGE"
```

### Obtain the Model Weights

Obtain the authorized `MiniCPM-o5-1222` checkpoint and tokenizer, with all audio/visual assets. Place them in `/data/MiniCPM-o5-1222`.
```bash
modelscope download FlagRelease/MiniCPm-o-5.5-mthreads-FlagOS
```
### Start the Container

```bash
export MODEL_DIR=/data/MiniCPM-o5-1222
export RUN_DIR=/data/minicpmo55-realtime/run-001
export GPU_ID=0
mkdir -m 700 -p "$RUN_DIR"
test -r "$MODEL_DIR/config.json" && test ! -e "$RUN_DIR/ready.json"
docker run -d --name minicpmo55-realtime --pull=never --runtime=mthreads \
  -e MTHREADS_VISIBLE_DEVICES="$GPU_ID" -e MUSA_VISIBLE_DEVICES="$GPU_ID" \
  -e FL_DUPLEX_HOST=0.0.0.0 -e FL_DUPLEX_PORT=8145 \
  --cap-drop ALL --security-opt no-new-privileges --security-opt seccomp=unconfined \
  --shm-size=4g -p 127.0.0.1:8145:8145 \
  -v "$MODEL_DIR:/model:ro" -v "$RUN_DIR:/out:rw" "$IMAGE"
```

### Start the Server

The container entrypoint starts the service.

```bash
docker logs -f minicpmo55-realtime
```

The service is ready when `$RUN_DIR/ready.json` is created. The endpoint is bound to localhost; use an authenticated TLS gateway for remote clients.

## Service Invocation
### Invocation Script

Connect to `ws://127.0.0.1:8145/v1/realtime?model=MiniCPM-o5-1222` using the OpenAI Realtime SDK. See the [client example](https://github.com/flagos-ai/sglang-plugin-FL/blob/77082c2515b0cb6bc813fea39876aa57a5909be8/examples/duplex/REALTIME.md).

```python
from openai import AsyncOpenAI

client = AsyncOpenAI(
    base_url="http://127.0.0.1:8145/v1",
    websocket_base_url="ws://127.0.0.1:8145/v1",
    api_key="local",
)
# Use client.realtime.connect(model="MiniCPM-o5-1222") in the linked example.
```

Stream 24 kHz PCM16 audio via `input_audio_buffer.append` and receive `response.output_audio.delta`.


### AnythingLLM Integration Guide

#### 1. Download & Install

- Visit the official site: https://anythingllm.com/
- Choose the appropriate version for your OS (Windows/macOS/Linux)
- Follow the installation wizard to complete the setup

#### 2. Configuration

- Launch AnythingLLM
- Open settings (bottom left, fourth tab)
- Configure core LLM parameters
- Click "Save Settings" to apply changes

#### 3. Model Interaction

- After model loading is complete:
- Click **"New Conversation"**
- Enter your question (e.g., "Explain the basics of quantum computing")
- Click the send button to get a response
# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator libraryimplemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutralkernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multipleAI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. Forupstream model users, it provides unified compilation capabilities across multiple backends; for downstream chip manufacturers, it offers examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to supportthe entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## **FlagEval Evaluation Framework**
 FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and tools to help researchers assess model and training algorithm performance. It features:
 - **Multi-dimensional Evaluation**: Supports 800+ modelevaluations across NLP, CV, Audio, and Multimodal fields,covering 20+ downstream tasks including language understanding and image-text generation.
 - **Industry-Grade Use Cases**: Has completed horizonta1 evaluations of mainstream large models, providing authoritative benchmarks for chip-model performance validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support
# License
The model weights are derived from OpenBMB/MiniCPM-o-5.5 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
