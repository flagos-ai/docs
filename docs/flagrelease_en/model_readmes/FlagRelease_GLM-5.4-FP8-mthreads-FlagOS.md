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
- Released **FlagOS-Mthreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.


# User Guide

## Environment Setup

| Item | Version or requirement |
|---|---|
| Accelerator | 2 servers × 8 MTT S5000 80 GB |
| Hardware link | Working RDMA between the servers; a reachable service address on each node |
| OS and Docker | Ubuntu 22.04.5 LTS, Docker 24.0.9 with the Mthreads runtime |
| MUSA | Driver 5.2.0-server; MUSA 4.3.8 and torch_musa 2.9.0.post1 inside the image |
| Connectivity | Both nodes must share a writable run directory. This profile uses bond0 for distributed traffic; configure the interface and network policy accordingly. |

## Operation Steps

### Download FlagOS Image

Set `IMAGE` to the image reference supplied for this release. A public container reference is not yet listed here. Pin its digest when available.

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/flagrelease-mthreads-release-model_glm-5.4-fp8-non-pd-tree_0.8.0.mthreads-gems_0.0.0.g9893806-cx_0.14.0-python_3.10.12-torch_musa-2.9.0.post1-pcp_musa4.3.8-gpu_mthreads001-arc_amd64-driver_5.2.0-server:202612240828
export IMAGE=harbor.baai.ac.cn/flagrelease-public/flagrelease-mthreads-release-model_glm-5.4-fp8-non-pd-tree_0.8.0.mthreads-gems_0.0.0.g9893806-cx_0.14.0-python_3.10.12-torch_musa-2.9.0.post1-pcp_musa4.3.8-gpu_mthreads001-arc_amd64-driver_5.2.0-server:202612240828
```

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/GLM-5.4-FP8-mthreads-FlagOS
```
Obtain the **formal GLM-5.4 group-32 MXFP8** checkpoint from its authorized distributor. Mount the complete checkpoint (including tokenizer, configuration, index and all shards) at `/weights`. Weights are not included in the container. Earlier preview or W8A8-converted checkpoints are not interchangeable; the launcher checks the formal configuration and index.

### Start the Container

On both nodes, set `MODEL_DIR`, `CACHE_DIR`, `LOG_DIR` and `SHARED_RUN` to absolute paths. Use separate writable local cache and log directories for each host, and use the same shared directory for `SHARED_RUN`. Set `NODE_RANK` to 0 or 1, `MASTER_IP` to rank 0's service-network address and `NODE_IP` to that node’s own address. Generate a new 32-character hexadecimal identifier once per two-node run, then export the **same** value as `RUN_ID` on both servers, for example with `python3 -c 'import uuid;print(uuid.uuid4().hex)'`. Use the service only on the intended trusted network or behind an authenticated gateway.

```bash
mkdir -p "$CACHE_DIR" "$LOG_DIR" "$SHARED_RUN"
rdma=(--device=/dev/infiniband/rdma_cm)
for f in /dev/infiniband/uverbs*; do rdma+=(--device="$f"); done
docker create --name "glm54-mthreads-$NODE_RANK" \
  --runtime=mthreads --network host --ipc private --shm-size 48g \
  --ulimit memlock=-1 "${rdma[@]}" \
  -e MTHREADS_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 -e MUSA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 \
  -e GLM54_NODE_IP="$NODE_IP" -e GLM54_IPC_GENERATION="$RUN_ID" \
  -v "$MODEL_DIR:/weights:ro" -v "$CACHE_DIR:/cache" \
  -v "$LOG_DIR:/trialout" -v "$SHARED_RUN:/network-run" \
  "$IMAGE" "$NODE_RANK" "$MASTER_IP" GLM-5.4
```

### Start the Server

Run on both nodes. The master uses port 18454 for HTTP and 31424 for distributed initialization.

```bash
docker start "glm54-mthreads-$NODE_RANK"
docker logs -f "glm54-mthreads-$NODE_RANK"
```

## Service Invocation

### Invocation Script

```bash
curl --fail-with-body "http://$MASTER_IP:18454/v1/chat/completions" \
  -H 'Content-Type: application/json' \
  -d '{"model":"GLM-5.4","messages":[{"role":"user","content":"What is 17 + 25?"}],"temperature":0,"max_tokens":256}'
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
