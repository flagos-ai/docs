---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Qwen3.5-397B-A17B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Qwen3.5-397B-A17B-Zhenwu** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

On February 16, 2026, Alibaba Cloud officially launched and open-sourced the new multimodal large model **Qwen3.5 (Qwen3.5-397B-A17B)**. Qwen3.5 features the following enhancements:

**Unified Vision-Language Foundation**: Early fusion training on multimodal tokens achieves cross-generational parity with Qwen3 and outperforms Qwen3-VL models across reasoning, coding, agents, and visual understanding benchmarks.

**Efficient Hybrid Architecture**: Gated Delta Networks combined with sparse Mixture-of-Experts deliver high-throughput inference with minimal latency and cost overhead.

**Scalable RL Generalization**: Reinforcement learning scaled across million-agent environments with progressively complex task distributions for robust real-world adaptability.

**Global Linguistic Coverage**: Expanded support to 201 languages and dialects, enabling inclusive, worldwide deployment with nuanced cultural and regional understanding.

**Next-Generation Training Infrastructure**: Near-100% multimodal training efficiency compared to text-only training and asynchronous RL frameworks supporting massive-scale agent scaffolds and environment orchestration.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.5-397B-A17B-Nvidia-Origin | Qwen3.5-397B-A17B-Zhenwu-FlagOS |
|---|---:|---:|
| Math_500 |  | 98.00 |
| MMLU |  | 93.86 |
| Mmbench_en | 91.6 | 92 |
| MmStar | 73.33 | 74.17 |
| ERQA |  | 67.33 |
| AIME |  | 93.33 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4043)
>
> 2026-12-23 说明：本轮按 zhenwu 最新标准栈（`v0.32.0-thead-ci` + plugin-FL 0.5.0-dev）重新适配并完成文本 Day0 验证与语言评测（`Math_500` 98.00%、`MMLU` 93.86%（macro 93.95%））；`Mmbench_en`/`MmStar`/`ERQA`/`AIME` 为 2026-12-09 发布镜像复测值，本轮未重测多模态。

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | PPU-ZW810E 96 GB ×16 (ppu-177 cards 0–15, TP8×PP2) |
| Driver | 2.1.1-rbd225061717 (ppu-smi 1.22) |
| Base image | `harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci@sha256:abb224ad4e56ce9a978c1b868a65b439d6ddd8b9260bf5dc1baa97180ae14174` |
| Delivered image | `harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:qwen3.5-397b-a17b-zhenwu-20261223`<br>digest `sha256:183a002ea0d8502ac88776a99b7b9b73676aa05eb732777f4168a72f4782eb24`（69.1GB） |
| vLLM | 0.32.0+empty（镜像内置） |
| FlagGems | 5.5.0.dev0+g317b76320（镜像内置） |
| FlagTree | 0.7.0+ppu3.6（镜像内置，triton 3.6.0） |
| vllm-plugin-FL | 0.5.0-dev @ `553159fd561eb0ee39adb7d3c114aadce55e95b4`（wheel 0.5.0，非 editable） |
| FlagGems-vllm | main pin `b5c2c2249319277ccda4d41aa0f65164bd9b2a19`（wheel 0.1.0） |
| Python / Torch / Transformers | 3.12.3 / 2.10.0 / 5.19.0 |
| Data Format | BF16 |
| Model storage | EFS `/mnt/efs-017ad4ab/flagos/models/Qwen3.5-397B-A17B` |
| FlagOS Components | FlagTree 0.7.0+ppu3.6 / FlagGems 5.5.0.dev0+g317b76320 / plugin-FL 0.5.0-dev@553159fd |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:qwen3.5-397b-a17b-zhenwu-20261223
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.5-397B-A17B-zhenwu-FlagOS --local_dir /data/Qwen3.5-397B-A17B
```

### Start the Container
```bash
docker run -dit --name qwen3.5-397b-a17b-zhenwu-v032 \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin:/home/pai/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data:ro \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:qwen3.5-397b-a17b-zhenwu-20261223 sleep infinity
```

### Start the Inference Server
```bash
cat > /mnt/efs-017ad4ab/flagos/day0_logs/start_serve_qwen35_graph_20261223.sh <<'EOF'
#!/bin/bash
export PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin:/home/pai/bin
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1
export VLLM_PLUGINS=fl GEMS_VENDOR=thead USE_FLAGGEMS=1 VLLM_FL_USE_FLAGGEMS_VLLM=1
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,mm,mm_out,bmm,bmm_out,addmm
export VLLM_USE_V2_MODEL_RUNNER=0
export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
exec vllm serve /data/Qwen3.5-397B-A17B \
  --host 0.0.0.0 --port 8023 --served-model-name qwen3.5-397b-a17b \
  --dtype bfloat16 --tensor-parallel-size 8 --pipeline-parallel-size 2 \
  --trust-remote-code --reasoning-parser qwen3 \
  --max-model-len 65536 --max-num-seqs 32 --gpu-memory-utilization 0.8 \
  --compilation-config '{"mode":"none","cudagraph_mode":"FULL_DECODE_ONLY"}'
EOF
chmod +x /mnt/efs-017ad4ab/flagos/day0_logs/start_serve_qwen35_graph_20261223.sh
tmux new-session -d -s qwen35 "bash -lc 'bash /logs/start_serve_qwen35_graph_20261223.sh 2>&1 | tee -a /logs/qwen3.5-397b-a17b-serve-$(date +%Y%m%d_%H%M%S).log'"
```

# Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8023/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.5-397b-a17b",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8023/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "qwen3.5-397b-a17b",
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
The model weights are derived from Qwen/Qwen3.5-397B-A17B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
