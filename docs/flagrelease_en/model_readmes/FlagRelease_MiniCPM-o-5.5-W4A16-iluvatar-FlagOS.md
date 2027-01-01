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
- Iluvatar
- MR-V100
---

# MiniCPM-o-5.5-W4A16-iluvatar-FlagOS

# Introduction
MiniCPM-o 5.5, an omni-modal agent model open-sourced by ModelBest, natively supports full-duplex audio-visual interaction. On release day, the FlagOS community completed adaptation for 11 chips from vendors including T-Head, NVIDIA, Moore Threads, Huawei Ascend, MetaX, Kunlunxin, Hygon, Iluvatar CoreX, Apple, and AMD, with download links available on ModelScope and Hugging Face. In benchmarks, running four full-duplex voice sessions simultaneously on a single NVIDIA H100 reduced FlagOS’s audio-unit processing latency P95 by 46% compared with the native implementation.

At the framework level, FlagOS delivers a Skydive-like real-time multimodal interaction experience, supporting synchronized continuous video and audio input, bidirectional voice interaction, and real-time tool calling. The model can continuously receive visual context during a conversation, accepting up to 60 video frames per one-second audio unit, which enables reasoning for real-time visual assistants and interactive agents. Building on these capabilities, FlagOS has open-sourced FlagDive, a desktop agent based on MiniCPM-o 5.5.

MiniCPM-o 5.5 uses a Mixture-of-Experts (MoE) architecture with 35 billion total parameters and approximately 3 billion activated per inference. It supports full-duplex audio-visual interaction, detects user interruptions and visual changes in real time, and allows users to revise instructions at any point while tools are running. Its OmniAgent-Flow mechanism prioritizes speech generation and uses the remaining time for reasoning and tool calling. ModelBest’s evaluation results show scores of 76.6 on Omni-StreamingEval, an average of 86.4 across the four speech tasks in FDB v1.5, 60.0% Pass@1 on real-time tool calling, and 35.0 on OmniLiveAct.



### Integrated Deployment

- Native **SGLang 1.0.0 + sglang-plugin-FL 0.1.0** serving for both multimodal HTTP chat (`/v1/chat/completions`) and full-duplex speech via the standard **OpenAI Realtime WebSocket API (`/v1/realtime`)**
- Platform-specific **FlagGems** W4A16 GEMM/MoE (`IluvatarFlagGemsW4A16MoE`), linear-attention (GDN), and bundled FlagGems Triton BF16 KV-cache store kernels (row widths 512 and 768)
- Pre-packaged **FlagOS** Docker image ready to pull from Harbor and deploy in minutes

### Consistency & Functional Validation

- Validated across multimodal understanding (**MathVista**, **MMAU-mini**) and full-duplex tool-calling (**FDB-V3-Full**) benchmarks on the W4A16 G128 checkpoint
- Re-verified end-to-end on the updated MiniCPM-o 5.5 (`config.json` version `5.5`) checkpoint and OpenAI `/v1/realtime` protocol

# Technical Overview

- **SGLang + sglang-plugin-FL**: Provides unified OpenAI-compatible HTTP multimodal serving (8,192-token capacity) and native full-duplex streaming speech through `/v1/realtime` (`sglang-plugin-FL` PR #271), with CUDA-graph capture for both Thinker (language) and Talker (speech) decoders.
- **FlagGems (`5.5.0.dev20261129`)**: Supplies W4A16 G128 linear/MoE operators, linear attention (FLA/GDN) kernels, OOT operators (`rms_norm`, `silu_and_mul`, `topk`), and a single-launch Triton BF16 KV-cache store kernel for both text (512) and speech (768) row widths.
- **FlagTree (`0.7.1a1+iluvatar3.6`) & FlagCX (`0.14.1+corex5.0.1`)**: Provides Triton compilation and CoreX 5.0.1 backend integration for Iluvatar MR-V100.

# Evaluation Results

## Benchmark Accuracy & Duplex Performance

The 16 quantized weight shards in MiniCPM-o 5.5 (`W4A16 G128`) are byte-for-byte identical to the evaluated checkpoint; benchmark accuracy and latency results are retained from the prior full evaluation:

| Benchmark | Split / Setup | Metric | Result |
|---|---|---|---:|
| **MathVista** | `testmini` (200 samples, EvalScope) | Accuracy | **78.5%** (157/200) |
| **MMAU-mini** | Audio understanding (1,000 samples) | Accuracy | **70.8%** (708/1000) |
| **FDB-V3-Full** | Full-duplex tool calling (100 recordings) | Tool Selection F1 | **97.0%** (89 full / 11 partial) |
| **Perf5 Duplex** | Single-stream, 295 units (1 GPU) | Unit Lag P50 / P95 | **158.44 ms / 804.12 ms** |
| **Perf5 Duplex** | Single-stream, 295 units (1 GPU) | Goodput / Miss Rate | **0.9252** stream/GPU / **2.71%** (8/295) |

## Release Functional Verification (`20261230-rc1`)

Re-verified on Iluvatar MR-V100 (card 7) with the updated MiniCPM-o 5.5 (`config.json` version `5.5`) weights and OpenAI `/v1/realtime` server:

| Check | Endpoint / Client | Result |
|---|---|---|
| Checkpoint Integrity | `flagos-o5 check` | 16 shards, 94,421 tensors, 54/54 files SHA-256 OK |
| Text & Vision Chat | `/v1/chat/completions` (`smoke` + `curl`) | `Beijing` / `Green` / `Beijing` |
| Realtime Native Voice | `/v1/realtime?model=minicpm-o5` (`flagos-o5 voice`) | 12/12 units, 6.12 s mono 24 kHz WAV |
| OpenAI Python SDK | `AsyncOpenAI.realtime.connect` (`realtime_client.py`) | 2.82 s mono 24 kHz WAV |
| KV Cache Kernel | `serve.log` & `duplex.log` | FlagGems Triton BF16 width=512 & 768 hit, 0 JIT errors |

# User Guide

## Environment Setup

| Component | Tested Configuration |
|---|---|
| Host OS & Architecture | Linux x86-64 |
| Accelerator & Host Driver | 1× Iluvatar MR100 (`MR-V100`, 32 GiB), Driver `5.0.0` (`/usr/local/corex`) |
| Container Runtime | CoreX `5.0.1`, Python `3.12.13`, PyTorch `2.13.0+corex.5.0.1`, Transformers `5.27.1` |
| Inference Stack | SGLang `1.0.0`, `sglang-fl` `0.1.0`, OpenAI SDK `3.76.1`, WebSockets `17.4` |
| FlagOS Stack | FlagTree `0.7.1a1+iluvatar3.6`, FlagGems `5.5.0.dev20261129`, FlagCX `0.14.1+corex5.0.1` |
| Model Specification | `MiniCPMO` 5.5 (35B-A3B, 40 layers, 256 routed experts top-8 + 1 shared), Symmetric INT4 G128 (`pack-quantized`, BF16 scales/activations), ~22 GiB (54 verified files) |
| Served Model ID | `minicpm-o5` (HTTP & `/v1/realtime`, configurable via `--served-model-name`) |

> Note: Run HTTP (`serve`) and Realtime full-duplex (`duplex`) one at a time on a single 32 GiB GPU. Both examples bind to loopback (`127.0.0.1`).

## 1. Download Model Weights

Run the numbered steps in order in **one Bash shell**. If the checkpoint is already on disk, set `MODEL_DIR` to its absolute path before running.

```bash
set -euo pipefail
MODEL_REPO="FlagRelease/MiniCPM-o-5.5-W4A16-iluvatar-FlagOS"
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

## 2. Pull the FlagOS Image from Harbor

Published Harbor manifest digest: `sha256:511bc65244a5a79d5383c2e6cbb9c2bae66306cf15e4e8e8d9e1b300d0abe79e`. Log in to `harbor.baai.ac.cn` first, or place the offline archive `flagos-minicpmo5.5-w4a16-g128-20261230-rc1-mr-v100.docker.tar.gz` (SHA-256 `3da028b51ca8b8950d12f43f12d19347632cb88214315fd1fa4bfcd8c8c29f0b`) in the current directory.

```bash
ARCHIVE="flagos-minicpmo5.5-w4a16-g128-20261230-rc1-mr-v100.docker.tar.gz"
IMAGE='harbor.baai.ac.cn/flagrelease-public/flagrelease-minicpmo5.5-w4a16-g128-iluvatar-tree_0.7.1a1-gems_5.5.0.dev20261129-sglang_1.0.0-plugin_c50527439b5b-cx_0.14.1-python_3.12.13-torch_2.13.0-pcp_corex5.0.1-gpu_mr-v100-arc_amd64-driver_5.0.0:202612300935'
EXPECTED_ID='sha256:b32910dac127094e5a7723278e3169df171a8dec1d10cf15b2281965ec8551e2'
o5_engine() { docker "$@"; }
if [ -f "$ARCHIVE" ]; then
  sha256sum -c "$ARCHIVE.sha256"
  test "$(awk 'NR == 1 {print $1}' "$ARCHIVE.sha256")" = "3da028b51ca8b8950d12f43f12d19347632cb88214315fd1fa4bfcd8c8c29f0b"
  gzip -dc "$ARCHIVE" | o5_engine load
else
  o5_engine pull "$IMAGE"
fi
actual=$(o5_engine image inspect "$IMAGE" --format '{{.Id}}')
test "sha256:${actual#sha256:}" = "$EXPECTED_ID"
o5_engine run --rm --network none "$IMAGE" info
```

## 3. Select an Idle GPU and Verify Weights

Inspect free devices with `ixsmi`, then set `CARD` to an idle GPU index (example uses card `7`).

```bash
LD_LIBRARY_PATH=/usr/local/corex/lib64:/usr/local/corex/lib /usr/local/corex/bin/ixsmi
```

```bash
CARD=7
DEVICES=()
for node in "/dev/iluvatar$CARD" /dev/itrctl /dev/itrlink /dev/itr_peerm_dev0; do
  test -e "$node"
  DEVICES+=(--device "$node")
done
PORT=18312
RUN_DIR=$(mktemp -d "$HOME/o55-run.XXXXXXXX")
NAME="o55-iluvatar-${RUN_DIR##*.}"
CACHE_DIR="$HOME/.cache/flagos/o55-iluvatar-20261230-rc1"
mkdir -p "$CACHE_DIR"
o5_engine run --rm --network none -v "$MODEL_DIR:/model:ro" "$IMAGE" check
```

Expected output: `Model layout OK 16 shards, 94421 tensors` and `Checkpoint SHA-256 OK 54 files`.

## 4. Start Multimodal HTTP Service (`/v1/chat/completions`)

```bash
o5_start() {
  local mode="$1" attempt
  O5_CID=$(o5_engine run -d --name "$NAME" --shm-size 8g "${DEVICES[@]}" \
    -p "127.0.0.1:$PORT:8000" -v "$MODEL_DIR:/model:ro" \
    -v "$CACHE_DIR:/cache" -v "$RUN_DIR:/out" "$IMAGE" "$mode")
  for attempt in {1..360}; do
    if [ "$(o5_engine inspect --format '{{.State.Running}}' "$NAME")" != true ]; then break; fi
    if [ "$mode" = serve ]; then
      if curl --noproxy '*' -fsS --max-time 3 "http://127.0.0.1:$PORT/health" \
        > "$RUN_DIR/health.json" 2>/dev/null; then return 0; fi
    elif o5_engine logs "$NAME" 2>&1 | grep -Fq 'Realtime ready'; then
      return 0
    fi
    sleep 5
  done
  o5_engine logs --tail 60 "$NAME" >&2
  return 1
}
o5_stop() {
  o5_engine logs "$NAME" > "$RUN_DIR/$1.log" 2>&1
  o5_engine stop -t 30 "$NAME"
  o5_engine rm "$NAME"
  unset O5_CID
}
trap 'if [ -n "${O5_CID:-}" ]; then o5_engine logs "$O5_CID" >"$RUN_DIR/failure.log" 2>&1 || true; o5_engine stop -t 20 "$O5_CID" >/dev/null 2>&1 || true; o5_engine rm "$O5_CID" >/dev/null 2>&1 || true; fi' EXIT
o5_start serve
o5_engine exec "$NAME" /opt/o5/bin/flagos-o5 smoke | tee "$RUN_DIR/smoke.jsonl"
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

Stop the HTTP service first, then launch the `/v1/realtime` full-duplex server and test with the built-in Realtime client (`flagos-o5 voice`):

```bash
o5_stop serve
o5_start duplex
o5_engine exec "$NAME" /opt/o5/bin/flagos-o5 voice --output /out/reply.wav \
  | tee "$RUN_DIR/voice.json"
o5_stop duplex
if [ ! -r "$RUN_DIR/reply.wav" ] && command -v sudo >/dev/null 2>&1; then
  sudo chown "$(id -u):$(id -g)" "$RUN_DIR/reply.wav"
fi
test -s "$RUN_DIR/reply.wav"
trap - EXIT
printf 'Results saved in %s\n' "$RUN_DIR"
```

### Invoking `/v1/realtime` with the Official OpenAI Python SDK

While the `duplex` container is running, any standard OpenAI Realtime SDK client (`AsyncOpenAI.realtime.connect`, e.g. `examples/duplex/realtime_client.py` from `sglang-plugin-FL`) can connect to `ws://127.0.0.1:$PORT/v1/realtime?model=minicpm-o5` with 24 kHz mono PCM16 audio:

```bash
NO_PROXY=127.0.0.1 no_proxy=127.0.0.1 python realtime_client.py "$MODEL_DIR/assets/ref_audio_en.wav" "$RUN_DIR/reply_sdk.wav" --model minicpm-o5 --port "$PORT" --tail 6
```

# Contributing

We warmly welcome global developers to join FlagOS:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support

# License

The model weights are derived from OpenBMB MiniCPM-o 5.5 and are distributed under the [Apache-2.0 License](https://www.apache.org/licenses/LICENSE-2.0). Component manifests are available inside the container at `/opt/o5/manifest.json`.
