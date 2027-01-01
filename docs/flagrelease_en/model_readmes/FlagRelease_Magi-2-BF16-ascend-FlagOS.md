---
license: apache-2.0
language:
- zh
- en
---

# Introduction
On December 29, Sand.ai (三呆科技) officially released the weights and inference code of its MAGI-2 foundation model.The FlagOS community ZhongZhi(众智) finished multi-chip adaptation at the same time, supporting AI chips from seven vendors: T-Head, NVIDIA, MetaX, Hygon, Huawei Ascend, Moore Threads and Kunlunxin, all running on BF16 weights. On two nodes equipped with 16 NVIDIA H100 GPUs, the FlagOS-optimized version cut the median (P50) time for generating a 10-second 720p video with audio by 21.5%.

MAGI-2 is a joint audio-video generation model that creates both video and audio based on text prompts. Users may set the first frame of a video, or feed images, videos and audio as reference inputs. As stated in its official model card, the released base model has a total of 482 billion parameters, with around 27 billion activated for each token. After 16 denoising steps, it can produce 540p or 720p video together with 44.1 kHz stereo audio.




### Integrated Deployment

- This FlagOS image runs the **official MAGI-2** audio-video model on one Ascend 910C host with 16 dies. The 482B-parameter model activates about 27B parameters per token. Each job generates one ten-second 1280 × 720 H.264 video at 25 fps with stereo 44.1 kHz AAC audio.
- The worker accepts a text prompt with an optional first frame. It loads once and runs two warmups. A local file queue then processes requests serially. The container does not expose an HTTP port.
- LightX2V uses BF16, 16 Euler steps, video shift 7, audio shift 3, no CFG, Ulysses SP16, MoE EP16 and HCCL. Twelve DiT blocks stay on device. The remaining 28 use asynchronous transfers from pinned CPU memory. The text encoder and VAEs use CPU offload.
- The image includes the framework, FlagOS plugin, custom attention kernels, FlagTree compiler, MoE optimizations and command-line client. Supply weights, input images and state as separate mounts. Use a private state directory for each worker.
- **HY288 is off by default.** Omit `--mode` or pass `--mode dense` to use full attention on all 16 steps. This is the recommended setting for fidelity-sensitive use. Enabling HY288 can change motion, appearance and audio.
- To opt in, pass `--mode hy288` for each request. Steps 1, 2 and 16 use full attention. Steps 3–15 sample video keys and values with density compensation and retain all audio and text positions. Each request resets the step counter. The `native_fast` alias follows the same path.
- Both settings retain native SP16 padding. They share Q/K packing, output gating, mHC fusion and the optimized MoE schedule. For 14,203 rows per rank, MoE uses four 55,296-row chunks and a 6,064-row tail. Each rank checks these kernels against reference implementations before loading the model.
- The HY288 path accepts 227,234–227,328 valid positions in the supported layout. Requests outside that range fall back to dense attention. Inspect `dispatch`, `hybrid_per_rank` and `route` in the result JSON. The additional `native` and `late` policies are experimental comparison settings. The latter limits sampling to steps 13–15.

### Consistency Validation

The Ascend comparison uses the same formal checkpoint, auxiliary weights, first frame, prompt, seed and output settings on each side. The release checks the packed length, diffusion-step schedule, per-rank attention dispatch, resident and streamed block counts, and audio/video decoding. Compare generated media with a dense reference before enabling approximate attention for a new use case. A timing result alone cannot establish fidelity.

# Evaluation Results

## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-Ascend-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 87.81                                |
We ran the first 12 VBench image-to-audio-video inputs from the project test set twice, using the same first frame, prompt, seed 42, container image and host for both runs of each pair. Each of four hosts ran three requests with the dense default followed by the same three with `--mode hy288`, on the same warm worker. Each row reports the arithmetic mean over all 12 requests. No slow samples were removed. The prompts spanned 5–16 text tokens before two delimiters.

| Mode | Full / sampled calls per rank | Generation (s) | Request (s) | DiT (s) | Video decoder (s) | Audio decoder (s) | Generation under 367 s |
|---|---:|---:|---:|---:|---:|---:|---:|
| Dense (default) | 640 / 0 | 433.069 | 434.455 | 423.813 | 6.258 | 0.631 | 0/12 |
| HY288 (opt-in) | 120 / 520 | 355.282 | 356.687 | 346.094 | 6.104 | 0.633 | 12/12 |

| Mode | Text encoder (s) | Image encoder (s) | File output (s) | Slowest rank (s) | Max allocated across ranks and clips (GiB) |
|---|---:|---:|---:|---:|---:|
| Dense | 1.736 | 0.489 | 1.269 | 433.180 | 48.53 |
| HY288 | 1.786 | 0.520 | 1.251 | 355.431 | 48.53 |

HY288 reduced mean generation time by 77.788 s (17.96%). The slowest HY288 request took 360.681 s including file output. Cold startup from the host launch command to readiness, including two warmups, averaged 422.8 s (range 396.8–452.2 s). All four workers exited with code 0 and all 64 ranks completed distributed cleanup. All 24 clips decoded with 250 frames and stereo audio. The decoded RGB frames and PCM audio from 12 of the 12 dense clips matched the corresponding original full-attention references byte for byte.

The automated screen flagged 0 of 12 opt-in clips against their paired dense outputs. A reliable motion-to-sound cue was present in 1 of 12 pairs. The screen checks frame similarity, detail, temporal change, motion, audio levels, clipping, silence and large shifts in motion-to-audio lag when both clips have a reliable cue. These checks cannot establish perceptual equivalence, semantic correctness or event-level synchronization. Mean paired grayscale SSIM was 0.934 at 640 × 360. **Keep HY288 off for the full-attention reference.**

Generation and request times exclude startup, queueing and post-run media validation. Generation time is measured around the model call with rank 0 synchronized. Request time also includes encoding, MP4 output and a distributed barrier. The four benchmark hosts process separate clips. Each request uses just one host.

# User Guide

## Environment Setup

### Host Environment

Use an ARM64 Linux host with Docker, the Ascend container runtime and a driver compatible with the CANN version in the image. Run the commands in one Bash session on the Docker host.

| Host resource | Requirements |
|---|---|
| NPU | One Ascend 910C host with 16 available dies. The benchmark used 64 GiB per die. |
| CPU memory and storage | Allow about 61 GiB per rank for CPU-resident DiT parameters, plus space for encoders, VAEs, pinned buffers and OS overhead. The transformer checkpoint alone occupies about 965 GB. |

### Software Included in the Image

| Component | Version or configuration |
|---|---|
| SDK | CANN 9.2.1 |
| Container OS | Ubuntu 24.04.4 LTS (arm64) |
| CPython / PyTorch / torch-npu | 3.12.13 / 2.13.0+cpu / 2.13.0 |
| Inference framework | LightX2V 0.5.0 and lightx2v-plugin-fl 0.1.0 with MAGI-2 patches |
| FlagOS components | FlagGems 5.5.0.dev20261116, FlagTree 0.7.1a1+ascend3.5, FlagCX 0.14.1+cann9.2.1 installed |
| Communication | HCCL, 16 ranks on loopback, SP16 and EP16. FlagCX is disabled for this preset. |
| Auxiliary software | Transformers 5.17.0, Diffusers 0.38.0, Tokenizers 0.23.1 |

## Operation Steps

### Download FlagOS Image

Sign in to Harbor with your account and pull the release image.

```bash
export IMAGE='harbor.baai.ac.cn/flagrelease-public/magi-2-ascend001-gems5.5.0-tree0.7.1-cx0.14.1-pluginnone-vllmnone-sglangnone-sglangflnone-cp312-ptnpu213-cann92-a64-25.5.0:202612290532'
docker pull harbor.baai.ac.cn/flagrelease-public/magi-2-ascend001-gems5.5.0-tree0.7.1-cx0.14.1-pluginnone-vllmnone-sglangnone-sglangflnone-cp312-ptnpu213-cann92-a64-25.5.0:202612290532
```

### Download Open-source Model Weights

Review the applicable licenses and obtain authorized access to the checkpoints. Each mounted directory must contain its files directly. Resolve symlinks to locations accessible inside the mount. To prepare a new directory with the Hugging Face CLI, run the following commands on the host. Skip downloads for assets you already have.

```bash
modelscope download --model FlagRelease/Magi-2-BF16-ascend-FlagOS
export CKPT="${CKPT:-$PWD/ckpt}"
hf download sand-ai/MAGI-2 --local-dir "$CKPT/base"
hf download sand-ai/MAGI-2-TurboVAED --local-dir "$CKPT/turbo_vae"
hf download Qwen/Qwen3.5-27B --local-dir "$CKPT/text_encoder"
hf download Wan-AI/Wan2.2-TI2V-5B Wan2.2_VAE.pth --local-dir "$CKPT/vae"
hf download earlab/EAR_VAE ear_vae_44k.pyt --local-dir "$CKPT/ear_vae"
```

Use the same decoder weights and configuration for both modes when comparing results. Set the host directories below to match your installation. The defaults resolve relative to your working directory.

```bash
export CKPT="${CKPT:-$PWD/ckpt}"
export MODEL_DIR="${MODEL_DIR:-$CKPT/base}"
export TEXT_DIR="${TEXT_DIR:-$CKPT/text_encoder}"
export VIDEO_DIR="${VIDEO_DIR:-$CKPT/vae}"
export AUDIO_DIR="${AUDIO_DIR:-$CKPT/ear_vae}"
export TURBO_DIR="${TURBO_DIR:-$CKPT/turbo_vae}"
export TURBO_WEIGHTS="${TURBO_WEIGHTS:-$TURBO_DIR/model.safetensors}"
export CONTAINER="${CONTAINER:-magi2-ascend-release}"
export INPUT_DIR="${INPUT_DIR:-$PWD/magi2-inputs}"
export STATE_DIR="${STATE_DIR:-$PWD/magi2-state}"
test -f "$MODEL_DIR/model.safetensors.index.json"
test -f "$MODEL_DIR/audio_latent_stats.safetensors"
test -f "$TEXT_DIR/tokenizer.json"
test -f "$VIDEO_DIR/Wan2.2_VAE.pth"
test -f "$AUDIO_DIR/ear_vae_44k.pyt"
test -f "$TURBO_DIR/config.json"
test -f "$TURBO_WEIGHTS"
```

### Start the Container

Reserve 16 dies on one host. Set `ASCEND_DRIVER_DIR` and `DCMI_DIR` to the absolute paths of the driver and DCMI installations. Set `ASCEND_VISIBLE_DEVICES` to the comma-separated list of 16 device IDs allocated to the worker. The container runtime must expose them as logical devices 0 through 15. Make sure `npu-smi` is on your PATH.

Use an empty state directory and a separate input directory. The paths on the right of each volume mapping are the locations expected inside the image.

```bash
set -euo pipefail
umask 077
: "${ASCEND_DRIVER_DIR:?Set the host driver directory}"
: "${DCMI_DIR:?Set the host DCMI directory}"
: "${ASCEND_VISIBLE_DEVICES:?Set the 16 allocated device IDs}"
test -d "$ASCEND_DRIVER_DIR"
test -d "$DCMI_DIR"
[[ "$ASCEND_VISIBLE_DEVICES" =~ ^[0-9]+(,[0-9]+){15}$ ]]
test "$(tr ',' '\n' <<< "$ASCEND_VISIBLE_DEVICES" | sort -nu | wc -l)" -eq 16
npu_smi=$(readlink -f "$(command -v npu-smi)")
test -x "$npu_smi"
IFS=, read -r first_device _ <<< "$ASCEND_VISIBLE_DEVICES"
gid=$(stat -c %g "/dev/davinci$first_device")
mkdir -p "$STATE_DIR" "$INPUT_DIR"
test -z "$(ls -A "$STATE_DIR")"

docker run --detach --name "$CONTAINER" --runtime=ascend --network none \
  --user "0:$gid" --shm-size=128g --cap-drop ALL --security-opt=no-new-privileges \
  -e "ASCEND_VISIBLE_DEVICES=$ASCEND_VISIBLE_DEVICES" \
  -v "$ASCEND_DRIVER_DIR:/usr/local/Ascend/driver:ro" \
  -v "$DCMI_DIR:/usr/local/dcmi:ro" \
  -v "$npu_smi:/usr/local/bin/npu-smi:ro" \
  -v "$MODEL_DIR:/data/models/MAGI-2/base:ro" \
  -v "$TEXT_DIR:/data/magi2-formal/aux/text_encoder:ro" \
  -v "$VIDEO_DIR:/data/magi2-formal/aux/vae:ro" \
  -v "$AUDIO_DIR:/data/magi2-formal/aux/ear_vae:ro" \
  -v "$TURBO_DIR/config.json:/data/magi2-formal/aux/turbo_vae/config.json:ro" \
  -v "$TURBO_WEIGHTS:/data/magi2-formal/aux/turbo_vae/model.safetensors:ro" \
  -v "$INPUT_DIR:/inputs:ro" -v "$STATE_DIR:/state" "$IMAGE"
```

### Start the Inference Server

The default command starts a single local worker. It checks checkpoint paths, compiles attention kernels and runs two one-step warmups. Wait for readiness before submitting work.

```bash
deadline=$((SECONDS+1800))
until [[ -f "$STATE_DIR/ready" ]]; do
  if (( SECONDS >= deadline )) || [[ $(docker inspect -f '{{.State.Running}}' "$CONTAINER") != true ]]; then
    docker logs --tail 80 "$CONTAINER"
    find "$STATE_DIR/logs" -name stderr.log -path '*/0/stderr.log' -exec tail -40 {} \;
    exit 1
  fi
  sleep 5
done
docker exec "$CONTAINER" magi2 status
```

## Service Invocation
### Multimodal Generation Smoke Test (Image + Text)

Place an authorized JPEG in `$INPUT_DIR`. This example uses `first.jpg` and a prompt describing a bar interior. Set `FRAME` to a different filename and `PROMPT` to match your image as needed. The worker reads the file from its read-only `/inputs` mount. Use a unique request ID for each submission.

```bash
FRAME="${FRAME:-first.jpg}"
PROMPT="${PROMPT:-a bar with chairs and a television on the wall}"
JOB_ID="${JOB_ID:-bar}"
test -s "$INPUT_DIR/$FRAME"
docker exec "$CONTAINER" magi2 submit --id "$JOB_ID" --seed 42 --wait 1200 \
  --image "/inputs/$FRAME" --prompt "$PROMPT"
test -s "$STATE_DIR/outputs/$JOB_ID.mp4"
cat "$STATE_DIR/outputs/$JOB_ID.json"
```

The default mode uses dense attention. For the example prompt, expect `dispatch=dense`, 640 full-attention calls and zero HY288 calls per rank. To compare HY288, change `JOB_ID` and add `--mode hy288` to the same command. With a supported input, expect 520 HY288 calls and 120 full-attention calls per rank.

Each JSON completion record includes timing, per-rank dispatch counts, media metadata and a SHA-256 digest. The 16 raw per-rank reports are in `$STATE_DIR/logs`. A client timeout leaves the queued job intact. Inspect its result and the worker logs before retrying. Omit `--mode` or use `--mode dense` to disable sampling. To stop after the last queued job, run the following commands.

```bash
docker exec "$CONTAINER" magi2 stop
docker wait "$CONTAINER"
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
This model is based on **MAGI-2**, originally developed and released by [Sand AI](https://github.com/SandAI-org/MAGI-2).

The original MAGI-2 model weights are licensed under the **MAGI Model Community License Agreement v1.0**.

This FlagOS adaptation does not replace or change the license of the original MAGI-2 model weights. All use, modification, and redistribution of the MAGI-2 weights remain subject to the original license.

**Please read the original license before downloading or using this model:**

- [MAGI-2 License Agreement](https://github.com/SandAI-org/MAGI-2/blob/main/LICENSE)
- [Original MAGI-2 Model](https://huggingface.co/sand-ai/MAGI-2)
- [Original MAGI-2 Code](https://github.com/SandAI-org/MAGI-2)

### Important Usage Restrictions

- **Commercial Use:** Commercial use requires a separate written license and express authorization from Sand AI. This includes use by for-profit organizations for internal evaluation, research, and development.
- **Model Training:** Using MAGI-2 or its outputs to train, fine-tune, distill, or otherwise improve other AI models requires prior written authorization, except for derivative-model activities expressly permitted by the original license.
- **Redistribution:** Redistribution must comply with the original license, including retaining the original license and copyright notices, identifying modifications, providing the required NOTICE file, and passing applicable restrictions to downstream recipients.
- **Acceptable Use:** All users must comply with the Acceptable Use Policy in the original license.

For commercial licensing inquiries, please contact: [opensource@sand.ai](mailto:opensource@sand.ai).

### FlagOS Adaptation

This release is adapted and maintained by the **FlagOS community**, enabling MAGI-2 inference across multiple AI accelerator platforms.

The FlagOS adaptation is independently maintained and is not an official release, certified version, or endorsed product of Sand AI.

The FlagOS adaptation components are subject to their respective licenses. Third-party components remain subject to their original license terms.
