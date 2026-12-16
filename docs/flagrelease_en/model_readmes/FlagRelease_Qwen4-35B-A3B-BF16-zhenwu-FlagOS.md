---
license: apache-2.0
language:
- zh
- en
---

# Introduction

QweAlibaba’s open-source multimodal MoE model **Qwen4-35B-A3B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS’s unified multi-chip software stack, the community has released **11 deployment variants for 10 different chips**, catering to requirements ranging from 16-bit to 4-bit quantization. The BF16 variant supports chips from T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads and Iluvatar. Additional variants include the W4A16 build for Iluvatar MR100, the W8A8 build for AMD, and the W4A8 build for Mac ARM CPUs. The model packages are available via FlagRelease entries on both ModelScope and Hugging Face. This adaptation extends deployment coverage from data centers to personal endpoints, enabling industry partners to integrate the new model into their existing computing hardware and products.

Qwen4-35B-A3B is a natively multimodal MoE model open-sourced by Alibaba Qwen. It accepts text, image and video inputs, activates only 3B parameters per inference run, and natively supports a 1M-token context window. Built with a hybrid architecture combining linear attention and sparse attention, it delivers improved capabilities for long-horizon agent workflows and specialized task handling. According to official Qwen benchmark results, the model scores **61.8** on the software engineering benchmark DeepSWE v1.1 and **57.9** on the task automation benchmark AutomationBench-AA. Both scores outperform Qwen3.8-Flash-Next, and the model beats Qwen3.8-27B and Inkling2 Mini across most evaluated benchmarks. Released under the Apache 2.0 license with open weights, it is suitable for use cases such as long-document analysis, enterprise knowledge bases and edge deployment.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: results from the FlagOS software stack are
  compared against a native vLLM 0.32 reference on the same weights.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Zhenwu-FlagOS |
|---|---|---|
| Math_500     | 93.8                           | 91.8                                 |
| GPQA_Diamond | 84.85                          | 82.8                                 |
| Mmbench_en   | 93.2                           | 92.7                                 |
| MmStar       | 79.93                          | 79.13                                |
> Evaluated on 2026-12-01 with evalscope 1.11.1 against a graph-mode service, 32 concurrent.
> Generation parameters follow the weights' `generation_config.json`
> (`temperature=1.0, top_k=20, top_p=0.95, max_tokens=32000`), 0 errors.
> The Nvidia-Origin column is native vLLM 0.32 on the same weights, same prompts and template.

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | T-Head PPU-ZW810E **96 GB ×2** |
| Operating System | Alibaba Cloud Linux 3 (x86_64) |
| Driver | `2.1.1-rbd225` (`ppu-smi 1.28`) |
| PyTorch | `2.10.0` (vendor) |
| FlagTree | `0.7.0+ppu3.6` |
| vLLM | `0.32.0+empty` |
| vllm-plugin-FL | `0.5.0-dev`, `day0-qwen4-35b-a3b-zhenwu` @ `51c74544` |
| FlagGems | `5.5.0.dev0+g317b7632` |
| FlagGems-vllm | `d9d6306` |
| Weights storage | `/mnt/cpfs/flagos/models/Qwen4-35B-A3B-1118` (106 GB / 31 shards) |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:v0.32.0-thead-ci-qwen4-35b-a3b-zhenwu-20261204
# digest sha256:ce29eb50eb7ed94b4c030e1cceb6354dd28dfc1e33176fdd286965808742cbc2
```

Contents: base `vllm-plugin-fl:v0.32.0-thead-ci` + vllm-plugin-FL `51c74544` + QSA patch `0004`
+ FlagGems-vllm `d9d6306` (editable under `/workspace`); includes the Triton compile cache.

### Download Open-source Model Weights
Weights are distributed through FlagRelease shared storage (CPFS) and are already in place:

```bash
ls /mnt/cpfs/flagos/models/Qwen4-35B-A3B-1118 | wc -l
# 31 safetensors shards + config/tokenizer, 106 GB (105.84 GiB), BF16
```

### Start the Container
```bash
docker run -dit --name qwen4-35b-a3b-zhenwu \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=0,1 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/cpfs/flagos/models:/models-cpfs:ro \
  -v ${REPO_ROOT}:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:v0.32.0-thead-ci-qwen4-35b-a3b-zhenwu-20261204 \
  sleep infinity
docker exec -it qwen4-35b-a3b-zhenwu /bin/bash
```

### Start the Inference Server
```bash
docker exec qwen4-35b-a3b-zhenwu tmux new-session -d -s serve \
  "bash -lc 'export PATH=/opt/thead/venv/bin:\$PATH && \
   cd /auto-day0 && \
   source commands/load_config.sh zhenwu models/zhenwu/qwen4-35b-a3b/agent_model-data_zhenwu_qwen4-35b-a3b.yaml && \
   export ENFORCE_EAGER=0 && \
   export EXTRA_ARGS=\"--max-num-batched-tokens 8192 --sparse-indexer-topk-backend torch --chat-template /models-cpfs/Qwen4-35B-A3B-1118/tokenizer-compat/chat_template.jinja\" && \
   bash commands/serve.sh'"
```

Expanded core parameters:

```
vllm serve /models-cpfs/Qwen4-35B-A3B-1118 \
  --served-model-name qwen4-35b-a3b --port 8000 \
  --dtype bfloat16 --tensor-parallel-size 2 --trust-remote-code \
  --max-model-len 32768 --gpu-memory-utilization 0.9 \
  --max-num-batched-tokens 8192 \
  --sparse-indexer-topk-backend torch \
  --chat-template /models-cpfs/Qwen4-35B-A3B-1118/tokenizer-compat/chat_template.jinja
```

Environment variables (`agent/envs.yaml` → `vendors.zhenwu`):

```
VLLM_PLUGINS=fl
GEMS_VENDOR=thead
USE_FLAGGEMS=1
VLLM_FL_USE_FLAGGEMS_VLLM=1
VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_
VLLM_ENGINE_ITERATION_TIMEOUT_S=7200
VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
CUDA_VISIBLE_DEVICES=0,1
```

Expected startup: `Application startup complete` with **0 ERROR / 0 Traceback**
(per-rank weights 52.93 GiB).

> ⚠️ Keep `VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200`. With `--max-num-batched-tokens 8192`
> the default 300 s timeout can kill slow JIT/autotune steps.
> ⚠️ First startup is slow: kernel autotune plus CUDA-graph capture may take ~30 min;
> repeating `shm_broadcast` lines are compilation waits, not a deadlock.

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen4-35b-a3b",
    "messages": [{"role": "user", "content": "中国的首都是哪里？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

Expected: an answer containing `北京`.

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
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## FlagCX
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## FlagEval Evaluation Framework
FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and tools to help researchers assess model and training algorithm performance. It features:
- **Multi-dimensional Evaluation**: Supports 800+ model evaluations across NLP, CV, Audio, and Multimodal fields, covering 20+ downstream tasks including language understanding and image-text generation.
- **Industry-Grade Use Cases**: Has completed horizontal evaluations of mainstream large models, providing authoritative benchmarks for chip-model performance validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support

# License
The model weights are derived from Qwen/Qwen4-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
