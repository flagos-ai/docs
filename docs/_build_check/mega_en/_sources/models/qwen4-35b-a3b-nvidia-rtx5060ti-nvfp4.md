# Qwen4-35B-A3B · NVIDIA GeForce RTX 5060 Ti 16GB NVFP4

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `RadixArk/Qwen4-35B-A3B-NVFP4@b5e5f103d041` |
| Task | llm-prefill-decode |
| Hardware | NVIDIA GeForce RTX 5060 Ti 16GB (1 card) |
| Target | `nvidia-sm120` |
| Precision | NVFP4 · safetensors |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export CUDA_VISIBLE_DEVICES=0
WORK_DIR="examples/04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4"
CHECKPOINT="/path/to/RadixArk-Qwen4-35B-A3B-NVFP4"
DRAFTER="/path/to/RadixArk-Qwen4-35B-A3B-Dflash2"
DRAFT_VOCAB="$DRAFTER/draft_vocab.txt"
EXPERT_PROFILE="/path/to/qwen4exp-40x256.prof"
OUT_ROOT="/path/to/scratch-volume"
```

### Compile and verify

```bash
FLAGMEGA_QWEN4_KV_QUANT=int8_g64 \
FLAGMEGA_QWEN4_MAX_CONTEXT=262400 \
FLAGMEGA_QWEN4_PREFILL_MAX_TOKENS=16384 \
FLAGMEGA_HOST_Q8_CACHE_DIR="$OUT_ROOT/host-q8-tables" \
  python3 "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --expert-profile "$EXPERT_PROFILE" \
  --hybrid-q6k-q8 \
  --enable-dflash2-verify \
  --screen-dp4a3 \
  --output "$OUT_ROOT/qwen4-sm120-256k"

python3 -m flagmega artifact verify "$OUT_ROOT/qwen4-sm120-256k" --json
```

### Run

```bash
FLAGMEGA_PLE_RAM=1 \
FLAGMEGA_PREFILL_LOOKAHEAD_THRESHOLD=8192 \
FLAGMEGA_PREFILL_ADMIT_MAX_TOKENS=512 \
FLAGMEGA_PREFILL_CPU_COLD_SHARE=0 \
FLAGMEGA_PREFILL_CLOCK_WARMUP=0 \
FLAGMEGA_VERIFY_PREFILL_MAX_TOKENS=19 \
FLAGMEGA_DFLASH2_ADAPTIVE_WINDOW=1 \
FLAGMEGA_DFLASH2_DEFER_COMMIT=1 \
FLAGMEGA_DFLASH2_PDL=1 \
FLAGMEGA_SMALL_T_CPU_COLD=0 \
FLAGMEGA_EXPERT_PROFILE="$EXPERT_PROFILE" \
  python3 "$WORK_DIR/dflash2/benchmark_dflash2.py" \
  "$OUT_ROOT/qwen4-sm120-256k" \
  --dflash2-checkpoint "$DRAFTER" \
  --draft-vocab "$DRAFT_VOCAB" \
  --prompts "$WORK_DIR/dflash2/prompts_dflash2.json" \
  --strict-first-to-last \
  --device cuda:0 \
  --runs 2 \
  --output "$OUT_ROOT/dflash2-strict.json"
```

## Measurements

**Median P=1024 prefill throughput (DFlash2 unified 256K artifact)** — 6,863.4 tokens/s · Prompt 1024 + DFlash2 13-workload suite (32-256K, 256K INT8 KV)

FlagTree revision `649f646c0dc5ef4c563f153425113215be359304`.

Host-visible batch-1 greedy prefill + decode with DFlash2 (`--spec 8 --suffix-draft 0`, no prompt cache), `gen_len = 128` (`127` timed decode intervals), excluding model load, JIT, CUDA Graph capture, and warmup.

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| Basalt@8a71034 (DFlash2, P=1024 prefill) | 4,260.1 | +61.1% |
| llama.cpp@e0c4891 (DFlash2, P=1024 prefill) | 1,310.4 | 5.24× |
| FlagMega g019 tri-bucket prefill (P=1024) | 4,662.61 | +47.2% |

## Figures

![Comparison prefill](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/comparison-prefill.svg)

![Comparison decode](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/comparison-decode.svg)

![Comparison longctx prefill](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/comparison-longctx-prefill.svg)

![Comparison longctx decode](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/comparison-longctx-decode.svg)

![History](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/history.svg)

![Operator latency](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/operator-latency.svg)

![Graph trace](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/graph-trace.svg)

![Kernel prefill gdn chunked wy](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/kernel-prefill-gdn-chunked-wy.svg)

![Kernel prefill hc8 residual mma](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/kernel-prefill-hc8-residual-mma.svg)

![Kernel prefill nvfp4 moe and dual bucket](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/kernel-prefill-nvfp4-moe-and-dual-bucket.svg)

![Kernel prefill q6k mma](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/kernel-prefill-q6k-mma.svg)

![Kernel prefill qsa flash attn](assets/qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4/kernel-prefill-qsa-flash-attn.svg)
