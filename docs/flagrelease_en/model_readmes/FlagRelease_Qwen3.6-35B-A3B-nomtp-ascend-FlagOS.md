---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Qwen3.6-35B-A3B-nomtp** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Qwen3.6-35B-A3B-nomtp-Ascend** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

**Qwen3.6-35B-A3B** is a fully open-source sparse MoE model (35B total parameters / 3B active parameters) that excels at agentic coding, significantly outperforming its predecessor Qwen3.5-35B-A3B and holding its own against dense models such as Qwen3.5-27B and Gemma4-31B. Key features include:

- Outstanding agentic coding capabilities, comparable to much larger models
- Strong multimodal perception and reasoning abilities

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | Qwen3.6-35B-A3B-nomtp-Nvidia-Origin | Qwen3.6-35B-A3B-nomtp-Ascend-FlagOS |
|---|---:|---:|
| Mmbench_en | 91.60 | 91.10 |
| MmStar | 78.93 | 79.67 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3903)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Huawei Ascend 910C × 4 (chips 0, 1, 10, 11) |
| Inference Framework | vLLM 0.28.0 |
| Data Format | BF16 |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 (LTS-SP4) |
| Driver | 25.5.0 |
| SDK | CANN 9.0 |
| Model storage | /public-flash/models/Qwen3.6-35B-A3B |
| FlagOS Components | FlagTree 0.7.0+ascend3.5 / FlagGems 5.5.0.dev0+g8f8fe0e0d / plugin-FL 0.4.0.dev0+gfb7bc907d |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/ascend001-gems5.5.0-tree0.7.0-cxnone-plugin0.4.0-vllm0.28.0-cp311-ptnpu210-cann90-a64-25.5.0:202611140128-v1
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen3.6-35B-A3B-nomtp-ascend-FlagOS --local_dir /public-flash/models/Qwen3.6-35B-A3B
```

### Start the Container
```bash
docker run -dit \
  --name q36-mm-tp4-246 \
  --runtime ascend --privileged --network=host --shm-size=2g \
  --security-opt label=disable \
  --device /dev/davinci0 \
  --device /dev/davinci1 \
  --device /dev/davinci10 \
  --device /dev/davinci11 \
  --device /dev/davinci_manager --device /dev/devmm_svm --device /dev/hisi_hdc \
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver:ro \
  -v /public-flash:/public-flash \
  -v /data/evalscope:/data/evalscope \
  -v /data/triton_cache:/data/triton_cache \
  -v /opt/evalscope-111-venv-host:/opt/evalscope-111-venv-host \
  -v /usr/local/dcmi:/usr/local/dcmi \
  -v /usr/local/bin/npu-smi:/usr/local/bin/npu-smi \
  harbor.baai.ac.cn/flagrelease-public/ascend001-gems5.5.0-tree0.7.0-cxnone-plugin0.4.0-vllm0.28.0-cp311-ptnpu210-cann90-a64-25.5.0:202611140128-v1 \
  sleep infinity
```

### Apply Compatibility Patches
After creating the container, apply the following two compatibility patches (re-apply after container rebuild):
```bash
docker cp /data/evalscope/patch_mm_attn_q35.py q36-mm-tp4-246:/tmp/_patch_mm_attn.py
docker cp /data/evalscope/patch_vllm_zero_kv.py q36-mm-tp4-246:/tmp/patch_vllm_zero_kv.py
docker exec q36-mm-tp4-246 python3 /tmp/_patch_mm_attn.py
docker exec q36-mm-tp4-246 python3 /tmp/patch_vllm_zero_kv.py
```
- `mm_encoder_attention.py`: Ascend `F.pad` zero-stride compatibility, replaced with `torch.cat` zero padding.
- `vllm/v1/worker/utils.py`: chunk `_zero_kv_blocks_kernel` launch grid to avoid Ascend coreDim > 65535 at high concurrency.

### Start the Inference Server
```bash
source /usr/local/Ascend/ascend-toolkit/set_env.sh 2>/dev/null || true
export ASCEND_RT_VISIBLE_DEVICES=0,1,10,11
export VLLM_PLUGINS=fl VLLM_FL_PLATFORM=ascend VLLM_TARGET_DEVICE=ascend VLLM_USE_V2_MODEL_RUNNER=0 VLLM_FL_FLAGOS_WHITELIST=erfc
export USE_C_EXTENSION=0 USE_FLAGGEMS=1 FLAGGEMS_EXCLUDE_ALL=1 TRITON_ALL_BLOCKS_PARALLEL=0 VLLM_FL_FLAGOS_BLACKLIST_APPEND=mul,mul_,add,add_,sub,sub_,div,div_,true_divide,true_divide_,constant_pad_nd,mean,mean_dim,rsqrt,pow,exp,log,sqrt,neg,abs,sigmoid,silu,silu_,relu,softmax,sum,sum_dim,cumsum,argmax,index,index_select,gather,where,where_self,where_self_out,clamp,cat,stack,fill_scalar_,fill_tensor_,copy_,to_copy
export HCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 HCCL_CONNECT_TIMEOUT=600
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=3600 TRITON_DISABLE_PRECOMPILE=1 TRITON_CACHE_DIR=/data/triton_cache
mkdir -p /data/evalscope/day0/Qwen3.6-35B-A3B-nomtp
exec /flagos/bin/vllm serve /public-flash/models/Qwen3.6-35B-A3B \
  --served-model-name Qwen3.6-35B-A3B-nomtp --enforce-eager --host 0.0.0.0 --port 31701 \
  --dtype bfloat16 --tensor-parallel-size 4 \
  --max-model-len 40960 --max-num-batched-tokens 40960 --max-num-seqs 64 \
  --gpu-memory-utilization 0.68 --trust-remote-code --limit-mm-per-prompt "{\"image\":1,\"video\":0}" \
  --chat-template /public-flash/models/Qwen3.6-35B-A3B/chat_template.jinja \
  --no-enable-chunked-prefill --no-async-scheduling --no-enable-prefix-caching \
  --worker-cls vllm_fl.worker.worker.WorkerFL \
  --compilation-config "{\"mode\":\"NONE\",\"backend\":\"eager\",\"cudagraph_mode\":\"FULL_DECODE_ONLY\",\"cudagraph_capture_sizes\":[1,2,4,8,16,32],\"max_cudagraph_capture_size\":32}" \
  > /data/evalscope/q36_mm_tp4_246.log 2>&1
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:31701/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Qwen3.6-35B-A3B-nomtp",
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
The model weights are derived from Qwen/Qwen3.6-35B-A3B-nomtp and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
|Metrics|Qwen3.6-35B-A3B-nomtp-Nvidia-Origin|Qwen3.6-35B-A3B-nomtp-Ascend-FlagOS|
|-------|---------------|---------------|
|GPQA_Diamond |0.8283 |0.8111|
|ERQA  | 0.5875  | 0.5342|
