---
license: apache-2.0
language:
- zh
- en
---

# Introduction

Alibaba open‑sources the vision‑language model Qwen3.8‑27B, and the Zhongzhi (众智) FlagOS community simultaneously completes Day 0 multi‑chip adaptation; based on the FlagOS unified open‑source technology stack, Qwen3.8‑27B has finished multi‑chip adaptation, precision alignment and deployment verification across 11 AI chips including T-Head（平头哥）、NVIDIA（英伟达）、Moore Threads（摩尔线程）、MetaX（沐曦）、Kunlunxin（昆仑芯）、Ascend（华为昇腾）、Hygon（海光）、Iluvatar CoreX（天数智芯）、Tsingmicro（清微智能）、Enflame（燧原科技）and Sunrise（曦望）, among which NVIDIA and Moore Threads support FP8 precision deployment while the rest run on BF16, and FlagOS has for the first time extended the adaptation of the latest Qwen model to ARM edge‑side platforms with a W4A8 low‑bit version, enabling developers to directly obtain corresponding out‑of‑the‑box solutions.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.8-27B-Nvidia-Origin | Qwen3.8-27B-Metax-FlagOS |
|---|---:|---:|
| Mmbench_en | 90.9 | 91.3 |
| MmStar | 79.47 | 79.33 |
| MuSR_Murder_Mysteries |  | 75.6 |
| GPQA_Diamond |  | 89.34 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3880)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MetaX C550 64GB（本部署使用 GPU 2,3,4,5 共 4 卡） |
| Driver | 3.8.1 (mx-smi 2.3.1) |
| SDK | MACA 3.8.1.3 |
| Host memory | ≥ 512 GB |
| Disk | ≥ 60 GB for weights（18 个 safetensors shard，BF16 55.59 GB；NFS 上注意块放大） |
| FlagOS Components | FlagTree 3.6.0 / FlagGems 5.5.0.dev0 / plugin-FL 0.3.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm0.24.0-metax-maca3.8.1.3:qwen3.8-27b-metax-20261215
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.8-27B-BF16-metax-FlagOS --local_dir /data/Qwen3.8-27B
```

### Start the Container
```bash
docker run -dit --name qwen38-27b \
  --device=/dev/dri --device=/dev/mxcd \
  --shm-size=64g --network host \
  --ulimit memlock=-1 --ulimit stack=67108864 --ulimit nofile=120000:120000 \
  -v /root/auto-day0-deploy-qwen38:/auto-day0 \
  -v /public-flash/models:/models \
  -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/vllm0.24.0-metax-maca3.8.1.3:qwen3.8-27b-metax-20261215 \
  /bin/bash
```

### Start the Inference Server
```bash
docker exec -d qwen38-27b bash -lc '
cd /models && exec env \
  MACA_VISIBLE_DEVICES=2,3,4,5 \
  VLLM_PLUGINS=fl GEMS_VENDOR=metax \
  VLLM_FL_FLAGOS_BLACKLIST=mm,mm_out,bmm,bmm_out,w8a8_dynamic_per_token_linear,linear,mul,mul_out,addmm \
  VLLM_FL_FLAGOS_BLACKLIST_APPEND=copy,copy_ \
  VLLM_USE_STANDALONE_COMPILE=0 \
  VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 \
  /flagos/bin/vllm serve /models/Qwen3.8-27B \
    --host 0.0.0.0 --port 8012 --served-model-name qwen3.8-27b \
    --data-parallel-size 2 --tensor-parallel-size 2 \
    --max-model-len 32768 --max-num-seqs 64 --gpu-memory-utilization 0.90 \
    --compilation-config '"'"'{"cudagraph_capture_sizes":[8]}'"'"' \
    2>&1 | tee -a /models/day0_logs/qwen38-27b-metax-serve-graph-114-clean-20261215.log'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8012/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.8-27b",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8012/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "qwen3.8-27b",
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "请描述这张图片中的内容。"
        },
        {
          "type": "image_url",
          "image_url": {
            "url": "data:image/jpeg;base64,${IMAGE_BASE64}"
          }
        }
      ]
    }
  ]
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
The model weights are derived from Qwen/Qwen3.8-27B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
