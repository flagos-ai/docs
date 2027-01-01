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
- Released **FlagOS-Hygon** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-Hygon-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 87.86                                |
# User Guide

## Environment Setup

### Host Environment

Use an x86_64 Linux host with Docker, the Hygon DCU runtime and a driver compatible with the DTK version in the image. The benchmark host ran Ubuntu 24.04.2 LTS (kernel 6.8.0-87-generic), Docker 24.0.0 and driver 6.4.0-V1.7.0c (`hy-smi` 1.26.0). Run the commands in one Bash session on the Docker host.

| Host resource | Requirements |
|---|---|
| DCU | One Hygon DCU BW1101 (gfx938) host with 8 available DCUs. Each DCU has 143.98 GiB (147,440 MiB) HBM. |
| CPU memory and storage | Allow about 110.6 GiB per rank (about 885 GiB across 8 ranks) for CPU-resident and streamed DiT weights, plus a 176 GiB host reservation for the text encoder, VAEs, pinned buffers and OS overhead. The transformer checkpoint alone occupies about 965 GB. |

### Software Included in the Image

| Component | Version or configuration |
|---|---|
| SDK | DTK 26.04 (`dtk-26.04-DCC2602-0317`, ROCm 6.4.0 compatible) |
| Container OS | Ubuntu 22.04.5 LTS (x86_64) |
| CPython / PyTorch | 3.10.12 / 2.10.0+das.opt1.dtk2604 (torch 2.10.0) |
| Inference framework | LightX2V 0.5.0 and lightx2v-plugin-fl 0.1.0 with MAGI-2 patches |
| FlagOS components | FlagGems 5.5.0.dev1+g81ff2ac4b, FlagTree 0.7.1a1+hcu3.6, FlashAttention 2.8.4+dtk2604; FlagCX is not included (`cxnone`) and is disabled |
| Communication | RCCL (NCCL-compatible), 8 ranks on one host, Ulysses SP8 and MoE EP8. FlagCX is disabled for this preset. |
| Auxiliary software | Transformers 5.19.0, Diffusers 0.37.0, Tokenizers 0.23.3 |

## Operation Steps

### Download FlagOS Image

Sign in to Harbor with your account and pull the release image.

```bash
export IMAGE='harbor.baai.ac.cn/flagrelease-public/magi2-hygon001-gems5.5.0-tree0.7.1-cxnone-plugin0.0.0-gemsvllm0.3.0-vllm0.32.0-sglang0.5.15-sglangflnone-gemssglangnone-lightx2v0.5.0-lightx2vfl0.1.0-cp310-pt210-dtk2604-x64-6.4.0-v1.7.0c:202612291514'
docker pull harbor.baai.ac.cn/flagrelease-public/magi2-hygon001-gems5.5.0-tree0.7.1-cxnone-plugin0.0.0-gemsvllm0.3.0-vllm0.32.0-sglang0.5.15-sglangflnone-gemssglangnone-lightx2v0.5.0-lightx2vfl0.1.0-cp310-pt210-dtk2604-x64-6.4.0-v1.7.0c:202612291514
```

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/Magi-2-BF16-zhenwu-FlagOS
```
Review the applicable licenses and obtain authorized access to the checkpoints. Each mounted directory must contain its files directly. Resolve symlinks to locations accessible inside the mount. Prepare a new directory with the Hugging Face CLI as follows; skip downloads for assets you already have. The resulting layout is consumed as a single `MODEL_PATH` directory containing `base/`, `text_encoder/`, `vae/`, `ear_vae/` and `turbo_vae/`.

```bash
export CKPT="${CKPT:-$PWD/ckpt}"
hf download sand-ai/MAGI-2 --local-dir "$CKPT/base"
hf download sand-ai/MAGI-2-TurboVAED --local-dir "$CKPT/turbo_vae"
hf download Qwen/Qwen3.5-27B --local-dir "$CKPT/text_encoder"
hf download Wan-AI/Wan2.2-TI2V-5B Wan2.2_VAE.pth --local-dir "$CKPT/vae"
hf download earlab/EAR_VAE pretrained_weight/ear_vae_44k.pyt --local-dir "$CKPT/ear_vae"
```

Use the same decoder weights and configuration for both MoE comparison runs. Set the paths below to match your installation. The defaults resolve relative to your working directory.

```bash
export CKPT="${CKPT:-$PWD/ckpt}"
export MODEL_PATH="${MODEL_PATH:-$CKPT}"
export CONTAINER="${CONTAINER:-magi2-hygon-release}"
export INPUT_DIR="${INPUT_DIR:-$PWD/magi2-inputs}"
export STATE_DIR="${STATE_DIR:-$PWD/magi2-state}"
test -f "$CKPT/base/model.safetensors.index.json"
test -f "$CKPT/base/audio_latent_stats.safetensors"
test -f "$CKPT/text_encoder/tokenizer.json"
test -f "$CKPT/vae/Wan2.2_VAE.pth"
test -f "$CKPT/ear_vae/pretrained_weight/ear_vae_44k.pyt" || test -f "$CKPT/ear_vae/ear_vae_44k.pyt"
test -f "$CKPT/turbo_vae/config.json"
test -f "$CKPT/turbo_vae/model.safetensors"
```

### Start the Container

Reserve all 8 DCUs on one host. Pass through the Hygon device nodes (`/dev/kfd`, `/dev/mkfd`, `/dev/dri`), the video group, `/opt/hyhal`, and `/etc/hfm` from the host. Use an empty state directory and a separate input directory. The paths on the right of each volume mapping are the locations expected inside the image.

```bash
set -euo pipefail
umask 077
: "${CKPT:?Set CKPT to the prepared MAGI-2 directory}"
: "${CONTAINER:?Set CONTAINER to the worker container name}"
: "${INPUT_DIR:?Set INPUT_DIR to the image input directory}"
: "${STATE_DIR:?Set STATE_DIR to an empty worker state directory}"
test -d "$CKPT/base"
test -f "$CKPT/turbo_vae/model.safetensors"
mkdir -p "$STATE_DIR" "$INPUT_DIR"
test -z "$(ls -A "$STATE_DIR")"

docker run --detach --name "$CONTAINER" --network=host --privileged --ipc=host --shm-size=128g \
  --device=/dev/kfd --device=/dev/mkfd --device=/dev/dri --group-add video \
  --cap-add=SYS_PTRACE --security-opt seccomp=unconfined -u root \
  --ulimit stack=-1:-1 --ulimit memlock=-1:-1 \
  -v /opt/hyhal:/opt/hyhal:ro -v /etc/hfm:/etc/hfm:ro \
  -v "$CKPT:/data/models/MAGI-2:ro" \
  -v "$INPUT_DIR:/inputs:ro" -v "$STATE_DIR:/state" \
  "$IMAGE" bash -lc 'sleep infinity'
```

### Start the Inference Server

The resident worker is launched with the config written to `/state/magi2_bw1000_8gpu_resident.json` below, so the deployment is self-contained. It checks checkpoint paths, loads the formal weights, runs one 720p/5s/25fps T2AV warmup step, and then waits for queued requests. Set `MAGI2_HYGON_MOE_GROUPED=1` and leave `MAGI2_FUSED_ACT`/`MAGI2_FUSED_COMBINE` unset to use the grouped-GEMM MoE kernels; `MAGI2_HYGON_MOE_GROUPED=0` selects the reference per-expert PyTorch path.

```bash
cat > "$STATE_DIR/magi2_bw1000_8gpu_resident.json" <<'JSON'
{
  "attn_type": "flash_attn_hygon_dcu",
  "magi2_reference_precision": true,
  "audio_latent_fps": 43.066,
  "video_codec_options": {
    "preset": "medium",
    "crf": "17",
    "bf": "0"
  },
  "use_turbo_vae": true,
  "vae_decode_parallel": true,
  "text_encoder_cpu_offload": true,
  "vae_cpu_offload": true,
  "cpu_offload": true,
  "offload_granularity": "block",
  "offload_resident_blocks": 10,
  "pin_cpu_weights": false,
  "magi2_pin_video_output": false,
  "use_compile": false,
  "warmup": true,
  "magi2_warmup_request_shape": true,
  "parallel": {
    "cfg_p_size": 1,
    "seq_p_size": 8,
    "seq_p_attn_type": "ulysses",
    "ep_size": 8,
    "overlap_ep": true,
    "ep_chunk_size": 7400
  },
  "request_defaults": {
    "seconds": 5.0,
    "resolution": "720p",
    "fps": 25.0,
    "aspect_ratio": "16:9",
    "infer_steps": 16,
    "video_shift": 7.0,
    "audio_shift": 3.0,
    "generate_audio": true,
    "video_decoder": "turbo",
    "seed": 42
  },
  "magi2_hygon_pin_experts": true,
  "magi2_hygon_pin_dense": true,
  "magi2_hygon_pin_reserve_gib": 176,
  "magi2_text_cache_size": 8,
  "magi2_measure_dit": true
}
JSON

docker exec -d "$CONTAINER" bash -lc '
exec > /state/service.log 2>&1
set -euo pipefail
export lightx2v_path=/workspace/LightX2V
export model_path=/data/models/MAGI-2
source "$lightx2v_path/scripts/base/base.sh"
export PLATFORM=hygon_dcu DTYPE=BF16
export HIP_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export OMP_NUM_THREADS=4
export PROFILING_DEBUG_LEVEL=0
export PYTORCH_ALLOC_CONF=expandable_segments:False
export PYTORCH_CUDA_ALLOC_CONF="$PYTORCH_ALLOC_CONF"
export ROCBLAS_USE_HIPBLASLT=1
export TORCH_BLAS_PREFER_HIPBLASLT=1
export LIGHTX2V_FL_GLOBAL_GEMS=0
export LIGHTX2V_FL_DISABLE_FLAGCX=1
unset MAGI2_FUSED_ACT MAGI2_FUSED_COMBINE
export MAGI2_HYGON_MOE_GROUPED=1
unset NCCL_NET_PLUGIN NCCL_TOPO_FILE LD_PRELOAD
export NCCL_SOCKET_IFNAME=eth0 GLOO_SOCKET_IFNAME=eth0
export NCCL_IB_DISABLE=0 NCCL_IB_GID_INDEX=3 NCCL_IB_QPS_PER_CONNECTION=4
export NCCL_IB_TC=160 NCCL_IB_TIMEOUT=22 RCCL_MODEL_MATCHING_DISABLE=1
export NCCL_PXN_DISABLE=0 HSA_FORCE_FINE_GRAIN_PCIE=1
export NCCL_IB_HCA=mlx5_bond
cd "$lightx2v_path"
exec torchrun --standalone --nproc-per-node=8 \
  scripts/magi2/server/hygon_resident.py \
  --model-path /data/models/MAGI-2 \
  --config /state/magi2_bw1000_8gpu_resident.json \
  --output /state
'
```

Wait for readiness before submitting work. The worker writes `/state/status.json` with `"state": "ready"` after loading and warmup; a timeout dumps the service log.

```bash
deadline=$((SECONDS+1800))
until [[ -f "$STATE_DIR/status.json" ]] && grep -q '"state": "ready"' "$STATE_DIR/status.json"; do
  if (( SECONDS >= deadline )); then
    tail -80 "$STATE_DIR/service.log"
    exit 1
  fi
  sleep 5
done
cat "$STATE_DIR/status.json"
```

## Service Invocation
### Multimodal Generation Smoke Test (Image + Text)

The resident file queue accepts text-to-audio-video jobs. Place the job JSON under `$STATE_DIR/pending/`; `JOB_ID` must be a valid identifier (letters, digits and underscores, not starting with a digit) and must be unique. The worker writes `$STATE_DIR/$JOB_ID.mp4` and `$STATE_DIR/$JOB_ID.json` when the request finishes.

```bash
JOB_ID="${JOB_ID:-smoke}"
test -d "$STATE_DIR/pending"
cat > "$STATE_DIR/pending/$JOB_ID.json" <<'JSON'
{"prompt": "A golden retriever sprints across wet sand along an ocean shoreline at sunset, ocean waves crashing with natural ambient surf sound.", "seed": 42}
JSON
until [[ -f "$STATE_DIR/$JOB_ID.json" ]]; do
  if [[ -f "$STATE_DIR/pending/$JOB_ID.rejected" ]]; then
    echo "request rejected; check JSON fields (only prompt and optional seed are accepted)"
    exit 1
  fi
  sleep 5
done
test -s "$STATE_DIR/$JOB_ID.mp4"
cat "$STATE_DIR/$JOB_ID.json"
```

The completion JSON contains `elapsed_s`, `dit_s`, per-rank timing and memory in `ranks`, and `rank0_stage_s`. Per-rank logs are written under `/state/logs`. To stop the resident worker after the current job, create `/state/STOP`; the worker records `"state": "stopped"` and exits.

```bash
touch "$STATE_DIR/STOP"
until [[ -f "$STATE_DIR/status.json" ]] && grep -q '"state": "stopped"' "$STATE_DIR/status.json"; do
  sleep 5
done
cat "$STATE_DIR/status.json"
docker stop "$CONTAINER"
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