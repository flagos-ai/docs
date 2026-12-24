---
license: apache-2.0
language:
- zh
- en
---

# Introduction
The FlagOS Community of Zhongzhi has completed Day 0 cross-chip adaptation for the open-source version of Zhipu GLM-5.4. Built on FlagOS’s unified and open multi-chip AI system software stack, it provides basic optimized images covering nine chip platforms, as well as Token Factory editions for Hygon, Moore Threads and Huawei Ascend, offering diverse options for model development and validation, enterprise private deployment and large-scale inference services. This Day 0 adaptation officially rolls out the FlagOS-based GLM-5.4 Ascend Token Factory edition. Qingmao Intelligence, a vendor focusing on the large-scale commercial operation of domestic computing power and model inference, has taken the lead in finishing the adaptation and deployment of this version and immediately launched the Token Factory based on Ascend 910C supernodes.

GLM-5.4 is Zhipu’s flagship model and its first to adopt the Loop Transformer recurrent architecture. It runs two rounds of recurrent computation on the middle 28 layers of the network to extend the model’s effective computational depth without raising its parameter count. According to Zhipu’s official introduction, GLM-5.4 reaches the intelligence capability of a 2–3T-scale model with a parameter size of 750B. Benefiting from the synergistic enhancement of code generation and visual understanding capabilities, GLM-5.4 further expands the application boundary of generalized coding. It can write code and call professional tools to accomplish sophisticated tasks including video creation, game development, 3D modeling and mechanical design. In Zhipu’s real-scenario coding practical benchmark of 200 cases, GLM-5.4 achieved outstanding results in visual programming, visual recreation and long-horizon tasks.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Kunlunxin** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | P800 x16卡 |
| Docker Version | 24.0.7 |
| Operating System | Ubuntu 22.04.4 LTS |
| Driver | 5.19.0.0 |
| SDK | 5.19.0.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/glm-5.4-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612240518
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/GLM-5.4-INT8-kunlunxin-FlagOS
```

### Start the Container
```bash
docker run -d --name glm54-w8a8-serve \
  --init --network host --ipc host --privileged \
  --ulimit memlock=-1:-1 \
  --mount type=bind,src=/data/models/GLM-5.4-W8A8,dst=/data/models/GLM-5.4-W8A8,readonly \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/glm-5.4-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612240518 \
  -c 'exec sleep infinity'
docker exec -it glm54-w8a8-serve /bin/bash
```

### Start the Inference Server

```bash
# node 1
docker exec -d glm54-w8a8-serve \
  env -i HOME=/root TZ=Asia/Shanghai /bin/bash -c '
set -euo pipefail
ulimit -l unlimited

r=/opt/glm-p75
export VIRTUAL_ENV="$r/opt/sglang_kunlun"
export VENV="$VIRTUAL_ENV"
export PATH="$VIRTUAL_ENV/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
s="$VIRTUAL_ENV/lib/python3.12/site-packages"
export LD_LIBRARY_PATH="$s/torch_xmlir:$r/usr/local/xre/so:$r/usr/local/xccl/so:$r/usr/local/xcudart/lib:$r/usr/local/lib:/usr/lib/x86_64-linux-gnu:/usr/lib64:$r/root/.local/share/uv/python/cpython-3.12.16-linux-x86_64-gnu/lib:$s/torch/lib:$s/kunlun_ops"

export GLM_HOME="$r/data/glm54_sglang_flagos"
export GLM_PLUGIN_DIR="$GLM_HOME/src/glm_loop_plugin"
export PYTHONPATH="$GLM_HOME/src:$GLM_HOME/base:$GLM_PLUGIN_DIR:$r/workspace/scripts/perf1212/src/build/lib.linux-x86_64-cpython-312:$r/opt/FlagGems/src:$r/workspace/sglang-kunlun:$r/workspace/sglang/python:$r/workspace/scripts/perf1212/black"
export PYTHONNOUSERSITE=1 PYTHONUNBUFFERED=1 LANG=C.UTF-8
export SGLANG_PLATFORM=kunlun SGLANG_PLUGINS=kunlun,kunlun_hooks,sglang_fl
export SGLANG_EXTERNAL_MODEL_PACKAGE=sglang_glm_loop SGLANG_USE_XPU=1
export SGLANG_FL_CONFIG="$GLM_HOME/base/sglang_fl/dispatch/config/kunlunxin.yaml"
export SGLANG_FL_STRICT=1 SGLANG_FL_PER_OP="topk=impl:vendor.glm_topk;rms_norm=impl:vendor.glm_rms_norm"
export USE_FLAGGEMS=1 GEMS_VENDOR=kunlunxin DSV4_MOE_PRESORT_TORCH=0
export SGLANG_FLAGGEMS_RECORD=1 SGLANG_FLAGGEMS_LOG_PATH=/tmp/flaggems_aten.txt
export SGLANG_SKIP_SGL_KERNEL_VERSION_CHECK=1 TRITON_BACKENDS_IN_TREE=1
export XPU_USE_FAST_SWIGLU=1 XMLIR_ENABLE_FAST_FC=1 CUDA_GRAPH_OPTIMIZE_STREAM=1
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 XPU_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export SGLANG_SET_CPU_AFFINITY=1 OMP_NUM_THREADS=4 TOKENIZERS_PARALLELISM=false
export GLM_RANK0_IP=10.1.14.250 GLM_RANK1_IP=10.1.14.158
export MASTER_ADDR="$GLM_RANK0_IP" MASTER_PORT=29500 DIST_INIT_ADDR="$GLM_RANK0_IP:29500"
export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 TP_SOCKET_IFNAME=bond0 BKCL_SOCKET_IFNAME=bond0
export BKCL_USE_RDMA=1 BKCL_ENABLE_XDR=1 BKCL_GID_INDEX=3
export BKCL_RDMA_NICS=ens101,ens102,ens103,ens104,ens105,ens106,ens107,ens108

export GLM_NATIVE_PREFILL=1 GLM_NATIVE_PREFILL_SPLIT=1 GLM_PREFILL_COMPACT_DUAL=1
export GLM_ADAPTIVE_PAIRED_PREFILL=1 GLM_PREFILL_THREE_WAY=1 GLM_REUSE_DUAL_MASK=1
export GLM_DRAFT_BF16=1 GLM_TAIL_SECOND_DRAFT=1 GLM_TAIL_PREFILL_INTERVAL=1
export GLM_TAIL_PAIR_ROWS=1,2,8,32 GLM_TEXT_WIDE_VERIFY=1 GLM_TEXT_SHARD_VOTE=1
export GLM_CONTEXT_LENGTH=65536 SGLANG_MAX_NEW_TOKENS_LIMIT=32768
export GLM_MAX_RUNNING_REQUESTS=128 GLM_MEM_FRACTION_STATIC=0.915 GLM_CHUNKED_PREFILL_SIZE=4096
export GLM_NODE_RANK="$1"

cd "$GLM_HOME"
exec python "$GLM_PLUGIN_DIR/glm_loop_bootstrap.py" \
  --model-path /data/models/GLM-5.4-W8A8 --served-model-name glm-5.4 \
  --host 0.0.0.0 --port 30000 --trust-remote-code --reasoning-parser glm45 \
  --dtype bfloat16 --context-length 65536 \
  --nnodes 2 --node-rank "$1" --dist-init-addr "$DIST_INIT_ADDR" \
  --tensor-parallel-size 16 --ep-size 16 --attention-backend dsa --page-size 64 \
  --mem-fraction-static 0.915 --max-running-requests 128 \
  --chunked-prefill-size 4096 --max-prefill-tokens 16384 \
  --disable-radix-cache --disable-custom-all-reduce --moe-a2a-backend none \
  --disable-overlap-schedule --cuda-graph-backend-decode disabled \
  --cuda-graph-backend-prefill disabled \
  --prefill-decode-interval 1 --prefill-decode-interval-min-bs 32 --log-level info \
  >/tmp/glm54-server.log 2>&1
' _ 0
```

```bash
# node 2
docker exec -d glm54-w8a8-serve \
  env -i HOME=/root TZ=Asia/Shanghai /bin/bash -c '
set -euo pipefail
ulimit -l unlimited

r=/opt/glm-p75
export VIRTUAL_ENV="$r/opt/sglang_kunlun"
export VENV="$VIRTUAL_ENV"
export PATH="$VIRTUAL_ENV/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
s="$VIRTUAL_ENV/lib/python3.12/site-packages"
export LD_LIBRARY_PATH="$s/torch_xmlir:$r/usr/local/xre/so:$r/usr/local/xccl/so:$r/usr/local/xcudart/lib:$r/usr/local/lib:/usr/lib/x86_64-linux-gnu:/usr/lib64:$r/root/.local/share/uv/python/cpython-3.12.16-linux-x86_64-gnu/lib:$s/torch/lib:$s/kunlun_ops"

export GLM_HOME="$r/data/glm54_sglang_flagos"
export GLM_PLUGIN_DIR="$GLM_HOME/src/glm_loop_plugin"
export PYTHONPATH="$GLM_HOME/src:$GLM_HOME/base:$GLM_PLUGIN_DIR:$r/workspace/scripts/perf1212/src/build/lib.linux-x86_64-cpython-312:$r/opt/FlagGems/src:$r/workspace/sglang-kunlun:$r/workspace/sglang/python:$r/workspace/scripts/perf1212/black"
export PYTHONNOUSERSITE=1 PYTHONUNBUFFERED=1 LANG=C.UTF-8
export SGLANG_PLATFORM=kunlun SGLANG_PLUGINS=kunlun,kunlun_hooks,sglang_fl
export SGLANG_EXTERNAL_MODEL_PACKAGE=sglang_glm_loop SGLANG_USE_XPU=1
export SGLANG_FL_CONFIG="$GLM_HOME/base/sglang_fl/dispatch/config/kunlunxin.yaml"
export SGLANG_FL_STRICT=1 SGLANG_FL_PER_OP="topk=impl:vendor.glm_topk;rms_norm=impl:vendor.glm_rms_norm"
export USE_FLAGGEMS=1 GEMS_VENDOR=kunlunxin DSV4_MOE_PRESORT_TORCH=0
export SGLANG_FLAGGEMS_RECORD=1 SGLANG_FLAGGEMS_LOG_PATH=/tmp/flaggems_aten.txt
export SGLANG_SKIP_SGL_KERNEL_VERSION_CHECK=1 TRITON_BACKENDS_IN_TREE=1
export XPU_USE_FAST_SWIGLU=1 XMLIR_ENABLE_FAST_FC=1 CUDA_GRAPH_OPTIMIZE_STREAM=1
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 XPU_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export SGLANG_SET_CPU_AFFINITY=1 OMP_NUM_THREADS=4 TOKENIZERS_PARALLELISM=false
export GLM_RANK0_IP=10.1.14.250 GLM_RANK1_IP=10.1.14.158
export MASTER_ADDR="$GLM_RANK0_IP" MASTER_PORT=29500 DIST_INIT_ADDR="$GLM_RANK0_IP:29500"
export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 TP_SOCKET_IFNAME=bond0 BKCL_SOCKET_IFNAME=bond0
export BKCL_USE_RDMA=1 BKCL_ENABLE_XDR=1 BKCL_GID_INDEX=3
export BKCL_RDMA_NICS=ens101,ens102,ens103,ens104,ens105,ens106,ens107,ens108

export GLM_NATIVE_PREFILL=1 GLM_NATIVE_PREFILL_SPLIT=1 GLM_PREFILL_COMPACT_DUAL=1
export GLM_ADAPTIVE_PAIRED_PREFILL=1 GLM_PREFILL_THREE_WAY=1 GLM_REUSE_DUAL_MASK=1
export GLM_DRAFT_BF16=1 GLM_TAIL_SECOND_DRAFT=1 GLM_TAIL_PREFILL_INTERVAL=1
export GLM_TAIL_PAIR_ROWS=1,2,8,32 GLM_TEXT_WIDE_VERIFY=1 GLM_TEXT_SHARD_VOTE=1
export GLM_CONTEXT_LENGTH=65536 SGLANG_MAX_NEW_TOKENS_LIMIT=32768
export GLM_MAX_RUNNING_REQUESTS=128 GLM_MEM_FRACTION_STATIC=0.915 GLM_CHUNKED_PREFILL_SIZE=4096
export GLM_NODE_RANK="$1"

cd "$GLM_HOME"
exec python "$GLM_PLUGIN_DIR/glm_loop_bootstrap.py" \
  --model-path /data/models/GLM-5.4-W8A8 --served-model-name glm-5.4 \
  --host 0.0.0.0 --port 30000 --trust-remote-code --reasoning-parser glm45 \
  --dtype bfloat16 --context-length 65536 \
  --nnodes 2 --node-rank "$1" --dist-init-addr "$DIST_INIT_ADDR" \
  --tensor-parallel-size 16 --ep-size 16 --attention-backend dsa --page-size 64 \
  --mem-fraction-static 0.915 --max-running-requests 128 \
  --chunked-prefill-size 4096 --max-prefill-tokens 16384 \
  --disable-radix-cache --disable-custom-all-reduce --moe-a2a-backend none \
  --disable-overlap-schedule --cuda-graph-backend-decode disabled \
  --cuda-graph-backend-prefill disabled \
  --prefill-decode-interval 1 --prefill-decode-interval-min-bs 32 --log-level info \
  >/tmp/glm54-server.log 2>&1
' _ 1
```

## Service Invocation
### Invocation Script (Text)
```bash
curl --noproxy '*' --fail-with-body -sS \
  http://127.0.0.1:30000/v1/chat/completions \
  -H 'Content-Type: application/json' \
  --data-raw '{"model":"glm-5.4","messages":[{"role":"user","content":"17 加 25 等于多少？请只回复数字。"}],"temperature":0,"max_tokens":128}'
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
The model weights are derived from ZhipuAI/GLM-5.4 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
