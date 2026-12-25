---
license: apache-2.0
language:
- zh
- en
---

# Introduction

MiniMax has released MiniMax-M3.1-Flash, its new-generation Flash model. Zhongzhi FlagOS Community has completed Day-0 cross-chip enablement across platforms from nine chip vendors — T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads, Tsingmicro(清微智能) and Iluvatar CoreX — and developers can download and use the model via ModelScope and Hugging Face. Thanks to optimizations in FlagOS 2.2, benchmarks show that on NVIDIA H100 the FlagOS build delivers, out of the box, up to 59.2% lower first-token latency and up to 10.6% higher output throughput than NVIDIA's native stack. With 32K-token inputs, the FlagOS builds on T-Head, Huawei Ascend, Kunlunxin and other platforms reach throughput per unit of compute equal to 165.0%, 99.5% and 85.9% of NVIDIA's native performance — results ranging from close to parity to well above it. The model brings further gains in agent tasks, coding, computer use and cybersecurity, supporting use cases such as complex business processes, software development and operations across applications. It uses a more aggressive sparse-attention architecture to further improve inference efficiency. According to MiniMax, it delivers 200+ tokens/s in everyday use and cuts the total cost of agentic tasks by 70% versus the previous generation.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniMax-M3.1-Flash-W8A8-Nvidia-Origin | MiniMax-M3.1-Flash-W8A8-Hygon-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.4 | 90.8 |
| MmStar | 72.5 | 73 |
| Math_500 |  | 94.4 |
| GPQA_Diamond |  | 91.41 |
| ERQA |  | 65 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4093)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | DCU BW1000 × 4 |
| Inference Framework | vllm 0.24.0 |
| Data Format | W8A8 |
| FlagOS Components | FlagTree 0.7.0+hcu3.6 / FlagGems 5.3.4.post1.dev166+ged2508bcb / plugin-FL 0.3.0rc0+g27ed83379.d20260912 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/minimax-m3.1-flash-hygon001-flagtree-flaggems_vllm-dcp:202610201418
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M3.1-Flash-W8A8-hygon-FlagOS --local_dir /data/MiniMax-M3.1-Flash
```

### Start the Container
```bash
docker run -dit --name minimax-m31-eval \
  --network host --ipc private --shm-size 32g --ulimit memlock=-1:-1 --init \
  --device /dev/kfd --device /dev/mkfd --device /dev/dri \
  -v /public-mixed:/public-mixed -v /public-flash:/public-flash \
  -v /data/auto-day0-deploy-minimax-m31:/auto-day0 -w /auto-day0 \
  -v /etc/hfm:/etc/hfm:ro -v /opt/hyhal:/opt/hyhal:ro \
  --group-add video --cap-add SYS_PTRACE --security-opt seccomp=unconfined \
  --entrypoint /bin/sleep "harbor.baai.ac.cn/flagrelease-public/minimax-m3.1-flash-hygon001-flagtree-flaggems_vllm-dcp:202610201418" infinity
```

### Start the Inference Server
```bash
vllm serve /public-mixed/models/MiniMax-M3.1-Flash-W8A8 \
  --served-model-name MiniMax-M3.1-Flash --trust-remote-code \
  --distributed-executor-backend mp --nnodes 1 --node-rank 0 \
  --master-addr 127.0.0.1 --master-port 29850 --distributed-timeout-seconds 1800 \
  --tensor-parallel-size 4 --pipeline-parallel-size 1 --data-parallel-size 1 \
  --load-format safetensors --dtype bfloat16 --moe-backend triton \
  --max-model-len 65536 --max-num-seqs 64 --max-num-batched-tokens 8192 \
  --gpu-memory-utilization 0.92 --no-enable-log-requests \
  --block-size 128 --host 0.0.0.0 --port 8002
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8002/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M3.1-Flash",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8002/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "MiniMax-M3.1-Flash",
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
The model weights are derived from MiniMax/MiniMax-M3.1-Flash and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
