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
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.


# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
| --- | --- |
| Hardware | 4 hosts × 8 MetaX C550 GPUs |
| Operating system | Ubuntu 22.04.5 LTS, kernel 5.15.0-119-generic |
| Docker Engine | 29.1.3 |
| MetaX kernel-mode driver | 3.8.1 (`mx-smi` 2.3.1) |
| Host MACA version reported by `mx-smi` | 3.7.1.5 |
| Inter-node network | Host networking with RDMA devices exposed to each container |

## Operation Steps

### Download FlagOS Image

| Item | Reference |
| --- | --- |
| Image tag | `harbor.baai.ac.cn/flagrelease-public/glm5.4-metax001-gems5.5.0-tree0.7.0-cxnone-plugin0.3.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca39-x64-3.8.1:202612240344` |
| Image ID | `sha256:0deb05b3389430e69c275fff15428b1d1071a9f6538ed92fa961f09523496b63` |

Pull the same image tag on all four hosts once it is available in the registry.

```bash
export IMAGE='harbor.baai.ac.cn/flagrelease-public/glm5.4-metax001-gems5.5.0-tree0.7.0-cxnone-plugin0.3.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca39-x64-3.8.1:202612240344'
docker pull harbor.baai.ac.cn/flagrelease-public/glm5.4-metax001-gems5.5.0-tree0.7.0-cxnone-plugin0.3.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca39-x64-3.8.1:202612240344
```

### Prepare Model Weights and Configure Each Host

Make the GLM5.4-W8A8 checkpoint available on each Docker host and set the variables below. Assign a unique rank from 0 to 3 and use the same `MASTER_ADDR` on all four hosts. Rank 0 runs the API and provides the rendezvous address. Use the seccomp profile provided for your MetaX runtime.
```bash
modelscope download --model FlagRelease/GLM-5.4-INT8-metax-FlagOS
```

```bash
export MODEL_DIR='<absolute path to the local GLM-5.4-W8A8 checkpoint>'
export LOG_DIR='<absolute path to a local log directory>'
export SECCOMP_PROFILE='<absolute path to the MetaX seccomp profile>'
export NODE_RANK='<0, 1, 2, or 3>'
export NODE_IP='<address of this host on the inter-node network>'
export MASTER_ADDR='<address of rank 0 on the inter-node network>'
export COMM_IFACE='<inter-node network interface>'
export RDMA_HCA='<RDMA HCA or HCA:port selector>'
export RDMA_GID_INDEX='<RDMA GID index>'
```

The rendezvous and API ports default to `29500` and `8000`. Override them with `MASTER_PORT` and `API_PORT` if needed. Rank 0 binds the API to its `NODE_IP` by default. Set `API_BIND_ADDR` to use a different address.

### Start the Container

Run these commands on each Docker host to create the container and open a shell inside it.

```bash
mkdir -p "$LOG_DIR"

docker run -itd \
    --name glm54-w8a8-flagos \
    --network=host \
    --ipc=private \
    --shm-size=64g \
    --cap-add=IPC_LOCK \
    --ulimit memlock=-1:-1 \
    --security-opt "seccomp=$SECCOMP_PROFILE" \
    --device /dev/dri:/dev/dri:rwm \
    --device /dev/mxcd:/dev/mxcd:rwm \
    --device /dev/infiniband:/dev/infiniband:rwm \
    --mount "type=bind,src=$MODEL_DIR,dst=/model,readonly" \
    --mount "type=bind,src=$LOG_DIR,dst=/logs" \
    -e NODE_RANK -e NODE_IP -e MASTER_ADDR -e MASTER_PORT="${MASTER_PORT:-29500}" \
    -e API_BIND_ADDR="${API_BIND_ADDR:-$NODE_IP}" -e API_PORT="${API_PORT:-8000}" \
    -e COMM_IFACE -e RDMA_HCA -e RDMA_GID_INDEX \
    --workdir / \
    --entrypoint /bin/sleep "$IMAGE" infinity

docker exec -it glm54-w8a8-flagos /bin/bash
```

### Start the Inference Server

Run these commands inside the container on rank 0, then on ranks 1 through 3. Rank 0 serves the API. The other ranks start as headless workers.

```bash
model=/model
runtime_file=$(find /opt -maxdepth 4 -type f -path '*/runtime/fused_moe_quant1536.py' -print -quit)
vllm_source=$(find /opt -maxdepth 4 -type f -path '*/vllm/vllm/__init__.py' -print -quit)
vllm_bin=$(find /opt -maxdepth 4 -type f -path '*/bin/vllm' -print -quit)
: "${runtime_file:?GLM runtime missing}" "${vllm_source:?vLLM source missing}" "${vllm_bin:?vLLM executable missing}"
vllm_root=$(dirname "$(dirname "$vllm_source")")
export PATH="$(dirname "$vllm_bin"):$PATH"
export PYTHONPATH="$(dirname "$runtime_file"):$vllm_root"
cd "$vllm_root"

export VLLM_HOST_IP="$NODE_IP"
export GLM54_NODE_RANK="$NODE_RANK"
export GLM54_OPT_TOPK=1
export GLM54_LOOP_PHYSICAL_SPLIT=12
export GLM54_T64_EP_GROUP_LOCAL=1
export GLM54_WIDE_NATIVE_SCALED_MM=1
export VLLM_PP_LAYER_PARTITION=26,24,32,24
export VLLM_USE_BREAKABLE_CUDAGRAPH=1
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=900
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=clone,linear,mm,mul,addmm,index,index_select,add,rms_norm,bmm,bmm_out
export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export GLOO_SOCKET_IFNAME="$COMM_IFACE"
export MCCL_SOCKET_IFNAME="$COMM_IFACE"
export MCCL_NET=IB
export MCCL_IB_DISABLE=0
export MCCL_IB_HCA="$RDMA_HCA"
export MCCL_IB_GID_INDEX="$RDMA_GID_INDEX"
export PYTHONUNBUFFERED=1

role=(--headless)
if [[ "$NODE_RANK" == 0 ]]; then
    role=(--host "$API_BIND_ADDR" --port "$API_PORT")
fi

nohup "$vllm_bin" serve "$model" \
    --served-model-name glm5.4-w8a8 \
    --reasoning-parser glm47 \
    --distributed-executor-backend mp \
    --nnodes 4 --node-rank "$NODE_RANK" \
    --master-addr "$MASTER_ADDR" --master-port "$MASTER_PORT" \
    --tensor-parallel-size 8 --pipeline-parallel-size 4 --enable-expert-parallel \
    --dtype bfloat16 --enable-prefix-caching \
    --max-model-len 65536 --max-num-batched-tokens 1536 \
    --max-num-seqs 64 --max-num-active-seqs 48 \
    --gpu-memory-utilization 0.87 --watermark 0.04 \
    --scheduler-cls short_context_admission.ShortContextAdmissionScheduler \
    --enable-chunked-prefill \
    --compilation-config '{"mode":0,"cudagraph_mode":"FULL_AND_PIECEWISE","cudagraph_capture_sizes":[1,4,8,16,20,32,48,64],"max_cudagraph_capture_size":64,"fast_moe_cold_start":false,"compile_mm_encoder":false,"cudagraph_mm_encoder":false}' \
    --mm-encoder-tp-mode weights \
    --limit-mm-per-prompt '{"image":{"count":1,"width":112,"height":112},"video":{"count":1,"width":112,"height":112,"num_frames":4}}' \
    --media-io-kwargs '{"video":{"num_frames":4,"fps":2,"do_sample_frames":false}}' \
    "${role[@]}" > "/logs/service-rank-$NODE_RANK.log" 2>&1 &
```

On each Docker host, run `tail -f "$LOG_DIR/service-rank-$NODE_RANK.log"` to follow that rank's service log.

After starting all four ranks, set the API base URL from a client that can reach rank 0 and check readiness.

```bash
export API_BASE='http://<rank-0-address>:<api-port>'
curl --fail --silent --show-error "$API_BASE/health"
curl --fail --silent --show-error "$API_BASE/v1/models"
```

## Service Invocation

Use the API base URL configured above. Responses return reasoning in `reasoning` and the final answer in `content`. Set `"stream": true` in either request to receive SSE deltas.

### Invocation Script (Text)

```bash
curl --fail --silent --show-error "$API_BASE/v1/chat/completions" \
    -H 'Content-Type: application/json' \
    -d '{
      "model": "glm5.4-w8a8",
      "messages": [{"role": "user", "content": "你好，请简单介绍一下你自己。"}]
    }'
```

### Invocation Script (Image)

Use a JPEG file accessible from the client. The validated launcher allows one image per prompt.

```bash
IMAGE_FILE='<path to a local JPEG file>'
image_base64=$(base64 -w 0 "$IMAGE_FILE")
curl --fail --silent --show-error "$API_BASE/v1/chat/completions" \
    -H 'Content-Type: application/json' --data-binary @- <<EOF
{
  "model": "glm5.4-w8a8",
  "messages": [{
    "role": "user",
    "content": [
      {"type": "image_url", "image_url": {"url": "data:image/jpeg;base64,${image_base64}"}},
      {"type": "text", "text": "请描述这张图片。"}
    ]
  }]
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
