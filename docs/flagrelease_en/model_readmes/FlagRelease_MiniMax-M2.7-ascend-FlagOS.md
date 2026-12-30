---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniMax-M2.7** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **MiniMax-M2.7-Ascend** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

MiniMax M2.7 is the latest-generation model in the M2 series, as well as the first model in the series to deeply participate in its own iteration. It can autonomously build complex Agent Harnesses and Skills, update its own Memory, and drive self-iteration through reinforcement learning, forming a closed loop of "model-driven model evolution".
In terms of capabilities, M2.7 covers the entire software engineering workflow from code generation and log troubleshooting to end-to-end project delivery, achieving a score of 56.22% on the SWE-Pro benchmark, on par with GPT-5.3-Codex. It also delivers strong performance in professional office scenarios, ranking behind only Opus4.6, Sonnet4.6 and GPT-5.4 on the GDPval-AA metric, while maintaining a 97% instruction-following rate across 40 complex Skills scenarios involving more than 2000 tokens.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniMax-M2.7-Nvidia-Origin | MiniMax-M2.7-Ascend-FlagOS |
|---|---:|---:|
| Math_500 | 96.6 | 95.20 |
| MMLU | 91.4 | 91.23 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3937)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Huawei Ascend 910C × 8 (chips 4–11) |
| Inference Framework | SGLang 0.0.0.dev0+gc808dcac9007 (commit c808dcac9007) |
| Data Format | BF16 |
| Docker Version | 20.10.8, build 3967b7d |
| Operating System | Linux 5.10.0-216.0.0.115.oe2203sp4.aarch64 (openEuler 22.03 SP4) |
| Driver | 25.5.0 |
| SDK | CANN 9.1 |
| Model storage | /public-flash/models/MiniMax-M2.7-ascend-FlagOS |
| FlagOS Components | FlagTree 0.7.1+ascend3.5 / FlagGems 0.0+geb7193762 / sglang-fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/hy4-flash-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.5.20-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202611191400
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M2.7-ascend-FlagOS --local_dir /public-flash/models/MiniMax-M2.7-ascend-FlagOS
```

### Start the Container
```bash
docker run -dit \
  --name m27-hy4flash-174 \
  --runtime ascend \
  --privileged \
  --network host --ipc host --shm-size 512g \
  --security-opt label=disable \
  --device /dev/davinci4 --device /dev/davinci5 --device /dev/davinci6 --device /dev/davinci7 \
  --device /dev/davinci8 --device /dev/davinci9 --device /dev/davinci10 --device /dev/davinci11 \
  --device /dev/davinci_manager --device /dev/devmm_svm --device /dev/hisi_hdc \
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver:ro \
  -v /usr/local/Ascend/firmware:/usr/local/Ascend/firmware:ro \
  -v /etc/ascend_install.info:/etc/ascend_install.info:ro \
  -v /usr/local/dcmi:/usr/local/dcmi \
  -v /usr/local/bin/npu-smi:/usr/local/bin/npu-smi \
  -v /public-flash:/public-flash:ro \
  -e TZ=Asia/Shanghai \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/hy4-flash-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.5.20-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202611191400 \
  -lc 'exec sleep infinity'
```

### Apply Compatibility Patches
The image's bundled `sglang_fl` requires compatibility fixes for SGLang 0.5.20 inside `/usr/local/python3.12.13/lib/python3.12/site-packages/`:
1. `sglang_fl/platform.py`: allow `PlatformFL.is_pin_memory_available(self, device=None)` and make `PlatformFL.get_dispatch_key_name()` return `self._device_type` (`"npu"`).
2. `sglang_fl/dispatch/backends/vendor/ascend/patches/attention_registry.py`: read `hybrid_gdn_config`, `mambaish_config`, `mamba2_config`, `kimi_linear_config`, and `hybrid_lightning_config` with `getattr(runner, ..., None)`.

### Start the Inference Server
```bash
source /usr/local/Ascend/ascend-toolkit/set_env.sh 2>/dev/null || true
source /usr/local/Ascend/cann-9.1.0/share/info/ascendnpu-ir/bin/set_env.sh 2>/dev/null || true
source /usr/local/Ascend/nnal/atb/set_env.sh --cxx_abi=${ATB_CXX_ABI:-1} 2>/dev/null || true
export ASCEND_RT_VISIBLE_DEVICES=4,5,6,7,8,9,10,11
export SGLANG_PLATFORM=sglang_fl
export SGLANG_PLUGINS=sglang_fl
export USE_FLAGGEMS=1
export SGLANG_FL_FLAGOS_WHITELIST=ones
export SGLANG_FL_DIST_BACKEND=hccl
export SGLANG_FLAGGEMS_RECORD=1
export SGLANG_FLAGGEMS_LOG_PATH=/tmp/flaggems_m27.log
export HCCL_IF_BASE_PORT=${HCCL_IF_BASE_PORT:-62000}
export HCCL_HOST_SOCKET_PORT_RANGE=${HCCL_HOST_SOCKET_PORT_RANGE:-62032-62159}
export SGLANG_DEEPEP_NUM_MAX_DISPATCH_TOKENS_PER_RANK=${SGLANG_DEEPEP_NUM_MAX_DISPATCH_TOKENS_PER_RANK:-8}
export TRITON_CACHE_DIR=/tmp/triton_m27
mkdir -p /tmp/triton_m27
exec python -m sglang.launch_server \
  --device npu \
  --tp-size 8 --ep-size 8 \
  --moe-a2a-backend ascend_ops \
  --model-path /public-flash/models/MiniMax-M2.7-ascend-FlagOS \
  --served-model-name MiniMax-M2.7 \
  --host 0.0.0.0 --port 31027 \
  --trust-remote-code \
  --attention-backend ascend \
  --context-length 40690 \
  --mem-fraction-static 0.94 \
  --max-running-requests 24 \
  --chunked-prefill-size 16384 \
  --disable-radix-cache \
  --disable-overlap-schedule \
  --reasoning-parser minimax-append-think \
  --tool-call-parser minimax-m2 \
  > /tmp/m27_sglang_serve.log 2>&1
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:31027/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M2.7",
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
The model weights are derived from MiniMax/MiniMax-M2.7 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
|Metrics|MiniMax-M2.7-Nvidia-Origin|MiniMax-M2.7-Ascend-FlagOS|
|-------|---------------|---------------|
|GPQA_Diamond | 0.7071| 0.6263 |
|Aime24  | 0.9 | 0.8333 |
