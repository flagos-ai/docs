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

- This FlagOS image serves Qwen4-35B-A3B with the BF16 `Qwen4-35B-A3B-1202` checkpoint on one host with two Ascend 910C logical NPUs.
- The OpenAI-compatible API accepts text and images. Use model name `Qwen4-35B-A3B-1202` and a context length of up to 81,920 tokens, including input and output.
- The runtime uses TP2 with pinned CPU offload for the PLE n-gram embeddings. It runs prefill eagerly and replays NPU graphs for decode. The configuration disables prefix caching and multi-token prediction (MTP).
- The image includes the Qwen4 R4 sglang-plugin-FL integration and enables FlagGems for the `ones` operator.

### Consistency Validation
- The R4 deployment loaded all 33 checkpoint shards. Text and image requests passed through the OpenAI-compatible API.

# Evaluation Results
## Benchmark Result
| Metrics | Qwen4-35B-A3B-Nvidia-Origin | Qwen4-35B-A3B-Ascend-FlagOS |
|---|---|---|
| Math_500     | 93.8                           | 92.4                                 |
| GPQA_Diamond | 84.85                          | 85.35                                |
| Mmbench_en   | 93.2                           | 92.7                                 |
| MmStar       | 79.93                          | 81                                   |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Ascend 910C × 2 logical NPUs, 64 GiB each |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 LTS-SP4 (aarch64) |
| Driver | 25.5.0 |
| SDK | CANN 9.1.0 |
| Container OS | Ubuntu 22.04.5 LTS |
| CPython / PyTorch / torch-npu | 3.12.13 / 2.10.0+cpu / 2.10.0.post6 |
| SGLang | Package `0.0.0.dev0+gc808dcac9007`, commit `c808dcac9007` |
| FlagOS components | sglang-fl 0.1.0 (Qwen4 R4), FlagGems-sglang 0.1.0, FlagGems 0.0+geb7193762, FlagTree 0.7.1+ascend3.5, and Triton Ascend 3.5.1 |
| Communication | HCCL for tensor parallelism |


## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/qwen4-35b-a3b-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.0.0-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202612030944
export IMAGE='harbor.baai.ac.cn/flagrelease-public/qwen4-35b-a3b-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.0.0-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202612030944'

```

### Download Open-source Model Weights

Place the complete `Qwen4-35B-A3B-1202` BF16 checkpoint in a readable directory on the host machine and set `MODEL_DIR` to that directory. The checkpoint is mounted at runtime.

```bash
modelscope download --model FlagRelease/Qwen4-35B-A3B-BF16-ascend-FlagOS

export MODEL_DIR="${MODEL_DIR:-/public-flash/models/Qwen4-35B-A3B-1202}"
export CONTAINER="${CONTAINER:-qwen4-35b-a3b-ascend-release}"
export QWEN4_PORT="${QWEN4_PORT:-31059}"
export STATE_DIR="${STATE_DIR:-$PWD/qwen4-35b-a3b-ascend-state}"
test -r "$MODEL_DIR/config.json"
test -r "$MODEL_DIR/model.safetensors.index.json"
test -r "$MODEL_DIR/tokenizer-compat/chat_template.jinja"
```

### Start the Container

Run the following commands on the Ascend host with Bash, curl, and jq available. Set `NPU0` and `NPU1` to two free logical NPU device IDs and set `QWEN4_PORT` to an unused port.

```bash
set -euo pipefail
export NPU0="${NPU0:-0}"
export NPU1="${NPU1:-1}"
test "$NPU0" != "$NPU1"
npu_smi=$(readlink -f "$(command -v npu-smi)")
devices=(--device /dev/davinci_manager --device /dev/hisi_hdc --device /dev/devmm_svm
         --device "/dev/davinci$NPU0" --device "/dev/davinci$NPU1")
mkdir -p "$STATE_DIR"/{logs,cache/triton,cache/inductor,cache/hf}
state=$(cd -- "$STATE_DIR" && pwd)
model=$(cd -- "$MODEL_DIR" && pwd)

docker run --detach --name "$CONTAINER" --network host --ipc host \
  --security-opt label=disable "${devices[@]}" \
  --mount type=bind,src=/usr/local/Ascend/driver,dst=/usr/local/Ascend/driver,readonly \
  --mount type=bind,src=/etc/ascend_install.info,dst=/etc/ascend_install.info,readonly \
  --mount "type=bind,src=$npu_smi,dst=/usr/local/bin/npu-smi,readonly" \
  --mount "type=bind,src=$model,dst=/models/Qwen4-35B-A3B-1202,readonly" \
  --mount "type=bind,src=$state,dst=/state" \
  -e QWEN4_MODEL_PATH=/models/Qwen4-35B-A3B-1202 \
  -e "QWEN4_PORT=$QWEN4_PORT" \
  -e HCCL_OP_EXPANSION_MODE=AIV -e HCCL_BUFFSIZE=512 -e TASK_QUEUE_ENABLE=0 \
  -e HF_HUB_OFFLINE=1 -e HF_HOME=/state/cache/hf \
  -e TRITON_CACHE_DIR=/state/cache/triton -e TORCHINDUCTOR_CACHE_DIR=/state/cache/inductor \
  "$IMAGE" sleep infinity
```

### Start the Inference Server

Start SGLang in the container. The service captures decode graphs for batch sizes 1, 2, 4, 8, 16, 32, and 48. Wait for the model endpoint to report the configured context length.

```bash
docker exec --detach "$CONTAINER" bash -c '
  set -eo pipefail
  exec > /state/logs/server.log 2>&1
  source /usr/local/Ascend/ascend-toolkit/set_env.sh
  source /usr/local/Ascend/cann-9.1.0/share/info/ascendnpu-ir/bin/set_env.sh
  source /usr/local/Ascend/nnal/atb/set_env.sh --cxx_abi=${ATB_CXX_ABI:-1}
  export SGLANG_PLATFORM=sglang_fl SGLANG_PLUGINS=sglang_fl
  export SGLANG_FL_QWEN4_MOE=1 SGLANG_FL_HY4_FLASH=0
  export SGLANG_FL_DIST_BACKEND=hccl SGLANG_FL_DISAGG_FLAGCX=0
  export USE_FLAGGEMS=1 SGLANG_FL_FLAGOS_WHITELIST=ones
  export SGLANG_FLAGGEMS_RECORD=1 SGLANG_FLAGGEMS_LOG_PATH=/state/logs/flaggems.log
  export GLOO_SOCKET_IFNAME=lo

  exec python -m sglang.launch_server \
    --device npu --tp-size 2 --attention-backend ascend \
    --model-path "$QWEN4_MODEL_PATH" --served-model-name Qwen4-35B-A3B-1202 \
    --trust-remote-code --chat-template "$QWEN4_MODEL_PATH/tokenizer-compat/chat_template.jinja" \
    --context-length 81920 --max-total-tokens 2195456 --mem-fraction-static 0.85 \
    --ple-offload-embedding --ple-offload-backend pinned \
    --disable-radix-cache --disable-overlap-schedule --disable-shared-experts-fusion \
    --disable-prefill-cuda-graph --cuda-graph-bs-decode 1 2 4 8 16 32 48 \
    --cuda-graph-max-bs-decode 48 --chunked-prefill-size 4096 \
    --max-running-requests 48 --prefill-max-requests 8 --allow-auto-truncate \
    --decode-log-interval 64 --stream-interval 16 --enable-metrics \
    --skip-server-warmup --host 0.0.0.0 --port "$QWEN4_PORT"
'

export BASE_URL="http://127.0.0.1:$QWEN4_PORT"
deadline=$((SECONDS + 900))
until curl --noproxy '*' -fsS --max-time 3 "$BASE_URL/v1/models" 2>/dev/null |
    jq -e '.data | any(.id == "Qwen4-35B-A3B-1202" and .max_model_len == 81920)' >/dev/null; do
  if ((SECONDS >= deadline)) ||
      [[ $(docker inspect -f '{{.State.Running}}' "$CONTAINER") != true ]]; then
    tail -n 80 "$STATE_DIR/logs/server.log" >&2
    exit 1
  fi
  sleep 5
done
```

## Service Invocation
### Invocation Script (Text)
Set the OpenAI client's base URL to `http://<host>:$QWEN4_PORT/v1` and the model name to `Qwen4-35B-A3B-1202`. The smoke test expects the answer `42`.

```bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://127.0.0.1:${QWEN4_PORT:-31059}}"
curl --noproxy '*' --fail-with-body --silent --show-error --max-time 180 \
  "$BASE_URL/v1/chat/completions" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "model": "Qwen4-35B-A3B-1202",
    "messages": [{"role": "user", "content": "What is 17 + 25? Give only the number."}],
    "temperature": 0,
    "chat_template_kwargs": {"enable_thinking": false},
    "max_tokens": 32,
    "stream": false
  }' | jq -e 'select(.choices[0].message.content | test("^\\s*42\\s*$")) |
              {answer: .choices[0].message.content, usage}'
```

### Invocation Script (Multimodal)

The request includes an embedded PNG of a red square. The smoke test expects a red answer and a nonzero image token count.

```bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://127.0.0.1:${QWEN4_PORT:-31059}}"
IMAGE_DATA='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAIAAACVT/22AAABqklEQVR42u3SAQkAAAjAsPcvrTUUBktw3hScJQEGBYNiUDAoGBSDgkExKBgUDIpBwaAYFAwKBsWgYFAMCgYFg2JQMCgGlQCDgkExKBgUDIpBwaAYFAwKBsWgYFAMCgYFg2JQMCgGBYOCQTEoGBSDgkHBoBgUDAoGxaBgUAwKBgWDYlAwKAYFg4JBMSgYFIOCQcGgGBQMikHBoGBQDAoGBYNiUDAoBgWDgkExKBgUg4JBwaAYFAyKQcGgYFAMCgbFoGBQMCgGBYOCQTEoGBSDgkHBoBgUDIpBwaBgUAwKBsWgYFAwKAYFg2JQMCgYFIOCQcGgGBQMikHBoGBQDAoGxaBgUDAoBgWDYlAwKBgUg4JBMSgYFAyKQcGgYFAMCgbFoGBQMCgGBYNiUDAoGBSDgkExKBgUDIpBwaAYFAwKBsWgYFAwKAYFg2JQMCgYFIOCQTEoGBQMikHBoBgUDAoGxaBgUAwKBgWDYlAwKBgUg4JBMSgYFAyKQcGgGBQMCgbFoGBQDAoGBYNiUDAoBgWDgkExKBgUDIpBwaAYFAwKBsWgYFAMCgYFg/LSAtKgR25Lb1hXAAAAAElFTkSuQmCC'

jq -n --arg image "$IMAGE_DATA" '{
  model: "Qwen4-35B-A3B-1202",
  messages: [{
    role: "user",
    content: [
      {type: "image_url", image_url: {url: $image}},
      {type: "text", text: "What is the dominant color in this image? Answer with one English color word."}
    ]
  }],
  temperature: 0,
  chat_template_kwargs: {enable_thinking: false},
  max_tokens: 32,
  stream: false
}' | curl --noproxy '*' --fail-with-body --silent --show-error --max-time 180 \
  "$BASE_URL/v1/chat/completions" \
  -H 'Content-Type: application/json' --data-binary @- |
  jq -e 'select((.choices[0].message.content | test("^\\s*red[.!]?\\s*$"; "i")) and
                ((.usage.prompt_tokens_details.image_tokens // 0) > 0)) |
         {answer: .choices[0].message.content, usage}'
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
The Qwen4-35B-A3B checkpoint is licensed under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

