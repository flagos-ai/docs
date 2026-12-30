---
license: apache-2.0
language:
- zh
- en
---

# Introduction

ModelBest has open-sourced its MoE model, **MiniCPM5-15B-A2.5B**. The Zhongzhi FlagOS community completed Day 0 cross-chip adaptation. Built on FlagOS’ unified multi-chip software stack, the model supports **10 platforms: T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlun, Metax, Moore Threads, Iluvatar, Mac (M5), and CIX P1**. BF16 variants are available for eight AI chip platforms, while W4A8 variants are offered for the CPU platforms of Mac (M5) and CIX P1. Model packages are released via the FlagRelease portals on ModelScope and Hugging Face. This adaptation extends the MiniCPM5 series’ cloud-to-edge deployment roadmap, enabling developers to select either data center or ARM edge deployment options based on their existing computing infrastructure and local runtime requirements.

MiniCPM5-15B-A2.5B is a native edge-agent base model developed by ModelBest for devices such as smartphones and PCs. It adopts a sparse MoE architecture with **15B total parameters and 2.5B activated parameters**, delivering advanced reasoning and general agent capabilities. The model can interface with mainstream agent frameworks including Codex and Claude Code, and perform multi-step tasks such as code development and document analysis through local inference and tool calling. According to benchmark results published by ModelBest, the model scored **11 on the Artificial Analysis Intelligence Index (AA-Index), ranking first among models under 20B parameters**. Using a “generate–verify–refine” test-time scaling approach, it achieved **123 out of 126 points in the 2026 Chinese Mathematical Olympiad (CMO 2026) final and received official gold medal recognition**. In self-assessment for IMO 2026, it scored **32 points, exceeding the gold medal cutoff of 29 points**.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM5-15B-A2.5B-Nvidia-Origin | MiniCPM5-15B-A2.5B-MThreads-FlagOS |
|---|---:|---:|
| Math_500 | 97.2 | 94 |
| MMLU | 90.77 | 88.19 |
| GPQA_Diamond |  | 83.43 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3887)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MTT S5000 x1卡 |
| Docker Version | 24.0.9 |
| Operating System | Ubuntu 22.04.4 LTS |
| Driver | 3.3.5-server |
| SDK | 4.3.5 |
| FlagOS Components | FlagTree 0.7.0+mthreads3.6 / FlagGems 5.4.0 / plugin-FL sglang_fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm5-15b-a2.5b-mthreads-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM5-15B-A2.5B-BF16-mthreads-FlagOS --local_dir /data/MiniCPM5-15B-A2.5B
```

### Start the Container
```bash
docker run -d \
  --name MiniCPM5-15B-A2.5B \
  --runtime mthreads \
  --privileged \
  --network host \
  --ipc host \
  --shm-size 1g \
  --ulimit memlock=-1:-1 \
  --ulimit stack=67108864:67108864 \
  -v /data/models:/models \
  --entrypoint /bin/sleep \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm5-15b-a2.5b-mthreads-20261217 infinity
```

### Start the Inference Server
```bash
export MTHREADS_VISIBLE_DEVICES=0,1,2,3 SGLANG_USE_MUSA_FUSED_KERNEL=1 TORCH_COMPILE_DISABLE=1 \
         SGLANG_FL_FLAGOS_BLACKLIST=mul,sort SGLANG_EXTERNAL_MODEL_PACKAGE=sglang_fl.models \
         SGLANG_FL_PER_OP=fused_moe=flagos USE_FLAGGEMS=0 \
         SYNC_TOKEN_IDS_ACROSS_TP=1 SGLANG_SYNC_TOKEN_IDS_ACROSS_TP=1
  unset MUSA_VISIBLE_DEVICES
  python -m sglang.launch_server --model-path /bjzyrgznyjy_ssd/models/MiniCPM5-15B-A2.5B \
    --served-model-name minicpm5 --trust-remote-code --device musa --tp-size 4 --dtype bfloat16 \
    --host 0.0.0.0 --port 30000 --attention-backend fa3 --page-size 1 \
    --mem-fraction-static 0.85 --max-total-tokens 1300000 --max-running-requests 128 \
    --chunked-prefill-size 2048 --max-prefill-tokens 2048 --context-length 65536 \
    --watchdog-timeout 1800 --cuda-graph-bs 1 2 4 8 12 16 24 32 --log-level info
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:30000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm5",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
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
- Click **"Save Settings"** to apply changes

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
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. For upstream model users, it provides unified compilation capabilities across multiple backends; for downstream chip manufacturers, it offers examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
FlagScale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## **FlagEval Evaluation Framework**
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
The model weights are derived from OpenBMB/MiniCPM5-15B-A2.5B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
