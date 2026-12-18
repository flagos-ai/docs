---
language:
- zh
- en
---

# Introduction
BAAI (Beijing Academy of Artificial Intelligence) releases **Innata-0**, a native embodied world system. Built on a unified multi-chip software stack, the FlagOS open community provides **Day0 cross-chip adaptation support** focusing on embodied understanding, action-conditioned world prediction and robotic action generation. This adaptation targets six platforms: NVIDIA, MetaX, Hygon, Ascend, Moore Threads and T-Head. It verifies model outputs and inference efficiency across various tasks to support the deployment and evaluation of embodied models on diverse computing hardware.

Centered on three core capabilities — planning, recovery and evolution — Innata-0 is built with co-design of models and agents. **Innata-0-WAM** adopts a three-tower Mixture-of-Transformers architecture to jointly model world understanding, visual prediction, as well as action and tactile generation. **Innata-0-Agent** is responsible for task planning, execution validation, error recovery and accumulation of reusable experience. In the official RoboCasa365 simulation benchmark, equipping the base WAM with the complete agent stack raises the overall task success rate from **60.2% to 65.4%**. For unseen compositional tasks, the success rate increases from **32.4% to 43.6%**. These results illustrate the value of combining model execution with agent-enabled planning, validation and recovery.

## Integrated Deployment

This image runs InNata-0 on NVIDIA H100 with Torch-FL and `vllm-plugin-fl`.
It includes the inference application, its dependencies, and the `innata-v4`
launcher. Mount the model checkpoints, Wan2.2 VAE, and V4 inputs from the host.

| Task | Launcher command | Inference backend |
|---|---|---|
| Understanding BLINK | `blink` | vLLM with the FlagOS worker |
| Understanding MMSI, nine frames | `mmsi` | vLLM with the FlagOS worker |
| ACWM | `acwm` | vLLM-Omni with `OmniPlatformFL` |
| RoboDojo | `robodojo` | vLLM-Omni with `OmniPlatformFL` |
| RoboCasa365 | `robocasa` | vLLM-Omni with `OmniPlatformFL` |

## Consistency Validation

All five frozen V4 cases passed nine of nine output comparisons on the same H100.
BLINK and MMSI matched the V4 answers and the original completion token IDs.
ACWM matched the reference MP4 byte for byte. RoboDojo and RoboCasa365 matched
the reference actions and normalized actions element for element. The verified
runs used the `flagos` device with CPU operator fallback disabled.

The release archive was audited across 19 layers and 113,355 regular files.
The Harbor manifest resolves to the image configuration used for H100 validation.

## 中文快速说明

在 Linux x86_64 的 H100 主机上拉取镜像，按下文挂载四份模型权重、Wan2.2 VAE
和 V4 请求目录。用镜像入口分别运行 `blink`、`mmsi`、`acwm`、`robodojo` 和
`robocasa`。五项共用 `vllm-plugin-fl` 和 `torch-fl`，CPU 算子回退已关闭。

# Evaluation Results

## Benchmark Result

The original and FlagOS results use the same physical H100 and frozen V4 inputs.
Each case ran two warmups followed by seven measured requests, one at a time,
with the model already loaded. The table reports end-to-end latency at P50.
Latency speedup is the original P50 divided by the FlagOS P50. RoboCasa365 was
revalidated on the published image from an empty output directory.

| V4 request | Original Torch + vLLM P50 (s) | FlagOS P50 (s) | Latency speedup |
|---|---:|---:|---:|
| Understanding BLINK | 0.04446 | 0.04131 | 1.076× |
| Understanding MMSI, nine frames | 0.96462 | 1.04527 | 0.923× |
| ACWM | 9.60908 | 9.46330 | 1.015× |
| RoboDojo | 3.13860 | 3.10511 | 1.011× |
| RoboCasa365 | 4.45361 | 4.12591 | 1.079× |

# User Guide

## Environment Setup

### Host Environment

| Item | Validated configuration |
|---|---|
| GPU | NVIDIA H100 80 GB HBM3, one GPU per inference container |
| Host OS | Ubuntu 22.04.4 LTS, x86_64 |
| Container | Linux amd64, Debian trixie, CPython 3.12.16 |
| Docker Engine | 20.10.5, with NVIDIA device access as shown below |
| NVIDIA Driver | 580.126.20 |
| CUDA, PyTorch | CUDA 13.0, PyTorch `2.10.0+cu130` |
| Torch-FL | `2.10.0+cuda13.3`, native host enabled |
| vLLM and vLLM-Omni | `0.20.2+empty` and `0.20.0` |
| vLLM plugin | `vllm-plugin-fl 0.2.2+innata.omni.v4.4` |

## Operation Steps
### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/innata-0-nvidia003-gems5.4.0-tree0.7.0-cxnone-plugin0.2.2-vllm0.20.2-sglangnone-sglangflnone-cp312-pt210-cu130-x64-580.126.20:202611301009

export IMAGE=harbor.baai.ac.cn/flagrelease-public/innata-0-nvidia003-gems5.4.0-tree0.7.0-cxnone-plugin0.2.2-vllm0.20.2-sglangnone-sglangflnone-cp312-pt210-cu130-x64-580.126.20:202611301009
```

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/Innata-0-BF16-nvidia-FlagOS
```

Point `HF_ROOT` at the directory containing these four InNata Hugging Face
checkpoint snapshots. Point `KIT` at the unpacked `chip-adaptation-v4` package.
Use the request files and media from that release package.

```text
$HF_ROOT/
  Innata-0-Understanding/
  Innata-0-ACWM/
  Innata-0-WAM-RoboDojo/
  Innata-0-WAM-RoboCasa365/
```

Use the `Wan2.2_VAE.pth` file from the published Wan2.2 TI2V checkpoint.
Its SHA-256 is `20eb789667fa5e60e7516bf509512f6cb61f01b0aa0695eadaea930c13892b36`.
[Published Wan2.2 VAE](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B/blob/main/Wan2.2_VAE.pth)

```bash
export HF_ROOT=/path/to/innata-checkpoints
export WAN_VAE=/path/to/Wan2.2_VAE.pth
export KIT=/path/to/chip-adaptation-v4
export RUN_ROOT="$(mktemp -d)"
export GPU=0
(cd "$KIT" && sha256sum -c SHA256SUMS)
printf '%s  %s\n' \
  20eb789667fa5e60e7516bf509512f6cb61f01b0aa0695eadaea930c13892b36 \
  "$WAN_VAE" | sha256sum -c -
```

### Start the Container

Run the examples with Bash on the H100 host. The container user maps to the
host user so the output directory is writable. The model, VAE, and V4 input
files must be readable by that user.

With the NVIDIA Container Toolkit, select the GPU using its host index.

```bash
gpu_args=(--gpus "device=$GPU" -e CUDA_VISIBLE_DEVICES=0)
```

On hosts without NVIDIA device injection, use the following device and driver
library mounts. This configuration was used to qualify the image.

```bash
uuid=$(nvidia-smi -i "$GPU" --query-gpu=uuid --format=csv,noheader)
minor=$(awk -v target="$uuid" '
  /^GPU UUID:/ { current=$NF }
  /^Device Minor:/ && current == target { print $NF }
' /proc/driver/nvidia/gpus/*/information)
test -c "/dev/nvidia$minor" && test -c /dev/nvidiactl && test -c /dev/nvidia-uvm
gpu_args=(
  --device "/dev/nvidia$minor" --device /dev/nvidiactl --device /dev/nvidia-uvm
  -e "CUDA_VISIBLE_DEVICES=$uuid" -e NVIDIA_VISIBLE_DEVICES=void
)
if [ -c /dev/nvidia-uvm-tools ]; then
  gpu_args+=(--device /dev/nvidia-uvm-tools)
fi
while read -r library location; do
  gpu_args+=(--mount "type=bind,source=$(readlink -f "$location"),target=/usr/local/nvidia/lib64/$library,readonly")
done < <(/sbin/ldconfig -p | awk '$1 ~ /^(libcuda\.so(\.1)?|libnvidia-(ml|ptxjitcompiler|allocator)\.so\.1|libnvidia-nvvm\.so\.[0-9]+)$/ && /x86-64/ && !seen[$1]++ { print $1, $NF }')
```

Use the same mounts for all five cases. The `stack` command prints the active
plugin, device, package versions, and CPU fallback status.

```bash
common=(
  "${gpu_args[@]}" --ipc=host --network none
  --user "$(id -u):$(id -g)" -e HOME=/tmp -e CUDA_MODULE_LOADING=LAZY
  --mount "type=bind,source=$HF_ROOT,target=/models,readonly"
  --mount "type=bind,source=$WAN_VAE,target=/vae/Wan2.2_VAE.pth,readonly"
  --mount "type=bind,source=$KIT,target=/v4,readonly"
  --mount "type=bind,source=$RUN_ROOT,target=/results"
)
docker run --rm "${common[@]}" "$IMAGE" stack
```

### Run the V4 Requests

Run the cases in sequence on one GPU. Pass an individual case name to run
only that case.

```bash
(
  set -e
  for task in blink mmsi acwm robodojo robocasa; do
    docker run --rm "${common[@]}" "$IMAGE" "$task"
  done
)
```

The launcher measures the frozen requests and verifies the outputs. Each case
writes `result.json` under `$RUN_ROOT/<case>/`. ACWM and the two WAM cases also
write a strict output report in `strict.json`. Use a fresh output directory
for another suite run. The launcher initializes the bundled ACWM tuning and
RoboCasa365 compilation caches under the writable results mount.

# Technical Overview

Torch-FL exposes `flagos` through PyTorch's accelerator APIs. This image uses
precompiled FlagGems hosts and NVIDIA kernels where the measured operator routes
select them. The active NVIDIA Triton launcher uses Triton 3.6.0. The image
includes FlagTree 0.7.0 as the pinned Torch-FL dependency.

The understanding cases use the vLLM FlagOS worker. ACWM and the two WAM cases
use the same plugin through vLLM-Omni's FlagOS platform. The launcher reads
the V4 requests from `/v4` and uses the checkpoint assigned to each case.

# Contributing

Submit runtime issues or patches to the relevant upstream project.
[Torch-FL](https://github.com/flagos-ai/Torch-FL) · [InNata framework](https://github.com/baai-eai/innata-framework-inference)

# License

BAAI-original files marked Apache-2.0 are covered by Apache License 2.0.
Applicable NVIDIA Cosmos Framework material is covered by OpenMDW-1.1.
The image preserves the application's license files and notices under
`/opt/innata`. External checkpoints and runtime dependencies retain their
respective license terms.

