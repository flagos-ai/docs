---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Qwen3.6-35B-A3B-nomtp** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Qwen3.6-35B-A3B-nomtp-Zhenwu** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

**Qwen3.6-35B-A3B** is a fully open-source sparse MoE model (35B total parameters / 3B active parameters) that excels at agentic coding, significantly outperforming its predecessor Qwen3.5-35B-A3B and holding its own against dense models such as Qwen3.5-27B and Gemma4-31B. Key features include:

- Outstanding agentic coding capabilities, comparable to much larger models
- Strong multimodal perception and reasoning abilities

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.6-35B-A3B-nomtp-Nvidia-Origin | Qwen3.6-35B-A3B-nomtp-Zhenwu-FlagOS |
|---|---:|---:|
| Mmbench_en | 91.6 | 91.4 |
| MmStar | 78.93 | 78.53 |
| GPQA_Diamond |  | 84.85 |
| ERQA |  | 58.25 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3903)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | PPU-ZW810E 96 GB ×16 (ppu-177 cards 0–15) |
| Docker Version | 26.1.3 |
| Driver | 2.1.1-rbd225061717 (`ppu-smi` v1.22) |
| Model storage | EFS `/mnt/efs-017ad4ab/flagos/models/Qwen3.6-35B-A3B` |
| FlagOS Components | FlagTree 0.7.0 / FlagGems 5.5.0 / plugin-FL 0.5.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-thead001-gems5.5.0-tree0.7.0-cx0.13.0-plugin0.5.0-vllm0.32.0-sglang0.5.12-sglangfl0.2.0-cp312-pt210-hggc130-x64-2.1.1-rbd225:202611271711
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.6-35B-A3B-nomtp-zhenwu-FlagOS --local_dir /data/Qwen3.6-35B-A3B-nomtp
```

### Start the Container
```bash
docker run -dit --name qwen3.6-35b-a3b-nomtp-zhenwu \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt/efs-017ad4ab/flagos/models:/data \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-thead001-gems5.5.0-tree0.7.0-cx0.13.0-plugin0.5.0-vllm0.32.0-sglang0.5.12-sglangfl0.2.0-cp312-pt210-hggc130-x64-2.1.1-rbd225:202611271711 sleep infinity
```

### Start the Inference Server
```bash
docker run -dit --name qwen3.6-35b-a3b-nomtp-zhenwu \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt/efs-017ad4ab/flagos/models:/data \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-thead001-gems5.5.0-tree0.7.0-cx0.13.0-plugin0.5.0-vllm0.32.0-sglang0.5.12-sglangfl0.2.0-cp312-pt210-hggc130-x64-2.1.1-rbd225:202611271711 sleep infinity

docker exec -d qwen3.6-35b-a3b-nomtp-zhenwu bash -c \
  'export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1
   exec vllm serve /data/Qwen3.6-35B-A3B \
     --host 0.0.0.0 --port 8000 --served-model-name qwen36 \
     --tensor-parallel-size 8 --pipeline-parallel-size 1 \
     --gpu-memory-utilization 0.8 --max-model-len 65536 --max-num-seqs 32 \
     --max-num-batched-tokens 32768 --reasoning-parser qwen3 \
     --compilation-config "{\"cudagraph_mode\":\"FULL_DECODE_ONLY\"}" \
     --trust-remote-code > /logs/serve-qwen3.6-35b-a3b-nomtp.log 2>&1'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen36",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "qwen36",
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
The model weights are derived from Qwen/Qwen3.6-35B-A3B-nomtp and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
