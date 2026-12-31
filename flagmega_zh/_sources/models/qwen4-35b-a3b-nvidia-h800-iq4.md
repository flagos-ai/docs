# Qwen4-35B-A3B · NVIDIA H800 SXM 80GB IQ4_XS

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-h800-iq4/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/nvidia-h800-iq4/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen4-35B-A3B-IQ4_XS-00001-of-00003.gguf` |
| Task | llm-decode |
| Hardware | NVIDIA H800 SXM 80GB (1 card) |
| Target | `nvidia-sm90` |
| Precision | IQ4_XS · GGUF |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export PATH="/root/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/root/repos/FlagMega/src:${PYTHONPATH:-}"
CHECKPOINT="/root/models/Qwen4-35B-A3B-IQ4_XS/Qwen4-35B-A3B-IQ4_XS-00001-of-00003.gguf"
WORK_DIR="/root/repos/FlagMega/examples/04-qwen4-35b-a3b/nvidia-h800-iq4"

# 1. Fetch the 3-shard Qwen4-35B-A3B IQ4_XS GGUF + PLE IQ4_NL sidecar (if not cached locally)
bash "$WORK_DIR/fetch_checkpoint.sh" /root/models/Qwen4-35B-A3B-IQ4_XS

# 2. Restore the tuned decision input from the repository root
mkdir -p "$WORK_DIR/.local"
git show 1fc8128edeeb530d1fc08d611101b3e634db4b7d:examples/04-qwen4-35b-a3b-iq4/nvidia-h800/artifacts/ir/unused_functions_removed/final.py \
  > "$WORK_DIR/.local/h800-boundary.py"
```

### Compile and verify

```bash
python "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --ir "$WORK_DIR/.local/h800-boundary.py" \
  --output "$WORK_DIR/.local/repro-artifact"
```

### Run

```bash
# 5. Run the Teacher-Forced Perplexity & finite-logits numerical gate (32 / 128 / 1024 prompts)
python "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --decisions none \
  --output "$WORK_DIR/.local/repro-baseline"

python "$WORK_DIR/numerics.py" perplexity "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/prompts.json" \
  --baseline-artifact "$WORK_DIR/.local/repro-baseline" \
  --device cuda:0 \
  --output "$WORK_DIR/.local/repro-perplexity.json"

# 6. Run the 3-round host-visible greedy decode benchmark across Prompts 32 / 128 / 1024 / 2048
python "$WORK_DIR/benchmark.py" "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/prompts.json" \
  --device cuda:0 \
  --runs 3 \
  --output "$WORK_DIR/.local/repro-benchmark.json"
```

## Measurements

**Median decode throughput** — 292.0578 tokens/s · Prompt 128

FlagTree revision `5bb7231e99cebab38d7fe418efdb61084caef0ea`.

Host-visible batch-1 greedy decode, `64` output tokens = `63` decode intervals, median of `(last_token_ts - first_token_ts) / 63`; primary scoring workload `prompt_len = 128`, with `32 / 128 / 1024 / 2048` reported separately

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| llama.cpp@dd3417b | 171.1141 | +70.68% |
| FlagMega Out-of-the-Box Baseline (baseline-5aed6b) | 8.0291 | 36.38x |

## Figures

![Comparison](assets/qwen4-35b-a3b-nvidia-h800-iq4/comparison.svg)

![History](assets/qwen4-35b-a3b-nvidia-h800-iq4/history.svg)

![Operator latency](assets/qwen4-35b-a3b-nvidia-h800-iq4/operator-latency.svg)

![Graph trace](assets/qwen4-35b-a3b-nvidia-h800-iq4/graph-trace.svg)
