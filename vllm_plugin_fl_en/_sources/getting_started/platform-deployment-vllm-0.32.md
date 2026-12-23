# Platform deployment guides for vLLM 0.32

FlagOS 2.3 makes vLLM 0.32.0 the primary release target of vllm-plugin-FL. The
vLLM 0.32.0 adaptation lives on the `0.5.0-dev` branch of the plugin
repository; the `main` branch continues to target vLLM 0.24.0. Each supported
platform has a deployment guide on that branch, and the guide — not this page
— is the source of truth for the image, driver, PyTorch, FlagTree, FlagGems,
FlagCX and vLLM package that were validated together.

Use [Requirements](requirements.md) for the version and hardware summary, and
[Install software for running an inference task](install.md) for the generic
flow on vLLM 0.24.0.

## Before you start

- Pick the plugin branch that matches your vLLM version. The version table in
  [the installation guide](install.md) lists the pairing; `0.5.0-dev` is the
  only branch that targets vLLM 0.32.0.
- Start from the platform guide. It pins a container image and a dependency
  set that were validated together. Do not mix packages from different
  platforms: vendor builds are published with suffixes such as `0.32.0+empty`
  or `0.32.0+flagos` and are not interchangeable.
- NVIDIA runs the full official vLLM 0.32 CUDA distribution, including its
  native extensions. Non-NVIDIA platforms build or install the vendor package
  or the `empty` target described in their own guide.
- ARM64 CPU inference is documented for vLLM 0.24.0 only; it is not documented
  for vLLM 0.32.0 on this branch.

## Supported platforms

Deployment guides are available for the following platforms on `0.5.0-dev`.

| Platform | Documented hardware | Notes | Guide |
|----------|---------------------|-------|-------|
| NVIDIA | CUDA GPUs, including A100 and H20 | Full official vLLM 0.32 CUDA distribution; upstream V1 and V2 runners | [NVIDIA](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/nvidia.md) |
| Ascend | 910C | CANN 9.0.0 with HCCL; V2 runner selected in the pinned image | [Ascend](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/ascend.md) |
| MetaX | C550 | | [MetaX](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/metax.md) |
| T-Head | PPU ZW810E | | [T-Head](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/thead.md) |
| Iluvatar | CoreX BI-V150 | | [Iluvatar](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/iluvatar.md) |
| Enflame | S60 | GCU backend (`gcu`) | [Enflame](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/enflame.md) |
| Moore Threads | MUSA S5000 | | [MUSA](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/musa.md) |
| Hygon | BW1000 | | [Hygon](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/hygon.md) |
| Kunlunxin | P800 | Vendor vLLM package `0.32.0+flagos` | [Kunlunxin](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/kunlunxin.md) |
| AMD | Radeon PRO W7900D (gfx1100) | | [AMD](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/amd.md) |
| Sunrise | PTPU | | [Sunrise](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/sunrise.md) |
| Tsingmicro | TX8110 / TXDA 81 | Eager execution only | [Tsingmicro](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/tsingmicro.md) |

Support in this table covers the hardware, models, execution modes and
software stack documented in each guide. It does not imply that every upstream
model or every graph configuration works on every platform.

## How a platform guide is organized

Every guide follows the same shape, so a deployment on a new chip can be read
against a known one:

1. A runtime requirements table that pins the accelerator, host driver,
   container runtime, Python, vLLM package, PyTorch, FlagTree/Triton,
   FlagGems, FlagGems-vllm and optional FlagCX revisions.
2. The commands that pull the prebuilt image and, when authentication is
   required, log in to the registry before pulling.
3. The commands that install the plugin from your own checkout inside the
   container, without changing the preinstalled dependency set.
4. A `vllm serve` invocation that starts an OpenAI-compatible service, plus a
   request to verify it.
5. The validation scope of that platform: which models were exercised, in
   which execution mode, and what is explicitly out of scope.

## Validated stacks

The three stacks below are documented in full in their guides and are shown
here to illustrate how far the pinned versions differ between platforms.

| Component | NVIDIA | Ascend 910C | Kunlunxin P800 |
|-----------|--------|-------------|----------------|
| vLLM | Full official CUDA `0.32.0` | `0.32.0+empty` | `0.32.0+flagos` |
| Python | From the CUDA CI image | `3.11.15` | `3.10` |
| PyTorch | From the CUDA CI image | `2.10.0+cpu` / torch-npu `2.10.0` | `2.9.0+cu129` |
| Triton provider | FlagTree, Triton `3.6.0` | FlagTree `0.7.0+ascend3.5`, Triton `3.5.1` | FlagTree `0.7.0+xpu3.6`, Triton `3.6.0` |
| FlagGems | Development commit | `5.4.0` | `5.4.0` |
| FlagGems-vllm | `v0.2.0` | `v0.2.0` with Ascend V2 sampling backport | `v0.2.0` with Kunlunxin V2 sampling fixes |
| Optional FlagCX | Left unset (NCCL) | `0.14.1+cann9.0.0.910c` | `0.14.1+xre5.37.1` |

The same divergence applies to the image reference: NVIDIA uses
`harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-cuda-ci`, Ascend and
Kunlunxin use their own digest-pinned images. Record the resolved image digest
and the plugin commit for every deployment; the NVIDIA image records source
and wheel provenance in `/opt/fl-ci/provenance.json`.

## Execution modes

- Eager execution is always available and is selected with `--enforce-eager`.
  Tsingmicro documents eager execution as the only supported mode.
- Graph execution is platform-specific. Ascend uses native `FULL_DECODE_ONLY`
  capture; Kunlunxin uses native full-decode capture for batches up to eight,
  with prefill and larger batches running eagerly.
- `VLLM_USE_V2_MODEL_RUNNER` selects the upstream V1 or V2 runner on platforms
  that expose both. Where a guide sets it explicitly, follow the guide rather
  than the default.

## FlagCX in a vLLM 0.32 deployment

FlagCX is optional. When `FLAGCX_PATH` is unset, tensor-parallel collectives
use the vendor's native library — NCCL on NVIDIA, HCCL on Ascend. When
`FLAGCX_PATH` points to a FlagCX build or wheel layout, the plugin selects the
FlagCX device communicator while PyTorch process groups keep the native
library. The Ascend guide documents the validated FlagCX configuration,
including the wheel checksum and the stream patch used for graph capture.

For operator-level measurements on top of a running service, see
[Operator profiling](operator-profiling.md).
