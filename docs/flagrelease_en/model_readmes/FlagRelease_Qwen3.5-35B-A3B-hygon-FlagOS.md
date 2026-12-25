---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Qwen3.5-35B-A3B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Qwen3.5-35B-A3B-Hygon** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

Qwen3.5-35B-A3B is a new multimodal MoE model subsequently open-sourced by Alibaba Cloud Qwen team following the release of Qwen3.5 397B MoE, featuring 35 billion total parameters and 3 billion activated parameters, with native support for ultra-long contexts of 262,144 tokens. The model adopts an efficient hybrid architecture combining Gated Delta Networks with sparse Mixture-of-Experts (MoE), trained with early fusion on multimodal tokens, enabling unified vision-language understanding covering image, video, and other multimodal inputs, achieving comprehensive breakthroughs in reasoning, coding, Agent tasks, and visual understanding.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.5-35B-A3B-Nvidia-Origin | Qwen3.5-35B-A3B-Hygon-FlagOS |
|---|---:|---:|
| Mmbench_en | 91 | 91.7 |
| MmStar | 79.67 | 79.53 |
| ERQA |  | 55.96 |
| GPQA_Diamond |  | 75.76 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3906)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | DCU BW1000 × 4 |
| Inference Framework | vllm 0.32.0 |
| Data Format | BF16 |
| FlagOS Components | FlagTree 0.7.0+hcu3.6 / FlagGems 0.0+g81cbbb978 / plugin-FL 0.5.0-dev@e9c5e03a |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:qwen3.5-35b-a3b-hygon-20261220
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.5-35B-A3B-hygon-FlagOS --local_dir /data/Qwen3.5-35B-A3B
```

### Start the Container
```bash
docker run -dit --name qwen35-v2-hygon \
  --ipc host --network host --shm-size 64g \
  --device=/dev/kfd --device=/dev/dri --device=/dev/mkfd \
  --group-add video --cap-add=SYS_PTRACE --security-opt seccomp=unconfined \
  -e HIP_VISIBLE_DEVICES=4,5,6,7 \
  -v /opt/hyhal:/opt/hyhal:ro -v /etc/hfm:/etc/hfm:ro \
  -v /public-flash/models:/models \
  -v /public-flash:/public-flash \
  -v /public-mixed:/public-mixed \
  -v /public-flash/models/day0_logs:/logs \
  -v /data/auto-day0-deploy-qwen35-v2:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:qwen3.5-35b-a3b-hygon-20261220 sleep infinity
```

### Start the Inference Server
```bash
# 容器内执行（graph 模式）；eager 模式去掉 --compilation-config 并加 --enforce-eager
docker exec -e COMP_CFG='{"cudagraph_mode":"PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32],"custom_ops":["all"],"pass_config":{"fuse_norm_quant":false,"fuse_act_quant":false,"fuse_attn_quant":false,"eliminate_noops":false}}' qwen35-v2-hygon bash -lc '
  export VLLM_PLUGINS=fl GEMS_VENDOR=hygon USE_FLAGGEMS=1
  export VLLM_FL_FLAGOS_BLACKLIST_APPEND=silu
  export HIP_VISIBLE_DEVICES=4,5,6,7
  export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
  export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200
  exec vllm serve /models/Qwen3.5-35B-A3B \
    --served-model-name Qwen3.5-35B-A3B \
    --host 0.0.0.0 --port 8001 \
    --dtype bfloat16 --tensor-parallel-size 4 --trust-remote-code \
    --max-model-len 262144 --gpu-memory-utilization 0.9 \
    --max-num-seqs 32 --max-num-batched-tokens 32768 \
    --reasoning-parser qwen3 \
    --compilation-config "$COMP_CFG"'
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8001/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Qwen3.5-35B-A3B",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:8001/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "Qwen3.5-35B-A3B",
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
The model weights are derived from Qwen/Qwen3.5-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
