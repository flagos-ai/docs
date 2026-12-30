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
- Released **FlagOS-Nvidia** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# User Guide
Environment Setup

The commands target Linux hosts with the NVIDIA Container Toolkit, a compatible CUDA 13 runtime and a configured RDMA network. Set the paths, node addresses and network interface for your own deployment. They do not require access to the environment used for benchmarking.

| Item             | Version              |
|------------------|----------------------|
| Docker Version   | 20.10.5 (tested) |
| Operating System | Ubuntu 24.04.3 LTS (container) |
| GPU | NVIDIA H100 80 GB, 2 nodes × 8 GPUs |
| PyTorch / Triton | 2.14.0 / 3.8.0 |
| vLLM / FlagOS plugin | 0.34.0+empty (runtime source tree) / 0.5.0.dev0+g4856534.cxx20 |
| FlagGems / vLLM operator integration | 0.0.0+g9893806 / FlagGems-vLLM 0.3.0.dev1 |

## Operation Steps

### Download FlagOS Image
```bash
# The public image location has not been announced. Once it is available:
: "${IMAGE_REF:?Set the published, digest-pinned image reference}"
docker pull harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_glm-5.4-fp8-tree_0.7.0-gems_0.0.0.g9893806-cx_none-python_3.12.3-torch_cuda-2.14.0.cu130-pcp_cuda13.0-gpu_nvidia004-arc_amd64-driver_580.126.20:202612240756
```

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/GLM-5.4-FP8-nvidia-FlagOS
# Use the official GLM-5.4 MXFP8 checkpoint from a source you are authorized to access.
# A verified public download identifier for this exact checkpoint is not available here.
: "${MODEL_DIR:?Set an absolute path to your local checkpoint}"
test -s "$MODEL_DIR/config.json" && test -s "$MODEL_DIR/model.safetensors.index.json"
```

### Start the Container
```bash
# Run once on each H100 node. Choose your checkpoint, cache and log directories.
: "${MODEL_DIR:?}" "${CACHE_DIR:?}" "${LOG_DIR:?}" "${IMAGE_REF:?}"
mkdir -p "$CACHE_DIR" "$LOG_DIR"
docker run -d --name glm54-h100 --network host --gpus all \
  --device=/dev/infiniband --shm-size=100g --ulimit memlock=-1 \
  -v "$MODEL_DIR:/model:ro" -v "$CACHE_DIR:/cache" -v "$LOG_DIR:/trial" \
  --entrypoint sleep "$IMAGE_REF" infinity
```
### Start the Server
```bash
# On each node, choose its rank (0 or 1), its routable IPv4 address,
# the rank-0 address and the network interface for distributed communication.
: "${NODE_RANK:?}" "${NODE_IP:?}" "${MASTER_IP:?}" "${NET_IFACE:?}"
docker exec -d -e NET_IFNAME="$NET_IFACE" glm54-h100 \
  /opt/glm54-release/formal-serve-block128.sh "$NODE_RANK" "$NODE_IP" "$MASTER_IP"
# On rank 0, after loading and graph capture complete:
curl -fsS "http://${MASTER_IP}:31751/health"
```

## Service Invocation
### Invocation Script
```bash
: "${BASE_URL:?Set the URL ending in /v1 for your deployment}"
curl -fsS "$BASE_URL/chat/completions" -H 'Content-Type: application/json' \
  -d '{"model":"GLM-5.4-FlagOS-MXFP8-W8A8","messages":[{"role":"user","content":"Name one application of a language model."}],"max_tokens":128}'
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
