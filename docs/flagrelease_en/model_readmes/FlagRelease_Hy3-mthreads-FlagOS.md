---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Hy3** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Hy3-MThreads** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

Hy3 is Tencent Hunyuan team's next-generation MoE large model with integrated fast and slow thinking: 295B total parameters, 21B active parameters (plus 3.8B MTP layer parameters), 192 experts with top-8 activation, supporting 256K context. Compared to the Preview version released in late April, Hy3 has achieved a comprehensive leap in intelligence through incorporating real-world business feedback, scaling up RL compute, and improving post-training data quality, significantly outperforming open-source models of similar size.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

> 2026-12-23: re-validated with the latest `agent/envs.yaml` stack (**SGLang 0.5.12 + sglang-plugin-FL**, base image `harbor.baai.ac.cn/flagos-dev/sglang-plugin-fl:0.2.0-musa-ci`), 2 nodes × 8× MTT S5000 (TP16, BF16, decode CUDA graph). Old vLLM 0.20.2 release route results are retained for comparison.

| Metrics | Hy3-Nvidia-Origin | Hy3-MThreads-FlagOS (SGLang latest stack, 2026-12-23) | Hy3-MThreads-FlagOS (vLLM release route, 2026-12-18) |
|---|---:|---:|---:|
| Math_500 | 97.8 | **96.2** | 95.6 |
| MMLU (limit 20) | 91.4 | **91.05** | 91.3 |
| GPQA_Diamond |  |  | 83.33 |
| ARC-Challenge |  |  | 96.5 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3942)

MMLU category scores (latest stack, 57×20=1140): Humanities 90.77 / STEM 93.06 / Social Science 93.33 / Other 86.79 (macro 0.9099).
Math_500 levels: L1 97.67 / L2 100.0 / L3 99.05 / L4 94.53 / L5 92.54. Both datasets: requested=succeeded (500/500, 1140/1140), 0 errored / 0 empty; sampling from `generation_config.json` (temperature=0.9, top_p=1, top_k=-1), max_tokens=32768, stream=true.

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MTT S5000 × 16 (2 nodes × 8) |
| Inference Framework | sglang 0.5.12 |
| Data Format | BF16 |
| FlagOS Components | FlagTree — / FlagGems 5.4.0 / plugin-FL sglang-plugin-FL main@3a934678 (sglang_fl 0.1.0) / FlagCX 0.14.1 / torch 2.9.1+musa5.2.0 / torch_musa 2.9.1 / torchada 0.1.117 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:hy3-mthreads-20261223
# manifest digest sha256:fecf4775ccf74d6ccaf80a51f6d54f3429d9f7567b100915994ad3ee42a70939
# image id sha256:dbbc95351d50ea2f8da6126fc1d41f25d2f37da44faf7451978b78691725496d (23.95 GB)
# based on harbor.baai.ac.cn/flagos-dev/sglang-plugin-fl:0.2.0-musa-ci
#   (digest sha256:c2f6e8a7b679945376afb0f3f30dc3068206334f1ce445024a9d25302702858e)
# The delivery image adds /workspace/sglang-plugin-FL (editable install) and /opt/evalscope-111-venv.
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Hy3-mthreads-FlagOS --local_dir /data/Hy3
```

### Start the Container
```bash
docker run -dit --name hy3-mthreads \
  --hostname sglang-plugin-fl --runtime mthreads --privileged \
  --network host --ipc host --shm-size 64g \
  --ulimit memlock=-1 --ulimit stack=67108864 \
  --user root --init \
  -e MTHREADS_VISIBLE_DEVICES=all \
  -v /bjzyrgznyjy_hdd:/bjzyrgznyjy_hdd \
  -v /bjzyrgznyjy_ssd:/bjzyrgznyjy_ssd \
  -v /data:/data \
  -v /data/auto-day0-deploy-hy3:/auto-day0 -w /auto-day0 \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:hy3-mthreads-20261223 sleep infinity
```
Inside each container (both nodes), pin the local data-network IP for hostname resolution. The delivery image already has `sglang-plugin-FL` at `/workspace/sglang-plugin-FL`; when starting from the bare base image `sglang-plugin-fl:0.2.0-musa-ci`, install it from source:
```bash
echo "10.124.33.92 sglang-plugin-fl" >> /etc/hosts   # node0; node1: 10.124.33.93
mkdir -p /workspace && cd /workspace
curl -fL -o /tmp/sp.tar.gz https://codeload.github.com/flagos-ai/sglang-plugin-FL/tar.gz/3a934678b59bd6fdaaa3341517565ea09737c05c
tar xzf /tmp/sp.tar.gz && mv sglang-plugin-FL-3a934678b59bd6fdaaa3341517565ea09737c05c sglang-plugin-FL
pip install "setuptools>=68,<82" wheel
cd sglang-plugin-FL && pip install -e . --no-build-isolation
python3 -c "import sglang_fl; print(sglang_fl.__file__)"   # /workspace/sglang-plugin-FL/sglang_fl/__init__.py
```

### Start the Inference Server
```bash
# Two nodes: rank0 on mthreads-92 (10.124.33.92), rank1 on mthreads-93 (10.124.33.93)
# TP16 across 2 nodes (sglang 0.5.12 HYV3Model has no pipeline-parallel layer partitioning)
export MTHREADS_VISIBLE_DEVICES=all
unset MUSA_VISIBLE_DEVICES
export TORCH_COMPILE_DISABLE=1
export SGLANG_USE_MUSA_FUSED_KERNEL=1
export SGLANG_FL_FLAGOS_BLACKLIST=count_nonzero,cumsum,mm,unique,_unique2,unique_dim,unique_consecutive,max,mul,sort,multinomial,linear,native_layer_norm,upsample_bilinear2d,_upsample_bicubic2d_aa,copy_,copy,to_copy
export TORCHADA_DISABLE_OP_OVERRIDE_multinomial=1
export TORCHADA_DISABLE_OP_OVERRIDE_log=1
export TORCHADA_DISABLE_OP_OVERRIDE_log_=1
export GLOO_SOCKET_IFNAME=bond0 NCCL_SOCKET_IFNAME=bond0 MCCL_SOCKET_IFNAME=bond0 MCCL_SOCKET_FAMILY=AF_INET

# rank0 (mthreads-92); rank1 (mthreads-93): same with --node-rank 1
python3 -m sglang.launch_server \
  --model-path /bjzyrgznyjy_hdd/baai-mars/models/Hy3-mthreads-FlagOS \
  --served-model-name hy3 \
  --trust-remote-code \
  --device musa \
  --dtype bfloat16 \
  --tp-size 16 \
  --nnodes 2 --node-rank 0 \
  --dist-init-addr 10.124.33.92:29500 \
  --host 0.0.0.0 --port 30000 \
  --context-length 262144 \
  --mem-fraction-static 0.85 \
  --page-size 1 \
  --cuda-graph-max-bs 32 \
  --cuda-graph-bs 1 2 4 8 16 24 32 \
  --disable-piecewise-cuda-graph \
  --disable-custom-all-reduce \
  --watchdog-timeout 600
```

Notes:
- `--dtype bfloat16` is required: `config.json` has no `torch_dtype`, so SGLang would otherwise resolve fp32 and downcast to fp16.
- `SGLANG_FL_FLAGOS_BLACKLIST` **replaces** the plugin's default MUSA blacklist; the list above contains the plugin defaults plus the ops that break non-greedy sampling/interoperability on MUSA (FlagGems 5.4 `multinomial/linear/native_layer_norm`, `mul/sort`, etc.). `TORCHADA_DISABLE_OP_OVERRIDE_{multinomial,log,log_}=1` avoids torchada's non-deterministic sampling kernel across TP ranks.
- sglang 0.5.12 has no `hy_v3` reasoning parser; the model's `chat_template.jinja` defaults to `reasoning_effort=no_think` and emits no think tags, so `--reasoning-parser` is omitted.
- `--page-size 1` avoids the mate flash_attn `page_table.stride(-1)==1` assertion on batched decode.

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:30000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "hy3",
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
- Click the send button to see the model's response

## Old release route (vLLM 0.20.2, 2026-12-18, retained for comparison)

- Image: `harbor.baai.ac.cn/flagrelease-public/hy3-mthreads001-gems5.4.0-treenone-cxnone-plugin0.2.0-vllm0.20.2-cp310-pt27-musa43-x64-3.3.6-server:hy3-mthreads-20261218`
- Stack: vLLM 0.20.2 + vllm-plugin-fl 0.2.0 + FlagGems 5.4.0.dev0 / torch 2.7.1 / torch_musa 2.7.1 / transformers 4.57.6
- Launch: `vllm serve /bjzyrgznyjy_hdd/baai-mars/models/Hy3-mthreads-FlagOS --tensor-parallel-size 8 --pipeline-parallel-size 2 --port 30000 --gpu-memory-utilization 0.95 --served-model-name hy3 --nnodes 2 --node-rank 0 --master-addr 10.124.33.92 --master-port 29500 --reasoning-parser hy_v3 --enforce-eager` (rank1 adds `--node-rank 1 --headless`)
- Patch: `patches/0001-vllm-musa-sampling-exponential-fix.patch` (MUSA `exponential_()` subnormal sampling fix; vLLM-only)
- Results: Math_500 95.6% / MMLU (limit 20) 91.3% (see `results/old_vllm_route_20261223/`)

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application development.
## FlagGems
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across various hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. For upstream model users, it provides unified compilation capabilities for different chip manufacturers; the software stack is built on open-source projects such as PyTorch and supports compilation of models for heterogeneous hardware by concatenating Triton IR and Triton backend layers.
## FlagScale and vllm-plugin-fl
FlagScale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for multi-chip model migration on vLLM.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the community.

## **FlagEval Evaluation Framework**
 FlagEval is a comprehensive evaluation system and open platform for large language models launched in 2023. It aims to establish scientific, fair, and open benchmark methodologies and tools to help researchers assess model training algorithm performance. It features:
 - Multi-dimensional evaluation: Supports 800+ model evaluations across NLP, CV, Audio, and Multimodal tasks over 20+ downstream tasks including language understanding, question answering, code generation, and image-text understanding.
 - Industry-grade evaluation: Completed evaluations of mainstream models across multiple industries, providing authoritative evaluation results for chip-model validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report bugs
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support


# License
The model weights are derived from Tencent-Hunyuan/Hy3 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
