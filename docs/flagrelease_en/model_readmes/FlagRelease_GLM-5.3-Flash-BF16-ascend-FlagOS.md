---
license: apache-2.0
language:
- zh
- en
---

# Introduction

GLM‑5.3‑Flash is the first natively multimodal model in the GLM‑5 series. It has 320B total parameters with 18B activated per token. It outperforms GLM‑5.2 and scores 57 points on the globally‑recognized Artificial Analysis Composite Intelligence Index (AA Composite Intelligence Index), ranking among the world’s frontier models and matching the score of Claude Opus 4.8. In Z.ai’s internal Code‑Bench experiential evaluation, its coding performance is on par with Claude Opus 4.8.

The FlagOS community has completed day‑0 adaptation, precision alignment and deployment validation for AI chips from nine vendors: T‑Head (平头哥), NVIDIA(英伟达), Moore Threads（摩尔）, Ascend（华为）, Hygon（海光）, MetaX（沐曦）, Tsingmicro (清微智能), Kunlunxin（昆仑芯） and Sunrise(曦望). Model images have been published to ModelScope and HuggingFace, enabling developers to get out‑of‑the‑box solutions for respective chips directly.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | GLM-5.3-Flash-Nvidia-Origin | GLM-5.3-Flash-Ascend-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.6 | 92 |
| MmStar | 73 | 71.33 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4078)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Huawei Ascend 910C × 16 |
| Inference Framework | SGLang 0.5.17 |
| Data Format | BF16 |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 (LTS-SP4) |
| Driver | 25.5.0 |
| SDK | CANN 9.0 |
| Model storage | /public-flash/models |
| FlagOS Components | FlagTree 0.6.1 / FlagGems 5.3.4 / sglang-fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-bf16-ascend001-gems5.3.4-tree0.6.1-cxnone-pluginnone-vllmnone-sglang0.5.17-sglangfl0.1.0-cp311-ptnpu210-cann90-a64-25.5.0:202608281251
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/GLM-5.3-Flash-BF16-ascend-FlagOS --local_dir /public-flash/models/GLM-5.3-Flash-BF16
```

### Start the Container
```bash
docker run -dit \
  --name glm-5.3-sglang-plugin \
  --runtime ascend \
  --privileged \
  --init \
  --network=host --ipc=host --shm-size=512g \
  --device=/dev/davinci0 --device=/dev/davinci1 --device=/dev/davinci2 --device=/dev/davinci3 \
  --device=/dev/davinci4 --device=/dev/davinci5 --device=/dev/davinci6 --device=/dev/davinci7 \
  --device=/dev/davinci8 --device=/dev/davinci9 --device=/dev/davinci10 --device=/dev/davinci11 \
  --device=/dev/davinci12 --device=/dev/davinci13 --device=/dev/davinci14 --device=/dev/davinci15 \
  --device=/dev/davinci_manager --device=/dev/hisi_hdc \
  -v /usr/local/sbin:/usr/local/sbin \
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver \
  -v /usr/local/Ascend/firmware:/usr/local/Ascend/firmware \
  -v /etc/ascend_install.info:/etc/ascend_install.info \
  -v /var/queue_schedule:/var/queue_schedule \
  -v /public-flash/models:/model:ro \
  -v /etc/localtime:/etc/localtime:ro \
  -v /etc/timezone:/etc/timezone:ro \
  -e TZ=Asia/Shanghai \
  --entrypoint=bash \
  harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-bf16-ascend001-gems5.3.4-tree0.6.1-cxnone-pluginnone-vllmnone-sglang0.5.17-sglangfl0.1.0-cp311-ptnpu210-cann90-a64-25.5.0:202608281251
```

### Start the Inference Server
```bash
source /usr/local/Ascend/ascend-toolkit/set_env.sh 2>/dev/null || true
source /usr/local/Ascend/nnal/atb/set_env.sh 2>/dev/null || true
export HCCL_BUFFSIZE=512
export SGLANG_DEEPEP_NUM_MAX_DISPATCH_TOKENS_PER_RANK=64
export SGLANG_PLATFORM=sglang_fl
export SGLANG_PLUGINS=sglang_fl
export USE_FLAGGEMS=1
export SGLANG_FL_FLAGOS_BLACKLIST='full_like,index_copy_,gather,count_nonzero,index_put,index_put_,_index_put_impl_,cumsum,fill_scalar_,argmax,index,add_,conv1d,floor_divide,floor_divide_,true_divide_,addmm,linear,mul,stack,masked_scatter_,zero_,exp2,linalg_solve_triangular,cat,concat,concatenate,conv2d,where_self,where_self_out,ge_scalar,ge,gt_scalar,gt,lt_scalar,lt,eq_scalar,eq,ne_scalar,ne,minimum,maximum,remainder,remainder_,arange,arange_start,topk,full,fill_scalar,fill_scalar_out,fill_tensor,fill_tensor_out,fill_tensor_,index_select,bmm,bmm_out,pad,sum,sum_out,sum_dim,sum_dim_out,mean,mean_out,mean_dim,mean_dim_out,max,max_dim,multinomial,bitwise_and_scalar,bitwise_and_tensor,bitwise_and_scalar_,bitwise_and_tensor_,bitwise_not,bitwise_not_,silu,silu_,silu_backward,bincount'
exec python -m sglang.launch_server \
  --model-path /model/GLM-5.3-Flash-BF16 \
  --tokenizer-path /model/GLM-5.3-Flash-BF16 \
  --served-model-name glm-5.3-flash \
  --host 127.0.0.1 \
  --port 6690 \
  --tp-size 16 --ep-size 16 \
  --moe-a2a-backend deepep \
  --attention-backend ascend \
  --dtype bfloat16 --kv-cache-dtype bfloat16 \
  --mem-fraction-static 0.76 --max-running-requests 64 \
  --max-total-tokens 344064 \
  --chunked-prefill-size 4096 --max-prefill-tokens 4096 \
  --page-size 64 --disable-radix-cache \
  --cuda-graph-backend-decode full \
  --cuda-graph-backend-prefill disabled \
  --cuda-graph-max-bs-decode 64 --cuda-graph-bs-decode 64 \
  --disable-custom-all-reduce --skip-server-warmup --trust-remote-code \
  --weight-loader-disable-mmap \
  --model-loader-extra-config '{"enable_multithread_load":false}' \
  --weight-loader-prefetch-checkpoints \
  --weight-loader-prefetch-num-threads 4
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:6690/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "glm-5.3-flash",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:6690/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "glm-5.3-flash",
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "请描述这张图片中的内容。"
        },
        {
          "type": "image_url",
          "image_url": {
            "url": "data:image/jpeg;base64,${IMAGE_BASE64}"
          }
        }
      ]
    }
  ]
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
The model weights are derived from ZhipuAI/GLM-5.3-Flash and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
| Metrics      | GLM-5.3-Flash-Nvidia-Origin | GLM-5.3-Flash-Ascend-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| GPQA_Diamond | 89.29                             | 88.38    |
| Musr | 74.6                             | Evaluating    |
