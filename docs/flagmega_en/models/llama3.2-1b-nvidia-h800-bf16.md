# Llama 3.2 1B Instruct · NVIDIA H800 BF16

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `meta-llama/Llama-3.2-1B-Instruct` |
| Task | llm-decode |
| Hardware | NVIDIA H800 (1 card) |
| Target | `nvidia-sm90` |
| Precision | BF16 · safetensors |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export CUDA_VISIBLE_DEVICES=0
export FLAGTREE_TLE=1

CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"
```

### Compile and verify

```bash
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --codegen-backend triton --emit-executable \
    --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact" --json
```

### Run

```bash
python - "$WORK_DIR/input.pt" <<'PYTHON'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PYTHON
flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
python - "$WORK_DIR/output.pt" <<'PYTHON'
import sys, torch
output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("Next token ID:", output["next_token"].item())
PYTHON
```

## Measurements

**Median decode throughput** — 1151.5126 tokens/s · g008

FlagTree revision `32c8240b9201d92dbe1d39c822543a3869d62334`.

The published comparison uses the Instruct checkpoint. The [CI decode gate with random weights](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md#ci-decode-gate-with-random-weights) uses its own seeded BF16 workload and hardware-specific latency baseline.

Host-visible batch-1 greedy decode on `1x NVIDIA H800`, **`ISL 32 -> OSL 256`** (`255` timed decode steps after untimed 32-token prefill and first output token `83017`, CUDA Graph replay enabled, pinned-host token D2H delivery, `stream.synchronize()`, and host scalar readback **included**; checkpoint load, Triton JIT, CUDA Graph capture, `3` warmups, and prefill **excluded**), `5` measured runs per evaluation (`median` primary statistic, `noise_pct = 1.0%`)

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| HazyResearch/Megakernels@7309cec8 | 967.5589 | +19.01% |
| FlagMega Out-of-the-Box Baseline (baseline-c58eb3) | 717.1020 | +60.58% |
| Together Compiler (TKCC) | 1137.0 | +1.28% |

## Figures

![Comparison](assets/llama3.2-1b-nvidia-h800-bf16/comparison.svg)

![History](assets/llama3.2-1b-nvidia-h800-bf16/history.svg)

![Operator latency](assets/llama3.2-1b-nvidia-h800-bf16/operator-latency.svg)

![Graph trace](assets/llama3.2-1b-nvidia-h800-bf16/graph-trace.svg)
