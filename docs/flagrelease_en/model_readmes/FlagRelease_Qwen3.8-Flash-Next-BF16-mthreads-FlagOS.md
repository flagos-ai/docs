---
license: apache-2.0
language:
- zh
- en
---

# Introduction

On August 26, Alibaba open-sourced its multimodal MoE model Qwen3.8-Flash-Next. The FlagOS community completed Day-0 synchronized adaptation across multiple chips, having accomplished multi-chip adaptation, precision alignment, and deployment validation based on the FlagOS unified open-source technology stack on 8 AI chips —  including T-Head (Pingtouge), NVIDIA, Moore Threads, Ascend, MetaX, Kunlunxin, Hygon, and Iluvatar CoreX. The first batch uniformly provides a BF16-precision version. The multi-chip versions have been open-sourced on the ModelScope and Hugging Face platforms, where developers can directly obtain out-of-the-box solutions for their respective chips.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.8-Flash-Next-Nvidia-Origin | Qwen3.8-Flash-Next-MThreads-FlagOS |
|---|---:|---:|
| Mmbench_en | 91.6 | 92.2 |
| MmStar | 73.67 | 73.5 |
| GPQA_Diamond |  | 91.66 |
| MuSR |  | 75.93 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3928)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MTT S5000 × 8 |
| Inference Framework | sglang 0.5.12 |
| Data Format | BF16 |
| FlagOS Components | FlagTree 0.7.0+mthreads3.6 / FlagGems 5.4.0 / plugin-FL sglang_fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:qwen3.8-flash-next-mthreads-20261220
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.8-Flash-Next-BF16-mthreads-FlagOS --local_dir /data/Qwen3.8-Flash-Next
```

### Start the Container
```bash
docker run -dit --name qwen3.8-flash-next-v2-mthreads --hostname sglang-plugin-fl \
  --runtime=mthreads --network=host --ipc=host --shm-size=64g \
  --ulimit memlock=-1 --ulimit stack=67108864 --user root --init \
  -e MTHREADS_VISIBLE_DEVICES=all \
  -v /bjzyrgznyjy_hdd:/bjzyrgznyjy_hdd -v /bjzyrgznyjy_ssd:/bjzyrgznyjy_ssd \
  -v /data:/data -v /data/auto-day0-deploy-qwen3.8-flash-next-v2:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:qwen3.8-flash-next-mthreads-20261220 sleep infinity
```

### Start the Inference Server
```bash
# serve.sh wraps the Qwen4-Exp SGLang overlay launcher (equivalent to python3 -m sglang.launch_server)
export PYTHONPATH=/workspace/qwen4-sglang-overlay-deps:/workspace/qwen4-sglang-overlay:${PYTHONPATH:-}
export SGLANG_FL_DIST_BACKEND=flagcx FLAGCX_PATH=/opt/FlagCX
export MCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 TORCH_COMPILE_DISABLE=1
export MTHREADS_VISIBLE_DEVICES=all
unset MUSA_VISIBLE_DEVICES
python3 /workspace/qwen4-sglang-overlay/launch.py \
  --model-path /bjzyrgznyjy_hdd/baai-mars/models/Qwen3.8-Flash-Next-BF16-mthreads-FlagOS \
  --served-model-name Qwen3.8-Flash-Next --tp-size 8 --host 0.0.0.0 --port 30000 \
  --page-size 64 --disable-piecewise-cuda-graph --trust-remote-code --disable-radix-cache \
  --watchdog-timeout 3600 --mem-fraction-static 0.75 --reasoning-parser qwen3 \
  --sampling-backend flashinfer --attention-backend fa3 --context-length 40000 \
  --max-total-tokens 650000 --max-running-requests 16 --disable-overlap-schedule \
  --enable-tokenizer-batch-encode --warmups qwen4_batch16 --scheduler-recv-interval 1 \
  --cuda-graph-backend-decode full --cuda-graph-backend-prefill disabled \
  --cuda-graph-max-bs-decode 16 --cuda-graph-bs-decode 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 \
  --disable-cuda-graph-padding --num-continuous-decode-steps 3
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:30000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Qwen3.8-Flash-Next",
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
  "model": "Qwen3.8-Flash-Next",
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
The model weights are derived from Qwen/Qwen3.8-Flash-Next and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
