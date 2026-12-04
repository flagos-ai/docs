---
language:
- en
---

# Introduction
Alibaba’s open-source multimodal MoE model **Qwen4-35B-A3B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS’s unified multi-chip software stack, the community has released **11 deployment variants for 10 different chips**, catering to requirements ranging from 16-bit to 4-bit quantization. The BF16 variant supports chips from T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads and Iluvatar. Additional variants include the W4A16 build for Iluvatar MR100, the W8A8 build for AMD, and the W4A8 build for Mac ARM CPUs. The model packages are available via FlagRelease entries on both ModelScope and Hugging Face. This adaptation extends deployment coverage from data centers to personal endpoints, enabling industry partners to integrate the new model into their existing computing hardware and products.

Qwen4-35B-A3B is a natively multimodal MoE model open-sourced by Alibaba Qwen. It accepts text, image and video inputs, activates only 3B parameters per inference run, and natively supports a 1M-token context window. Built with a hybrid architecture combining linear attention and sparse attention, it delivers improved capabilities for long-horizon agent workflows and specialized task handling. According to official Qwen benchmark results, the model scores **61.8** on the software engineering benchmark DeepSWE v1.1 and **57.9** on the task automation benchmark AutomationBench-AA. Both scores outperform Qwen3.8-Flash-Next, and the model beats Qwen3.8-27B and Inkling2 Mini across most evaluated benchmarks. Released under the Apache 2.0 license with open weights, it is suitable for use cases such as long-document analysis, enterprise knowledge bases and edge deployment.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Nvidia** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.


# Evaluation Results
## Benchmark Result
| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Nvidia-FlagOS |
|---|---|---|
| Math_500     | 90.98                          | Evaluating                           |
| GPQA_Diamond | 82.65                          | 85.86                                |
| Mmbench_en   | 91.8                           | Evaluating                           |
| MmStar       | 78.53                          | Evaluating                           |
### Performance

**Matched run:** GPU memory utilization 0.96 on both stacks, client concurrency 64.

| Input / output | Stack | Input (tok/s) | Output (tok/s) | Total (tok/s) | P95 TTFT (s) | P95 TPOT (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 4K / 1K | Native | 6,894 | 1,724 | 8,618 | 22.53 | 31.61 |
| 4K / 1K | FlagOS | 6,823 | 1,706 | 8,529 | 23.73 | 34.28 |
| 16K / 1K | Native | 16,241 | 1,015 | 17,256 | 55.15 | 24.06 |
| 16K / 1K | FlagOS | 16,374 | 1,023 | 17,398 | 48.70 | 25.77 |
| 32K / 1K | Native | 22,373 | 699 | 23,072 | 79.89 | 18.03 |
| 32K / 1K | FlagOS | 21,235 | 664 | 21,899 | 85.68 | 19.81 |

**FlagOS run at 0.972 GPU memory utilization:** 128 requests per round, 4,096/16,384/32,768 input tokens, 1,024 output tokens, client concurrency 64. Results average rounds 2 and 3.

| Input / output | Peak active requests | Input (tok/s) | Output (tok/s) | Total (tok/s) | P95 TTFT (s) | P95 TPOT (ms) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 4K / 1K | 49 | 7,743 | 1,936 | 9,679 | 24.13 | 35.62 |
| 16K / 1K | 26 | 16,407 | 1,025 | 17,433 | 50.15 | 22.79 |
| 32K / 1K | 16 | 22,689 | 709 | 23,398 | 76.36 | 22.05 |

Single-request 4K / 1K: **162.1 decode tok/s** (after the first token), 6.17 ms mean TPOT, and 160.2 output tok/s including prefill.

TTFT is time to first token. TPOT is time per output token after the first token. Total throughput includes input and output tokens.

# User Guide

## Environment Setup

| Item | Reference environment |
| --- | --- |
| Accelerator | 1 × NVIDIA H100 (80 GB) |
| Device runtime | CUDA and NVIDIA Container Toolkit |
| Serving framework | vLLM 0.34.0+empty with vllm-plugin-FL |
| Model | Qwen4-35B-A3B, 1202 checkpoint |

## Operation Steps

### Download FlagOS Image

The FlagRelease image will be published separately. Set `QWEN_FLAGRELEASE_IMAGE` to the published image reference when it is available.

```bash
docker pull "${QWEN_FLAGRELEASE_IMAGE:?Set the published image reference}"
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen4-35B-A3B-BF16-nvidia-FlagOS
```
### Start the Container

```bash
MODEL_DIR=$(realpath -e "${QWEN_MODEL_DIR:?Set the 1202 checkpoint directory}")
test -r "$MODEL_DIR/config.json"

docker run --rm --name qwen4-1202-flagos --shm-size=32g \
  --gpus "device=${QWEN_GPU:-0}" \
  -p 127.0.0.1:8000:8000 \
  --mount "type=bind,src=$MODEL_DIR,dst=/models/qwen4-1202,readonly" \
  "${QWEN_FLAGRELEASE_IMAGE:?Set the published image reference}"
```

### Start the Server

The release image entrypoint is intended to start the server. Wait for the model list before sending requests.

```bash
curl -fsS http://127.0.0.1:8000/v1/models
```

## Service Invocation

### Invocation Script

```bash
model_id=$(curl -fsS http://127.0.0.1:8000/v1/models | jq -er '.data[0].id')
jq -n --arg model "$model_id" \
  '{model:$model,messages:[{role:"user",content:"What is 7 plus 5?"}],max_tokens:64}' |
  curl -fsS http://127.0.0.1:8000/v1/chat/completions \
    -H 'Content-Type: application/json' --data-binary @-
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
The model weights are derived from Qwen/Qwen4-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

