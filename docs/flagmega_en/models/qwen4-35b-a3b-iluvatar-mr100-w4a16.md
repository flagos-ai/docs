# Qwen4-35B-A3B · Iluvatar MR-V100 32 GiB W4A16

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS` |
| Task | llm-decode |
| Hardware | Iluvatar MR-V100 32 GiB (1 card) |
| Target | `iluvatar-mr100` |
| Precision | W4A16 · GGUF |
| Backend | triton |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
mkdir -p "$OUT_DIR"
export FLAGMEGA_QKV_PIPELINE=0 FLAGMEGA_QWEN4_MAX_CONTEXT=5120
export FLAGMEGA_AD_SOLVE_WORKERS=8 SOLVE_PROCESSOR_COUNT=8
```

### Compile and verify

```bash
flagmega compile --model "$MODEL" --full-model --buckets 1,2-2048 \
  --target iluvatar-mr100 --placement x=1/b --codegen-backend triton --emit-executable --no-rdata-cache \
  --output "$ARTIFACT" --json
flagmega artifact verify "$ARTIFACT" --json
```

### Run

```bash
python examples/04-qwen4-35b-a3b/iluvatar-mr100-w4a16/run.py \
  --artifact "$ARTIFACT" --tokenizer "$TOKENIZER" \
  --prompt 'What is FlagMega?' --max-new-tokens 16 --check-prefill
```

## Measurements

**Historical warm median B=1 decode throughput** — 74.33 tokens/s · 4096+1024 (B=1)

FlagTree revision `0.7.1a2+iluvatar3.6`.

Runner snapshot `96e89f5`. The optional MMA binding has a separate artifact identity. The shorter default smoke is reported in the README.

Host-visible CUDA-Graph greedy decode on 4096-1 (4096 prompt tokens + 1024 output tokens = 1023 decode intervals, --ignore-eos), warm median over runs 1-3 using the 14-library pure-Jinja MMA bundle.

## Figures

![Mr100 qwen4 throughput](assets/qwen4-35b-a3b-iluvatar-mr100-w4a16/mr100-qwen4-throughput.svg)
