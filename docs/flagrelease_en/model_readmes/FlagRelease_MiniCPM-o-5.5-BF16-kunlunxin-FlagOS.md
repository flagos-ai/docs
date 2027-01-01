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
- Released **FlagOS-Kunlunxin** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Kunlunxin-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 78                                   |
| FDB-V3-Full（工具选择F1） | 84.1                           | Evaluating                           |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | P800 x2卡 |
| Docker Version | 24.0.7 |
| Operating System | Ubuntu 22.04.4 LTS |
| Driver | 5.19.0.0 |
| SDK | 5.19.0.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/minicpm-o-5.5-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612300823
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM-o-5.5-BF16-kunlunxin-FlagOS
```

### Start the Container
```bash
IMAGE='harbor.baai.ac.cn/flagrelease-public/minicpm-o-5.5-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612300823'
docker run -itd --name minicpmo55-duplex --init \
  --network bridge --shm-size 40g \
  --device /dev/xpu6 --device /dev/xpu7 --device /dev/xpuctrl \
  -p 127.0.0.1:8146:8146 \
  -v /data/models/MiniCPM-o-5:/weights:ro \
  --entrypoint /bin/bash "$IMAGE" -i
docker exec -it minicpmo55-duplex /bin/bash
```

### Start the Inference Server
```bash
docker exec -d minicpmo55-duplex /bin/bash -c '
set -eu
umask 077
exec >>/var/log/duplex.log 2>&1
exec 8>/run/minicpmo55-duplex.lock
flock -n 8
export CUDA_VISIBLE_DEVICES=0,1
export USE_FLAGGEMS=1 SGLANG_PLUGINS=sglang_fl SGLANG_FL_STRICT=1
export SGLANG_FL_DIST_BACKEND=flagcx FLAGCX_PATH=/opt/FlagCX
export HF_HUB_OFFLINE=1 PYTHONDONTWRITEBYTECODE=1
export FC377_INGRESS=1 FC377_REFILL=1 FC_STREAM100=5 FC_OPT=103
export FC_END=overlap FC_ORDER=parallel WS_HOST=0.0.0.0
bash /start-ws check
exec bash /start-ws serve
'
```

## Service Invocation
### Invocation Script (Text)
```bash
(
  set -eu
  key=$(openssl rand -base64 16)
  expected=$(printf '%s' "${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11" | openssl dgst -sha1 -binary | openssl base64 -A)
  rc=0
  headers=$(curl --noproxy '*' --http1.1 -s --max-time 3 -D - -o /dev/null \
    -H 'Connection: Upgrade' \
    -H 'Upgrade: websocket' \
    -H 'Sec-WebSocket-Version: 13' \
    -H "Sec-WebSocket-Key: $key" \
    http://127.0.0.1:8146/v1/duplex) || rc=$?
  printf '%s\n' "$headers"
  case "$rc" in 0|28) ;; *) exit "$rc" ;; esac
  printf '%s\n' "$headers" | grep -Eq '^HTTP/1\.1 101 '
  actual=$(printf '%s\n' "$headers" | tr -d '\r' | awk 'tolower($1)=="sec-websocket-accept:" {print $2}')
  test "$actual" = "$expected"
  echo 'WebSocket handshake OK'
)
```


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
