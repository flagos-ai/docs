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
- Released **FlagOS-T-Head** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-T-Head-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 78                                   |
| FDB-V3-Full（工具选择F1） | 84.1                           | Evaluating                           |
# User Guide

## Environment Setup
### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | PPU-ZW810E 96 GB ×1 per service |
| Inference Framework | SGLang 1.0.0 (commit `168f85b3a1d85935da845cef2dd7fdd777329db1`) |
| Data Format | BF16 |
| FlagOS Components | sglang-plugin-FL PR #271 (`eefc940a`) + PPU patch / FlagGems `8ea59255` / Triton 3.6.0 |
| Python / torch | Python 3.12.3 / torch 2.11.0 (CUDA API 13.0) |
| Transformers / tokenizers | 5.19.0 / 0.23.2 |
| Driver | PPU-SMI 1.22, Driver `2.1.1-rbd225061717HGGC` |
| Weights | MiniCPM-o 5.5 final weights, 16 safetensors shards, ~69 GB |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-o-5.5-zhenwu-20261230
```

### Prepare Model Weights
Place the MiniCPM-o 5.5 final weights (16 shards, `config.json` `version=5.5`, tokenizer and
`assets/` including `omni_duplex1.mp4` / `highway.png`) at `/data/models/MiniCPM-o-5`; mount it read-only
at `/models/MiniCPM-o-5`.

```bash
modelscope download FlagRelease/MiniCPm-o-5.5-zhenwu-FlagOS

ls /data/models/MiniCPM-o-5 | head
# assets  config.json  generation_config.json  tokenizer.json  model-00001-of-00016.safetensors ...
```

### Start the Container
Full-duplex service container (one PPU): `fl-duplex` requires exactly one device node (`/dev/alixpu_ppuN`) per container.
```bash
mkdir -p /data/minicpmo5/run
docker run -dit --name minicpm-o-5.5-zhenwu \
  --network host --shm-size 64g \
  --device=/dev/alixpu --device=/dev/alixpu_ctl --device=/dev/alixpu_ppu0 \
  -v /data/models/MiniCPM-o-5:/models/MiniCPM-o-5:ro \
  -v /data/minicpmo5/run:/work/run \
  --entrypoint sleep \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-o-5.5-zhenwu-20261230 infinity
```

### Start the Inference Server
**1) Full-duplex FL service (port 8145)**
```bash
docker exec -d minicpm-o-5.5-zhenwu bash -lc \
  '/work/scripts/start_server.sh > /work/run/serve.log 2>&1'
```
Equivalent command:
```bash
sglang serve --model-type fl-duplex --model-path /models/MiniCPM-o-5 \
  --host 127.0.0.1 --port 8145 --attention-backend triton \
  --max-sessions 1 --graph --greedy --seed 41 --report /work/run/ready.json
```
Wait for `/work/run/ready.json` (first start performs vendor GEMM cache compilation; ~5 min cold, later
~30 s). Expected: `native_full_duplex=true`, `checkpoint_version="5.5"`, `protocol="fl-duplex/1"`,
`path="/v1/duplex"`, `runtime.plugin_active=true`, `runtime.external_omni_loaded=false`.

**2) Fast OpenAI service (port 18002, use another free PPU)**
```bash
docker run -dit --name minicpm-o-5.5-zhenwu-chat \
  --network host --shm-size 64g \
  --device=/dev/alixpu --device=/dev/alixpu_ctl --device=/dev/alixpu_ppu1 \
  -v /data/models/MiniCPM-o-5:/models/MiniCPM-o-5:ro \
  -v /data/minicpmo5/run:/work/run \
  --entrypoint sleep \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-o-5.5-zhenwu-20261230 infinity

docker exec -d minicpm-o-5.5-zhenwu-chat bash -lc \
  'cd /opt/minicpmo5/chat && env -u PYTHONPATH PPU_SDK=/usr/local/PPU_SDK \
   HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 TOKENIZERS_PARALLELISM=false OMP_NUM_THREADS=1 \
   O5_MAX_NEW_TOKENS_CAP=16384 PORT=18002 \
   /work/venv/bin/python3 /opt/minicpmo5/chat/sglang_chat_server.py \
   > /work/run/sglang_chat.log 2>&1'
```
Health/model endpoint: `curl -s http://127.0.0.1:18002/health` → `{"status": "ok"}`;
`curl -s http://127.0.0.1:18002/v1/models` → id `MiniCPM-o5-1222`.

### Verification

```bash
# Full-duplex readiness
docker exec minicpm-o-5.5-zhenwu python3 -m json.tool /work/run/ready.json | head -40

# Single-session full-duplex regression (uses bundled omni_duplex1.mp4)
docker exec minicpm-o-5.5-zhenwu bash -lc \
  'cd /work/src/sglang-plugin-FL && source /work/scripts/env.sh &&
   export FL_DUPLEX_PORT=8145 OPENBLAS_NUM_THREADS=1 &&
   /work/venv/bin/python examples/duplex/unified.py av \
     --input $MODEL/assets/omni_duplex1.mp4 --output /work/run/av_check'
# expected: passed_transport=true, 36 units, 0 misses (warm), first speech ~6.8 s
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:18002/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniCPM-o5-1222",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```
Expected answer contains `北京`.

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/models/MiniCPM-o-5/assets/highway.png")

curl http://localhost:18002/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "MiniCPM-o5-1222",
  "messages": [
    {
      "role": "user",
      "content": [
        {"type": "text", "text": "请描述这张图片中的内容。"},
        {"type": "image_url", "image_url": {"url": "data:image/png;base64,${IMAGE_BASE64}"}}
      ]
    }
  ],
  "max_tokens": 256,
  "temperature": 0
}
EOF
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
