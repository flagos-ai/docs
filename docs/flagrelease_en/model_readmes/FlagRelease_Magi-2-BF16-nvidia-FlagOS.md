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
- Released **FlagOS-Nvidia** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-Nvidia-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 87.84                                |
# User Guide

## Environment Setup

| Item | Version / Configuration |
|---|---|
| Docker Version | Docker 20.10.5 |
| Operating System | Linux x86-64; Ubuntu 24.04 container |
| GPU | NVIDIA H100 80 GB × 16, across two servers |
| Driver / CUDA | NVIDIA 580.126.20 / CUDA 13.0 |
| Python / PyTorch | 3.12.3 / 2.11.0+cu130 |
| LightX2V / LightX2V Plugin / FlagOmni | 0.5.0 / 0.1.0 / 0.0.0 |
| FlagCX | 0.13.0 |
| Networking | RDMA between the two servers; NVIDIA Container Toolkit |
| Host memory | Sufficient for BF16 host offload; reference setup has over 1.5 TB available per node |

## Operation Steps

### Download FlagOS Image

```bash
export IMAGE_REF='harbor.baai.ac.cn/flagrelease-public/flagrelease-nvidia-release-model_magi-2-tree_none-gems_0.0.0.ge3c77c06b8b9-cx_0.13.0-python_3.12.3-torch_cuda-2.11.0-pcp_13.0-gpu_nvidia004-arc_amd64-driver_580.126.20:202612291704'
docker pull "$IMAGE_REF"
```

### Download Open-source Model Weights

Install the Hugging Face CLI and obtain the original non-Dev MAGI-2 checkpoints and associated components. Use the same checkpoint revisions on both nodes. The following example uses the Wan video decoder.

```bash
pip install huggingface_hub
export MODEL_ROOT=/data/MAGI-2
mkdir -p "$MODEL_ROOT"

hf download sand-ai/MAGI-2 --local-dir "$MODEL_ROOT/base"
hf download Qwen/Qwen3.5-27B --local-dir "$MODEL_ROOT/text_encoder"
hf download Wan-AI/Wan2.2-TI2V-5B Wan2.2_VAE.pth --local-dir "$MODEL_ROOT/vae"
hf download earlab/EAR_VAE pretrained_weight/ear_vae_44k.pyt --local-dir "$MODEL_ROOT/ear_vae"
```

Expected directory structure:

```text
MAGI-2/
├── base/            # BF16 DiT shards, index, configuration and audio statistics
├── text_encoder/    # Qwen3.5-27B and tokenizer
├── vae/
│   └── Wan2.2_VAE.pth
└── ear_vae/
    └── pretrained_weight/ear_vae_44k.pyt
```

### Start the Container

Run on both servers. Set the model, input and output directories to locations accessible on each server, and allocate eight H100 GPUs per server. The input image used for I2AV must be identical on both nodes.

```bash
export MODEL_ROOT=/data/MAGI-2
export INPUT_DIR=/data/magi2-input
export OUTPUT_DIR=/data/magi2-output
mkdir -p "$INPUT_DIR" "$OUTPUT_DIR"

rdma=()
for dev in /dev/infiniband/*; do
  [[ -c "$dev" ]] && rdma+=(--device "$dev")
done

docker run -d --name magi2-flagos --network host --gpus all \
  "${rdma[@]}" --shm-size=64g --ulimit memlock=-1 \
  --security-opt seccomp=unconfined \
  -v "$MODEL_ROOT:/models/MAGI-2:ro" \
  -v "$INPUT_DIR:/inputs:ro" \
  -v "$OUTPUT_DIR:/outputs" \
  --entrypoint sleep "$IMAGE_REF" infinity
```

### Start the Server

This MAGI-2 profile uses distributed offline generation. Run the packaged CLI concurrently on both servers; it does not require an HTTP inference server.

```bash
# Node 0: set NODE_RANK=0; node 1: set NODE_RANK=1.
export NODE_RANK=0
export MASTER_ADDR='rank-0.example.com'  # replace with rank 0's reachable address
export MASTER_PORT=29671
export NET_IFACE='eth0'  # replace with your actual control-network interface
# Set the same list format on each node, using its actual RDMA devices.
export NCCL_IB_HCA='mlx5_0,mlx5_1,mlx5_2,mlx5_3,mlx5_4,mlx5_5,mlx5_6,mlx5_7'  # replace with your actual RDMA devices

export PROMPT='A golden retriever runs along a sandy beach at sunset.'

docker exec \
  -e NODE_RANK="$NODE_RANK" -e MASTER_ADDR="$MASTER_ADDR" \
  -e MASTER_PORT="$MASTER_PORT" \
  -e NCCL_SOCKET_IFNAME="$NET_IFACE" \
  -e GLOO_SOCKET_IFNAME="$NET_IFACE" \
  -e FLAGCX_SOCKET_IFNAME="$NET_IFACE" \
  -e NCCL_IB_HCA="$NCCL_IB_HCA" \
  magi2-flagos \
  bash /opt/flagrelease/magi2/examples/run_magi2.sh \
    /models/MAGI-2 /outputs/sample.mp4 "$PROMPT" /inputs/first-frame.jpg
```

The fourth argument selects image-to-audio-video (I2AV). Omit that argument for text-to-audio-video (T2AV). The packaged example uses the same parallel configuration and reference generation settings on both nodes.

## Service Invocation

### Invocation Script

After both distributed processes complete, inspect and play the generated MP4 on node 0.

```bash
docker exec magi2-flagos ffprobe -v error -count_frames \
  -show_entries stream=codec_type,width,height,avg_frame_rate,nb_read_frames,sample_rate,channels \
  -of json /outputs/sample.mp4
```

### Output
`sample.mp4` contains a 1280 × 720 video at 25 fps and synchronized 44.1 kHz stereo audio. This is an offline generation profile; chat-client integration is not applicable.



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
