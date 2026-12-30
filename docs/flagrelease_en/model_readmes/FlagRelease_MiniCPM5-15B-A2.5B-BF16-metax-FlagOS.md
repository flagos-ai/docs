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
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM5-15B-A2.5B-Nvidia-Origin | MiniCPM5-15B-A2.5B-Metax-FlagOS |
|---|---:|---:|
| Math_500 | 97.2 | 97.6 |
| MMLU | 90.77 | 90.6 |
| GPQA_Diamond |  | 85.35 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3887)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MetaX C550 64 GB ×1（TP1，GPU 0） |
| Operating System | Linux (x86_64) |
| Host | `metax-25`（192.168.2.25，day0-valid k8s/containerd 节点，无 docker） |
| Driver / MACA | 宿主 mx-smi 3.100.1（Kernel Mode Driver 3.100.1 / MACA 3.10.1.11）；容器 MACA 3.8.1.3 |
| Python / torch | 3.12.13 / 2.10.0+metax3.8.1.0 |
| Disk | 权重 30.0 GB（6 shards） |
| FlagOS Components | FlagTree 0.7.0+metax3.6 / FlagGems 0.0+g8ab976ef5 / plugin-FL 0.5.0-dev@f0e89ad |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpm5-15b-a2.5b-metax-20261219
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM5-15B-A2.5B-BF16-metax-FlagOS --local_dir /data/MiniCPM5-15B-A2.5B
```

### Start the Container
```bash
docker run -dit --name minicpm5-15b-a2.5b-metax \
  --network host --shm-size 64g \
  --device /dev/dri:/dev/dri:rwm --device /dev/mxcd:/dev/mxcd:rwm \
  -v /public-flash/models:/models \
  -v /data:/data \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpm5-15b-a2.5b-metax-20261219 sleep infinity
```

### Start the Inference Server
```bash
MACA_VISIBLE_DEVICES=0 PORT=8034 MAX_LEN=66560 GPU_UTIL=0.75 ENFORCE_EAGER=0 \
VLLM_PLUGINS=fl GEMS_VENDOR=metax \
VLLM_FL_FLAGOS_BLACKLIST_APPEND="mm,mm_out,bmm,bmm_out,linear,mul,mul_out,addmm,silu,silu_" \
vllm serve /models/MiniCPM5-15B-A2.5B --served-model-name minicpm5-15b-a2.5b \
  --port 8034 --dtype bfloat16 --tensor-parallel-size 1 --trust-remote-code \
  --max-model-len 66560 --gpu-memory-utilization 0.75 \
  --chat-template /models/MiniCPM5-15B-A2.5B/chat_template.jinja \
  --no-enable-chunked-prefill --no-enable-prefix-caching \
  --compilation-config '{"cudagraph_mode":"PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32]}'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8034/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm5-15b-a2.5b",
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
