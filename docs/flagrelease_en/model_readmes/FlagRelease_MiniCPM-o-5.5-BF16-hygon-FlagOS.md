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
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Hygon-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 78                                   |
| FDB-V3-Full（工具选择F1） | 84.1                           | 85.1                                 |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | Hygon DCU BW1101, 144 GiB per card (147440 MiB reported by PyTorch); 8 cards per host; single-card service |
| Docker Version | 24.0.0 |
| Operating System | Ubuntu 24.04.2 LTS (kernel 6.8.0-87-generic), x86_64 |
| Driver | 6.3.22-v1.2.0 |
| SDK | DTK 26.04 (`dtk2604`) |
| Inference runtime | Python 3.10.12, PyTorch 2.9.0+das.opt1.dtk2604.20260206.g275d08c2, SGLang 1.0.0, sglang_fl 0.1.0, FlagGems 4.2.1rc0, FlagTree none |

### Download FlagOS Image

Run the following commands on the host. For first-time access, sign in to the registry with an account that has pull permission.

```bash
IMAGE=harbor.baai.ac.cn/flagrelease-public/minicpm-o5.5-hygon001-gemsnone-tree0.7.0-cxnone-pluginnone-gemsvllmnone-vllm0.25.1-sglang0.0.0-sglangflnone-gemssglang0.1.0-lightx2vnone-lightx2vflnone-cp310-pt211-dtknone-x64-6.4.0-v1.7.0c:202612291740
docker pull "$IMAGE"
```

Record the image ID printed by `docker image inspect` as the image identity for this deployment.

### Start the Container

```bash
IMAGE=harbor.baai.ac.cn/flagrelease-public/minicpm-o5.5-hygon001-gemsnone-tree0.7.0-cxnone-pluginnone-gemsvllmnone-vllm0.25.1-sglang0.0.0-sglangflnone-gemssglang0.1.0-lightx2vnone-lightx2vflnone-cp310-pt211-dtknone-x64-6.4.0-v1.7.0c:202612291740

docker run -itd \
  --name minicpm-o-5.5-hygon \
  --network host --ipc host --pid host \
  --shm-size 128g \
  --security-opt seccomp=unconfined --security-opt label=disable \
  --ulimit memlock=-1 --ulimit stack=-1 \
  --device /dev/kfd:/dev/kfd \
  --device /dev/mkfd:/dev/mkfd \
  --device /dev/dri/renderD135:/dev/dri/renderD135 \
  -v /etc/hfm:/etc/hfm:ro \
  -v /data:/data \
  -v /public-flash:/public-flash \
  -v /public-mixed:/public-mixed \
  -v /opt/hyhal:/opt/hyhal:ro \
  -e CUDA_VISIBLE_DEVICES=0 \
  -e HIP_VISIBLE_DEVICES=0 \
  -e GEMS_VENDOR=hygon \
  -e HF_HUB_OFFLINE=1 \
  -e TRANSFORMERS_OFFLINE=1 \
  "$IMAGE"

docker exec -it minicpm-o-5.5-hygon /bin/bash
```

### Download Open-source Model Weights

Skip this step if `/data/models/MiniCPM-o-5_5` already contains the full checkpoint. Otherwise run **inside the container** and replace `OWNER/REPO` with the ModelScope repository ID for MiniCPM-o-5.5:

```bash
modelscope download FlagRelease/MiniCPM-o-5.5-BF16-hygon-FlagOS --local_dir /data/models/MiniCPM-o-5_5
```

Verify the checkpoint:

```bash
test "$(python3 -c 'import json; print(json.load(open("/data/models/MiniCPM-o-5_5/config.json"))["version"])')" = "5.5"
```

### Start the Inference Server

Inside the single-card container:

```bash
export PATH=/opt/minicpm-o5.5/venv/bin:$PATH
export TORCH_DEVICE_BACKEND_AUTOLOAD=0
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 TOKENIZERS_PARALLELISM=false PYTHONHASHSEED=41
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1
export SGLANG_FL_DISPATCH_LOG=/tmp/minicpm-o5.5-dispatch.log
unset SGLANG_EXTERNAL_MODEL_PACKAGE SGLANG_PLATFORM SGLANG_PLUGINS

nohup /opt/minicpm-o5.5/venv/bin/sglang serve \
  --model-type fl-duplex \
  --model-path /data/models/MiniCPM-o-5_5 \
  --host 127.0.0.1 --port 8145 \
  --attention-backend triton \
  --report /tmp/minicpm-o5.5-ready.json \
  --graph --greedy --seed 41 \
  --max-sessions 4 --codec-burst 2 --playout-reserve-ms 40 \
  > /tmp/minicpm-o5.5-duplex.log 2>&1 < /dev/null &
```

The service is ready when `/tmp/minicpm-o5.5-ready.json` exists and reports `native_full_duplex=true`, `checkpoint_version="5.5"`, `input_isolation.shared_allocations=0`, both Thinker/Talker graph capture enabled, and `synthesis_graphs.shapes=133`. The server has no HTTP `/health`; use the WebSocket handshake below or inspect the ready JSON. The example binds `127.0.0.1:8145`; use an SSH tunnel (`ssh -N -L 8145:127.0.0.1:8145 <host>`) for remote clients, or bind a reachable address intentionally.

Stop the container when finished:

```bash
docker stop --time 45 minicpm-o-5.5-hygon
```

## Service Invocation

### Invocation Script (Full-Duplex Audio)

Send one second of silent PCM16 audio in 20 ms frames (320 samples/frame, 640 bytes/frame). A successful session returns `session.ready` followed by `session.done`; silence may produce zero output samples.

```bash
docker exec -i minicpm-o-5.5-hygon /opt/minicpm-o5.5/venv/bin/python -B - <<'PY'
import asyncio
import json
import struct
import websockets

async def check_duplex():
    async with websockets.connect("ws://127.0.0.1:8145/v1/duplex") as ws:
        await ws.send(json.dumps({"type": "session.start", "protocol": "fl-duplex/1"}))
        ready = json.loads(await ws.recv())
        assert ready["type"] == "session.ready" and ready["input_hz"] == 16000, ready
        print(ready["type"], ready["input_hz"], ready["output_hz"])
        for offset in range(0, 16000, 320):
            await ws.send(struct.pack("!Q", offset) + bytes(640))
            await asyncio.sleep(0.02)
        await ws.send(json.dumps({"type": "input.end", "samples": 16000}))
        async for message in ws:
            if isinstance(message, bytes):
                continue
            event = json.loads(message)
            if event["type"] == "session.error":
                raise RuntimeError(event)
            if event["type"] == "session.done":
                assert event["samples"] == 16000 and not event["unapplied"], event
                print("session.done", event)
                return
        raise RuntimeError("Connection closed before session.done")

asyncio.run(asyncio.wait_for(check_duplex(), timeout=120))
PY
```

For full-duplex audio/video sessions, use `input_mode=omni` and send one RGB frame per second unit before the 20 ms audio frames; the session protocol, frame formats and tool messages are documented in `references/GUIDE.md`.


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
