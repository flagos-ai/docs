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
- Released **FlagOS-Metax** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-Metax-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 87.82                                |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
| --- | --- |
| Hardware (GPU) | Two hosts, eight MetaX C550 64 GiB devices per host |
| Docker Version | 29.1.3 |
| Operating System | Ubuntu 22.04.5 LTS |
| Driver | MetaX 3.8.1 |
| SDK | MACA 3.9.0 |

## Operation Steps

### Download FlagOS Image

Run on both hosts and confirm that the reported digest matches `sha256:eee3fa14a695a7a14745eaf8239ee36457b7fa9447173636d21f908d7fff8049`.

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/magi2-official-metax-c550:20261229-roce-ep16-r1
```

### Download Model Weights
Review the applicable licenses and obtain authorized access to the checkpoints. Each mounted directory must contain its files directly. Resolve symlinks to locations accessible inside the mount. To prepare a new directory with the Hugging Face CLI, run the following commands on the host. Skip downloads for assets you already have.

```bash
modelscope download --model FlagRelease/Magi-2-BF16-metax-FlagOS
```

### Start the Container

Run on both hosts.

```bash
weights_root=${MAGI2_WEIGHTS_ROOT:-/public-flash/models}
docker run -d --name magi2-c550 \
  --network host --ipc private --shm-size 16g --ulimit memlock=-1:-1 \
  --device /dev/dri --device /dev/mxcd --device /dev/infiniband \
  --mount "type=bind,src=$weights_root/MAGI-2,dst=/public-flash/models/MAGI-2,readonly" \
  --mount "type=bind,src=$weights_root/Qwen3.5-27B,dst=/public-flash/models/Qwen3.5-27B,readonly" \
  --mount "type=bind,src=$weights_root/Wan2.2-TI2V-5B,dst=/public-flash/models/Wan2.2-TI2V-5B,readonly" \
  --mount "type=bind,src=$weights_root/EAR_VAE,dst=/public-flash/models/EAR_VAE,readonly" \
  --mount "type=bind,src=$weights_root/MAGI-2-TurboVAED,dst=/public-flash/models/MAGI-2-TurboVAED,readonly" \
  harbor.baai.ac.cn/flagrelease-public/magi2-official-metax-c550:20261229-roce-ep16-r1
```

### Start the Inference Server

Inside the container, set `MAGI2_MASTER_ADDR` to the coordinator address reachable from both hosts. Run with `MAGI2_NODE_RANK=0` on the coordinator, then with `MAGI2_NODE_RANK=1` on the peer. For a different RoCE setup, set `MAGI2_SOCKET_IFNAME`, `MAGI2_IB_HCA`, and `MAGI2_IB_GID_INDEX` before running the block. Service logs are written to `/tmp/magi2.log`.

```bash
node_rank=${MAGI2_NODE_RANK:?Set 0 or 1}
master_addr=${MAGI2_MASTER_ADDR:?Set the coordinator address}

export PLATFORM=flagos DTYPE=BF16
export LIGHTX2V_FL_MAGI2_TILED_VAE=official
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export MACA_VISIBLE_DEVICES="$CUDA_VISIBLE_DEVICES"
export GLOO_SOCKET_IFNAME="${MAGI2_SOCKET_IFNAME:-inbond1}"
export MCCL_SOCKET_IFNAME="$GLOO_SOCKET_IFNAME" NCCL_SOCKET_IFNAME="$GLOO_SOCKET_IFNAME"
export MCCL_IB_DISABLE=0 NCCL_IB_DISABLE=0
export MCCL_IB_HCA="${MAGI2_IB_HCA:-bnxt_re4}" NCCL_IB_HCA="${MAGI2_IB_HCA:-bnxt_re4}"
export MCCL_IB_GID_INDEX="${MAGI2_IB_GID_INDEX:-3}" NCCL_IB_GID_INDEX="${MAGI2_IB_GID_INDEX:-3}"
unset PYTHONPATH LIGHTX2V_MAGI2_QWEN_LOAD_MODE

cd /opt/LightX2V

nohup /opt/conda/bin/python -B -m torch.distributed.run \
  --nnodes=2 --nproc-per-node=8 --node-rank="$node_rank" \
  --master-addr="$master_addr" --master-port="${MAGI2_MASTER_PORT:-29532}" \
  --module lightx2v.server \
  --model_path /public-flash/models/MAGI-2 \
  --model_cls magi2-official \
  --config_json /opt/magi2-release/config-720p.json \
  --host 127.0.0.1 --port "${MAGI2_API_PORT:-18302}" \
  --metric_port "${MAGI2_METRIC_PORT:-18303}" --max_queue_size 2 \
  </dev/null > /tmp/magi2.log 2>&1 &
```

## Service Invocation

### Invocation Script (Image)

On the coordinator, set `MAGI2_REFERENCE_IMAGE` to a local image file. The example generates a 720p, 10-second video and saves it as `magi2.mp4`.

```bash
set -euo pipefail
api=http://127.0.0.1:18302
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
  "fps": 25,
  "seconds": 10,
  "infer_steps": 16,
  "seed": 42,
  "generate_audio": true,
  "video_decoder": "turbo"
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
