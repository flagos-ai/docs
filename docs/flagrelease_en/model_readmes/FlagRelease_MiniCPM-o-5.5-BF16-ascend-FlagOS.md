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
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | MiniCPM-o-5.5-Nvidia-Origin | MiniCPM-o-5.5-Ascend-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| mathvista    | 81                             | 77.5                                 |
| FDB-V3-Full（工具选择F1） | 84.1                           | 84.1                                 |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | One Ascend 910C, two logical devices with 64 GiB each |
| Docker Version | 20.10.8 with the Ascend container runtime |
| Operating System | openEuler 22.03 LTS-SP4 (aarch64) |
| Driver | 25.5.0 |
| SDK | CANN 9.1.0, build V100R001C11SPC001B243 |
| Container OS | Ubuntu 22.04.5 LTS (linux/arm64) |
| CPython / PyTorch / torch-npu | 3.12.13 / 2.10.0+cpu / 2.10.0.post6 |
| SGLang / Transformers | 1.0.0 / 5.19.0 |
| FlagOS components | sglang-fl 0.1.0, FlagGems-sglang 0.1.0, FlagGems 0.0+g8ea59255, FlagTree 0.7.1+ascend3.5 |
| Communication | HCCL, TP2 |
| Host utilities | Bash, curl, jq, GNU coreutils |

## Operation Steps

### Download FlagOS Image

```bash
export IMAGE='harbor.baai.ac.cn/flagos-inner-models-release/minicpm-o-5.5-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang1.0.0-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202612300435'
docker pull harbor.baai.ac.cn/flagos-inner-models-release/minicpm-o-5.5-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang1.0.0-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202612300435
```

### Download Open-source Model Weights

Obtain the complete [MiniCPM-o-5.5 checkpoint](https://huggingface.co/openbmb/MiniCPM-o-5) from the model publisher or use the validated local snapshot. Keep its custom Python modules, configuration, tokenizer, processor, template, and all 16 weight shards together. The image loads the checkpoint offline. Use a trusted snapshot because the loader executes model code. For the image smoke test, keep the checkpoint's `assets/highway.png` in place.

```bash
modelscope download --model FlagRelease/MiniCPM-o-5.5-BF16-ascend-FlagOS

export MODEL_DIR="${MODEL_DIR:-/public-flash/models/MiniCPM-o-5}"
export CONTAINER="${CONTAINER:-minicpmo5-ascend-release}"
export PORT="${PORT:-31061}"
export STATE_DIR="${STATE_DIR:-$PWD/minicpmo5-ascend-state}"
export DEVICES="${DEVICES:-4,5}"
test -r "$MODEL_DIR/config.json"
test -r "$MODEL_DIR/serve.py"
test -r "$MODEL_DIR/model.safetensors.index.json"
test -r "$MODEL_DIR/assets/highway.png"
npu-smi info
```

### Start the Container

Select two free logical devices on the same physical card. The validation run used devices 4 and 5. Set `DEVICES` and `PORT` to match your host. The port binds to loopback. The host stores logs and compilation caches in `STATE_DIR`. Use a fresh state directory for each independent instance.

```bash
set -euo pipefail
mkdir -p "$STATE_DIR"/{logs,cache}
state=$(cd "$STATE_DIR" && pwd)
model=$(cd "$MODEL_DIR" && pwd)
docker run --detach --init --name "$CONTAINER" --runtime=ascend \
  --shm-size=16g -p "127.0.0.1:$PORT:18002" \
  -e "ASCEND_VISIBLE_DEVICES=$DEVICES" \
  --mount type=bind,src=/usr/local/Ascend/driver,dst=/usr/local/Ascend/driver,readonly \
  --mount type=bind,src=/etc/ascend_install.info,dst=/etc/ascend_install.info,readonly \
  --mount "type=bind,src=$model,dst=/models/MiniCPM-o-5,readonly" \
  --mount "type=bind,src=$state/logs,dst=/state/logs" \
  --mount "type=bind,src=$state/cache,dst=/state/cache" \
  "$IMAGE"
```

### Start the Inference Server

The default command starts the inference server automatically. A cold start took about 176 seconds on the validation host. The first request can take longer while additional kernels compile. Check both the worker and the advertised model before sending requests.

```bash
BASE_URL="http://127.0.0.1:$PORT"
deadline=$((SECONDS + 900))
until curl --noproxy '*' -fsS --max-time 3 "$BASE_URL/health" 2>/dev/null |
    jq -e '.status == "ok" and .tp == 2 and .output_limit == 4096' >/dev/null; do
  if ((SECONDS >= deadline)) ||
      [[ $(docker inspect -f '{{.State.Running}}' "$CONTAINER") != true ]]; then
    docker logs --tail 80 "$CONTAINER" >&2
    exit 1
  fi
  sleep 5
done
curl --noproxy '*' -fsS "$BASE_URL/v1/models" |
  jq -e '.data | any(.id == "MiniCPM-o5-1222" and .max_model_len == 16384)'
```

## Service Invocation
### Invocation Script (Text)

Set the OpenAI client's base URL to `http://127.0.0.1:$PORT/v1` and its API model ID to `MiniCPM-o5-1222`. The expected reply for this smoke test is `4`.

```bash
curl --noproxy '*' -fsS --max-time 660 \
  "$BASE_URL/v1/chat/completions" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "model": "MiniCPM-o5-1222",
    "messages": [{"role": "user", "content": "What is 2+2? Respond with just the number."}],
    "temperature": 0,
    "top_p": 1,
    "max_tokens": 4096,
    "stream": false
  }' | jq -er '.choices[0] | select(.finish_reason == "stop") | .message.content | select(length > 0)'
```

### Invocation Script (Image)

This smoke test sends a PNG as a base64 data URL. The expected response identifies the signs as green. The validation host returned `Green`.

```bash
test -r "$MODEL_DIR/assets/highway.png"
base64 -w 0 "$MODEL_DIR/assets/highway.png" |
  jq -Rs '{
    model: "MiniCPM-o5-1222",
    messages: [{role: "user", content: [
      {type: "text", text: "What color are the large overhead highway signs? Reply with one color word."},
      {type: "image_url", image_url: {url: ("data:image/png;base64," + .)}}
    ]}],
    temperature: 0,
    top_p: 1,
    max_tokens: 4096,
    stream: false
  }' |
  curl --noproxy '*' -fsS --max-time 660 \
    "$BASE_URL/v1/chat/completions" \
    -H 'Content-Type: application/json' --data-binary @- |
  jq -er '.choices[0] | select(.finish_reason == "stop") | .message.content | select(length > 0)'
```

### Realtime WebSocket

Use this mode for full-duplex speech. Follow the image download and model setup steps above. Keep the checkpoint's `assets/ref_audio_zh.wav` and `assets/token2wav_causal_vocoder/` intact. Use an idle device pair and port. If the HTTP example is still running on that pair, stop it before switching modes. The following commands start a separate container and keep its port on loopback.

```bash
RT_CONTAINER="${CONTAINER}-realtime"
RT_STATE="$STATE_DIR/realtime"
mkdir -p "$RT_STATE"/{logs,cache}
rt_state=$(cd "$RT_STATE" && pwd)
model=$(cd "$MODEL_DIR" && pwd)
docker run --detach --init --name "$RT_CONTAINER" --runtime=ascend \
  --shm-size=16g -p "127.0.0.1:$PORT:18002" \
  -e "ASCEND_VISIBLE_DEVICES=$DEVICES" \
  --mount type=bind,src=/usr/local/Ascend/driver,dst=/usr/local/Ascend/driver,readonly \
  --mount type=bind,src=/etc/ascend_install.info,dst=/etc/ascend_install.info,readonly \
  --mount "type=bind,src=$model,dst=/models/MiniCPM-o-5,readonly" \
  --mount "type=bind,src=$rt_state/logs,dst=/state/logs" \
  --mount "type=bind,src=$rt_state/cache,dst=/state/cache" \
  "$IMAGE" bash /work/scripts/realtime.sh
deadline=$((SECONDS + 900))
until docker logs "$RT_CONTAINER" 2>&1 | grep 'Realtime ready' >/dev/null; do
  if ((SECONDS >= deadline)) || [[ $(docker inspect -f '{{.State.Running}}' "$RT_CONTAINER") != true ]]; then
    docker logs --tail 80 "$RT_CONTAINER" >&2
    exit 1
  fi
  sleep 5
done
```

#### Speech smoke test

Run the bundled OpenAI SDK client on the host with Python 3.10+ and libsndfile. Set `QUESTION` to a short, clearly spoken question in a WAV file. Use a new output directory for each run. The client prints transcript deltas and writes the assistant's audio. The test checks that the reply contains audible 24 kHz PCM.

```bash
QUESTION=${QUESTION:-question.wav}
test -r "$QUESTION"
demo=$(mktemp -d)
docker cp "$RT_CONTAINER:/work/scripts/realtime_client.py" "$demo/client.py"
python3 -m venv "$demo/venv"
py="$demo/venv/bin/python"
"$py" -m pip install 'openai>=2.8,<3' 'websockets>=15,<18' numpy scipy 'soundfile>=0.12'
NO_PROXY=127.0.0.1 no_proxy=127.0.0.1 "$py" "$demo/client.py" \
  "$QUESTION" "$demo/reply.wav" --port "$PORT" --model MiniCPM-o5-1222 --tail 10
"$py" - "$demo/reply.wav" <<'PY'
import sys
import numpy as np
import soundfile as sf
x, rate = sf.read(sys.argv[1])
assert rate == 24000 and x.ndim == 1 and len(x) and np.isfinite(x).all()
assert np.abs(x).max() > 0.005
print(sys.argv[1], len(x) / rate, "seconds")
PY
```

Connect to `ws://127.0.0.1:$PORT/v1/realtime?model=MiniCPM-o5-1222`. Wait for `session.created`, send `session.update` and wait for `session.updated`. Stream Base64 mono PCM16LE at 24 kHz in 20 ms chunks using `input_audio_buffer.append`. Continue sending silence while listening. Read `response.output_audio.delta` and `response.output_audio_transcript.delta` concurrently. Send `response.cancel` with the active response ID to interrupt playback. Close the socket when finished.

For visual context, send a user message with an `input_image` data URL via `conversation.item.create` before the corresponding audio unit. Use at most one image per second and keep dimensions fixed. For a local weather mock, add `--mock-weather` to the client command and ask about a city's weather. The client returns a `function_call_output` with the original `call_id` on the same socket. Only expose trusted client-side functions.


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
