---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniCPM-o-4.5** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **MiniCPM-o-4.5-Zhenwu** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

MiniCPM-o 4.5 is an end-to-end omni-modal model that combines a SigLIP2 vision encoder, a Whisper-medium audio encoder, a CosyVoice2 TTS module and a Qwen3-8B-level text LLM (about 9B parameters in total). It supports instruct and thinking modes, high-resolution image and video understanding, and end-to-end speech interaction.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM-o-4.5-Nvidia-Origin | MiniCPM-o-4.5-Zhenwu-FlagOS |
|---|---:|---:|
| Mmbench_en | 90.8 | 90.7 |
| MmStar | 72.73 | 72.6 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3779)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | PPU-ZW810E × 1 |
| Inference Framework | vllm 0.32.0 |
| Data Format | BF16 |
| FlagOS Components | FlagTree 0.7.0+ppu3.6 / FlagGems 5.5.0.dev0+g317b7632 / plugin-FL 0.5.0-dev@1cfa6d8fb |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpm-o-4.5-zhenwu-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM-o-4.5-zhenwu-FlagOS --local_dir /data/MiniCPMO45
```

### Start the Container
```bash
docker run -dit --name minicpm-o-4.5-zhenwu-official \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=10 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin \
  -e GEMS_VENDOR=thead -e VLLM_PLUGINS=fl -e USE_FLAGGEMS=1 -e VLLM_FL_USE_FLAGGEMS_VLLM=1 \
  -e VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,arange,arange_start,mm,mm_out,addmm,addmm_out,bmm,bmm_out,_scaled_dot_product_efficient_attention,_scaled_dot_product_flash_attention,_scaled_dot_product_cudnn_attention,_scaled_dot_product_fused_attention_overrideable,_flash_attention_forward \
  -e NCCL_SOCKET_IFNAME=bond0 -e GLOO_SOCKET_IFNAME=bond0 -e NCCL_IB_DISABLE=1 \
  -e VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 -e VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minicpm-o-4.5-zhenwu-20261217 \
  sleep infinity
```

### Start the Inference Server
```bash
#!/bin/bash
export CUDA_VISIBLE_DEVICES=10
export GEMS_VENDOR=thead
export VLLM_PLUGINS=fl
export USE_FLAGGEMS=1
export VLLM_FL_USE_FLAGGEMS_VLLM=1
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,arange,arange_start,mm,mm_out,addmm,addmm_out,bmm,bmm_out,_scaled_dot_product_efficient_attention,_scaled_dot_product_flash_attention,_scaled_dot_product_cudnn_attention,_scaled_dot_product_fused_attention_overrideable,_flash_attention_forward
export NCCL_SOCKET_IFNAME=bond0
export GLOO_SOCKET_IFNAME=bond0
export NCCL_IB_DISABLE=1
export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
exec vllm serve /data/MiniCPM-o-4.5-official \
  --served-model-name minicpm-o-4.5 --host 0.0.0.0 --port 8011 \
  --dtype bfloat16 --tensor-parallel-size 1 --trust-remote-code \
  --max-model-len 40960 --gpu-memory-utilization 0.9 --enforce-eager \
  --max-num-batched-tokens 2048 --sparse-indexer-topk-backend torch
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8011/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm-o-4.5",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8011/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "minicpm-o-4.5",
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
The model weights are derived from OpenBMB/MiniCPM-o-4_5 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

Accuracy Difference between USE_FLAGGEMS=1 on Zhenwu and launch vllm server directly on Nvidia。

| Metrics(avg@1)                | Difference with Nvidia-CUDA |
| ---------------------- | ---------------------  |
| CMMMU ↑ | 3.50%                  |
| MMMU ↑ | 1.18%                  |
| MMMU_Pro_standard ↑ | 0.22%                  |
| MM-Vet v2 ↑ | 1.33%                  |
| OCRBench ↑ | 1.00%                  |
| CII-Bench ↑ | 0.13%                 |
| Blink ↑ | 2.19%                 |
