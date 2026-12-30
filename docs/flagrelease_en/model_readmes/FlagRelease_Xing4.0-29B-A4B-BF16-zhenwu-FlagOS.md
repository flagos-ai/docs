---
license: apache-2.0
language:
- zh
- en
---

# Introduction

China Telecom Artificial Intelligence Technology Co., Ltd. has officially released Xing4.0-29B-A4B, a new-generation Xingchen large model built for the AI agent era. The FlagOS open-source community completed Day-0 multi-chip adaptation in parallel. Xing4.0-29B-A4B has finished multi-chip adaptation, accuracy alignment and deployment verification on nine chip platforms, including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Hygon, Iluvatar CoreX, Tsingmicro and ARM, based on the unified FlagOS open-source technology stack. Seven of these AI chips operate at BF16 precision, while the ARM platform offers a W4A8 quantized version. The multi-chip variants have been published on ModelScope and Hugging Face, allowing developers to obtain ready-to-use deployment solutions for respective hardware platforms.

Built upon the TeleChat1-3 series, Xing4.0-29B-A4B is a comprehensively upgraded Xingchen large model. It features a total parameter count of 29B with only 4B activated parameters, adopting the mHC+MLA+MTP architecture. It natively supports a 256K context window, which can be extended to 512K. As China’s first tens-of-billion-parameter large model fully trained on domestic computing power and domestic frameworks, it is deeply optimized for complex engineering tasks. Designed for Agent scenarios, it can efficiently handle long-horizon tasks, support multi-step planning, tool invocation and the execution of complex reasoning chains, delivering powerful agent capabilities at a relatively small parameter scale.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Xing4.0-29B-A4B-Nvidia-Origin | Xing4.0-29B-A4B-Zhenwu-FlagOS |
|---|---:|---:|
| Math_500 | 97.4 | 97.4 |
| MMLU | 85.72 | 86.26 |
| GPQA_Diamond |  | 61.62 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3890)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | PPU-ZW810E × 4 |
| Inference Framework | vllm 0.32.0 |
| Data Format | BF16 |
| FlagOS Components | FlagTree 0.7.0+ppu3.6 / FlagGems 5.5.0.dev0+g317b76320 / plugin-FL 0.5.0-dev@59f94f1f |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:xing4.0-29b-a4b-zhenwu-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Xing4.0-29B-A4B-BF16-zhenwu-FlagOS --local_dir /data/Xing4.0-29B-A4B
```

### Start the Container
```bash
docker run -dit --name xing4.0-29b-a4b-zhenwu-official \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=8,9,10,11 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:xing4.0-29b-a4b-zhenwu-20261217 sleep infinity
```

### Start the Inference Server
```bash
docker run -dit --name xing4.0-29b-a4b-zhenwu-official \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=8,9,10,11 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci@sha256:abb224ad4e56ce9a978c1b868a65b439d6ddd8b9260bf5dc1baa97180ae14174 sleep infinity

docker exec -d xing4.0-29b-a4b-zhenwu-official bash -lc '
  export VLLM_PLUGINS=fl GEMS_VENDOR=thead USE_FLAGGEMS=1 VLLM_FL_USE_FLAGGEMS_VLLM=1 VLLM_FL_XING4_PPU=1
  export VLLM_FL_FLAGOS_BLACKLIST_APPEND=index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,mm,mm_out,bmm,bmm_out,addmm
  export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
  export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1
  exec vllm serve /data/Xing4.0-29B-A4B-official \
    --served-model-name xingchen4 --host 0.0.0.0 --port 8021 \
    --dtype bfloat16 --tensor-parallel-size 4 --gpu-memory-utilization 0.8 \
    --max-model-len 262144 --max-num-seqs 32 --max-num-batched-tokens 2048 \
    --reasoning-parser xing4_0 --trust-remote-code \
    > /logs/serve-xing4.0-29b-a4b-official-graph3-20261217.log 2>&1'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8021/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "xingchen4",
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
The model weights are derived from XingChen-AGI/Xing4.0-29B-A4B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
