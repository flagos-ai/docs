---
license: apache-2.0
language:
- zh
- en
---

# Introduction

MiniMax has released MiniMax-M3.1-Flash, its new-generation Flash model. Zhongzhi FlagOS Community has completed Day-0 cross-chip enablement across platforms from nine chip vendors — T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads, Tsingmicro(清微智能) and Iluvatar CoreX — and developers can download and use the model via ModelScope and Hugging Face. Thanks to optimizations in FlagOS 2.2, benchmarks show that on NVIDIA H100 the FlagOS build delivers, out of the box, up to 59.2% lower first-token latency and up to 10.6% higher output throughput than NVIDIA's native stack. With 32K-token inputs, the FlagOS builds on T-Head, Huawei Ascend, Kunlunxin and other platforms reach throughput per unit of compute equal to 165.0%, 99.5% and 85.9% of NVIDIA's native performance — results ranging from close to parity to well above it. The model brings further gains in agent tasks, coding, computer use and cybersecurity, supporting use cases such as complex business processes, software development and operations across applications. It uses a more aggressive sparse-attention architecture to further improve inference efficiency. According to MiniMax, it delivers 200+ tokens/s in everyday use and cuts the total cost of agentic tasks by 70% versus the previous generation.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-MThreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | MiniMax-M3.1-Flash-W8A8-Nvidia-Origin | MiniMax-M3.1-Flash-W8A8-MThreads-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.4 | 92 |
| MmStar | 72.5 | 73.67 |
| Math_500 |  | 94 |
| GPQA_Diamond |  | 87.37 |
| ERQA |  | 65.75 |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=4093)

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MTT S5000 × 8 |
| Inference Framework | sglang 0.5.18 |
| Data Format | W8A8 |
| FlagOS Components | FlagTree 0.7.0 / FlagGems 0.0+g97dbf2fd1 / plugin-FL sglang_fl 0.1.0 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/minimax-m3-bf16-mthreads001-gems0.0-tree0.7.0-cx0.13.0-pluginnone-vllm0.10.1-sglang0.5.18-sglangfl0.1.0-cp310-pt29-musa43-x64-3.3.5-server:minimax-m3.1-flash-w8a8-mthreads-20261217
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M3.1-Flash-W8A8-mthreads-FlagOS --local_dir /data/models/MiniMax-M3
```

### Start the Container
```bash
docker run -d \
  --name minimax-m3-bf16-sglangfl \
  --hostname "$(hostname)" \
  --runtime=mthreads \
  --network host \
  --ipc host \
  --shm-size 64g \
  --ulimit memlock=-1:-1 \
  --ulimit stack=67108864:67108864 \
  -e MTHREADS_VISIBLE_DEVICES=all \
  -e MTHREADS_DRIVER_CAPABILITIES=all \
  -e MUSA_HOME=/usr/local/musa \
  -e LD_LIBRARY_PATH=/usr/local/musa/lib:/usr/local/openmpi/lib:/usr/local/musa/mudnn/lib: \
  -e PATH=/root/.virtualenvs/sglang-0.5.6/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin \
  -e VIRTUAL_ENV=/root/.virtualenvs/sglang-0.5.6 \
  -e TORCH_COMPILE_DISABLE=1 \
  -e SGLANG_ALLOW_OVERWRITE_LONGER_CONTEXT_LEN=1 \
  -e SGLANG_BUILD_RUST_EXTS=none \
  -e SGLANG_MOE_PADDING=1 \
  -e SGLANG_MUSA_FP32_TP_ALLREDUCE=1 \
  -e SGLANG_SET_CPU_AFFINITY=1 \
  -e SGLANG_USE_DEEPGEMM_BMM=0 \
  -e SGLANG_USE_MUSA_FUSED_KERNEL=1 \
  -e VLLM_CONFIGURE_LOGGING=0 \
  -e VLLM_PATCH_MUSA_CUSTOM_OPS=1 \
  -v /data:/data \
  --mount type=bind,src=/data/models/MiniMax-M3,dst=/data/models/MiniMax-M3,readonly \
  -v /data/minimax-m3-release/logs:/var/log/minimax-m3 \
  -v /data/minimax-m3-release/cache:/var/cache/minimax-m3 \
  -w /opt/minimax-m3-v451 \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/minimax-m3-bf16-mthreads001-gems0.0-tree0.7.0-cx0.13.0-pluginnone-vllm0.10.1-sglang0.5.18-sglangfl0.1.0-cp310-pt29-musa43-x64-3.3.5-server:minimax-m3.1-flash-w8a8-mthreads-20261217 \
  -lc 'exec sleep infinity'
```

### Start the Inference Server
```bash
case "$(hostname)" in
  bm-mthreads-bjsjq-zone1-moer-s5000-80g-38-7) NODE_RANK=0 ;;
  bm-mthreads-bjsjq-zone1-moer-s5000-80g-38-8) NODE_RANK=1 ;;
  *) echo "Unsupported host: $(hostname)" >&2; exit 1 ;;
esac

export SGLANG_ROPE_CACHE_FP32=1
export USE_FLAGGEMS=1
export SGLANG_FLAGGEMS_RECORD=1
export SGLANG_FLAGGEMS_LOG_PATH=/var/log/minimax-m3/flaggems-rank${NODE_RANK}.txt
export SGLANG_FL_DISPATCH_DEBUG=1
export SGLANG_FL_DISPATCH_LOG=/var/log/minimax-m3/dispatch-rank${NODE_RANK}.log
export SGLANG_FL_FLAGOS_BLACKLIST=broadcast_tensors,slice,eq,eq_scalar,equal,count_nonzero,cumsum,mm,unique,_unique2,unique_dim,unique_consecutive,linear,multinomial
export SGLANG_FL_PER_OP=topk=vendor
export MCCL_TOPO_ENHANCE=0
export MCCL_MIN_NCHANNELS=8
export MCCL_MAX_NCHANNELS=32
export MCCL_PROTO=LL128
export MCCL_SOCKET_IFNAME=ens12np0
export MCCL_SOCKET_NTHREADS=4
export FLAGCX_PATH=/opt/minimax-m3-v451/runtime/FlagCX
export GLOO_SOCKET_IFNAME=bond0
export FLAGCX_SOCKET_IFNAME=bond0
export SGLANG_DISABLE_MSA=1
export SGLANG_OPT_USE_BF16_ROUTER_GEMM=0
export SGLANG_OPT_USE_MINIMAX_DECODE_TOPK_RADIX=0
export TOKENIZERS_PARALLELISM=false
export PYTHONPATH=/opt/minimax-m3-v451/runtime/adapt-v451-swiglu-decode
export SGLANG_MOE_CONFIG_DIR=/opt/minimax-m3-v451/runtime/moe-config-v230
export TRITON_CACHE_DIR=/var/cache/minimax-m3/triton
export TORCHINDUCTOR_CACHE_DIR=/var/cache/minimax-m3/torchinductor

mkdir -p /var/log/minimax-m3 "$TRITON_CACHE_DIR" "$TORCHINDUCTOR_CACHE_DIR"

nohup /root/.virtualenvs/sglang-0.5.6/bin/python -m sglang.launch_server \
  --model-path /data/MiniMax-M3.1-Flash \
  --served-model-name MiniMax-M3 \
  --trust-remote-code \
  --dtype bfloat16 \
  --tp-size 8 \
  --pp-size 2 \
  --pp-async-batch-depth 1 \
  --pp-max-micro-batch-size 64 \
  --nnodes 2 \
  --node-rank "$NODE_RANK" \
  --dist-init-addr 10.121.38.7:31019 \
  --host 0.0.0.0 \
  --port 31018 \
  --context-length 8192 \
  --chunked-prefill-size 8192 \
  --mem-fraction-static 0.85 \
  --max-running-requests 64 \
  --attention-backend triton \
  --moe-runner-backend triton \
  --cuda-graph-backend-decode full \
  --cuda-graph-bs-decode 1 2 4 8 12 16 24 32 40 \
  --cuda-graph-backend-prefill disabled \
  --disable-overlap-schedule \
  --random-seed 43018883 \
  > /var/log/minimax-m3/service-rank${NODE_RANK}.log 2>&1 &
SERVICE_PID=$!
echo "$SERVICE_PID" > /var/log/minimax-m3/service-rank${NODE_RANK}.pid

READY=0
for _ in $(seq 1 180); do
  if curl -fsS --max-time 5 http://10.121.38.7:31018/v1/models \
      | grep -q '"id":"MiniMax-M3"'; then
    READY=1
    break
  fi
  if ! kill -0 "$SERVICE_PID" 2>/dev/null; then
    break
  fi
  sleep 10
done
if [ "$READY" -ne 1 ]; then
  tail -200 /var/log/minimax-m3/service-rank${NODE_RANK}.log >&2
  exit 1
fi
echo "MiniMax-M3 is ready at http://10.121.38.7:31018"
```

## Service Invocation

### Invocation Script (Text)
```bash
curl http://localhost:31018/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MiniMax-M3",
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

### Invocation Script (Image)
```bash
IMAGE_BASE64=$(base64 -w 0 "/data/example.jpg")

curl http://localhost:31018/v1/chat/completions \
  -H "Content-Type: application/json" \
  --data-binary @- <<EOF
{
  "model": "MiniMax-M3",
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
The model weights are derived from MiniMax/MiniMax-M3.1-Flash and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
