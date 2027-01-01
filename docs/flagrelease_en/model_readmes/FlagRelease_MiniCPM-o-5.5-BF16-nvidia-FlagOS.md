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
- Released **FlagOS-Nvidia** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Nvidia-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 81                                   |
| FDB-V3-Full（工具选择F1） | 84.1                           | 83.5                                 |

Single H100, BF16, SGLang 1.0.0, CUDA Graph enabled:

| Concurrent audio sessions | P95 audio-unit latency | Goodput (equivalent sessions/card) |
|---|---:|---:|
| 1 | 208.489 ms | 0.9516 |
| 2 | 211.501 ms | 1.9032 |
| 4 | 212.317 ms | 3.8065 |

Each level runs for 310 seconds with zero missing or late audio units. These are 5.5 audio measurements before the multi-frame extension. The updated runtime was tested on H100 with 1, 5 and 60 distinct source images per one-second audio unit, streaming audio and tool-result application. The image package passed CPU and protocol checks.

# User Guide

## Environment Setup

| Item | Version |
|---|---|
| Operating system | Linux AMD64 |
| Docker | 20.10.5 or compatible |
| Accelerator / SDK | NVIDIA H100 / CUDA 13.0.3 |
| PyTorch | 2.14.1+cu130 |

## Operation Steps

### Download FlagOS Image

```bash
IMAGE=harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_minicpm-o5.5-tree_none-gems_5.3.6.dev0.g8ea5925-cx_none-python_3.12.16-torch_cu130-2.14.1-pcp_13.0.3-gpu_nvidia004-arc_amd64-driver_580.126.20:202612292131
docker pull harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_minicpm-o5.5-tree_none-gems_5.3.6.dev0.g8ea5925-cx_none-python_3.12.16-torch_cu130-2.14.1-pcp_13.0.3-gpu_nvidia004-arc_amd64-driver_580.126.20:202612292131
```

### Model Weights
```bash
modelscope download FlagRelease/MiniCPM-o-5.5-BF16-nvidia-FlagOS
```
Use the complete MiniCPM-o 5.5 checkpoint (`config.json` version `5.5`), tokenizer, indexed model shards, reference audio and causal vocoder assets. Mount it read-only.

```bash
export MODEL_DIR=/data/MiniCPM-o5-1222
export RUN_DIR=/data/minicpmo55-realtime/run-001
export GPU_ID=0
mkdir -m 700 -p "$RUN_DIR"
```

### Start the Container

```bash
GPU_UUID=$(nvidia-smi -i "$GPU_ID" --query-gpu=uuid --format=csv,noheader)
DRIVER_MOUNTS=()
for file in libcuda.so.1 libnvidia-ml.so.1 libnvidia-ptxjitcompiler.so.1 libnvidia-nvvm.so.4 libnvidia-gpucomp.so.1; do
  path=$(readlink -f "/usr/lib/x86_64-linux-gnu/$file" || true)
  if test -f "$path"; then DRIVER_MOUNTS+=(-v "$path:/driver/$file:ro"); fi
done
docker run -d --name minicpmo55-realtime --runtime=runc --pull=never \
  --device="/dev/nvidia$GPU_ID" --device=/dev/nvidiactl \
  --device=/dev/nvidia-uvm --device=/dev/nvidia-uvm-tools \
  --cap-drop ALL --security-opt no-new-privileges --security-opt seccomp=unconfined \
  --shm-size=4g --cpus=24 --memory=160g \
  -e CUDA_VISIBLE_DEVICES="$GPU_UUID" -e NVIDIA_VISIBLE_DEVICES="$GPU_UUID" \
  -e NVIDIA_DRIVER_CAPABILITIES=compute,utility \
  -e LD_LIBRARY_PATH=/driver:/usr/local/cuda/lib64:/usr/local/nvidia/lib:/usr/local/nvidia/lib64 \
  -e FL_DUPLEX_SESSIONS=4 -e FL_DUPLEX_HOST=0.0.0.0 -e FL_DUPLEX_PORT=8145 \
  -p 127.0.0.1:8145:8145 -v "$MODEL_DIR:/model:ro" -v "$RUN_DIR:/out:rw" \
  "${DRIVER_MOUNTS[@]}" "$IMAGE"
```

The entrypoint starts the service. Wait for `$RUN_DIR/ready.json`. Use `FL_DUPLEX_SESSIONS=1` for a single session.

## Service Invocation

Connect to `ws://127.0.0.1:8145/v1/realtime?model=MiniCPM-o5-1222`.

```bash
docker cp minicpmo55-realtime:/opt/flagos-duplex/realtime_client.py ./realtime_client.py
python -m pip install 'openai>=2.8,<3' 'websockets>=15,<18' numpy scipy soundfile
python realtime_client.py question.wav reply.wav --model MiniCPM-o5-1222 --port 8145
```

For timed native audio and camera input, configure the existing Omni extension using 16 kHz input:

```json
{"type":"session.update","session":{"type":"realtime","sglang":{"interaction":"native","stack_frames":60},"audio":{"input":{"format":{"type":"audio/pcm","rate":16000}}}}}
```

After `session.updated`, send ordered JPEG/PNG images for the current one-second audio unit before it fills:

```json
{"type":"sglang.input_image.append","image":"<base64 JPEG or PNG>","sglang":{"t_ms":0}}
```

The default stack is one frame. The range is 1–60 source frames per audio unit. The first image is kept separately; remaining frames form a chronological collage. Audio and tool results use standard Realtime events.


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
