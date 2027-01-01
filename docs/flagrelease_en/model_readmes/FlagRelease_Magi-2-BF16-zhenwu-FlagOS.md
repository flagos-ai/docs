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
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-T-Head** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-T-Head-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 88.59                                |
### T2AV 720p Latency

Request: 1280×720, 25 fps, 10 s, 16 inference steps, seed 42, Wan VAE decode, with audio.

| Stage (rank 0, seconds) | 8-GPU (SP8 × EP8) | 16-GPU (SP8 × CP2 × EP16) |
| --- | ---: | ---: |
| Load models | 131.3 | 82.4 |
| Text encoder | 38.6 | 36.4 |
| DiT denoising (16 steps) | 2660.0 | 1465.6 |
| Video VAE decode (Wan2.2 VAE) | 14.1 | 10.5 |
| Audio VAE decode (EAR-VAE) | 2.5 | 2.1 |
| Mux | 2.3 | 2.0 |
| **Total Cost** | **2866.2** (wall 48m32s) | **1620.7** (wall 27m51s) |

The 16-GPU paired-KV configuration is **1.77×** faster than 8-GPU on the same request (1.74× wall-clock). Output: 1280×720 / 25 fps / 10.01 s / H.264 + AAC 44.1 kHz stereo / 250 frames.

### VBench++ I2V Subset (release weights)

Request: 540p (896×512), 12.5 fps, 10 s, 16 inference steps, seed 42, Wan VAE decode, with audio. Each pair generates one video named `<prompt_en>-0.mp4`; the 16-GPU service processes one pair in about 510–900 s.

| Subset | Pairs | Total without `camera_motion` + `dynamic_degree` | Total with `dynamic_degree` (`camera_motion` missing) |
| --- | ---: | ---: | ---: |
| vbench_plus_30 #11–20 | 10 | 0.893872 | 0.878574 |
| vbench_plus_30 #25–30 | 6 | 0.874394 | 0.845492 |

Raw dimension scores:

| Dimension | #11–20 | #25–30 |
| --- | ---: | ---: |
| `i2v_subject` | 0.9572 | 0.9547 |
| `i2v_background` | 0.9649 | 0.9106 |
| `subject_consistency` | 0.9287 | 0.9440 |
| `background_consistency` | 0.9664 | 0.9220 |
| `motion_smoothness` | 0.9888 | 0.9912 |
| `dynamic_degree` | 0.50 | 0.20 |
| `aesthetic_quality` | 0.6098 | 0.6571 |
| `imaging_quality` | 0.7318 | 0.7148 |

The 30-pair test set does not include `camera_motion`; the "without" total removes both `camera_motion` and `dynamic_degree` and renormalizes the remaining weights.

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
| --- | --- |
| Hardware (Accelerator) | One host, sixteen PPU-ZW810E 96 GiB devices |
| Host Memory | ≥ 1.5 TB (16 ranks × ~70 GiB CPU-offloaded weights) |
| Docker Version | 26.1.3 |
| Operating System | Alibaba Cloud Linux 3 (Soaring Falcon) |
| Driver | PPU driver 2.1.1-rbd225061717HGGC |
| SDK | PPU SDK / CUDA 13.0, PPU-SMI 1.22 |

## Operation Steps

### Download FlagOS Image

Run on the host and confirm that the reported digest matches `sha256:a2ceca4d28c4b816d3ae1c7bd887bf3b191bbeb31e3dd697eeba53a76a27b7c6`.

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/magi2-zhenwu810e-ppu:20261229
```

The image contains the patched LightX2V runtime, 16-GPU / 8-GPU configs, and VBench++ `vbench_plus_30` data under `/opt/magi2-runtime`.

### Download Model Weights
```bash
modelscope download --model FlagRelease/Magi-2-BF16-zhenwu-FlagOS
```
Place the MAGI-2 weights and auxiliary components under the weights root (default `/data/models`): `MAGI-2` (release weights, 41 shards, 899 GiB), `MAGI-2-Dev/text_encoder` (Qwen3.5-27B), `MAGI-2-Dev/vae` (Wan2.2 VAE), `MAGI-2-Dev/ear_vae`, and `MAGI-2-Dev/turbo_vae`. If the weights are stored elsewhere, set `MAGI2_WEIGHTS_ROOT` to their parent directory. [Model and component downloads](https://huggingface.co/sand-ai/MAGI-2#components)

Assemble the `base/ + text_encoder/ + vae/ + ear_vae/ + turbo_vae/` layout expected by LightX2V using symlinks:

```bash
weights_root=${MAGI2_WEIGHTS_ROOT:-/data/models}
mkdir -p "$weights_root/MAGI-2-ckpt" && cd "$weights_root/MAGI-2-ckpt"
ln -sfn ../MAGI-2 base
ln -sfn ../MAGI-2-Dev/text_encoder text_encoder
ln -sfn ../MAGI-2-Dev/vae vae
ln -sfn ../MAGI-2-Dev/ear_vae ear_vae
ln -sfn ../MAGI-2-Dev/turbo_vae turbo_vae
```

### Start the Container

```bash
mkdir -p /data/day0_logs
weights_root=${MAGI2_WEIGHTS_ROOT:-/data/models}
docker run -dit --name magi2-ppu --privileged --network=host --ipc=host \
  -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
  -e PATH=/usr/local/bin:/usr/bin:/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  --mount "type=bind,src=$weights_root,dst=/models,readonly" \
  --mount "type=bind,src=/data/day0_logs,dst=/logs" \
  --entrypoint /bin/bash \
  harbor.baai.ac.cn/flagrelease-public/magi2-zhenwu810e-ppu:20261229 \
  -c "sleep infinity"
```

`torchrun --standalone` requires the container hostname to resolve to a local IP. Add the hostname to `/etc/hosts` after each container start (Docker regenerates `/etc/hosts` on restart):

```bash
docker exec magi2-ppu bash -lc 'h=$(hostname); ip=$(hostname -I | awk "{print \$1}"); grep -q " $h" /etc/hosts || echo "$ip $h" >> /etc/hosts'
```

Verify the runtime and device visibility:

```bash
docker exec magi2-ppu bash -lc 'python -c "import lightx2v; print(lightx2v.__file__)"'
docker exec magi2-ppu bash -lc 'python -c "import torch; print(torch.cuda.device_count())"'   # should print 16
```

### Start the Inference Server

Run inside the container. Service logs are written to `/logs/magi2/magi2_server.log`; the server listens on `0.0.0.0:8000`.

```bash
docker exec -d magi2-ppu bash -lc '
mkdir -p /logs/magi2
cd /opt/magi2-runtime/LightX2V
export PLATFORM=ppu_cuda NCCL_IB_DISABLE=1 NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 \
  TORCH_NCCL_ASYNC_ERROR_HANDLING=0 DTYPE=BF16 SENSITIVE_LAYER_DTYPE=None \
  HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1 PYTHONUNBUFFERED=1 \
  OMP_NUM_THREADS=2 OPENBLAS_NUM_THREADS=1 MKL_NUM_THREADS=1 \
  PYTORCH_ALLOC_CONF=expandable_segments:True PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True \
  CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
nohup torchrun --standalone --nproc_per_node=16 -m lightx2v.server \
  --model_cls magi2 --model_path /models/MAGI-2-ckpt \
  --config_json /opt/magi2-runtime/configs/magi2_ppu_16gpu_sp8_cp2_ep16_offload.json \
  --host 0.0.0.0 --port 8000 --max_queue_size 10 \
  </dev/null > /logs/magi2/magi2_server.log 2>&1 &
'
```

Wait for `Uvicorn running on http://0.0.0.0:8000` in the log; `/health` should return `{"status":"ok"}` and `/v1/service/status` should report `idle`.

## Service Invocation

### Invocation Script (Host)

Set `MAGI2_REFERENCE_IMAGE` to a local image file. The example generates a 720p, 10-second video and saves it as `magi2.mp4`.

```bash
set -euo pipefail
api=http://127.0.0.1:8000
curl -fsS --max-time 5 "$api/health"

image_b64=$(base64 -w 0 "${MAGI2_REFERENCE_IMAGE:?Set the reference image path}")
task_id=$(curl -fsS --max-time 45 "$api/v1/tasks/video/" \
  -H 'Content-Type: application/json' --data-binary @- <<EOF | python3 -c 'import json, sys; print(json.load(sys.stdin)["task_id"])'
{
  "task": "i2av",
  "prompt": "Gentle waves roll toward the shore.",
  "image_path": "$image_b64",
  "resolution": "720p",
  "size": [720, 1280],
  "aspect_ratio": "16:9",
  "fps": 25,
  "seconds": 10,
  "infer_steps": 16,
  "seed": 42,
  "generate_audio": true,
  "video_decoder": "wan"
}
EOF
)
deadline=$((SECONDS + 1800))
while (( SECONDS < deadline )); do
  status=$(curl -fsS --max-time 30 "$api/v1/tasks/$task_id/status" |
    python3 -c 'import json, sys; print(json.load(sys.stdin)["status"])')
  case "$status" in
    completed) curl -fsS --max-time 120 "$api/v1/tasks/$task_id/result" -o magi2.mp4; break ;;
    failed|cancelled|canceled) printf 'Task %s: %s\n' "$task_id" "$status" >&2; exit 1 ;;
    *) sleep 10 ;;
  esac
done
test "$status" = completed
```

For batch VBench++ I2V evaluation (one video per pair, resume support), stop the HTTP server first and run the in-image driver, which starts a per-pair `torchrun` with the same 16-GPU configuration:

```bash
docker exec -d magi2-ppu bash -lc 'python /opt/magi2-runtime/scripts/run_vbench_i2v_30.py \
  --indices 10,11,12,13,14,15,16,17,18,19 \
  --out-dir /logs/magi2-output/vbench_i2v_30_540p12p5 \
  --log-dir /logs/magi2/vbench_i2v_30_540p12p5 \
  > /logs/magi2/vbench_i2v_30_540p12p5_driver.log 2>&1'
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
