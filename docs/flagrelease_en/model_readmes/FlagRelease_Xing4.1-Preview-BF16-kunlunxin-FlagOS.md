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
- Released **FlagOS-Kunlunxin** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result
| Metrics | Xing4.1-Preview-Nvidia-Origin | Xing4.1-Preview-Kunlunxin-FlagOS |
|---|---|---|
| Math-500     | 94.19                          | 96.02                                |
| GPQA_Diamond | 89.58                          | 94.05                                |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | P800 x8卡 |
| Docker Version | Docker version 20.10.12 |
| Operating System | 22.04 LTS |
| Driver | 5.0.21.47 |
| SDK | 5.0.21 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/xing4.1-preview-kunlunxin001-gems5.4.0-tree0.7.0-cx0.13.0-plugin0.3.0-vllm0.24.0-sglangnone-sglangflnone-cp310-pt29-xrtnone-x64-515.58:202611290338
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Xing4.1-Preview-BF16-kunlunxin-FlagOS
```

### Start the Container
```bash
docker run -dit \
  --name xing41-preview \
  --network host \
  --ipc private \
  --shm-size 128g \
  --privileged \
  --cap-add SYS_PTRACE \
  --security-opt seccomp=unconfined \
  --security-opt label=disable \
  --ulimit memlock=-1:-1 \
  --ulimit nofile=120000:120000 \
  --ulimit stack=67108864:67108864 \
  --mount type=bind,src=/data/models/Xing4.1-Preview,dst=/data/models/Xing4.1-Preview,readonly \
  -v /data/xing41-preview-runtime-30130/triton-cache:/var/cache/flagos/triton \
  -v /data/xing41-preview-runtime-30130/gems-cache:/var/cache/flagos/gems \
  -v /data/xing41-preview-runtime-30130/logs:/var/log/flagos \
  --workdir /opt/flagos/xing41-preview \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/xing4.1-preview-kunlunxin001-gems5.4.0-tree0.7.0-cx0.13.0-plugin0.3.0-vllm0.24.0-sglangnone-sglangflnone-cp310-pt29-xrtnone-x64-515.58:202611290338 \
  -lc 'exec sleep infinity'
docker exec -it xing41-preview /bin/bash
```

### Start the Inference Server
```bash
export PATH=/root/miniconda/envs/python310_torch29_cuda/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export VLLM_PLUGINS=fl,xing4_0
export VLLM_FL_PLATFORM=kunlunxin
export USE_FLAGGEMS=1
export VLLM_FL_USE_FLAGGEMS_VLLM=1
export FLAGCX_PATH=/workspace/FlagCX
export VLLM_USE_BREAKABLE_CUDAGRAPH=1
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=bmm_out,ge,stack,gt_scalar,where_self,eq_scalar,index_select,sum_dim
export TRITON_CACHE_DIR=/var/cache/flagos/triton
export FLAGGEMS_CACHE_DIR=/var/cache/flagos/gems
export P800_GRAPH_EVIDENCE_DIR=/var/log/flagos/graph
export PYTHONDONTWRITEBYTECODE=1

nohup /root/miniconda/envs/python310_torch29_cuda/bin/python \
  -m vllm.entrypoints.openai.api_server \
  --model /data/models/Xing4.1-Preview \
  --served-model-name Xing4.1-Preview \
  --tensor-parallel-size 8 \
  --dtype bfloat16 \
  --max-model-len 65536 \
  --gpu-memory-utilization 0.88 \
  --max-num-batched-tokens 512 \
  --max-num-seqs 64 \
  --hf-overrides '{"model_type":"deepseek_v32"}' \
  --trust-remote-code \
  --compilation-config '{"mode":0,"cudagraph_mode":"PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32,64],"max_cudagraph_capture_size":64}' \
  --host 0.0.0.0 \
  --port 30130 \
  --tokenizer-mode hf \
  --reasoning-parser xing4_0 \
  --chat-template /opt/flagos/xing41-preview/chat_template.jinja \
  --enable-auto-tool-choice \
  --tool-call-parser xing4_0 \
  --no-enable-prefix-caching \
  --no-async-scheduling \
  > /var/log/flagos/server.log 2>&1 < /dev/null &
```

## Service Invocation
### Invocation Script (Text)
```bash
curl -sS -m 600 http://127.0.0.1:30130/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"Xing4.1-Preview","messages":[{"role":"user","content":"What is 17 multiplied by 23? Reply with only the number."}],"max_tokens":256,"temperature":0.0,"top_p":1.0,"chat_template_kwargs":{"enable_thinking":false}}'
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
The model weights are derived from Xing4.1-Preview and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt


