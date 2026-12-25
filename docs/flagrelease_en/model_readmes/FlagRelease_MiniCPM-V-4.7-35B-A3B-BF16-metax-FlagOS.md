---
license: apache-2.0
language:
- zh
- en
---

# Introduction

ModelBest, together with OpenBMB, has open-sourced the next-generation on-device multimodal large model MiniCPM-V4.7, releasing two variants at once: 1B and 35B-A3B (MoE). The Zhongzhi FlagOS community completed day-0 cross-chip adaptation covering 12 platforms — T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads, Tsingmicro, Iluvatar CoreX, Sunrise, Mac (M5 Pro), and CIX P1 — based on the FlagOS unified multi-chip software stack. Model images are now live on ModelScope and HuggingFace simultaneously. This adaptation extends both variants to ARM edge CPU platforms as well, enabling a viable deployment path for multimodal understanding on both data-center and end-user devices. The 35B-A3B model is the world’s first open-source MoE multimodal large model capable of lossless and smooth on-device operation, with 35B total parameters and approximately 3B activated parameters. Its core technology, Lookahead Expert Scheduling (LES), cuts on-device inference latency by preloading experts and performing computation and reading in parallel. According to official benchmarks, when paired with the on-device optimization scheme, the model achieves a generation speed of over 13 tokens per second on an iPhone 17 Pro Max. The model retains the early-compression-within-ViT technique and 4×/16× visual token compression, and supports DSpark speculative decoding to balance visual detail and inference efficiency. In official Instruct-mode evaluations, the 35B-A3B and 1B models attained higher overall scores than Qwen3.6-35B-A3B and Qwen3.5-0.8B respectively, with shorter inference time.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM-V-4.7-35B-A3B-Nvidia-Origin | MiniCPM-V-4.7-35B-A3B-Metax-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.1 | 91.6 |
| MmStar | 77.13 | 76.13 |
| Math_500 |  | 95.6 |
| GPQA_Diamond |  | 80.8 |
| ERQA |  | 49.75 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3896)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MetaX C550 64 GB ×2（TP2，卡 0,1） |
| Host | `metax-19`（192.168.2.19，day0-valid k8s/containerd 节点，无 docker） |
| Driver / MACA | 宿主 mx-smi 3.100.1（Kernel Mode Driver 3.100.1 / MACA 3.10.1.11）；容器 torch 2.10.0+metax3.8.1.0 |
| Python | 3.12.13（`/flagos/bin/python`；uv 托管解释器） |
| Disk | ~66 GiB weights apparent（16 safetensors shards；NFS 2× 块放大） |
| FlagOS Components | FlagTree 0.7.0+metax3.6 / FlagGems 0.0+g8ab976ef5 / plugin-FL 0.5.0-dev@f0e89ad |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpmv4.7-35b-a3b-metax-20261220
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM-V-4.7-35B-A3B-BF16-metax-FlagOS --local_dir /data/MiniCPM-V-4.7-35B-A3B
```

### Start the Container
```bash
docker run -d \
  --name minicpm-v-4.7-35b-a3b \
  --network host --privileged \
  --shm-size 512g \
  -v /data:/data \
  -v /public-flash/models:/models \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpmv4.7-35b-a3b-metax-20261220 \
  sleep infinity
```

### Start the Inference Server
```bash
tmux new-session -d -s vllm-minicpmv47-graph "setsid env \
  GEMS_VENDOR=metax VLLM_PLUGINS=fl VLLM_WORKER_MULTIPROC_METHOD=spawn \
  VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 \
  PYTHONUNBUFFERED=1 MACA_VISIBLE_DEVICES=0,1 \
  VLLM_FL_FLAGOS_BLACKLIST_APPEND='mm,mm_out,bmm,bmm_out,linear,sort,stable_sort,masked_fill,masked_fill_,slice,mul,mul_out,addmm,silu,silu_,true_divide,true_divide_' \
  /flagos/bin/vllm serve /models/MiniCPM-V-4.7-35B-A3B \
    --served-model-name minicpm-v-4.7-35b-a3b \
    --dtype bfloat16 --tensor-parallel-size 2 \
    --max-model-len 65536 --max-num-seqs 16 --block-size 512 \
    --gpu-memory-utilization 0.9 --port 8035 \
    --no-enable-prefix-caching --no-enable-chunked-prefill \
    --compilation-config '{"cudagraph_mode":"PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32]}' \
    --chat-template /models/MiniCPM-V-4.7-35B-A3B/chat_template.jinja \
    --trust-remote-code 2>&1 | tee -a /models/day0_logs/serve.log"
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8035/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm-v-4.7-35b-a3b",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8035/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "minicpm-v-4.7-35b-a3b",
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
The model weights are derived from openbmb/MiniCPM-V-4.7-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
