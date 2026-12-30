---
license: apache-2.0
language:
- zh
- en
---

# Introduction

GLM‑5.3‑Flash is the first natively multimodal model in the GLM‑5 series. It has 320B total parameters with 18B activated per token. It outperforms GLM‑5.2 and scores 57 points on the globally‑recognized Artificial Analysis Composite Intelligence Index (AA Composite Intelligence Index), ranking among the world’s frontier models and matching the score of Claude Opus 4.8. In Z.ai’s internal Code‑Bench experiential evaluation, its coding performance is on par with Claude Opus 4.8.

The FlagOS community has completed day‑0 adaptation, precision alignment and deployment validation for AI chips from nine vendors: T‑Head (平头哥), NVIDIA(英伟达), Moore Threads（摩尔）, Ascend（华为）, Hygon（海光）, MetaX（沐曦）, Tsingmicro (清微智能), Kunlunxin（昆仑芯） and Sunrise(曦望). Model images have been published to ModelScope and HuggingFace, enabling developers to get out‑of‑the‑box solutions for respective chips directly.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | GLM-5.3-Flash-Nvidia-Origin | GLM-5.3-Flash-MThreads-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.6 | 94 |
| MmStar | 73 | 71.17 |
| GPQA_Diamond |  | 89.6 |
| MuSR |  | 74.7 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4078)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MTT S5000 × 8 |
| Inference Framework | sglang 0.0.0.dev0+d20260826 |
| Data Format | FP8 |
| FlagOS Components | FlagTree 0.6.1+mthreads3.6 / FlagGems 5.3.0rc2 / plugin-FL sglang_fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-mthreads001-gems5.0.2-treenone-cx0.13.0-pluginnone-vllmnone-cp310-pt29-musa43-x64-3.3.5-server:glm-5.3-flash-mthreads-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/GLM-5.3-Flash-FP8-mthreads-FlagOS --local_dir /data/GLM-5.3-Flash
```

### Start the Container
```bash
docker run -dit --name glm-5.3-flash-mthreads --hostname sglang-plugin-fl \
  --network=host --ipc=host --shm-size=64g \
  --ulimit memlock=-1 --ulimit stack=67108864 --user root --init \
  -e MTHREADS_VISIBLE_DEVICES=all \
  -v /bjzyrgznyjy_hdd:/bjzyrgznyjy_hdd -v /bjzyrgznyjy_ssd:/bjzyrgznyjy_ssd \
  -v /data:/data -v /data/auto-day0-deploy-glm-5.3-flash:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-mthreads001-gems5.0.2-treenone-cx0.13.0-pluginnone-vllmnone-cp310-pt29-musa43-x64-3.3.5-server:glm-5.3-flash-mthreads-20261217 sleep infinity
```

### Start the Inference Server
```bash
source /root/.virtualenvs/sglang-0.5.6/bin/activate

export SGLANG_FL_DIST_BACKEND=flagcx FLAGCX_PATH=/sgl-workspace/FlagCX
export MCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 MCCL_TIMEOUT=14400
export MUSA_LAUNCH_BLOCKING=0 TORCH_COMPILE_DISABLE=1 TRITON_CACHE_DIR=/root/triton_cache
export MUSA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 PYTORCH_MUSA_ALLOC_CONF=expandable_segments:True
export SGLANG_FLAGGEMS_RECORD=1 SGLANG_FLAGGEMS_LOG_PATH=/tmp/flaggems_op.txt
export SGLANG_MUSA_PAGED_MLA=1 SGLANG_MOE_CONFIG_DIR=/workspace/glm5-adapt/moe_configs_sep_up_tma
export SGLANG_FL_USE_TRITON_MHC_PRE=1 SGLANG_FL_USE_TRITON_MHC_POST=1 SGLANG_FL_USE_TRITON_MHC_SKINNY=1
export SGLANG_FL_FLAGCX_OUT_OF_PLACE=1
export SGLANG_FL_FLAGOS_BLACKLIST=count_nonzero,cumsum,mm,unique,_unique2,unique_dim,unique_consecutive,index_put,index_put_,_index_put_impl_

python -m sglang.launch_server \
  --model-path /bjzyrgznyjy_hdd/baai-mars/models/GLM-5.3-Flash-FP8-mthreads-FlagOS \
  --served-model-name GLM-5.3-Flash \
  --tp-size 8 --host 0.0.0.0 --port 30000 --trust-remote-code \
  --cuda-graph-backend-decode breakable --cuda-graph-max-bs 16 \
  --disable-radix-cache --disable-shared-experts-fusion --skip-server-warmup \
  --watchdog-timeout 3600 --mem-fraction-static 0.75
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:30000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "GLM-5.3-Flash",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:30000/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "GLM-5.3-Flash",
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
The model weights are derived from ZhipuAI/GLM-5.3-Flash and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
