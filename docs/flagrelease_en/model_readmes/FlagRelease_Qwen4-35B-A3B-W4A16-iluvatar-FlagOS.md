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
- Released **FlagOS-Iluvatar** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: results from the FlagOS software stack are
  compared against a native vLLM 0.32 reference on the same weights.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Iluvatar-FlagOS |
|---|---|---|
| Math_500     | 93.8                           | 94.6                                 |
| GPQA_Diamond | 84.85                          | Evaluating                           |
| Mmbench_en   | 93.2                           | Evaluating                           |
| MmStar       | 79.93                          | Evaluating                           |
Each request used 4,096 input tokens and generated 1,024 output tokens through the HTTP API. Each concurrency was warmed up before one timed run. B2 decode counts tokens from both streams during their shared decode interval. End-to-end output throughput includes the wait for the first token.

| Batch | Time to first token per request (s) | Decode (tok/s) | End-to-end output (tok/s) |
|---|---|---:|---:|
| 1 | 2.07 | 49.22 | 44.80 |
| 2 | 2.94 / 4.70 | 77.18 | 65.67 |

All three output streams matched the earlier run on the same ModelScope weights for all 1,024 tokens per stream at fixed request order. The r2 validation covered inference and throughput. MATH-500 and GPQA-Diamond scores for this specific image are unmeasured. [Benchmark measurements](evidence/online-results.json)

## User guide

### Environment

| Component | Release configuration |
|---|---|
| Host | Linux x86_64, Iluvatar driver 5.0.0, COREX driver libraries under `/usr/local/corex/lib64` |
| Runtime | COREX 4.5.0, Python 3.12.11, PyTorch 2.10.0+corex.4.5.0, FlagTree 0.7.0+iluvatar3.6 |
| vLLM | 0.32.0+empty, `5df63a7203cd` |
| Weights | 33 safetensors shards from the pinned ModelScope revision, mounted read-only at `/model` |
| Container name | `qwen4-mr100` |
| API model name | `qwen4-w4a16` |

### 1. Download the FlagOS image

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/flagrelease-qwen4-35b-a3b-w4a16-iluvatar-tree_0.7.0_iluvatar3.6-gems_27dc16d8-vllm_0.32.0_empty-plugin_11e49096-cx_none-python_3.12.11-torch_2.10.0_corex.4.5.0-pcp_corex4.5.0-gpu_mr-v100-arc_amd64-driver_none:202612040507

export IMAGE_REF="harbor.baai.ac.cn/flagrelease-public/flagrelease-qwen4-35b-a3b-w4a16-iluvatar-tree_0.7.0_iluvatar3.6-gems_27dc16d8-vllm_0.32.0_empty-plugin_11e49096-cx_none-python_3.12.11-torch_2.10.0_corex.4.5.0-pcp_corex4.5.0-gpu_mr-v100-arc_amd64-driver_none:202612040507"
```

For an offline installation, load the archive and select its local tag in the same host shell.

```bash
docker load -i mr100-w4a16-fl-r2.docker.tar.gz
export IMAGE_REF=flagos/qwen4-mr100-w4a16:20261204-r2
```

### 2. Download the model from ModelScope

```bash
modelscope download --model FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS

export MODEL_DIR=/data/models/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS
modelscope download FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS \
  --revision 9903519c1d8305dc2da11a37fe84acc24ecb9b04 \
  --local-dir "$MODEL_DIR"
```

### 3. Start the container

Run the next two steps in the same host shell. Select an available physical GPU. This example selects card 6 and exposes one GPU in the container. The HTTP port binds to the host loopback address.

```bash
export MR100_CARD=6
docker run -d --name qwen4-mr100 \
  --device="/dev/iluvatar${MR100_CARD}" --device=/dev/itrctl \
  --device=/dev/itrlink --device=/dev/itr_peerm_dev0 \
  --ipc=host --ulimit memlock=-1:-1 \
  -v /usr/local/corex/lib64:/hostdrv:ro \
  -v "$MODEL_DIR:/model:ro" \
  -p 127.0.0.1:8000:8000 \
  --entrypoint sleep "$IMAGE_REF" infinity
```

### 4. Start the vLLM inference server

Run this on the host. It starts vLLM inside the container and sends server output to `docker logs`.

```bash
docker exec -d qwen4-mr100 bash -c \
  'exec /opt/flagos/bin/image-entrypoint >/proc/1/fd/1 2>/proc/1/fd/2'
docker logs -f qwen4-mr100
```

For a one-command launch, end the preceding `docker run` command with `"$IMAGE_REF"` in place of `--entrypoint sleep "$IMAGE_REF" infinity`. The default entry point then starts the same vLLM service automatically. Use one launch method per container.

**Expanded vLLM command.** For the pinned checkpoint, the entry point creates a temporary `MODEL_PATH` that links to the mounted weight files and the included compatibility configuration. It then runs `/opt/flagos/bin/serve-model`. The following is the actual command executed by that script after it sets the runtime environment. `"$@"` forwards additional entry-point arguments.

```bash
exec vllm serve "${MODEL_PATH:-/model}" \
  --served-model-name qwen4-w4a16 \
  --host 0.0.0.0 \
  --port 8000 \
  --dtype bfloat16 \
  --tensor-parallel-size 1 \
  --max-num-seqs 4 \
  --max-model-len 33792 \
  --max-num-batched-tokens 2048 \
  --gpu-memory-utilization .95 \
  --kv-cache-memory-bytes 4294967296 \
  --no-enable-prefix-caching \
  --trust-remote-code \
  --language-model-only \
  --moe-backend triton \
  --engram-config '{"cpu_offload":true}' \
  --compilation-config '{"cudagraph_capture_sizes":[1,2,3,4],"cudagraph_mode":"FULL_DECODE_ONLY"}' \
  "$@"
```

| Runtime setting | Value |
|---|---|
| Plugin and backend | `VLLM_PLUGINS=fl`, `GEMS_VENDOR=iluvatar` |
| GPU inside the container | `CUDA_VISIBLE_DEVICES=0` |
| FL operator exclusions | `VLLM_FL_FLAGOS_BLACKLIST=sort,sort_stable,slice` |
| MR100 kernel settings | `VLLM_FL_MR100_NATIVE=1`, `MR100_TLE_TRIAL=1`, `MR100_TLE_QSA_TRIAL=1` |
| Decode CUDA Graphs | `FULL_DECODE_ONLY`, batch sizes 1, 2, 3 and 4 |

Cold startup loads 33 weight shards, warms up Triton kernels and captures CUDA Graphs. Wait for `Application startup complete` before sending requests. To inspect both launch scripts and all environment switches directly:

```bash
docker run --rm --entrypoint cat "$IMAGE_REF" \
  /opt/flagos/bin/image-entrypoint /opt/flagos/bin/serve-model
```

## Service invocation

Run these commands on the host. The expected answer contains `北京`.

```bash
curl -fsS http://127.0.0.1:8000/health
curl -fsS http://127.0.0.1:8000/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"qwen4-w4a16","messages":[{"role":"user","content":"中国的首都是哪里？请只回答城市名。"}],"temperature":0,"max_tokens":64,"chat_template_kwargs":{"enable_thinking":false}}'
```

## Model and image contents

The pinned configuration uses published Qwen4 MoE architecture identifiers. The image maps these to the Qwen4 Exp identifiers supported by this vLLM build and preserves BF16 ngram CPU offload. Model files remain read-only on the host. The image includes an offline quick-start at `/opt/flagos/README.md` and the developer archive at `/opt/flagos/support/build-and-validation.tar.gz`.

The ModelScope model card lists Apache 2.0 for the model weights. [Model card](https://modelscope.cn/models/FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS)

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
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## FlagCX
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## FlagEval Evaluation Framework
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
The model weights are derived from Qwen/Qwen4-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

