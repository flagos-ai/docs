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
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.


# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (DCU) | Hygon DCU BW1101 (gfx938) ×8 卡/节点（单卡 143.98 GiB / 147,440 MiB），双节点共 16 卡 |
| Docker Version | 24.0.0 |
| Operating System | Ubuntu 24.04.2 LTS (kernel 6.8.0-87-generic) |
| Driver | 6.4.0-V1.7.0c (hy-smi 1.26.0) |
| SDK | DTK 26.04 (dtk-26.04-DCC2602-0317，ROCm 6.4.0 兼容) |
| AI Stack | vLLM 0.32.0 / vllm-plugin-fl 0.5.0-dev / FlagGems 5.5.0.dev / FlagGems-vllm 0.3.0.dev / FlagTree 0.7.1a1 / torch 2.10.0 / Python 3.10.12 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/glm5.4-hygon001-gems5.5.0-tree0.7.1-cxnone-plugin0.0.0-gemsvllm0.3.0-vllm0.32.0-cp310-pt210-dtk2604-x64-6.4.0-v1.7.0c:202612240225
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/GLM-5.4-FP8-hygon-FlagOS --local_dir /data/models/GLM-5.4
```
> 282 个 safetensors 分片（约 727 GB）。双节点部署时，两台节点需在相同路径 `/data/models/GLM-5.4` 下都有完整权重（可分别下载，或在一台下载后 `rsync -a --exclude='*.incomplete'` 同步到另一台）。

### Start the Container
在两个节点（node 0：`10.13.1.100`，node 1：`10.13.1.196`）上分别执行：
```bash
docker run -d \
    --name glm54-01 \
    --network=host \
    --privileged \
    --ipc=host \
    --shm-size 128G \
    --device=/dev/kfd --device=/dev/mkfd --device=/dev/dri \
    --group-add video \
    --cap-add=SYS_PTRACE \
    --security-opt seccomp=unconfined \
    -u root \
    --ulimit stack=-1:-1 --ulimit memlock=-1:-1 \
    -v /opt/hyhal:/opt/hyhal:ro \
    -v /etc/hfm:/etc/hfm:ro \
    -v /data:/data \
    -v /public-flash:/public-flash \
    -v /public-mixed:/public-mixed \
    harbor.baai.ac.cn/flagrelease-public/glm5.4-hygon001-gems5.5.0-tree0.7.1-cxnone-plugin0.0.0-gemsvllm0.3.0-vllm0.32.0-cp310-pt210-dtk2604-x64-6.4.0-v1.7.0c:202612240225 \
    bash -lc 'sleep infinity'
docker exec -it glm54-01 /bin/bash
```

### Start the Inference Server

以下环境变量和启动命令完全自包含，两个节点（`10.13.1.100` / `10.13.1.196`）容器内各自执行一次。先启动 node 1，再启动 node 0。

#### Environment Variables (both nodes)

```bash
source /opt/dtk-26.04-DCC2602-0317/env.sh

# DCU / vLLM / FlagOS stack
export HIP_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export GEMS_VENDOR=hygon
export VLLM_PLUGINS=fl
export USE_FLAGGEMS=1
export VLLM_FL_PREFER=flagos
export VLLM_FL_PREFER_ENABLED=true
export VLLM_FL_USE_FLAGGEMS_VLLM=1
export MOE_BACKEND=triton
export VLLM_USE_V2_MODEL_RUNNER=1
export VLLM_USE_BREAKABLE_CUDAGRAPH=1
export VLLM_MOE_SKIP_PADDING=1
export AMDGCN_USE_BUFFER_OPS=0
export FLAGGEMS_FLASHMLA_SPARSE_TLE=0
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=1800
export PYTHONUNBUFFERED=1
export TORCHINDUCTOR_AUTOGRAD_CACHE=0
export VLLM_DISABLE_COMPILE_CACHE=1
export PYTORCH_HIP_ALLOC_CONF=expandable_segments:True
export PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True
export HF_HUB_OFFLINE=1
export TRANSFORMERS_OFFLINE=1
export HF_DATASETS_OFFLINE=1

# DTK / Triton
export HSA_FORCE_FINE_GRAIN_PCIE=1
export TRITON_HIP_CLANG_PATH=/opt/dtk-26.04-DCC2602-0317/aillvm-202604/clang-18
export LD_LIBRARY_PATH="/opt/ucx/lib:/opt/mpi/lib:${LD_LIBRARY_PATH:-}"
export UCX_MODULE_DIR=/opt/ucx/lib/ucx
export LD_PRELOAD="/usr/lib/x86_64-linux-gnu/libibverbs.so.1${LD_PRELOAD:+:$LD_PRELOAD}"

# RCCL / IB (dual-node TP=16)
export NCCL_PXN_DISABLE=0
export NCCL_IB_DISABLE=0
export NCCL_SOCKET_IFNAME=eth0
export GLOO_SOCKET_IFNAME=eth0
export NCCL_IB_GID_INDEX=3
export NCCL_IB_QPS_PER_CONNECTION=4
export NCCL_IB_TC=160
export NCCL_IB_TIMEOUT=22
export RCCL_MODEL_MATCHING_DISABLE=1
export NCCL_GRAPH_MIXING_SUPPORT=1
unset NCCL_NET_PLUGIN NCCL_IB_HCA NCCL_TOPO_FILE
unset NCCL_DMABUF_ENABLE NCCL_IB_SPLIT_DATA_ON_QPS NCCL_CROSS_NIC NCCL_NVLS_ENABLE
unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY all_proxy ALL_PROXY
export no_proxy="localhost,127.0.0.1,10.13.1.100,10.13.1.196"
export NO_PROXY="$no_proxy"

# Tuned config / runtime sentinels / MXFP8 -> FP8 load-time conversion
export VLLM_TUNED_CONFIG_FOLDER=/opt/vllm_fl_tuned/moe
export FLAGGEMS_ENABLE_OPLIST_PATH=/tmp/flaggems_enable_oplist.txt
export FL_HYGON_MXFP8_TO_FP8=1
mkdir -p /tmp
printf '%s\n' /opt/vllm_fl_tuned/moe > /tmp/vllm_fl_moe_tuned
touch /tmp/vllm_fl_lightop /tmp/vllm_fl_lightop_topk /tmp/vllm_fl_fastcopy
```

#### Start Node 1 (rank 1, headless, `10.13.1.196`)

```bash
nohup vllm serve /data/models/GLM-5.4 \
    --served-model-name GLM-5.4 \
    --trust-remote-code \
    --distributed-executor-backend mp \
    --distributed-timeout-seconds 1800 \
    --tensor-parallel-size 16 \
    --pipeline-parallel-size 1 \
    --data-parallel-size 1 \
    --load-format safetensors \
    --dtype bfloat16 \
    --disable-custom-all-reduce \
    --moe-backend triton \
    --max-model-len auto \
    --max-num-seqs 64 \
    --max-num-batched-tokens 2048 \
    --gpu-memory-utilization 0.95 \
    --no-enable-log-requests \
    --nnodes 2 --node-rank 1 \
    --master-addr 10.13.1.100 --master-port 29850 \
    --async-scheduling \
    --compilation-config '{"cudagraph_mode":"FULL_AND_PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32,64],"splitting_ops":[]}' \
    --kv-cache-dtype fp8_ds_mla \
    --reasoning-parser glm47 \
    --tool-call-parser glm47 \
    --enable-auto-tool-choice \
    --mm-processor-kwargs '{"videos_kwargs":{"max_image_tokens":240000}}' \
    --mm-encoder-tp-mode data \
    --limit-mm-per-prompt '{"image":1,"video":0}' \
    --headless \
    > /tmp/glm54-service-node1.log 2>&1 &
```

#### Start Node 0 (rank 0, master / API server, `10.13.1.100`)

```bash
nohup vllm serve /data/models/GLM-5.4 \
    --served-model-name GLM-5.4 \
    --trust-remote-code \
    --distributed-executor-backend mp \
    --distributed-timeout-seconds 1800 \
    --tensor-parallel-size 16 \
    --pipeline-parallel-size 1 \
    --data-parallel-size 1 \
    --load-format safetensors \
    --dtype bfloat16 \
    --disable-custom-all-reduce \
    --moe-backend triton \
    --max-model-len auto \
    --max-num-seqs 64 \
    --max-num-batched-tokens 2048 \
    --gpu-memory-utilization 0.95 \
    --no-enable-log-requests \
    --nnodes 2 --node-rank 0 \
    --master-addr 10.13.1.100 --master-port 29850 \
    --async-scheduling \
    --compilation-config '{"cudagraph_mode":"FULL_AND_PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32,64],"splitting_ops":[]}' \
    --kv-cache-dtype fp8_ds_mla \
    --reasoning-parser glm47 \
    --tool-call-parser glm47 \
    --enable-auto-tool-choice \
    --mm-processor-kwargs '{"videos_kwargs":{"max_image_tokens":240000}}' \
    --mm-encoder-tp-mode data \
    --limit-mm-per-prompt '{"image":1,"video":0}' \
    --host 0.0.0.0 --port 8000 \
    > /tmp/glm54-service-node0.log 2>&1 &
```

> 首次启动约 12–15 分钟：加载 282 个分片（约 727 GB），`FL_HYGON_MXFP8_TO_FP8=1` 在加载时将正式版 MXFP8 权重在显存内无损/近似无损转换为旧 FP8 blockwise 格式（不修改权重文件），随后完成 FULL + PIECEWISE CUDA graph 捕获。
> `--max-model-len auto` 对该 checkpoint 解析为 `1,048,576`。日志：node0 `/tmp/glm54-service-node0.log`，node1 `/tmp/glm54-service-node1.log`。
> 服务自检：`curl http://10.13.1.100:8000/health`。

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "GLM-5.4",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/public-flash/example.jpg")

curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "GLM-5.4",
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
