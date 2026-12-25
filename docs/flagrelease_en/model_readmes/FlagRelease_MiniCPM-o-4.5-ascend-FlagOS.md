---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniCPM-o-4.5** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **MiniCPM-o-4.5-Ascend** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

MiniCPM-o 4.5 is an end-to-end omni-modal model that combines a SigLIP2 vision encoder, a Whisper-medium audio encoder, a CosyVoice2 TTS module and a Qwen3-8B-level text LLM (about 9B parameters in total). It supports instruct and thinking modes, high-resolution image and video understanding, and end-to-end speech interaction.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM-o-4.5-Nvidia-Origin | MiniCPM-o-4.5-Ascend-FlagOS |
|---|---:|---:|
| Mmbench_en | 90.8 | 89.7 |
| MmStar | 72.73 | 69.33 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3779)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Huawei Ascend 910C × 1 (davinci13) |
| Inference Framework | vLLM 0.28.0 |
| Data Format | BF16 |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 (LTS-SP4) |
| Driver | 25.5.0 |
| SDK | CANN 9.0 |
| Model storage | /public-flash/models/MiniCPMO45 |
| FlagOS Components | FlagTree 0.7.0 / FlagGems 5.5.0 / plugin-FL 0.4.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/ascend001-gems5.5.0-tree0.7.0-cxnone-plugin0.4.0-vllm0.28.0-cp311-ptnpu210-cann90-a64-25.5.0:202611140128-v1
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM-o-4.5-ascend-FlagOS --local_dir /public-flash/models/MiniCPMO45
```

### Start the Container
```bash
docker run -dit \
  --name mcpo-245 \
  --runtime ascend --privileged --network=host --ipc=private --shm-size=2g \
  -w /workspace \
  --device /dev/davinci13 --device /dev/davinci_manager \
  --device /dev/devmm_svm --device /dev/hisi_hdc \
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver:ro \
  -v /public-flash:/public-flash \
  -v /data/evalscope:/data/evalscope \
  -v /data/triton_cache:/data/triton_cache \
  -v /opt/evalscope-111-venv-host:/opt/evalscope-111-venv-host \
  -v /usr/local/dcmi:/usr/local/dcmi \
  -v /usr/local/bin/npu-smi:/usr/local/bin/npu-smi \
  -e VLLM_PLUGINS=fl \
  harbor.baai.ac.cn/flagrelease-public/ascend001-gems5.5.0-tree0.7.0-cxnone-plugin0.4.0-vllm0.28.0-cp311-ptnpu210-cann90-a64-25.5.0:202611140128-v1 \
  sleep infinity
```

### Start the Inference Server
```bash
source /usr/local/Ascend/ascend-toolkit/set_env.sh 2>/dev/null || true
export ASCEND_RT_VISIBLE_DEVICES=13
export VLLM_PLUGINS=fl VLLM_FL_PLATFORM=ascend VLLM_TARGET_DEVICE=ascend VLLM_USE_V2_MODEL_RUNNER=0 VLLM_FL_FLAGOS_WHITELIST=erfc
export USE_C_EXTENSION=0 USE_FLAGGEMS=1 TRITON_ALL_BLOCKS_PARALLEL=1
export HCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 HCCL_CONNECT_TIMEOUT=600
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=3600 TRITON_CACHE_DIR=/data/triton_cache
CCFG="{\"mode\":\"NONE\",\"backend\":\"eager\",\"cudagraph_mode\":\"FULL_DECODE_ONLY\",\"cudagraph_capture_sizes\":[1,2,4,8,16,32],\"max_cudagraph_capture_size\":32}"
exec /flagos/bin/vllm serve /public-flash/models/MiniCPMO45 \
  --served-model-name MiniCPM-o-4.5 --host 0.0.0.0 --port 31800 \
  --dtype bfloat16 --tensor-parallel-size 1 \
  --max-model-len 8192 --max-num-batched-tokens 8192 --max-num-seqs 32 \
  --gpu-memory-utilization 0.85 --trust-remote-code \
  --allowed-local-media-path / --mm-processor-cache-gb 0 \
  --limit-mm-per-prompt "{\"image\":1,\"video\":0}" \
  --no-enable-chunked-prefill --no-async-scheduling --no-enable-prefix-caching \
  --worker-cls vllm_fl.worker.worker.WorkerFL \
  --compilation-config "$CCFG" \
  > /data/evalscope/day0/MiniCPM-o-4.5/serve.log 2>&1
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:31800/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniCPM-o-4.5",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:31800/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "MiniCPM-o-4.5",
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
The model weights are derived from OpenBMB/MiniCPM-o-4_5 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

In the following table, +x means FlagOS performs better than CUDA with x accuracy score, while -x means CUDA performs better. For FlagEval's benchmarks avg@1, +-5.00 means there's no significant difference between two AI-ecosystems.

## Transformers version
Accuracy Difference between using FLAGOS and Ascend on Nvidia-CUDA

| Metrics                | Difference with Nvidia-CUDA |
| ---------------------- | ----------------------------------------------------- |
| Video-MME 0-shot avg@1 ↑  |                                  0.50%                     |
