# Qwen4-35B-A3B · Radxa Orion O6N (CIX CD8180, 8x Cortex-A720) Q4_0

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen4-35B-A3B-Q4_0.gguf (llama.cpp qwen4exp)` |
| Task | llm-prefill-decode |
| Hardware | Radxa Orion O6N (CIX CD8180, 8x Cortex-A720) (1 card) |
| Target | `cpu-aarch64` |
| Precision | Q4_0 · GGUF |
| Backend | cpp |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
CHECKPOINT="/path/to/Qwen4-35B-A3B-Q4_0.gguf"
OUT_ROOT="/path/to/artifacts"
```

### Compile and verify

```bash
python3 examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/compile.py --checkpoint "$CHECKPOINT" --output "$OUT_ROOT"
```

### Run

```bash
GGUF="$CHECKPOINT" OUT="$OUT_ROOT" bash examples/04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/benchmark/benchmark.sh
```

## Measurements

**Historical batch-1 tg128 decode throughput (3-round median)** — 14.33 tokens/s · tg128 decode (128 tokens), 3 rounds x 3 reps; pp512 prefill measured alongside

FlagTree revision `N/A (native C++/FTT)`.

See the archived round summaries and the separate resident-pool and chunked A/B protocols.

Archived in-process llama-bench on eight Cortex-A720 cores, 4,096-token KV capacity, resident 18.74 GiB rdata pool. The current recipe uses a 2,048-token KV capacity.

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| llama.cpp build-kai (clang-19 + KleidiAI) | 12.16 | N/A (historical summary) |

## Figures

![Comparison](assets/qwen4-35b-a3b-radxa-orion-o6n-q4_0/comparison.svg)
