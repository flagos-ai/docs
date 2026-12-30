---
license: apache-2.0
language:
- zh
- en
---

# Introduction

China Telecom Artificial Intelligence Technology Co., Ltd. has officially released Xing4.0-29B-A4B, a new-generation Xingchen large model built for the AI agent era. The FlagOS open-source community completed Day-0 multi-chip adaptation in parallel. Xing4.0-29B-A4B has finished multi-chip adaptation, accuracy alignment and deployment verification on nine chip platforms, including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Hygon, Iluvatar CoreX, Tsingmicro and ARM, based on the unified FlagOS open-source technology stack. Seven of these AI chips operate at BF16 precision, while the ARM platform offers a W4A8 quantized version. The multi-chip variants have been published on ModelScope and Hugging Face, allowing developers to obtain ready-to-use deployment solutions for respective hardware platforms.

Built upon the TeleChat1-3 series, Xing4.0-29B-A4B is a comprehensively upgraded Xingchen large model. It features a total parameter count of 29B with only 4B activated parameters, adopting the mHC+MLA+MTP architecture. It natively supports a 256K context window, which can be extended to 512K. As China’s first tens-of-billion-parameter large model fully trained on domestic computing power and domestic frameworks, it is deeply optimized for complex engineering tasks. Designed for Agent scenarios, it can efficiently handle long-horizon tasks, support multi-step planning, tool invocation and the execution of complex reasoning chains, delivering powerful agent capabilities at a relatively small parameter scale.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Xing4.0-29B-A4B-Nvidia-Origin | Xing4.0-29B-A4B-MThreads-FlagOS |
|---|---:|---:|
| Math_500 | 97.4 | 95.8 |
| MMLU | 85.72 | 84.24 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3890)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MTT S5000 x8卡 |
| Docker Version | 24.0.9 |
| Operating System | Ubuntu 22.04.4 LTS |
| Driver | MThreads 3.3.5-server; |
| SDK | /usr/local/musa-4.3.5 |
| FlagOS Components | FlagTree 0.6.0 / FlagGems 5.x / plugin-FL sglang_fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/xing4.0-29b-a4b-mthreads001-gems0.0-tree0.6.0-cx0.13.0-pluginnone-vllm0.10.1-sglang0.5.18-sglangfl0.1.0-cp310-pt29-musa43-x64-3.3.5-server:xing4.0-29b-a4b-mthreads-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Xing4.0-29B-A4B-BF16-mthreads-FlagOS --local_dir /data/Xing4.0-29B-A4B
```

### Start the Container
```bash
docker run -d \
  --name xing4-release-formal-20261103 \
  --runtime=mthreads \
  --privileged \
  --network=host \
  --ipc=host \
  --shm-size=1g \
  -e MUSA_VISIBLE_DEVICES=0,1,2,3 \
  -v /data/models/Xing4.0-29B-A4B:/data/models/Xing4.0-29B-A4B:ro \
  -v /data/xing4-release/202611031916/logs:/workspace/release-validation/logs \
  -v /data/xing4-release/202611031916/cache:/workspace/cache \
  -v /data/xing4-release/202611031916/mate-cache:/root/.cache/mate \
  -v /data/xing4-release/202611031916/invalid-bytes:/workspace/release-validation/invalid-bytes-31082-svc1 \
  -w /workspace \
  harbor.baai.ac.cn/flagrelease-public/xing4.0-29b-a4b-mthreads001-gems0.0-tree0.6.0-cx0.13.0-pluginnone-vllm0.10.1-sglang0.5.18-sglangfl0.1.0-cp310-pt29-musa43-x64-3.3.5-server:xing4.0-29b-a4b-mthreads-20261217 \
  -lc 'exec sleep infinity'
```

### Start the Inference Server
```bash
cd /workspace

export PORT=31082
export MODEL_PATH=/data/models/Xing4.0-29B-A4B
export SERVED_MODEL_NAME=Xing4.0-29B-A4B
export RUN_DIR=/workspace/release-validation
export FLAGCX_PATH=/opt/xing4-runtime/flagcx
export LD_LIBRARY_PATH=/opt/xing4-runtime/flagcx/lib:/usr/local/musa/lib:/usr/local/openmpi/lib:/usr/local/musa/mudnn/lib
export TRITON_CACHE_DIR=/workspace/cache/triton
export FLAGGEMS_CACHE_DIR=/workspace/cache/flaggems
export TORCH_EXTENSIONS_DIR=/workspace/cache/torch_extensions
export TVM_FFI_CACHE_DIR=/workspace/cache/tvm-ffi
export XDG_CACHE_HOME=/workspace/cache/xdg

export SGLANG_FL_DIST_BACKEND=flagcx
export SGLANG_FL_FLAGOS_BLACKLIST='arange,arange_start,to_copy,count_nonzero,cumsum,mm,unique,_unique2,unique_dim,unique_consecutive,index_put,index_put_,_index_put_impl_,multinomial,copy,copy_,softmax,_softmax,uniform_,sort,argsort,gather,masked_fill,masked_fill_,topk,exponential_,true_divide_out,argmax,scatter_'
export SGLANG_FL_PER_OP=topk=vendor

export USE_FLAGGEMS=1
export USE_FLAGTUNE=0
export FLAGGEMS_DB_URL='sqlite:////opt/xing4-runtime/config/TunedConfig_mthreads_triton_3_6.db?timeout=300'
export SGLANG_FLAGGEMS_RECORD=1
export SGLANG_FLAGGEMS_LOG_ONCE=1
export SGLANG_FLAGGEMS_LOG_PATH="${RUN_DIR}/logs/flaggems-31082.log"
export SGLANG_FL_DISPATCH_DEBUG=1
export SGLANG_FL_DISPATCH_LOG="${RUN_DIR}/logs/dispatch-31082.log"

export MCCL_SOCKET_IFNAME=bond0
export GLOO_SOCKET_IFNAME=bond0
export MCCL_TIMEOUT=14400
export MUSA_LAUNCH_BLOCKING=0
export TORCH_COMPILE_DISABLE=1

export SGLANG_ALLOW_OVERWRITE_LONGER_CONTEXT_LEN=1
export SGLANG_SET_CPU_AFFINITY=1
export SGLANG_MOE_PADDING=1
export SGLANG_MOE_CONFIG_DIR=/opt/xing4-runtime/config/moe_candidate216
export SGLANG_USE_MUSA_FUSED_KERNEL=1
export SGLANG_USE_DEEPGEMM_BMM=0
export SGLANG_OPT_DEEPGEMM_HC_PRENORM=0
export SGLANG_OPT_USE_TILELANG_MHC_PRE=0
export SGLANG_OPT_USE_TILELANG_MHC_POST=0

export XINGCHEN4_MHC_HIN_IMPL=torch
export XINGCHEN4_MHC_HOUT_IMPL=vendor
export XINGCHEN4_MHC_SANITIZE=1
export SGLANG_SANITIZE_NAN_LOGITS=1
export SGLANG_SAFE_MAX_COMPLETION_TOKENS=99000
export SGLANG_INVALID_BYTES_LOG_DIR="${RUN_DIR}/invalid-bytes-31082-svc1"

nohup /root/.virtualenvs/sglang-0.5.6/bin/python -m sglang.launch_server \
  --model-path "${MODEL_PATH}" \
  --served-model-name "${SERVED_MODEL_NAME}" \
  --tp-size 4 \
  --host 0.0.0.0 \
  --port "${PORT}" \
  --trust-remote-code \
  --context-length 100000 \
  --default-chat-template-kwargs '{"enable_thinking":true}' \
  --cuda-graph-backend-decode full \
  --cuda-graph-bs-decode 1 2 4 8 16 32 64 \
  --max-running-requests 64 \
  --enable-dynamic-batch-tokenizer \
  --dynamic-batch-tokenizer-batch-size 64 \
  --dynamic-batch-tokenizer-batch-timeout 3.0 \
  --max-total-tokens 800000 \
  --disable-radix-cache \
  --cuda-graph-backend-prefill disabled \
  --chunked-prefill-size 49152 \
  --max-prefill-tokens 100000 \
  --moe-runner-backend triton \
  --disable-custom-all-reduce \
  --disable-shared-experts-fusion \
  --watchdog-timeout 18000 \
  --disable-overlap-schedule \
  --mem-fraction-static 0.80 \
  >"${RUN_DIR}/logs/service-31082.log" 2>&1 </dev/null &
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:31082/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Xing4.0-29B-A4B",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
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
The model weights are derived from XingChen-AGI/Xing4.0-29B-A4B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
| Metrics      | Xing4.0-29B-A4B-Nvidia-Origin | Xing4.0-29B-A4B-Mthreads-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| GPQA_Diamond | 62.63 | Evaluating   |
