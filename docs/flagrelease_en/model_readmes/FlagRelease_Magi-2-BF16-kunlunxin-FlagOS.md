---
license: apache-2.0
language:
- zh
- en
---

# Introduction
On December 29, Sand.ai (三呆科技) officially released the weights and inference code of its MAGI-2 foundation model.The FlagOS community ZhongZhi(众智) finished multi-chip adaptation at the same time, supporting AI chips from seven vendors: T-Head, NVIDIA, MetaX, Hygon, Huawei Ascend, Moore Threads and Kunlunxin, all running on BF16 weights. On two nodes equipped with 16 NVIDIA H100 GPUs, the FlagOS-optimized version cut the median (P50) time for generating a 10-second 720p video with audio by 21.5%.

MAGI-2 is a joint audio-video generation model that creates both video and audio based on text prompts. Users may set the first frame of a video, or feed images, videos and audio as reference inputs. As stated in its official model card, the released base model has a total of 482 billion parameters, with around 27 billion activated for each token. After 16 denoising steps, it can produce 540p or 720p video together with 44.1 kHz stereo audio.


### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Kunlunxin** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics | MAGI-2-Nvidia-Origin | MAGI-2-Kunlunxin-FlagOS |
|---|---|---|
| vbench ++ 子集 共30条 | 87.77                          | 87.96                                |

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
docker pull harbor.baai.ac.cn/flagrelease-public/magi2-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612301338
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MAGI-2-BF16-kunlunxin-FlagOS
```

### Start the Container
```bash
docker run -itd --name magi2 \
  --network host --ipc host --ulimit memlock=-1:-1 --security-opt label=disable \
  --device=/dev/xpu0 --device=/dev/xpu1 --device=/dev/xpu2 --device=/dev/xpu3 \
  --device=/dev/xpu4 --device=/dev/xpu5 --device=/dev/xpu6 --device=/dev/xpu7 \
  --device=/dev/xpuctrl --device=/dev/xdrdrv --device=/dev/infiniband/rdma_cm \
  --device=/dev/infiniband/uverbs0 --device=/dev/infiniband/uverbs1 \
  --device=/dev/infiniband/uverbs2 --device=/dev/infiniband/uverbs3 \
  --device=/dev/infiniband/uverbs4 --device=/dev/infiniband/uverbs5 \
  --device=/dev/infiniband/uverbs6 --device=/dev/infiniband/uverbs7 \
  --device=/dev/infiniband/uverbs9 --device=/dev/infiniband/uverbs10 --device=/dev/infiniband/uverbs11 \
  -v /data/models/MAGI-2:/weights/MAGI-2:ro \
  -w /opt/magi2-p800 --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/magi2-kunlunxin001-gems0.0.0-tree0.7.1-cx0.0.0-pluginnone-vllmnone-sglang0.5.18-sglangfl0.1.0-cp310-pt29-xrt102-x64-515.58:202612301338 -i
docker exec -it magi2 /bin/bash
```

### Start the Inference Server

```bash
# node 1
cd /opt/magi2-p800
export USE_FLAGGEMS=1 LIGHTX2V_FL_GLOBAL_GEMS=1 MAGI2_OFFLOAD_EXPERTS=0 HF_HUB_OFFLINE=1
export MASTER_ADDR=10.1.14.80 MASTER_PORT=30531 MAGI2_HTTP_PORT=18172
export BKCL_SOCKET_IFNAME=bond0 BKCL_NET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0
export BKCL_RDMA_NICS=ens101,ens102,ens103,ens104,ens105,ens106,ens107,ens108
export MAGI2_CKPT_ROOT=/weights/MAGI-2 MAGI2_OUTPUT=/var/lib/magi2/outputs
if sha256sum --quiet -c FILES.sha256 && magi2-p800 --use-flaggems=1 check; then
  nohup magi2-p800 --use-flaggems=1 serve 0 >/tmp/magi2-http.log 2>&1 </dev/null &
fi
```

```bash
# node 2
cd /opt/magi2-p800
export USE_FLAGGEMS=1 LIGHTX2V_FL_GLOBAL_GEMS=1 MAGI2_OFFLOAD_EXPERTS=0 HF_HUB_OFFLINE=1
export MASTER_ADDR=10.1.14.80 MASTER_PORT=30531 MAGI2_HTTP_PORT=18172
export BKCL_SOCKET_IFNAME=bond0 BKCL_NET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0
export BKCL_RDMA_NICS=ens101,ens102,ens103,ens104,ens105,ens106,ens107,ens108
export MAGI2_CKPT_ROOT=/weights/MAGI-2 MAGI2_OUTPUT=/var/lib/magi2/outputs
if sha256sum --quiet -c FILES.sha256 && magi2-p800 --use-flaggems=1 check; then
  nohup magi2-p800 --use-flaggems=1 serve 1 >/tmp/magi2-http.log 2>&1 </dev/null &
fi
```

## Service Invocation
### Invocation Script (Text)
```bash
curl --noproxy '*' -fsS -H 'Content-Type: application/json' \
  -d '{"task":"t2av","tag":"v242-boat01","prompt":"一艘小船在海上缓缓航行，海浪拍打礁石。"}' \
  http://127.0.0.1:18172/generate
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
This model is based on **MAGI-2**, originally developed and released by [Sand AI](https://github.com/SandAI-org/MAGI-2).

The original MAGI-2 model weights are licensed under the **MAGI Model Community License Agreement v1.0**.

This FlagOS adaptation does not replace or change the license of the original MAGI-2 model weights. All use, modification, and redistribution of the MAGI-2 weights remain subject to the original license.

**Please read the original license before downloading or using this model:**

- [MAGI-2 License Agreement](https://github.com/SandAI-org/MAGI-2/blob/main/LICENSE)
- [Original MAGI-2 Model](https://huggingface.co/sand-ai/MAGI-2)
- [Original MAGI-2 Code](https://github.com/SandAI-org/MAGI-2)

### Important Usage Restrictions

- **Commercial Use:** Commercial use requires a separate written license and express authorization from Sand AI. This includes use by for-profit organizations for internal evaluation, research, and development.
- **Model Training:** Using MAGI-2 or its outputs to train, fine-tune, distill, or otherwise improve other AI models requires prior written authorization, except for derivative-model activities expressly permitted by the original license.
- **Redistribution:** Redistribution must comply with the original license, including retaining the original license and copyright notices, identifying modifications, providing the required NOTICE file, and passing applicable restrictions to downstream recipients.
- **Acceptable Use:** All users must comply with the Acceptable Use Policy in the original license.

For commercial licensing inquiries, please contact: [opensource@sand.ai](mailto:opensource@sand.ai).

### FlagOS Adaptation

This release is adapted and maintained by the **FlagOS community**, enabling MAGI-2 inference across multiple AI accelerator platforms.

The FlagOS adaptation is independently maintained and is not an official release, certified version, or endorsed product of Sand AI.

The FlagOS adaptation components are subject to their respective licenses. Third-party components remain subject to their original license terms.
