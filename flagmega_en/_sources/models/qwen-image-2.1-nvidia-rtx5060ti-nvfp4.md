# Qwen-Image-2.1 · NVIDIA GeForce RTX 5060 Ti NVFP4

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/05-qwen-image-2.1-nvfp4/nvidia-rtx5060ti/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `BennyDaBall/Qwen-Image-2.1-NVFP4` |
| Task | text-to-image |
| Hardware | NVIDIA GeForce RTX 5060 Ti (1 card) |
| Target | `nvidia-sm120` |
| Precision | NVFP4 · safetensors |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export PATH="/home/sunnycase/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/mnt/home-nas/work/repo/FlagMega/src:/mnt/home-nas/work/repo/flagtree/python:${PYTHONPATH:-}"
CHECKPOINT_ROOT="/var/tmp/flagmega-models/BennyDaBall-Qwen-Image-2.1-NVFP4"
WORK_DIR="/mnt/home-nas/work/repo/FlagMega/examples/05-qwen-image-2.1-nvfp4/nvidia-rtx5060ti"
```

### Compile and verify

```bash
python "$WORK_DIR/t2i/build_t2i_suite.py" \
  --checkpoint-root "$CHECKPOINT_ROOT" \
  --output "$WORK_DIR/.local/repro_t2i_suite" \
  --profile-reference "$WORK_DIR/.local/sota-reference/reference_tensors_w4a4.pt"
```

### Run

```bash
python "$WORK_DIR/t2i/numerics_t2i.py" \
  --suite "$WORK_DIR/.local/repro_t2i_suite" \
  --reference "$WORK_DIR/.local/sota-reference/reference_tensors_w4a4.pt" \
  --activation-precision w4a4 \
  --output "$WORK_DIR/.local/repro_numerics.json" \
  --image-output "$WORK_DIR/.local/repro_ember.png"
```

## Measurements

**Median E2E Latency** — 19,705.824 ms · Uncached `1024×1024` 40-Step Text-to-Image

FlagTree revision `649f646c0dc5ef4c563f153425113215be359304`.

The benchmark figures document the pre-rebase optimization runs listed below. Those runs used the original artifact revisions. The rebased code was checked with synthetic compiler and GPU regressions.

Batch-1 uncached `1024×1024` (`64×64` = `4,096` visual latent tokens) 40-step FlowMatch Euler (`CFG=1.0`, `enable_cfg=false`, `seed=20260922`, `benchmark/prompts.json` SHA-256 `135d96494206160f26ce8e3c335503ebacc4e670e691dcc27cad0e27b06c50d8`, `104` Qwen3-VL chat tokens / `90` DiT conditioning tokens) executing all 3 components uncached per timed request through `torch.cuda.synchronize`: (1) 36-layer Qwen3-VL-8B NVFP4 text prefill, (2) 32-layer DiT NVFP4 causal condition prefix KV cache prefill + 40 Euler denoise steps reusing cached `(cond_k, cond_v)`, and (3) BF16 3D causal VAE decode to `1024×1024×4` RGBA tensor. Excludes model load, JIT compilation, warmup, and PNG disk encoding

| Baseline | ms | Reported comparison |
| --- | --- | --- |
| LightX2V SM120 CUTLASS C++ + cuDNN SOTA | 22,802.932 | +15.72% |
| FlagMega Portable Triton Baseline (baseline-1784ad) | 2,130,512.97 | 108.12x |

## Figures

![Comparison](assets/qwen-image-2.1-nvidia-rtx5060ti-nvfp4/comparison.svg)

![History](assets/qwen-image-2.1-nvidia-rtx5060ti-nvfp4/history.svg)

![Operator latency](assets/qwen-image-2.1-nvidia-rtx5060ti-nvfp4/operator-latency.svg)

![Graph trace](assets/qwen-image-2.1-nvidia-rtx5060ti-nvfp4/graph-trace.svg)
