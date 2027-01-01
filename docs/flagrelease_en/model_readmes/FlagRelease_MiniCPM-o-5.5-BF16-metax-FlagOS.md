---
license: apache-2.0
language:
- zh
- en
---

# Introduction
MiniCPM-o 5.5, an omni-modal agent model open-sourced by ModelBest, natively supports full-duplex audio-visual interaction. On release day, the FlagOS community completed adaptation for 11 chips from vendors including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Kunlunxin, Hygon, Iluvatar CoreX, Apple, and AMD, with download links available on ModelScope and Hugging Face. In benchmarks, running four full-duplex voice sessions simultaneously on a single NVIDIA H100 reduced FlagOS’s audio-unit processing latency P95 by 46% compared with the native implementation.

At the framework level, FlagOS delivers a Skydive-like real-time multimodal interaction experience, supporting synchronized continuous video and audio input, bidirectional voice interaction, and real-time tool calling. The model can continuously receive visual context during a conversation, accepting up to 60 video frames per one-second audio unit, which enables reasoning for real-time visual assistants and interactive agents. Building on these capabilities, FlagOS has open-sourced FlagDive, a desktop agent based on MiniCPM-o 5.5.

MiniCPM-o 5.5 uses a Mixture-of-Experts (MoE) architecture with 35 billion total parameters and approximately 3 billion activated per inference. It supports full-duplex audio-visual interaction, detects user interruptions and visual changes in real time, and allows users to revise instructions at any point while tools are running. Its OmniAgent-Flow mechanism prioritizes speech generation and uses the remaining time for reasoning and tool calling. ModelBest’s evaluation results show scores of 76.6 on Omni-StreamingEval, an average of 86.4 across the four speech tasks in FDB v1.5, 60.0% Pass@1 on real-time tool calling, and 35.0 on OmniLiveAct.


### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Metax-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 81                                   |
| FDB-V3-Full（工具选择F1） | 84.1                           | 84.5                                 |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| GPUs | 2 × MetaX C550 with 64 GiB each |
| Architecture | Linux x86_64 |
| Docker and host driver used on mx-101 | Docker 29.3.1, MetaX driver 3.3.12 |
| Container runtime | MACA 3.10.1, Python 3.12, PyTorch 2.10.0, SGLang 1.0.0 |

## Operation Steps

### Download the FlagOS Image

Pull the image on the host.

```bash
IMAGE=harbor.baai.ac.cn/flagrelease-public/minicpm-o-5.5-metax001-gems0.0-tree0.8.0-cxnone-pluginnone-vllmnone-sglang1.0.0-sglangfl0.1-cp312-pt210-maca310-x64-3.3.12:20261230-realtime-r1
docker pull harbor.baai.ac.cn/flagrelease-public/minicpm-o-5.5-metax001-gems0.0-tree0.8.0-cxnone-pluginnone-vllmnone-sglang1.0.0-sglangfl0.1-cp312-pt210-maca310-x64-3.3.12:20261230-realtime-r1
```

The pull output should report digest `sha256:3aae584f5137cdf44abf99ec12f21d94174e3bd26cebb76c8159a1a0686277fb`.

### Start the Container

Set `MODEL_DIR` on the host. The directory should hold the extracted 5.5 checkpoint, including all 16 weight shards, tokenizer files, and the full `assets/` directory. Map all MetaX device nodes at container creation. Select the two GPUs when starting the inference server.

```bash
IMAGE=harbor.baai.ac.cn/flagrelease-public/minicpm-o-5.5-metax001-gems0.0-tree0.8.0-cxnone-pluginnone-vllmnone-sglang1.0.0-sglangfl0.1-cp312-pt210-maca310-x64-3.3.12:20261230-realtime-r1
MODEL_DIR=/data/models/MiniCPM-o-5_5
mkdir -p "$MODEL_DIR"

env -u MACA_VISIBLE_DEVICES -u CUDA_VISIBLE_DEVICES docker run -itd \
    --name minicpm-o55-metax \
    --init --entrypoint /usr/bin/sleep \
    --shm-size 16g \
    --device /dev/dri:/dev/dri:rwm \
    --device /dev/mxcd:/dev/mxcd:rwm \
    -e MACA_VISIBLE_DEVICES -e CUDA_VISIBLE_DEVICES \
    -v "$MODEL_DIR":/models/MiniCPM-o-5_5 \
    -p 127.0.0.1:18947:18907 \
    -w /opt/story-tail \
    "$IMAGE" infinity

docker exec -it minicpm-o55-metax /bin/bash
```

### Download Model Weights

```bash
modelscope download FlagRelease/MiniCPm-o-5.5-metax-FlagOS --local_dir /models/MiniCPM-o-5_5
```

If using the supplied `MiniCPM-o-5_5.tar.gz` bundle, it is a plain tar archive. Extract it with `tar xf` and point the host mount to the directory containing `config.json`.

### Start the Inference Server

Run `mx-smi` inside the container to find two free GPUs. Replace `0,1` with those IDs or set `MACA_VISIBLE_DEVICES` before running the block. These are the commands in `/opt/story-tail/start-model.sh`. Run the block **inside the container**.

```bash
export MACA_VISIBLE_DEVICES="${MACA_VISIBLE_DEVICES:-0,1}"
export CUDA_VISIBLE_DEVICES="$MACA_VISIBLE_DEVICES"
export PATH="/opt/maca-3.10.1/ffmpeg/bin:/opt/conda/bin:$PATH"
export LD_LIBRARY_PATH="/opt/story-tail/media-lib:${LD_LIBRARY_PATH:-}"
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 USE_HUB_KERNELS=NO
export SGLANG_PLATFORM=sglang_fl SGLANG_PLUGINS=sglang_fl
export SGLANG_EXTERNAL_MODEL_PACKAGE=sglang_fl.minicpmo5_vision
export SGLANG_EXTERNAL_MM_PROCESSOR_PACKAGE=sglang_fl.minicpmo5_vision
export SGLANG_SKIP_SGL_KERNEL_VERSION_CHECK=1 SGLANG_FL_METAX_NATIVE_FA=1
export SGLANG_FL_FLAGOS_BLACKLIST=index_select,true_divide,linear,mm,addmm,_grouped_mm,argsort,sort,floor_divide,searchsorted.Tensor,index_copy_
export SGLANG_GDN_CHUNK_H_BV=16 SGLANG_GDN_CHUNK_H_NUM_STAGES=1 SGLANG_ENABLE_GDN_PREFILL_GRAPH_EXTEND=0
export MINICPMO5_MOE_PROVIDER=flagos MINICPMO5_ROUTER_PROVIDER=short_softmax MINICPMO5_ROUTER_DTYPE=torch.bfloat16
export MINICPMO5_SHARED_SWIGLU=flaggems_sglang MINICPMO5_SHARED_WIDTH=512
export MINICPMO5_ENDPOINT_HOLD_REFRESH=1 MINICPMO5_ENDPOINT_ON_VOICE=1 MINICPMO5_OVERLAP_HEADER=1
export MINICPMO5_ORDER_TOOL_REPLIES=1 MINICPMO5_RESIDENT_TOOL_TURNS=1 MINICPMO5_GROUP_TOOL_APPLY=1
export MINICPMO5_SEGMENTED_HISTORY=1 MINICPMO5_INCREMENTAL_TOOL_SPEECH=1 MINICPMO5_PRIORITY_TOOL_REPLY=1
export MINICPMO5_OVERLAP_TOOL_SPEECH=1 MINICPMO5_DECODE_GRAPH_SCOPE=1 MINICPMO5_EXACT_TOOL_PREFILL=tp
export MINICPMO5_SHORT_TOOL_MOE=1 MINICPMO5_SHORT_TOOL_GROUPED=1 MINICPMO5_COALESCE_TOOL_PREFILL=1
export MINICPMO5_ENDPOINT_RESIDENT_SPEECH=1 MINICPMO5_ENDPOINT_DEFERRED_SPEECH=1
export MINICPMO5_ENDPOINT_AUDIO_CHECKPOINT=1 MINICPMO5_DEFER_TOOL_CONTINUATION=1 MINICPMO5_CONTROL_GRAPH_TRIAL=1
unset PYTHONPATH MINICPMO5_PREFILL_AUDIT_DIR MINICPMO5_STORY_PROBE_DIR MC5_MB_PROOF

nohup /opt/conda/bin/python -B /opt/story-tail/runtime/entry.py \
  --model-path /models/MiniCPM-o-5_5 --model-config-parser minicpmo5-omni \
  --trust-remote-code --model-impl sglang --served-model-name MiniCPM-o5-1222 \
  --host 0.0.0.0 --port 18907 --enable-multimodal --mm-attention-backend sdpa \
  --tp-size 2 --dtype bfloat16 --context-length 262144 --mem-fraction-static 0.78 --random-seed 152287890 \
  --return-hidden-states-mode full --max-running-requests 5 --chunked-prefill-size 512 \
  --cuda-graph-config '{"decode":{"backend":"full","max_bs":5,"bs":[1,2,3,4,5]},"prefill":{"backend":"breakable","bs":[1,2,3,18,19,20,21,37,52,55,58,59,60,61,62,63,66,72,73,74,80]}}' \
  --disable-overlap-schedule --attention-backend metax_fa --decode-attention-backend triton \
  --mamba-backend triton --moe-runner-backend triton --enable-streaming-session \
  --prefill-decode-interval 1 --prefill-decode-interval-min-bs 1 \
  --warmups minicpmo5_streaming_speech,story_tail_talker_warmup,story_tail_vocoder_warmup,story_tail_flow_warmup,story_tail_reference_warmup,minicpmo5_duplex_prefix \
  > /tmp/minicpm-o55.log 2>&1 < /dev/null &
```

Return to the host for the following checks. Wait for `HTTP 200` and confirm `id` is `MiniCPM-o5-1222` and `max_model_len` is `262144`. Cold startup includes compilation and audio warmup.

```bash
docker exec minicpm-o55-metax tail -n 30 /tmp/minicpm-o55.log
curl -fsS --max-time 10 -o /dev/null -w 'HTTP %{http_code}\n' http://127.0.0.1:18947/health
curl -fsS --max-time 15 http://127.0.0.1:18947/v1/models
```

## Service Invocation

### Invocation Script (Text)

```bash
curl -fsS --max-time 180 http://127.0.0.1:18947/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "MiniCPM-o5-1222",
    "messages": [{"role":"user","content":"请用一句话介绍你自己。"}],
    "max_tokens": 128
  }'
```

### Invocation Script (Image)

```bash
IMAGE_BASE64=$(docker exec minicpm-o55-metax /opt/conda/bin/python -B -c '
import sys
from PIL import Image
Image.new("RGB", (128, 128), (235, 20, 20)).save(sys.stdout.buffer, "PNG")
' | base64 -w 0)

curl -fsS --max-time 180 http://127.0.0.1:18947/v1/chat/completions \
  -H 'Content-Type: application/json' \
  --data-binary @- <<EOF
{
  "model": "MiniCPM-o5-1222",
  "messages": [{"role":"user","content":[
    {"type":"text","text":"这张图片的主要颜色是什么？请用中文回答。"},
    {"type":"image_url","image_url":{"url":"data:image/png;base64,${IMAGE_BASE64}"}}
  ]}],
  "max_tokens": 128
}
EOF
```

Expect an answer identifying red and positive `usage.prompt_tokens_details.image_tokens`.

### Invocation Script (Realtime)

Run on the host. Use the client supplied with `minicpm-o55-realtime-eval.zip`. The example changes its sample address to the published loopback port for this container. Use a spoken WAV and an output path that does not exist yet.

```bash
python3 -m venv .venv-o55-client
. .venv-o55-client/bin/activate
python -m pip install 'openai>=2.8,<3' 'websockets>=15,<18' numpy scipy 'soundfile>=0.12'
sed 's/10\.8\.2\.150/127.0.0.1/g' realtime_client.py > realtime_client_local.py
NO_PROXY=127.0.0.1 no_proxy=127.0.0.1 python realtime_client_local.py \
  question.wav reply.wav --model MiniCPM-o5-1222 --port 18947 --tail 10
```

Standard SDK audio uses 24 kHz input and output. The native FDB-v3 client negotiates 16 kHz input and 24 kHz output. The input queue holds eight native units. `/v1/duplex` returns HTTP 404.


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
The model weights are derived from OpenBMB/MiniCPM-o-5.5 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
