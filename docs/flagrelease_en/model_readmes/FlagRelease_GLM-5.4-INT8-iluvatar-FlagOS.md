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
- Released **FlagOS-Iluvatar** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.


# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | Iluvatar BI-V150 32 GB ×48（3 机 × 16 卡） |
| Host OS | Linux x86_64 |
| Driver / SDK | CoreX `4.5.0` |
| PyTorch | `2.10.0` |
| Python | `3.12` |
| vLLM | `0.32.0+empty`（`5df63a7`） |
| vllm-plugin-FL | `0.5.0-dev`（`62e4aed` + `patches/0001-glm54-iluvatar`，含 4 处 main 兼容热修） |
| FlagGems | `master` `81cbbb978`（2026-12-18） |
| FlagGems-vllm | `main` `fd1fb116`（2026-12-19） |
| FlagTree | `0.8.0+iluvatar`（main `6efe5a03` 源码构建，triton 3.6.0） |
| Weights | `/mnt/share/models/GLM-5-1119-Provider-W8A8-20261128`（705.1 GiB / 142 shards） |

## Operation Steps

### Download FlagOS Image

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:v0.32.0-iluvatar-ci-glm5.4-1119-w8a8-20261222
# digest: sha256:a4d22cb1b854671af9be19b6e567a0e96042a185bbab11df6fc6d20850570a79
```

镜像内 `/workspace/sources` 为 editable 源码（FlagGems / FlagGems-vllm / vLLM / vllm-plugin-FL）；`/models`（共享存储）与 `/auto-day0`（启动脚本/补丁）需运行时 bind mount。

### Prepare Model Weights
```bash
modelscope download --model FlagRelease/GLM-5.4-INT8-iluvatar-FlagOS
```
将权重 `GLM-5-1119-Provider-W8A8-20261128`（705.1 GiB / 142 shards）挂载到共享存储 `/mnt/share/models/GLM-5-1119-Provider-W8A8-20261128`，并确保 3 个节点均可读；权重不进入镜像。

### Start the Container

在 3 个节点（`10.31.28.69`、`10.31.28.151`、`10.31.28.17`）上使用该镜像启动容器并进入容器（示例容器名 `glm54`），宿主机 16 卡与 `/mnt/share/models`、`/auto-day0` 目录需挂载进容器：

```bash
docker exec -it glm54 /bin/bash
```

### Start the Inference Server

```bash
# 1) 起 Ray（69 head + 151 + 17；17 网卡为 ens2f0）
docker exec glm54 bash -lc "cd /auto-day0/models/iluvatar/glm5.4-1119-w8a8 && IFNAME=ens1f0 bash ray_node_graph.sh head 10.31.28.69"
docker exec glm54 bash -lc "cd /auto-day0/models/iluvatar/glm5.4-1119-w8a8 && IFNAME=ens1f0 bash ray_node_graph.sh worker 10.31.28.151 10.31.28.69"
docker exec glm54 bash -lc "cd /auto-day0/models/iluvatar/glm5.4-1119-w8a8 && IFNAME=ens2f0 bash ray_node_graph.sh worker 10.31.28.17 10.31.28.69"

# 2) 起服务（head=69，端口 8010）
docker exec -d glm54 bash -lc 'cd /auto-day0/models/iluvatar/glm5.4-1119-w8a8 && \
  SELF_IP=10.31.28.69 MAX_LEN=20480 MAX_NUM_SEQS=16 MAX_NUM_BATCHED_TOKENS=2048 \
  GPU_UTIL=0.90 NO_PREFIX_CACHE=1 VLLM_FL_DISABLE_TRITON_TOPP=1 \
  COMPILE_JSON="{\"cudagraph_mode\":\"FULL_DECODE_ONLY\",\"cudagraph_capture_sizes\":[16]}" \
  bash serve_tp16pp_graph.sh'
```

等日志出现 `Application startup complete` 后执行首都测试：

```bash
docker exec glm54 bash -lc "cd /auto-day0/models/iluvatar/glm5.4-1119-w8a8 && bash test_inference.sh 8010"
```

关键参数/环境：
- `VLLM_PP_LAYER_PARTITION=26,56,24`、`TP16+PP3`、`--block-size 64`、`--no-enable-prefix-caching`。
- FlagGems 并集黑名单：平台默认 `zeros,zero_,linear,native_layer_norm,addmm,mm,slice,mm_out,_scaled_dot_product_flash_attention,_flash_attention_forward` ∪ `VLLM_FL_FLAGOS_BLACKLIST_APPEND=sort,sort_stable,copy,copy_,linear,silu`。
- `VLLM_FL_DISABLE_TRITON_TOPP=1`；`FLAGGEMS_*_TLE=0`。
- 长任务超时：`VLLM_ENGINE_ITERATION_TIMEOUT_S=72000`、`VLLM_RPC_TIMEOUT=72000000`、`VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200`。
- 失败后必须重置 Ray（`ray stop -f` + 清 `/tmp/ray`），否则残留 placement group 占 GPU。

服务自检：

```bash
curl -fsS http://127.0.0.1:8010/health
curl -fsS http://127.0.0.1:8010/v1/models
```

## Service Invocation

### Invocation Script (Text)

```bash
curl http://127.0.0.1:8010/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"GLM-5.4-FlagOS","messages":[{"role":"user","content":"中国的首都是哪个城市？只回答城市名。"}],"max_tokens":64,"temperature":0}'
```

预期返回含 `北京`（thinking 内容可能位于 `</think>` 之前）。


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
