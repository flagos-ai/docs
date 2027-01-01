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
- Released **FlagOS-Mthreads** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# Evaluation Results
## Benchmark Result
| Metrics      | Magi-2-Nvidia-Origin | Magi-2-Mthreads-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| vbench ++ 子集 共30条 | 87.77                          | 87.85                                |

## Benchmark Result

| Benchmark (same runtime, 30 cases) | FlagOS |
|---|---:|
| Generation latency P50 | 570.32 s |
| Generation latency P95 | 633.73 s |

# User Guide

## Environment Setup

| Item | Version / Configuration |
|---|---|
| Docker Version | 24.0.9; Moore Threads container runtime |
| Operating System | Linux x86-64; Ubuntu 22.04.5 LTS container |
| Accelerator | Moore Threads S5000 × 16, across two servers |
| Driver / SDK | 5.3.0-server / MUSA 5.3.0 |
| Python / PyTorch | 3.10.12 / 2.9.1 |
| Torch-MUSA | 2.9.1.post2+37ead98 |

## Operation Steps

### Download FlagOS Image

```bash
export IMAGE_REF='harbor.baai.ac.cn/flagrelease-public/flagrelease-mthreads-release-model_magi-2-tree_44-gems_0.0.0.dev0.g610dac04453e-cx_0.15.0rc2.dev26.gba5183f598fc.dirty-python_3.10.12-torch_musa-2.9.1-pcp_5.3.0-gpu_mthreads001-arc_amd64-driver_5.3.0-server:202612291757'
docker pull "$IMAGE_REF"
```

### Download Open-source Model Weights

Install the Hugging Face CLI and obtain original non-Dev MAGI-2 and the matching auxiliary components. Use identical checkpoint revisions on both nodes.

```bash
pip install huggingface_hub
export MODEL_ROOT=/data/MAGI-2
mkdir -p "$MODEL_ROOT"

hf download sand-ai/MAGI-2 --local-dir "$MODEL_ROOT/base"
hf download Qwen/Qwen3.5-27B --local-dir "$MODEL_ROOT/text_encoder"
hf download Wan-AI/Wan2.2-TI2V-5B Wan2.2_VAE.pth --local-dir "$MODEL_ROOT/vae"
hf download earlab/EAR_VAE pretrained_weight/ear_vae_44k.pyt --local-dir "$MODEL_ROOT/ear_vae"
```

### Start the Container

Run on both servers with eight accelerators per server. Put the same input image at `$INPUT_DIR/first-frame.jpg` on both nodes.

```bash
export MODEL_ROOT=/data/MAGI-2
export INPUT_DIR=/data/magi2-input
export OUTPUT_DIR=/data/magi2-output
mkdir -p "$INPUT_DIR" "$OUTPUT_DIR"

rdma=()
for dev in /dev/infiniband/*; do
  [[ -c "$dev" ]] && rdma+=(--device "$dev")
done

docker run -d --name magi2-flagos --runtime=mthreads --network host \
  "${rdma[@]}" --shm-size=64g --ulimit memlock=-1 \
  --security-opt seccomp=unconfined \
  -e MTHREADS_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 \
  -e MUSA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 \
  -v "$MODEL_ROOT:/models/MAGI-2:ro" \
  -v "$INPUT_DIR:/inputs:ro" \
  -v "$OUTPUT_DIR:/outputs" \
  --entrypoint sleep "$IMAGE_REF" infinity
```

### Start the Server

Run the offline generation script concurrently on both servers, setting the node rank, reachable rank-0 address, network interface and RDMA devices.

```bash
export NODE_RANK=0  # set to 1 on the second server
export MASTER_ADDR='rank-0.example.com'
export MASTER_PORT=29681
export NET_IFACE='bond0'
export RDMA_HCA='mlx5_0'
export PROMPT='A golden retriever runs along a sandy beach at sunset.'

docker exec \
  -e NODE_RANK="$NODE_RANK" -e MASTER_ADDR="$MASTER_ADDR" \
  -e MASTER_PORT="$MASTER_PORT" \
  -e GLOO_SOCKET_IFNAME="$NET_IFACE" -e MCCL_SOCKET_IFNAME="$NET_IFACE" \
  -e FLAGCX_SOCKET_IFNAME="=$NET_IFACE" -e FLAGCX_IB_HCA="=$RDMA_HCA" \
  magi2-flagos bash /opt/flagrelease/magi2-s5000/examples/run_magi2.sh \
  /models/MAGI-2 /outputs/sample.mp4 "$PROMPT" /inputs/first-frame.jpg
```

Omit the fourth argument for text-to-audio-video generation.

## Service Invocation
### Invocation Script

Open the generated `sample.mp4` on node 0, or run:

```bash
ffprobe -v error -show_streams "$OUTPUT_DIR/sample.mp4"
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
