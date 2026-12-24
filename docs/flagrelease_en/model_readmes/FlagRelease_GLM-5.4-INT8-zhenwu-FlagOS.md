---
license: apache-2.0
language:
- zh
- en
---

# Introduction
The FlagOS Community of Zhongzhi has completed Day 0 cross-chip adaptation for the open-source version of Zhipu GLM-5.4. Built on FlagOS’s unified and open multi-chip AI system software stack, it provides basic optimized images covering nine chip platforms, as well as Token Factory editions for Hygon, Moore Threads and Huawei Ascend, offering diverse options for model development and validation, enterprise private deployment and large-scale inference services. This Day 0 adaptation officially rolls out the FlagOS-based GLM-5.4 Ascend Token Factory edition. Qingmao Intelligence, a vendor focusing on the large-scale commercial operation of domestic computing power and model inference, has taken the lead in finishing the adaptation and deployment of this version and immediately launched the Token Factory based on Ascend 910C supernodes.

GLM-5.4 is Zhipu’s flagship model and its first to adopt the Loop Transformer recurrent architecture. It runs two rounds of recurrent computation on the middle 28 layers of the network to extend the model’s effective computational depth without raising its parameter count. According to Zhipu’s official introduction, GLM-5.4 reaches the intelligence capability of a 2–3T-scale model with a parameter size of 750B. Benefiting from the synergistic enhancement of code generation and visual understanding capabilities, GLM-5.4 further expands the application boundary of generalized coding. It can write code and call professional tools to accomplish sophisticated tasks including video creation, game development, 3D modeling and mechanical design. In Zhipu’s real-scenario coding practical benchmark of 200 cases, GLM-5.4 achieved outstanding results in visual programming, visual recreation and long-horizon tasks.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-T-Head** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results

## Benchmark Result

| Metrics | GLM-5.4-1119-W8A8 @ zhenwu (PPU 810E) |
|---|---|
| GPQA Diamond (FlagEval, 198) | **86.87%** (172/198)，0 拒答 |
| MMBench (FlagEval, 1000) | **90.80%** (1000/1000)，0 拒答 |
| MMStar (FlagEval, 1500) | **80.33%** (1500/1500)，0 拒答 |
| MATH-500 (evalscope, 499/500) | **95.99%** (479/499) |

- **MATH-500 分项**：L1 100.00% (43/43)、L2 97.78% (88/90)、L3 97.14% (102/105)、L4 92.97% (119/128)、L5 95.49% (127/133)；0 报错、0 `max_tokens` 截断。
- **GPQA / 多模态**为 FlagEval 平台 strict 口径，生成参数 `temperature=1.0`、`top_p=0.95`、`max_model_len=32768`。

### Performance (4k/1k, mc64, FULL_DECODE_ONLY)

| 配置 | max_model_len | max_num_seqs | gpu_util | TTFT mean | TPOT mean | output tok/s | total tok/s |
|---|---|---|---|---|---|---|---|
| 4k/1k | 34816 | 64 | 0.92 | 134.3 s | 285.7 ms | 151.80 | 773.58 |
| 16k/1k | 34816 | 12 | 0.78 | 759.4 s | 250.3 ms | 39.19 | 681.32 |
| 32k/1k | 34816 | 6 | 0.78 | 1754.5 s | 268.4 ms | 17.95 | 606.19 |

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | 真武 PPU-ZW810E 96 GB ×16（`ppu-166`，单机） |
| Host OS | Linux x86_64 |
| PyTorch | `2.10.0` |
| Python | `3.12` |
| vLLM | `0.32.0` |
| vllm-plugin-FL | `0.5.0-dev @ 154bded` + `patches/glm5.4-ppu-full.patch`（分支 `1b989a5`） |
| FlagGems | `5.5.0.dev0+g317b76320` |
| FlagGems-vllm | main `04e22c416` |
| FlagTree | `0.7.0+ppu3.6` |
| Transformers | `5.19.0` |
| Weights | `/mnt/cpfs/flagos/models/GLM-5-1119-Provider-W8A8-20261128` |

## Operation Steps

### Download FlagOS Image

基础镜像：

```bash
docker pull harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci

```

镜像内 vllm-plugin-FL 适配分支：`flagos-day0/vllm-plugin-FL @ day0-glm5.4-1119-w8a8-zhenwu`（`1b989a5`，基线 `0.5.0-dev @ 154bded`）；如需从基线应用 patch：

```bash
cd /workspace/vllm-plugin-FL
git apply /auto-day0/models/zhenwu/glm5.4-1119-w8a8/patches/glm5.4-ppu-full.patch
```

### Prepare Model Weights
```bash
modelscope download --model FlagRelease/GLM-5.4-INT8-zhenwu-FlagOS
```
将 `GLM-5-1119-Provider-W8A8-20261128`（142 分片 / 706 GB）挂载到 `/mnt/cpfs/flagos/models/GLM-5-1119-Provider-W8A8-20261128`（或修改启动脚本中的权重路径）。

### Start the Container

16 卡单机容器（如 `glm54-1119-zhenwu`），挂载权重目录与启动脚本目录 `/auto-day0` 后进入容器：

```bash
docker exec -it glm54-1119-zhenwu /bin/bash
```

### Start the Inference Server

```bash
# 1) 清理残留并确认 16 卡空闲
docker exec glm54-1119-zhenwu bash /data/glm54-work/kill_gpu.sh

# 2) 起服务（容器内，文本 / 多模态共用；文本设 TEXT_ONLY=1）
SERVE_HOST=0.0.0.0 MAX_MODEL_LEN=32768 MAX_NUM_SEQS=6 \
MAX_BATCHED_TOKENS=8192 GPU_UTIL=0.78 VLLM_FL_GLM54_TEXT_ONLY=1 \
VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 \
  bash models/zhenwu/glm5.4-1119-w8a8/launch_graph_full.sh
```

关键参数/环境（`launch_graph_full.sh` 已内置）：
- `--tensor-parallel-size 16 --pipeline-parallel-size 1 --distributed-executor-backend ray`
- `--compilation-config '{"cudagraph_mode":"FULL_DECODE_ONLY","custom_ops":["all"],"splitting_ops":[...] }'`
- `--block-size 64 --no-enable-prefix-caching --disable-custom-all-reduce`
- `VLLM_FL_GLM54_DENSE_INDEX=0`（默认稀疏 DSA）；`VLLM_FL_GLM54_TEXT_ONLY=1/0`（文本/多模态）
- `VLLM_FL_FLAGOS_BLACKLIST_APPEND` 含 `w8a8_dynamic_per_token_linear,amax,cos,sin,...`
- 多模态首请求需 `VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=3600` 以上

服务自检：

```bash
curl -fsS http://127.0.0.1:8000/health
curl -fsS http://127.0.0.1:8000/v1/models
```

## Service Invocation

### Invocation Script (Text)

```bash
curl http://127.0.0.1:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"glm54","messages":[{"role":"user","content":"中国的首都是哪个城市？只回答城市名。"}],"max_tokens":64,"temperature":0}'
```

预期返回含 `北京`（thinking 内容可能位于 `</think>` 之前）。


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
The model weights are derived from ZhipuAI/GLM-5.4 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
