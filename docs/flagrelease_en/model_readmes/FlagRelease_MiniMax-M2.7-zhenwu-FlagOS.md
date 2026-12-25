---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniMax-M2.7** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **MiniMax-M2.7-Zhenwu** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

MiniMax M2.7 is the latest-generation model in the M2 series, as well as the first model in the series to deeply participate in its own iteration. It can autonomously build complex Agent Harnesses and Skills, update its own Memory, and drive self-iteration through reinforcement learning, forming a closed loop of "model-driven model evolution".
In terms of capabilities, M2.7 covers the entire software engineering workflow from code generation and log troubleshooting to end-to-end project delivery, achieving a score of 56.22% on the SWE-Pro benchmark, on par with GPT-5.3-Codex. It also delivers strong performance in professional office scenarios, ranking behind only Opus4.6, Sonnet4.6 and GPT-5.4 on the GDPval-AA metric, while maintaining a 97% instruction-following rate across 40 complex Skills scenarios involving more than 2000 tokens.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniMax-M2.7-Nvidia-Origin | MiniMax-M2.7-Zhenwu-FlagOS |
|---|---:|---:|
| Math_500 | 96.6 | 96.2 |
| MMLU | 91.4 | 90.79 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3937)
>
> 复测配置（2026-12-23）：vLLM 0.32 官方 zhenwu 标准栈（graph 模式，TP8，max_model_len 65536），
> evalscope 1.11.1，`math_500` 全量 500、`mmlu --limit 20`（57×20=1140），采样
> `temperature=1.0, top_p=0.95, top_k=40, max_tokens=32768`。两项均 0 error / 0 空输出
> （Math_500 5 条、MMLU 0 条撞 32768）；GPQA_Diamond / AIME24 本轮未复测。

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | PPU-ZW810E 96 GB × 8 (ppu-178 cards 0–7, TP8) |
| Docker Version | 26.1.3 |
| Operating System | Alibaba Cloud Linux 3 |
| Driver | 2.1.1-rbd225061717HGGC (ppu-smi 1.22) |
| Model storage | EFS `/mnt/efs-017ad4ab/flagos/models/MiniMax-M2.7` |
| Base image | `harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci@sha256:abb224ad4e56ce9a978c1b868a65b439d6ddd8b9260bf5dc1baa97180ae14174` |
| Delivered image | `harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-zhenwu-20261223`<br>digest `sha256:d8eb7d9d3cf19af923c5a47507b542066c7c43799daa4234d6a90ffea876a1e3`（config `sha256:871e7877…`，68.3GB） |
| vLLM | 0.32.0+empty（镜像内置） |
| FlagGems | 5.5.0.dev0+g317b76320（镜像内置） |
| FlagTree | 0.7.0+ppu3.6（镜像内置，triton 3.6.0） |
| vllm-plugin-FL | 0.5.0-dev @ `553159fd561eb0ee39adb7d3c114aadce55e95b4` + thead `topk_sigmoid` 补丁（分支 `day0-minimax-m2.7-zhenwu` @ `848d45b`） |
| FlagGems-vllm | main pin `b5c2c2249319277ccda4d41aa0f65164bd9b2a19`（wheel 0.1.0） |
| FlagOS Components | FlagTree 0.7.0+ppu3.6 / FlagGems 5.5.0.dev0+g317b76320 / plugin-FL 0.5.0-dev@553159fd+day0-minimax-m2.7-zhenwu@848d45b |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-zhenwu-20261223
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M2.7-zhenwu-FlagOS --local_dir /data/MiniMax-M2.7
```
（权重共 125 个 safetensors 分片 / 48239 tensors，BF16，约 457.48 GB；本机已置于 EFS，无需重下。）

### Start the Container
```bash
docker run -dit --name minimax-m2.7-zhenwu-v032 \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) \
  -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin:/home/pai/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data:ro \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-zhenwu-20261223 \
  sleep infinity
```
> 注意：本批机器不要加 `--init`（docker-init 会 segfault）。

### Start the Inference Server
```bash
cat > /logs/serve-minimax-m2.7.sh <<'SH'
#!/bin/bash
export PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin:/home/pai/bin
export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1
export VLLM_PLUGINS=fl GEMS_VENDOR=thead USE_FLAGGEMS=1 VLLM_FL_USE_FLAGGEMS_VLLM=1
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,mm,mm_out,bmm,bmm_out,addmm
export VLLM_USE_V2_MODEL_RUNNER=0
export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
exec vllm serve /data/MiniMax-M2.7 \
  --served-model-name minimax-m2.7 --host 0.0.0.0 --port 8022 \
  --dtype bfloat16 --tensor-parallel-size 8 --trust-remote-code \
  --max-model-len 65536 --max-num-seqs 32 --gpu-memory-utilization 0.95 \
  --enable-auto-tool-choice --tool-call-parser minimax_m2 \
  --reasoning-parser minimax_m2_append_think
SH
chmod +x /logs/serve-minimax-m2.7.sh
docker exec -d minimax-m2.7-zhenwu-v032 bash -lc \
  "bash /logs/serve-minimax-m2.7.sh > /logs/serve-minimax-m2.7.log 2>&1"
```

- graph 模式为默认（**不加** `--enforce-eager`）：日志可见
  `Capturing CUDA graphs (mixed prefill-decode, PIECEWISE) 11/11` 与
  `Capturing CUDA graphs (decode, FULL) 7/7`，`Application startup complete.`，0 ERROR。
- 首次启动需加载 125 分片（EFS 约 15–18 min）并做 PPU Triton JIT 编译；之后重启可复用
  `/root/.triton` 缓存（`init engine` 约 6 min）。
- 关键平台差异：`vllm-plugin-FL` thead 补丁为 empty vLLM 补 `topk_sigmoid` 纯 torch fallback
  （MiniMax-M2 sigmoid+bias 路由必需）；`mm,mm_out,bmm,bmm_out,addmm` 加入 FlagGems 黑名单
  规避逐 shape 自动调优导致的推理阻塞。

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:8022/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minimax-m2.7",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 256,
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
The model weights are derived from MiniMax/MiniMax-M2.7 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
|Metrics|MiniMax-M2.7-Nvidia-Origin|MiniMax-M2.7-Zhenwu-FlagOS|
|-------|---------------|---------------|
|Gpqa_Diamond |0.7071 |0.6566|
|Aime24  | 0.9  | 0.9333|
