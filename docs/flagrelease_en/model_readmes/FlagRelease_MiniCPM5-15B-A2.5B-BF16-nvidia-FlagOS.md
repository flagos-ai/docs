---
license: apache-2.0
language:
- zh
- en
---

# Introduction
ModelBest has open-sourced its MoE model, **MiniCPM5-15B-A2.5B**. The Zhongzhi FlagOS community completed Day 0 cross-chip adaptation. Built on FlagOS’ unified multi-chip software stack, the model supports **10 platforms: T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlun, Metax, Moore Threads, Iluvatar, Mac (M5), and CIX P1**. BF16 variants are available for eight AI chip platforms, while W4A8 variants are offered for the CPU platforms of Mac (M5) and CIX P1. Model packages are released via the FlagRelease portals on ModelScope and Hugging Face. This adaptation extends the MiniCPM5 series’ cloud-to-edge deployment roadmap, enabling developers to select either data center or ARM edge deployment options based on their existing computing infrastructure and local runtime requirements.

MiniCPM5-15B-A2.5B is a native edge-agent base model developed by ModelBest for devices such as smartphones and PCs. It adopts a sparse MoE architecture with **15B total parameters and 2.5B activated parameters**, delivering advanced reasoning and general agent capabilities. The model can interface with mainstream agent frameworks including Codex and Claude Code, and perform multi-step tasks such as code development and document analysis through local inference and tool calling. According to benchmark results published by ModelBest, the model scored **11 on the Artificial Analysis Intelligence Index (AA-Index), ranking first among models under 20B parameters**. Using a “generate–verify–refine” test-time scaling approach, it achieved **123 out of 126 points in the 2026 Chinese Mathematical Olympiad (CMO 2026) final and received official gold medal recognition**. In self-assessment for IMO 2026, it scored **32 points, exceeding the gold medal cutoff of 29 points**.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- vLLM's own CUDA build; the model support is applied as a Python-only patch
### Consistency Validation
- Rigorously evaluated through benchmark testing: this port is the byte-identical reference for the
  FlagOS plugin port (`models/nvidia/`).

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM5-15B-A2.5B-Nvidia-Origin | MiniCPM5-15B-A2.5B-Nvidia-FlagOS |
|---|---|---|
| Math_500     | 96.40                            | 96.40                                |
| GPQA_Diamond | 86.9                             | 85.35                                |
# User Guide
## Environment Setup
### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | NVIDIA H20-3e 143 GB ×1 (GPU1) |
| Operating System | Linux (x86_64) |
| Driver | 580.95.05 (lower than the image's 580.126.20, see mount note) |
| Python | 3.12.3 |
| torch | 2.13.0+cu130 |
| Disk | ≥ 100 GB for weights (28 GiB) |

## Operation Steps

### Download Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_hy4-flash-testing-w8a8-no-mtp-tree_0.7.0-gems_5.4.1.dev0.g4897cc3.hy4.2-cx_none-python_3.12.3-torch_cuda-2.13.0.cu130-pcp_cuda13.0-gpu_nvidia004-arc_amd64-driver_580.126.20:202611191716
```

Image digest: `sha256:8875fbeb42fcd93824cf9567ed8a3b3a742138c0bd075c8f3ad5e8c6eee52a17`.

Contents: vLLM `0.32.0` (`5df63a7`, unchanged, includes its own CUDA `_C` extension),
transformers 5.19.0. **plugin-FL / FlagGems / FlagGems-vllm are not installed** on this port.

### Download Open-source Model Weights
Weights are distributed through FlagRelease shared storage:

```bash
modelscope download --model FlagRelease/MiniCPM5-15B-A2.5B-BF16-nvidia-FlagOS
ls /public-flash/models/MiniCPM5-15A2.5 | wc -l
# 28 GiB, 6 safetensors shards + config/tokenizer/chat_template
```

### Apply the Model Patch
Upstream PR [#68748](https://github.com/vllm-project/vllm/pull/68748) is CLOSED and targets a
nightly base; only Python files change, so they are applied on top of the image's vLLM 0.32.0:

```bash
cd /usr/local/lib/python3.12/dist-packages
patch -p1 --forward < /auto-day0/models/nvidia-origin/minicpm5-15b-a2.5b/patches/0001-pr68748-on-vllm032.patch
```

The patch adds `vllm/model_executor/models/minicpm5_moe.py`,
`vllm/transformers_utils/configs/minicpm5_moe.py` and registers them in `models/registry.py`,
`transformers_utils/config.py`, `configs/__init__.py`. Validated upstream commit:
`6db175bb0b27d8300af929c69982950fbc1c5846` (includes the FP32 router fix).

### Start the Container
```bash
docker run -dit --name minicpm5-15b-a2.5b-origin \
  --gpus '"device=1"' --ipc=host --shm-size 64g \
  --device /dev/nvidia0 --device /dev/nvidiactl \
  --device /dev/nvidia-uvm --device /dev/nvidia-uvm-tools \
  -v /usr/lib/x86_64-linux-gnu/libcuda.so.1:/driver/libcuda.so.1:ro \
  -v /usr/lib/x86_64-linux-gnu/libnvidia-ml.so.1:/driver/libnvidia-ml.so.1:ro \
  -v /usr/lib/x86_64-linux-gnu/libnvidia-ptxjitcompiler.so.1:/driver/libnvidia-ptxjitcompiler.so.1:ro \
  -v /usr/lib/x86_64-linux-gnu/libnvidia-nvvm.so.4:/driver/libnvidia-nvvm.so.4:ro \
  -v /public-flash/models:/models \
  -w /data/minicpm5_a25_032 \
  harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_hy4-flash-testing-w8a8-no-mtp-tree_0.7.0-gems_5.4.1.dev0.g4897cc3.hy4.2-cx_none-python_3.12.3-torch_cuda-2.13.0.cu130-pcp_cuda13.0-gpu_nvidia004-arc_amd64-driver_580.126.20:202611191716 \
  sleep infinity
```
> The host driver is older than the image's build driver, so the host CUDA/user-mode libraries are
> bind-mounted to `/driver` and the device nodes are passed explicitly.

### Start the Inference Server
```bash
docker exec -d minicpm5-15b-a2.5b-origin bash -lc "
export TOKENIZERS_PARALLELISM=false
exec vllm serve /models/MiniCPM5-15A2.5 \
  --served-model-name minicpm5-15b-a2.5b-origin --host 0.0.0.0 --port 8001 \
  --dtype bfloat16 --tensor-parallel-size 1 --trust-remote-code \
  --max-model-len 8192 --gpu-memory-utilization 0.80 --enforce-eager \
  --chat-template /models/MiniCPM5-15A2.5/chat_template.jinja"
```

Do **not** set `VLLM_PLUGINS` / `USE_FLAGGEMS` on this port.

Expected startup:

```
Resolved architecture: MiniCPM5MoEForCausalLM
Using TRITON Unquantized MoE backend out of potential backends: [TRITON, BATCHED_TRITON, FlashInfer TRTLLM, FlashInfer CUTLASS]
Using TritonExperts MoE backend            <- native (plugin port uses TritonExpertsFL)
INFO:     Application startup complete.
```

> ⚠️ Known limitations (2026-11-24):
> - The patch is Python-only and relies on the image's existing 0.32.0 `_C` extension; do not
>   rebuild vLLM from the PR branch (it targets a nightly base and would need a full CUDA rebuild).
> - `enable_thinking=true` is exercised but not bit-reproducible; the consistency guarantee is for
>   `enable_thinking=false`.

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:8001/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm5-15b-a2.5b-origin",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 64,
    "temperature": 0,
    "chat_template_kwargs": {"enable_thinking": false}
  }'
```

Expected: `中国的首都是**北京**。`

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

## Comparison with the FlagOS plugin port

| Item | native (`models/nvidia-origin/`) | plugin-FL (`models/nvidia/`) |
|---|---|---|
| vLLM | 0.32.0 + PR #68748 patch | 0.32.0 (unchanged) |
| Model code lives in | vLLM site-packages | `vllm_fl/models/minicpm5_moe.py` |
| MoE backend | `TritonExperts` (native) | `TritonExpertsFL` (FlagGems-vllm) |
| FlagGems | not enabled | enabled (rms_norm / rotary / silu_and_mul on flagos) |
| Upstream carrier | PR #68748 (CLOSED) | plugin-FL PR [#804](https://github.com/flagos-ai/vllm-plugin-FL/pull/804) |
| Port / GPU | 8001 / GPU1 | 8000 / GPU0 |

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## FlagCX
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## FlagEval Evaluation Framework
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
The model weights are derived from MiniCPM5-15B-A2.5B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
