---
license: apache-2.0
language:
- zh
- en
---

# Introduction

Tencent Hunyuan has officially open-sourced its multimodal model Hy4 Flash. Based on the unified multi-chip software stack FlagOS, the Zhongzhi FlagOS community has completed Day 0 cross-chip adaptation, covering nine chip vendors: T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, Muxi, Moore Threads, TsingMicro and Iluvatar CoreX. Benefiting from the performance optimizations in FlagOS 2.2, overall evaluation results show that the FlagOS build running on NVIDIA H100 delivers up to a 35.9% increase in output throughput and up to a 29.1% reduction in time-to-first-token latency compared with the native NVIDIA stack. Industry users may deploy the FlagOS image of Hy4 Flash across diverse hardware by matching it with their existing computing resources and service workloads.

Hy4 Flash is designed for workloads including deep search, document processing, PPT generation and Computer Use for daily office scenarios. It has approximately 220 billion total parameters (including around 64 billion Engram parameters), with roughly 12 billion parameters activated per token. It natively supports text and image inputs and text outputs, alongside a maximum context length of 1 million tokens. Built with hybrid attention, Latent MoE and Engram architectures, its KV Cache footprint is only one-sixth that of Hy4. In Tencent Hunyuan’s internal WorkIndex benchmark, Hy4 Flash scores 42.1, outperforming Hy4 Preview’s 39.7, while boasting lower per-task costs.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Hy4-flash-Nvidia-Origin | Hy4-flash-Hygon-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.2 | 93.2 |
| MmStar | 71.67 | 71 |
| Math_500 |  | 98.2 |
| GPQA_Diamond |  | 91 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3935)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (DCU) | Hygon DCU BW1101 ×8卡（单卡 143.98 GiB / 147,440 MiB，单机 8 卡） |
| Docker Version | 24.0.0 |
| Operating System | Ubuntu 24.04.2 LTS（kernel 6.8.0-87-generic） |
| Driver | 6.4.0-V1.7.0c |
| SDK | DTK 26.04（DCC2602-0317，`/opt/dtk-26.04-DCC2602-0317`） |
| FlagOS Components | FlagTree 0.7.0+hcu3.6 / FlagGems 5.6.0.dev0+g81cbbb978 / plugin-FL 0.5.0-dev@e9c5e03a+day0-hy4-flash-hygon@1abb53c |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:hy4-flash-hygon-20261219
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Hy4-flash-INT8-hygon-FlagOS --local_dir /data/Hy4-flash
```

### Start the Container
```bash
docker run -dit --name hy4-flash-v2-hygon \
  --network host --ipc host \
  --device=/dev/kfd --device=/dev/dri --device=/dev/mkfd \
  --group-add video --cap-add=SYS_PTRACE --security-opt seccomp=unconfined \
  -v /opt/hyhal:/opt/hyhal:ro -v /etc/hfm:/etc/hfm:ro \
  -v /public-flash/models:/models \
  -v /data/auto-day0-deploy-hy4-flash-v2:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:hy4-flash-hygon-20261219 sleep infinity
```

### Start the Inference Server
```bash
cd / && env -u NCCL_NET_PLUGIN -u NCCL_IB_HCA -u NCCL_TOPO_FILE \
  GEMS_VENDOR=hygon VLLM_PLUGINS=fl VLLM_USE_V2_MODEL_RUNNER=1 USE_FLAGGEMS=1 \
  VLLM_FL_CONFIG=/workspace/vllm-plugin-FL/examples/hy4_flash/dispatch.yaml \
  VLLM_FL_FLAGOS_WHITELIST=grouped_topk,fused_moe,dynamic_per_token_quant_int8,w8a8_dynamic_per_token_linear,hy4_flash_fwht_quant_fp8,hy4_flash_gated_pool,hy4_flash_rotate_indexer,hy4_flash_select_groups,hy4_flash_expand_groups,hy4_flash_write_pool,hy4_flash_prepare_groups,hy4_flash_write_tails \
  FLAGGEMS_FLASHMLA_SPARSE_TLE=0 FLAGGEMS_FLASHMLA_DECODE_TLE=0 FLAGGEMS_FP8_FP4_PAGED_MQA_LOGITS_TLE=0 \
  GLOO_SOCKET_IFNAME=bond0 NCCL_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1 VLLM_HOST_IP=26.38.117.2 \
  TVM_FFI_DISABLE_TORCH_C_DLPACK=1 VLLM_WORKER_MULTIPROC_METHOD=spawn TORCH_COMPILE_DISABLE=1 \
  TORCHINDUCTOR_COMPILE_THREADS=1 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 \
  VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_ENGINE_READY_TIMEOUT_S=7200 \
  HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 VLLM_NO_USAGE_STATS=1 VLLM_DISABLE_SHARED_EXPERTS_STREAM=1 \
  /flagos/bin/vllm serve /models/Hy4-flash-testing-W8A8-no-MTP \
    --served-model-name hy4-flash --host 0.0.0.0 --port 8000 \
    --tensor-parallel-size 8 --pipeline-parallel-size 1 --distributed-executor-backend mp \
    --dtype bfloat16 --tokenizer-mode hy_v4 --gpu-memory-utilization 0.90 \
    --max-model-len 131072 --kv-cache-dtype auto --max-num-seqs 32 --max-num-batched-tokens 8192 \
    --enable-expert-parallel --no-enable-prefix-caching \
    --limit-mm-per-prompt '{"image":16,"video":0}' \
    --chat-template /models/Hy4-flash-testing-W8A8-no-MTP/chat_template.jinja \
    --trust-remote-code --enforce-eager --reasoning-parser hy_v4 \
    --engram-config '{"cpu_offload": false}'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "hy4-flash",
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
  "model": "hy4-flash",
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
The model weights are derived from Tencent-Hunyuan/Hy4-flash and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
