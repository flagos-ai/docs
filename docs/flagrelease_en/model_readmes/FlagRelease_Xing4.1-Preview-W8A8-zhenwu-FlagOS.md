---
language:
- zh
- en
license: apache-2.0
tasks: []
---

# Introduction
Xing4.1-Preview is an MoE model from the Xingchen Semantic Large Model family designed for agent programming and long-horizon complex tasks. It has a total parameter count of 285B with approximately 17B parameters activated per token and natively supports a 1M context window. Adopting MLA for compressed KV representation and DSA sparse attention, the model uses a 45-layer Transformer backbone, 42 of which are MoE layers. For each token, it selects 8 experts out of 256 routed experts together with 1 shared expert. For practical applications, it supports thinking mode switching, tool calling and structured output, and can be applied to multi-step office workflows, in-depth research, code generation and document-intensive business scenarios. The Xing 4 series was trained on fully domestic computing platforms, and this FlagOS adaptation further broadens the inference deployment options for Xing4.1-Preview.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-T-Head** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result
| Metrics | Xing4.1-Nvidia-Origin | Xing4.1-T-Head-FlagOS |
|---|---|---|
| Math-500     | 94.19                          | 96.00                                |
| GPQA_Diamond | 89.58                          | 86.87                                |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | PPU-ZW810E 96GB x8卡 |
| Docker Version | 26.1.3 |
| Operating System | Alibaba Cloud Linux 3 (Soaring Falcon), kernel 5.10.134-16.3.al8.x86_64 |
| Driver | 2.1.1-rbd225 (ppu-smi 1.28) |
| Host memory | ≥ 2 TB |
| Disk | ≥ 300 GB for weights (294.8 GB, 46 shards) |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/285b-zhenwu810e-c147:xing4.1-1125-w8a8-ppu-v032-20261201
# digest sha256:8fd15af8aed19754607fb78ccd40532ac5d58c68b5561ee06669fa62d65399a8
# size 68.1 GB
```

Image content: vLLM `0.32.0+empty`, vllm-plugin-FL
`flagos-day0/vllm-plugin-FL:day0-xing4.1-285b-ppu-v032` (`2ab2199`),
FlagGems `5.5.0.dev0+g317b7632`, FlagGems-vllm `b5c2c224`. The image bakes
`/opt/day0/xing4.1-285b-v032/{launch_graph.sh,launch_eager.sh,test_inference.sh}`.
No SSH keys are baked in.

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/Xing4.1-Preview-W8A8-zhenwu-FlagOS
# 1125 weights (46 shards / 294.8 GB) are on CPFS, mounted into the container at /mnt
ls /mnt/cpfs/baai-ea/flagos/models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849 | wc -l
# 67 entries
```

Weights: 45 layers / hidden 4096 / 128 heads (MLA `kv_lora_rank=512`,
`qk_nope=128`, `qk_rope=64`, `v_head=128`, `q_lora=1536`) / 256 routed experts
top-8 + 1 shared / vocab 131072 / DSA (`index_topk=2048`) / MTP 1 layer.
Quantization: INT8 W8A8 (`compressed-tensors` / `int-quantized` /
`w8a8_channel_token`).

### Start the Container
```bash
sudo docker run -dit --name xing4.1-1125-ppu \
  --privileged --network=host --ipc=host --init --entrypoint /bin/bash \
  -e CUDA_VISIBLE_DEVICES=6,7,8,9,10,11,12,13 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  harbor.baai.ac.cn/flagrelease-public/285b-zhenwu810e-c147:xing4.1-1125-w8a8-ppu-v032-20261201 \
  -lc 'sleep infinity'
docker exec -it xing4.1-1125-ppu /bin/bash
```

> ⚠️ The official image uses `ENTRYPOINT=["entrypoint"]`; `--entrypoint /bin/bash`
> is required. Weights are read-only through `/mnt`.

### Start the Inference Server
```bash
# graph (PIECEWISE, verified)
docker exec -d xing4.1-1125-ppu bash -lc \
  'CUDA_VISIBLE_DEVICES=6,7,8,9,10,11,12,13 MAX_MODEL_LEN=8192 MAX_NUM_SEQS=8 \
   bash /opt/day0/xing4.1-285b-v032/launch_graph.sh > /tmp/serve.log 2>&1'
```

`launch_graph.sh` defaults: TP8 / block-size 64 / max-model-len 8192
(adjustable) / max-num-seqs 8 / gpu-memory-utilization 0.85 /
`cudagraph_mode=PIECEWISE` / no prefix caching. Expected startup:

```
INFO:     Application startup complete.
GPU KV cache size: 928,192 tokens
Maximum concurrency for 8,192 tokens per request: 113.30x
```

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:18286/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "xing4.1",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 64,
    "temperature": 0
  }'
```

Expected: an answer containing `北京`.

### AnythingLLM Integration Guide

#### 1. Download & Install

- Visit the official site: https://anythingllm.com/
- Choose the appropriate version for your OS (Windows/macOS/Linux)
- Follow the installation wizard to complete the setup

#### 2. Configuration

- Launch AnythingLLM
- Open settings (bottom left, fourth tab)
- Configure core LLM parameters
- Click "Save Settings" to apply changes

#### 3. Model Interaction

- After model loading is complete:
- Click **"New Conversation"**
- Enter your question (e.g., "Explain the basics of quantum computing")
- Click the send button to get a response

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator libraryimplemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutralkernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multipleAI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. Forupstream model users, it provides unified compilation capabilities across multiple backends; for downstream chip manufacturers, it offers examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to supportthe entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## **FlagEval Evaluation Framework**
 FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and tools to help researchers assess model and training algorithm performance. It features:
 - **Multi-dimensional Evaluation**: Supports 800+ modelevaluations across NLP, CV, Audio, and Multimodal fields,covering 20+ downstream tasks including language understanding and image-text generation.
 - **Industry-Grade Use Cases**: Has completed horizonta1 evaluations of mainstream large models, providing authoritative benchmarks for chip-model performance validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support

# License
The model weights are derived from Xing4.1 and are open-sourced under the
Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

