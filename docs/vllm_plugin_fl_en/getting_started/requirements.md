# Requirements

## Software Requirements

The following table summarizes the required software and the version supported by each release of vllm-plugin-FL:

| Requirement | v0.1.0+vllm0.13.0 | v0.2.2 (vLLM 0.20.2) | v0.3.1 (vLLM 0.24.0) | Notes |
|-------------|----------------------|----------------------|----------------------|-------|
| Python | 3.10 - 3.13 | 3.10 - 3.13 | 3.10 - 3.13 | Required |
| PyTorch | >= 2.7.1 | >= 2.7.1 | >= 2.7.1 | Required |
| vLLM | 0.13.0 | 0.20.2 | 0.24.0 | From official release (NVIDIA) or source with `VLLM_TARGET_DEVICE=empty` (non-NVIDIA) |
| FlagGems | >= v5.0.0 | >= v5.0.0 | v5.3.4; >= v5.0.0 supported | Required for operator dispatch. The [installation](install.md) step pins `v5.3.4` (the version the upstream README installs) |
| FlagCX | v0.13.0 | v0.13.0 | v0.13.0 | Optional, for multi-chip communication |
| FlagTree | 0.4.0 | 0.4.0 | 0.7.0 | Built from the `0.7.0` release branch with the matching vendor backend (see the [installation](install.md) step) |

### Branch-to-vLLM mapping

The plugin repository uses long-lived branches that each track one community
vLLM version. Released versions are tagged on the corresponding branch; `main`
continues to target vLLM 0.24.0, whose newest release is v0.3.1. The `*-dev` branches below are development branches; `0.5.0-dev` is published as the `v0.5.0` tag, while `0.4.0-dev` has no tagged release.

| Plugin branch | Community vLLM | Status |
|---------------|----------------|--------|
| `release/0.2` | v0.20.2 | Released (v0.2.x) |
| `main` | v0.24.0 | Released (v0.3.0, v0.3.1) |
| `0.4.0-dev` | v0.28.0 | Development branch, unreleased |
| `0.5.0-dev` | v0.32.0 | Published as the `v0.5.0` tag |

### vLLM 0.28.0 development line (`0.4.0-dev`)

The `0.4.0-dev` branch targets vLLM 0.28.0. It is an unreleased development
branch that sits between the vLLM 0.24.0 line (v0.3.1) and v0.5.0 (vLLM 0.32.0).
This documentation set does not provide a separate installation guide or
platform matrix for it; use the branch README when working from `0.4.0-dev`.

### vLLM 0.32.0 release line

vLLM 0.32.0 is the primary release target of vllm-plugin-FL v0.5.0 and is delivered on the
`0.5.0-dev` branch of the plugin repository and is published as the `v0.5.0` tag. Component versions are pinned per
platform rather than across the whole line, because each platform image bundles
its own PyTorch and Triton provider. The table below summarizes the values
shared by the documented platform stacks; the
[platform deployment guide](platform-deployment-vllm-0.32.md) for your chip is
authoritative.

| Requirement | [`v0.5.0`](https://docs.flagos.io/projects/vllm-plugin-FL/en/latest/getting_started/platform-deployment-vllm-0.32.html) (vLLM 0.32.0) | Notes |
|-------------|----------------------|-------|
| Python | 3.10 - 3.13 | Supplied by the platform image, for example 3.10 on Kunlunxin P800 and 3.11 on Ascend 910C |
| PyTorch | >= 2.9.0 | Supplied by the platform image, for example `2.9.0+cu129` on Kunlunxin P800 and `2.10.0+cpu` with torch-npu `2.10.0` on Ascend 910C |
| vLLM | 0.32.0 | Official CUDA distribution on NVIDIA; `0.32.0+empty` or the vendor package (for example `0.32.0+flagos` on Kunlunxin) elsewhere |
| FlagTree | 0.7.0 | Built with the matching vendor backend; supplies Triton 3.5.1 - 3.6.0 |
| FlagGems | 5.4.0 | Pinned in the validated images; the NVIDIA image pins a fixed development commit |
| FlagGems-vllm | v0.2.0 | Required by the compatible explicit fused operators; vendor V2 sampling fixes may be layered on top |
| FlagCX | 0.14.1 | Optional, for multi-chip communication |

```{note}
The vLLM 0.32.0 line does not document ARM64 CPU inference. Use the vLLM 0.24.0
line for CPU-only hosts.
```

## Supported hardware platforms

The plugin has two release lines. vLLM 0.32.0 is the primary target of vllm-plugin-FL v0.5.0; vLLM 0.24.0 remains the target of the `main` branch and is the line that
covers ARM64 CPU hosts.

### vLLM 0.32.0 (vllm-plugin-FL v0.5.0)

| Platform | Documented hardware | Notes |
|----------|---------------------|-------|
| NVIDIA | CUDA GPUs, including A100 and H20 | Full official vLLM 0.32 CUDA distribution, including native extensions |
| Ascend | 910C | CANN 9.0.0 with HCCL; the pinned image selects the V2 runner |
| MetaX | C550 | |
| T-Head | PPU ZW810E | |
| Iluvatar | CoreX BI-V150 | |
| Enflame | S60 | GCU backend (`gcu`) |
| Moore Threads | MUSA S5000 | |
| Hygon | BW1000 | |
| Kunlunxin | P800 | Vendor vLLM package `0.32.0+flagos` |
| AMD | Radeon PRO W7900D (gfx1100) | |
| Sunrise | PTPU | |
| Tsingmicro | TX8110 / TXDA 81 | Eager execution only |
| EVAS | E100 / E200 | LPU backend through the vendor `torch_lpu` extension |
| ARM64 CPU | — | Not documented on this line |

### vLLM 0.24.0 and earlier

The following table summarizes supported hardware and their verification status:

| Chip Vendor | Chip Model | v0.1.0+vllm0.13.0 | v0.2.2 (vLLM 0.20.2) | v0.3.1 (vLLM 0.24.0) | Notes |
|-------------|------------|----------------------|----------------------|----------------------|-------|
| NVIDIA | — | Supported | Supported | Supported | |
| ARM64 CPU | — | — | — | Supported | CPU-only inference on ARM64 hosts |
| Ascend | 910c | Supported | — | Supported | Requires FlagTree and {ref}`eager execution <additional-setup-for-huawei-ascend>` |
| MetaX | MACA C550 | Supported | — | Supported | MetaX C550 adapted for vLLM 0.24.0 |
| T-Head | PPU | Supported | — | Supported | |
| Iluvatar | BI-V150 | Supported | — | Supported | BI-V150 adapted for vLLM 0.24.0; CUDA graph enabled |
| Moore Threads | MTT S5000 | Supported | — | Supported | MTT S5000 adapted for vLLM 0.24.0 |
| Tsingmicro | TX8110 | Merging | — | Supported | In progress upstream |
| Hygon DCU | BW1000 | Supported | Supported | Supported | Requires DTK container (see the [installation guide](install.md)) |
| Sunrise | S2 | Supported | — | Supported | |
| Enflame | S60 | — | — | Supported | Enflame GCU backend (`gcu`); see the installation guide for the container setup |
| Alibaba PPU | PPU | — | — | Supported | Empty-mode support; source build of the FlagTree PPU backend is still in progress |

```{note}
Release scope for vllm-plugin-FL v0.5.0, per FEP
[0140](https://github.com/flagos-ai/community/blob/main/fep/sig-framework/0140-vllm-multi-version-platform-compatibility.md):
on the vLLM 0.24.0 line this cycle completes adaptation for Ascend, Kunlunxin,
Enflame, Tsingmicro and Horizon, while Moore Threads, T-Head, Hygon, MetaX and
Iluvatar stay on the 2.2 baseline; vLLM 0.32.0 is released across the ten
2.2-cycle vendors plus NVIDIA and AMD; the table above also lists EVAS E100/E200, which the plugin's vLLM 0.32.0 branch documents as supported, making thirteen platforms in
the table above.

Horizon is named in the FEP as part of the 0.24.0-line adaptation scope; the
vllm-plugin-FL repository has no vendor backend, branch or deployment guide for
it yet, so it does not appear in either table.
```

## Supported models

In theory, vllm-plugin-FL can support all models available in vLLM if no unsupported operators are involved. The following models have been end-to-end verified:

| Model | Status | Example |
|-------|--------|---------|
| Qwen3.5-397B-A17B | Supported | [qwen3_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_5_offline_inference.py) |
| Qwen3-Next-80B-A3B | Supported | [qwen3_next_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_next_offline_inference.py) |
| Qwen3-4B | Supported | [offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/offline_inference.py) |
| MiniCPM-o 4.5 | Supported | [examples/minicpm/](https://github.com/flagos-ai/vllm-plugin-FL/tree/main/examples/minicpm) |
| GLM-5 | Supported | [glm_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/glm_5_offline_inference.py) |
| Qwen3.5-35B-A3B | Supported | [qwen3_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_5_offline_inference.py) |
| BAAI/bge-m3 | Supported | [bge_m3.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/vllm_fl/models/bge_m3.py) |
| MiniMax-M2.7 | Supported | [minimax_m27_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/minimax_m27_offline_inference.py) |
| Qwen3.6-35B-A3B | Supported | {ref}`Text + image inference/serving <run-a-serving-inference-task>` |
| Qwen3.6-27B | Supported | {ref}`Text + image inference/serving <run-a-serving-inference-task>` |
| Qwen2.5-1.5B | Supported | [Run an inference task](run-inference-task.md) |

For the dispatch API used by these models, see the [Dispatch API Reference](../reference/dispatch-api-reference.md). For the version each plugin branch pairs with, see the version table in the [installation guide](install.md).

The vLLM 0.32.0 line documents its own verified model set on the
[`0.5.0-dev` branch](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/README.md),
which adds DeepSeek-V4-Flash (ModelSlim W8A8, Ascend TP8) alongside the models
above. Check the model list in the branch README before planning a deployment
on a platform that is only documented for vLLM 0.32.0.
