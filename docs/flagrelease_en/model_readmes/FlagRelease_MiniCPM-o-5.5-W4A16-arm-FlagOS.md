---
license: apache-2.0
language:
- zh
- en
tags:
- MiniCPM-o-5.5
- W4A16
- FlagOS
- FlagRelease
- SGLang
- OpenAI-Realtime
- Apple-Silicon
- arm64
- macOS
---

# MiniCPM-o-5.5-W4A16-arm-FlagOS

# Introduction
MiniCPM-o 5.5, an omni-modal agent model open-sourced by ModelBest, natively supports full-duplex audio-visual interaction. On release day, the FlagOS community completed adaptation for 11 chips from vendors including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Kunlunxin, Hygon, Iluvatar CoreX, Apple, and AMD, with download links available on ModelScope and Hugging Face. In benchmarks, running four full-duplex voice sessions simultaneously on a single NVIDIA H100 reduced FlagOS’s audio-unit processing latency P95 by 46% compared with the native implementation.

At the framework level, FlagOS delivers a Skydive-like real-time multimodal interaction experience, supporting synchronized continuous video and audio input, bidirectional voice interaction, and real-time tool calling. The model can continuously receive visual context during a conversation, accepting up to 60 video frames per one-second audio unit, which enables reasoning for real-time visual assistants and interactive agents. Building on these capabilities, FlagOS has open-sourced FlagDive, a desktop agent based on MiniCPM-o 5.5.

MiniCPM-o 5.5 uses a Mixture-of-Experts (MoE) architecture with 35 billion total parameters and approximately 3 billion activated per inference. It supports full-duplex audio-visual interaction, detects user interruptions and visual changes in real time, and allows users to revise instructions at any point while tools are running. Its OmniAgent-Flow mechanism prioritizes speech generation and uses the remaining time for reasoning and tool calling. ModelBest’s evaluation results show scores of 76.6 on Omni-StreamingEval, an average of 86.4 across the four speech tasks in FDB v1.5, 60.0% Pass@1 on real-time tool calling, and 35.0 on OmniLiveAct.



### Integrated Deployment

- Native **SGLang 1.0.0 + sglang-plugin-FL 0.1.0** serving for both multimodal HTTP chat (`/v1/chat/completions`) and full-duplex speech via the standard **OpenAI Realtime WebSocket API (`/v1/realtime`)**
- Self-contained macOS `arm64` runtime archive (CPython 3.12.14, PyTorch 2.11.0, packed INT4 CPU experts, 6 CPU threads, `torch_native` attention) requiring no Docker daemon or runtime `pip install`

### Consistency & Functional Validation

- Shares the exact same 16 quantized W4A16 G128 weight shards as `FlagRelease/MiniCPM-o-5.5-W4A16-amd-FlagOS`
- Re-verified end-to-end on Apple M5 Pro with the updated MiniCPM-o 5.5 (`config.json` version `5.5`) checkpoint and OpenAI `/v1/realtime` protocol

# Technical Overview

- **SGLang + sglang-plugin-FL**: Provides unified OpenAI-compatible HTTP multimodal serving (8,192-token capacity) and native full-duplex streaming speech through `/v1/realtime` (`sglang-plugin-FL` PR #271), with CPU-safe input queue sizing (`96` units) for slower-than-real-time CPU execution.
- **Packed INT4 CPU Experts**: Pre-packs W4A16 G128 routed experts into a local cache (`~16 GiB`) on first startup and executes with PyTorch CPU operators (`OMP_NUM_THREADS=6`, `VECLIB_MAXIMUM_THREADS=6`, `torch_native` attention, no Metal or FlagGems ATen overrides).

# Evaluation Results

## Checkpoint Quality Reference (Shared W4A16 G128 Weights)

This repository contains the exact same 16 quantized W4A16 G128 weight shards evaluated on `FlagRelease/MiniCPM-o-5.5-W4A16-amd-FlagOS` (`MathVista testmini 200`: **75.0%**, `MMAU-mini 1,000`: **70.7%**, `FDB-V3-Full Tool Selection F1`: **96.6%**). On Apple M5 Pro CPU, this native package serves as a functional reference runtime (CPU inference runs slower than real time; for real-time full-duplex latency targets, see the GPU releases).

## Release Functional Verification (`20261230-rc1`)

Re-verified on Apple M5 Pro (`Mac17,9`, 64 GiB unified memory) with the updated MiniCPM-o 5.5 (`config.json` version `5.5`) weights and OpenAI `/v1/realtime` server:

| Check | Endpoint / Client | Result |
|---|---|---|
| Checkpoint Integrity | `flagos-o5 check` | 16 shards, 94,421 tensors, 54/54 files SHA-256 OK |
| Text & Vision Chat | `/v1/chat/completions` (`smoke` + `curl`) | `Beijing` / `Green` / `Beijing` |
| Realtime Native Voice | `/v1/realtime?model=minicpm-o5` (`flagos-o5 voice`) | 12/12 units, 5.60 s mono 24 kHz WAV |
| OpenAI Python SDK | `AsyncOpenAI.realtime.connect` (`realtime_client.py --tail 65`) | 1.48 s mono 24 kHz WAV |

# User Guide

## Environment Setup

| Component | Tested Configuration |
|---|---|
| Host Hardware & OS | Apple M5 Pro (`Mac17,9`), `arm64`, 64 GiB unified memory, macOS 27.0 |
| Native Runtime Archive | `flagos-minicpmo5.5-w4a16-g128-20261230-rc1-macos-arm64-m5pro.tar.gz` (~342 MiB) |
| Bundled Python Stack | CPython `3.12.14`, PyTorch `2.11.0`, Transformers `5.27.1` |
| Inference Stack | SGLang `1.0.0`, `sglang-fl` `0.1.0`, OpenAI SDK `3.76.1`, WebSockets `17.4` |
| Model Specification | `MiniCPMO` 5.5 (35B-A3B, 40 layers, 256 routed experts top-8 + 1 shared), Symmetric INT4 G128 (`pack-quantized`, BF16 scales/activations), ~22 GiB (54 verified files) |
| Disk Space Requirement | >= 40 GiB free after staging weights for a fresh install (~16 GiB packed expert cache + temporary mappings); >= 20 GiB free with warm cache |
| Served Model ID | `minicpm-o5` (HTTP & `/v1/realtime`, configurable via `--served-model-name`) |

> Note: Run HTTP (`serve`) and Realtime full-duplex (`duplex`) one at a time. Both examples bind to loopback (`127.0.0.1`).

## 1. Download Model Weights

Run the numbered steps in order in **one Bash shell**. If the checkpoint is already on disk, set `MODEL_DIR` to its absolute path before running.

```bash
set -euo pipefail
MODEL_REPO="FlagRelease/MiniCPM-o-5.5-W4A16-arm-FlagOS"
if [ -z "${MODEL_DIR:-}" ]; then
  MODEL_DIR="$HOME/Models/${MODEL_REPO#*/}"
  MS_ENV="$HOME/.venvs/minicpmo55-download"
  python3 -m venv "$MS_ENV"
  "$MS_ENV/bin/python" -m pip install modelscope==1.40.3 modelscope-hub==0.7.3
  "$MS_ENV/bin/modelscope" login
  "$MS_ENV/bin/modelscope" download "$MODEL_REPO" --local-dir "$MODEL_DIR"
fi
test -s "$MODEL_DIR/config.json"
test -s "$MODEL_DIR/model.safetensors.index.json"
```

## 2. Verify and Extract the Native Runtime

Place `flagos-minicpmo5.5-w4a16-g128-20261230-rc1-macos-arm64-m5pro.tar.gz` and its `.sha256` sidecar in the current directory. Expected SHA-256: `794e1bb91527250f8c1dd6d2406d416849be6522d3a5b601ff0db08cdc9f8a99`.

```bash
ARCHIVE="flagos-minicpmo5.5-w4a16-g128-20261230-rc1-macos-arm64-m5pro.tar.gz"
test "$(uname -m)" = arm64
sysctl -n hw.model
shasum -a 256 -c "$ARCHIVE.sha256"
test "$(awk 'NR == 1 {print $1}' "$ARCHIVE.sha256")" = "794e1bb91527250f8c1dd6d2406d416849be6522d3a5b601ff0db08cdc9f8a99"
mkdir -p "$HOME/Library/FlagOS"
RT=$(mktemp -d "$HOME/Library/FlagOS/minicpmo55-20261230-rc1.XXXXXXXX")
tar -xzf "$ARCHIVE" -C "$RT"
APP="$RT/bin/flagos-o5"
"$APP" info
```

On later runs reuse the extracted directory by setting `RT` to the printed installation path and `APP="$RT/bin/flagos-o5"`.

## 3. Verify Weights

```bash
printf 'Installed at %s\n' "$RT"
export O5_CACHE="$HOME/Library/Caches/FlagOS/minicpmo55-arm-20261230-rc1"
RUN_DIR=$(mktemp -d "$HOME/o55-run.XXXXXXXX")
PORT=18313
"$APP" check --model-path "$MODEL_DIR"
```

Expected output: `Model layout OK 16 shards, 94421 tensors` and `Checkpoint SHA-256 OK 54 files`.

## 4. Start Multimodal HTTP Service (`/v1/chat/completions`)

```bash
o5_start() {
  local mode="$1" attempt
  "$APP" "$mode" --model-path "$MODEL_DIR" --port "$PORT" > "$RUN_DIR/$mode.log" 2>&1 &
  O5_PID=$!
  for attempt in {1..300}; do
    if ! kill -0 "$O5_PID" 2>/dev/null; then break; fi
    if [ "$mode" = serve ]; then
      if curl --noproxy '*' -fsS --max-time 3 "http://127.0.0.1:$PORT/health" \
        > "$RUN_DIR/health.json" 2>/dev/null; then return 0; fi
    elif grep -Fq 'Realtime ready' "$RUN_DIR/$mode.log"; then
      return 0
    fi
    sleep 3
  done
  tail -n 40 "$RUN_DIR/$mode.log" >&2
  return 1
}
o5_stop() {
  kill -TERM "$O5_PID"
  wait "$O5_PID" || test "$?" = 143
  unset O5_PID
}
trap 'if [ -n "${O5_PID:-}" ]; then kill -TERM "$O5_PID" 2>/dev/null || true; fi' EXIT
o5_start serve
"$APP" smoke --model-path "$MODEL_DIR" --port "$PORT" | tee "$RUN_DIR/smoke.jsonl"
```

Send a custom OpenAI-compatible HTTP chat request:

```bash
curl --noproxy '*' -fsS --max-time 1200 "http://127.0.0.1:$PORT/v1/chat/completions" \
  -H 'Content-Type: application/json' \
  -d '{
    "model":"minicpm-o5",
    "messages":[{"role":"user","content":"What is the capital of China? Answer with only the city name in English."}],
    "temperature":0, "max_tokens":32, "enable_thinking":false
  }' | tee "$RUN_DIR/chat.json"
```

## 5. Switch to OpenAI Realtime Full-Duplex Speech (`/v1/realtime`)

Stop the HTTP service first, then launch the `/v1/realtime` full-duplex server and test with `flagos-o5 voice`:

```bash
o5_stop
o5_start duplex
"$APP" voice --model-path "$MODEL_DIR" --port "$PORT" \
  --output "$RUN_DIR/reply.wav" | tee "$RUN_DIR/voice.json"
o5_stop
test -s "$RUN_DIR/reply.wav"
trap - EXIT
printf 'Results saved in %s\n' "$RUN_DIR"
```

### Invoking `/v1/realtime` with the Official OpenAI Python SDK

While `duplex` is running, connect directly to `ws://127.0.0.1:$PORT/v1/realtime?model=minicpm-o5` using `AsyncOpenAI.realtime.connect` (e.g. `examples/duplex/realtime_client.py` from `sglang-plugin-FL`). Because CPU execution runs slower than real time, pass a longer `--tail` (such as `--tail 65`) so the client stays connected until the CPU worker emits the spoken reply:

```bash
NO_PROXY=127.0.0.1 no_proxy=127.0.0.1 "$RT/python/bin/python3.12" realtime_client.py "$MODEL_DIR/assets/ref_audio_en.wav" "$RUN_DIR/reply_sdk.wav" --model minicpm-o5 --port "$PORT" --tail 65
```

For local playback use `afplay "$RUN_DIR/reply.wav"`.

# Contributing

We warmly welcome global developers to join FlagOS:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support

# License

The model weights are derived from OpenBMB MiniCPM-o 5.5 and are distributed under the [Apache-2.0 License](https://www.apache.org/licenses/LICENSE-2.0). Component manifests are stored in `$RT/manifest.json`.
