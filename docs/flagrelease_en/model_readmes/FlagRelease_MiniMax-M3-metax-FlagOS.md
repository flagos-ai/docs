---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniMax-M3** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **MiniMax-M3-Metax** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

MiniMax M3, released on June 1st, is the first Chinese model to simultaneously deliver frontier coding/agentic capabilities, 1M ultra-long context, and native multimodality — and the only open-source model in the world with all three. The core innovation is a proprietary MSA sparse attention architecture: at 1M context, compute per token is just 1/20th of the previous generation, with 9× prefilling speedup and 15× decoding speedup. On SWE-Bench Pro, M3 scores 59.0%, surpassing GPT-5.5 and Gemini 3.1 Pro, and approaching Opus 4.7; on the multimodal benchmark OmniDocBench, it also outperforms Gemini 3.1 Pro. In real-world tests, M3 autonomously ran for nearly 12 hours to successfully reproduce an ICLR award-winning paper, and within ~24 hours pushed FP8 GEMM kernel utilization from 7.6% to 71.3% — a 9.4× speedup.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniMax-M3-Nvidia-Origin | MiniMax-M3-Metax-FlagOS |
|---|---:|---:|
| Mmbench_en | 91.4 | 91 |
| MmStar | 67.33 | 67.17 |
| GPQA_Diamond |  | 78.24 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4164)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MetaX C550 × 16 |
| Inference Framework | vllm 0.32.0 |
| Data Format | FP8 |
| FlagOS Components | FlagTree 0.7.0+metax3.6 / FlagGems 0.0+gaa32cd100 / plugin-FL 0.5.0-dev@59f94f1 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m3-metax-20261218
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M3-metax-FlagOS --local_dir /data/MiniMax-M3
```

### Start the Container
```bash
docker run -itd \
    --name flagos \
    --privileged \
     --network=host \
     --security-opt seccomp=unconfined \
     --security-opt apparmor=unconfined \
     --shm-size '100gb' \
     --ulimit memlock=-1 \
     --group-add video \
     --device=/dev/dri \
     --device=/dev/mxcd \
     --device=/dev/mem \
     --device=/dev/infiniband \
     -v /usr/local/:/usr/local/ \
     -v /data/:/data/ \
     harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m3-metax-20261218  \
     /bin/bash
```

### Start the Inference Server
```bash
export MACA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export GEMS_VENDOR=metax VLLM_PLUGINS=fl VLLM_FL_USE_FLAGGEMS_ATTN=0
export VLLM_DISABLED_KERNELS=MarlinMxfp8LinearKernel,B12xMxfp8LinearKernel,HummingMxfp8LinearKernel,FlashInferCutedslMxfp8LinearKernel,FlashInferCutlassMxfp8LinearKernel,FlashInferTrtllmMxfp8LinearKernel
export VLLM_FL_FLAGOS_BLACKLIST="mm,mm_out,bmm,bmm_out,linear,mul,mul_out,addmm,w8a8_dynamic_per_token_linear"
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=copy,copy_,masked_fill,masked_fill_,index_put,index_put_,_index_put_impl_
# HEAD (metax-23, NODE_RANK=0, API :8026); WORKER (metax-25, NODE_RANK=1) replaces --host/--port with --headless
/flagos/bin/vllm serve /models/MiniMax-M3-metax-FlagOS \
  --served-model-name minimax-m3 --dtype bfloat16 \
  --tensor-parallel-size 8 --pipeline-parallel-size 2 \
  --distributed-executor-backend mp --nnodes 2 --node-rank 0 \
  --master-addr 192.168.2.23 --master-port 29500 \
  --max-model-len 40960 --gpu-memory-utilization 0.92 --block-size 128 \
  --max-num-seqs 32 --max-num-batched-tokens 8192 \
  --no-enable-prefix-caching --disable-custom-all-reduce \
  --chat-template /models/MiniMax-M3-metax-FlagOS/chat_template.jinja \
  --trust-remote-code --host 0.0.0.0 --port 8026 \
  --compilation-config '{"cudagraph_capture_sizes":[8,16,32]}'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8026/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minimax-m3",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8026/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "minimax-m3",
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
The model weights are derived from MiniMax/MiniMax-M3 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
