---
license: apache-2.0
language:
- zh
- en
---

# Introduction
Alibaba’s open-source multimodal MoE model **Qwen4-35B-A3B** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS’s unified multi-chip software stack, the community has released **11 deployment variants for 10 different chips**, catering to requirements ranging from 16-bit to 4-bit quantization. The BF16 variant supports chips from T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads and Iluvatar. Additional variants include the W4A16 build for Iluvatar MR100, the W8A8 build for AMD, and the W4A8 build for Mac ARM CPUs. The model packages are available via FlagRelease entries on both ModelScope and Hugging Face. This adaptation extends deployment coverage from data centers to personal endpoints, enabling industry partners to integrate the new model into their existing computing hardware and products.

Qwen4-35B-A3B is a natively multimodal MoE model open-sourced by Alibaba Qwen. It accepts text, image and video inputs, activates only 3B parameters per inference run, and natively supports a 1M-token context window. Built with a hybrid architecture combining linear attention and sparse attention, it delivers improved capabilities for long-horizon agent workflows and specialized task handling. According to official Qwen benchmark results, the model scores **61.8** on the software engineering benchmark DeepSWE v1.1 and **57.9** on the task automation benchmark AutomationBench-AA. Both scores outperform Qwen3.8-Flash-Next, and the model beats Qwen3.8-27B and Inkling2 Mini across most evaluated benchmarks. Released under the Apache 2.0 license with open weights, it is suitable for use cases such as long-document analysis, enterprise knowledge bases and edge deployment.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result
| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Metax-FlagOS |
|---|---|---|
| Math_500     | 93.8                           | 91.78                                |
| GPQA_Diamond | 84.85                          | 86.91                                |
| Mmbench_en   | 93.2                           | 92.6                                 |
| MmStar       | 79.93                          | 80.67                                |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | MetaX C550 x2卡 |
| Docker Version | 29.1.3 |
| Operating System | Ubuntu 22.04.5 LTS (kernel 5.15.0-119-generic) |
| Driver | 3.8.1 (mx-smi 2.3.1) |
| SDK | MACA 3.8.1.3 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/qwen4-35b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.3.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca39-x64-3.8.1:202612041337
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/Qwen4-35B-A3B-BF16-metax-FlagOS
```

### Start the Container
```bash
docker run -itd \
    --name qwen4-35B \
    --privileged \
    --ipc=host \
    --network=host \
    --shm-size 64g \
    --device /dev/dri:/dev/dri:rwm \
    --device /dev/mxcd:/dev/mxcd:rwm \
    -v /public-flash:/public-flash \
    -v /data:/data \
    -w /public-flash\
    harbor.baai.ac.cn/flagrelease-public/qwen4-35b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.3.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca39-x64-3.8.1:202612041337
docker exec -it qwen4-35B /bin/bash
```

### Start the Inference Server
```bash
model=/public-flash/models/Qwen4-35B-A3B-1202

export CUDA_VISIBLE_DEVICES=4,5 MACA_VISIBLE_DEVICES=4,5
unset PYTHONPATH PYTHONHOME FL_METAX_PR1069_SAMPLER_PROBE
unset VLLM_FL_QSA_PAIRED_PREFIX_PROBE VLLM_FL_METAX_GDN_MIXED_MASK_CLEAR_PROBE VLLM_FL_METAX_GDN_DECODE_GATED_RMSNORM_PROBE
export VLLM_PLUGINS=fl VLLM_USE_V2_MODEL_RUNNER=1 VLLM_WORKER_MULTIPROC_METHOD=spawn
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=clone,linear,mm,mul,addmm,index,index_put_,index_select
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=1200
export VLLM_FL_QSA_PREFILL_NATIVE=1

nohup /opt/conda/bin/vllm serve "$model" \
    --hf-config-path "/opt" \
    --tokenizer "$model/tokenizer-compat" --tokenizer-mode fl_qwen4_exp \
    --trust-remote-code --served-model-name Qwen4-35B-A3B-1202-opt5 \
    --host 0.0.0.0 --port 8127 \
    --numa-bind --numa-bind-nodes 1 1 --numa-bind-cpus '40-59,120-139' '40-59,120-139' \
    --tensor-parallel-size 2 --dtype bfloat16 --max-model-len 65536 --disable-custom-all-reduce \
    --gpu-memory-utilization 0.89 --max-num-seqs 64 --max-num-batched-tokens 8192 \
    --engram-config '{"cpu_offload":true}' \
    --reasoning-parser qwen3 \
    --compilation-config '{"mode":0,"cudagraph_mode":"FULL_AND_PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,24,32,48,64],"max_cudagraph_capture_size":64}' \
    --generation-config "$model" --enable-prefix-caching \
    > ./service.log 2>&1 &
```

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Qwen4-35B-A3B",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/public-flash/example.jpg")

curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "Qwen4-35B-A3B",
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
The model weights are derived from Qwen/Qwen4-35B-A3B and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

