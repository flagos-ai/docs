---
license: apache-2.0
language:
- zh
- en
---

# Introduction
Alibaba’s open-source multimodal MoE model **Qwen4-35B-A3B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS’s unified multi-chip software stack, the community has released **11 deployment variants for 10 different chips**, catering to requirements ranging from 16-bit to 4-bit quantization. The BF16 variant supports chips from T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads and Iluvatar. Additional variants include the W4A16 build for Iluvatar MR100, the W8A8 build for AMD, and the W4A8 build for Mac ARM CPUs. The model packages are available via FlagRelease entries on both ModelScope and Hugging Face. This adaptation extends deployment coverage from data centers to personal endpoints, enabling industry partners to integrate the new model into their existing computing hardware and products.

Qwen4-35B-A3B is a natively multimodal MoE model open-sourced by Alibaba Qwen. It accepts text, image and video inputs, activates only 3B parameters per inference run, and natively supports a 1M-token context window. Built with a hybrid architecture combining linear attention and sparse attention, it delivers improved capabilities for long-horizon agent workflows and specialized task handling. According to official Qwen benchmark results, the model scores **61.8** on the software engineering benchmark DeepSWE v1.1 and **57.9** on the task automation benchmark AutomationBench-AA. Both scores outperform Qwen3.8-Flash-Next, and the model beats Qwen3.8-27B and Inkling2 Mini across most evaluated benchmarks. Released under the Apache 2.0 license with open weights, it is suitable for use cases such as long-document analysis, enterprise knowledge bases and edge deployment.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Kunlunxin** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result
| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Kunlunxin-FlagOS |
|---|---|---|
| Math_500     | 90.98                          | Evaluating                           |
| GPQA_Diamond | 82.65                          | Evaluating                           |
| Mmbench_en   | 91.8                           | Evaluating                           |
| MmStar       | 78.53                          | Evaluating                           |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | P800 x1卡 |
| Docker Version | Docker version 20.10.12 |
| Operating System | 22.04 LTS |
| Driver | 5.0.21.47 |
| SDK | 5.0.21 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagos-inner-models-release/qwen4-35b-a3b-mthreads001-gems5.4.0-tree0.7.0-cx0.14.1-plugin0.5.0-vllm0.32.0-sglangnone-sglangflnone-cp310-pt29-musanone-x64-none:202612040254
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen4-35B-A3B-BF16-kunlunxin-FlagOS
```

### Start the Container
```bash
docker run -d --name qwen4-official \
  --privileged \
  --network host --ipc host \
  --shm-size 128g \
  -v /public-flash:/data/models:ro \
  -v /data/flagos/qwen4-35b-a3b:/workspace \
  --device /dev/xpuctrl \
  --device /dev/xpu0 --device /dev/xpu1 ... --device /dev/xpu7 \
  -w /workspace \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagos-inner-models-release/qwen4-35b-a3b-mthreads001-gems5.4.0-tree0.7.0-cx0.14.1-plugin0.5.0-vllm0.32.0-sglangnone-sglangflnone-cp310-pt29-musanone-x64-none:202612040254 \
  -lc 'sleep infinity'
docker exec -it qwen4-official /bin/bash
```

### Start the Inference Server
```bash
set -euo pipefail
source /etc/bash_env.sh
export XPU_VISIBLE_DEVICES=${GPU:-7}
export CUDA_VISIBLE_DEVICES=0
export VLLM_PLUGINS=fl USE_FLAGGEMS=1 GEMS_VENDOR=kunlunxin
export P800_PLE_TENSOR_ONLY=1 P800_QSA_SPLIT=1 P800_QSA_SPLIT_MIN_ROWS=1024 \
       P800_QSA_PREP_PATCH=1 P800_QSA_IDX_FIX=1 P800_QSA_OOMFIX=1 P800_PLE_NOPREF=1 \
       P800_MM=1 TRITONXPU_UNROLL_NUM=1 TRITONXPU_BUDGET_TILING=0
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
export PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True

exec /flagos/bin/python /workspace/prod_runtime/serve_prod.py serve /workspace/model-qwen4-exp-1202 \
  --served-model-name Qwen4-35B-A3B-1203 \
  --host 0.0.0.0 --port ${PORT:-9000} --tensor-parallel-size 1 --dtype bfloat16 \
  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --block-size 128 --gpu-memory-utilization 0.85 \
  --no-enable-prefix-caching --mamba-ssm-cache-dtype float32 \
  --engram-config '{"cpu_offload": true}' \
  --limit-mm-per-prompt '{"image":1,"video":0}' \
  --mm-processor-kwargs '{"max_pixels":262144}' --skip-mm-profiling \
  --trust-remote-code --reasoning-parser qwen3 \
  --compilation-config '{"cudagraph_mode":"NONE"}'
```

## Service Invocation
### Invocation Script (Text)
```bash
curl -sS -m 600 http://127.0.0.1:30130/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"Qwen4-35B-A3B-1203","messages":[{"role":"user","content":"What is 17 multiplied by 23? Reply with only the number."}],"max_tokens":256,"temperature":0.0,"top_p":1.0,"chat_template_kwargs":{"enable_thinking":false}}'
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
The model weights are derived from Qwen4-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

