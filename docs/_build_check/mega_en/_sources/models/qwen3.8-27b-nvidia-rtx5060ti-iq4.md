# Qwen3.8 27B · NVIDIA GeForce RTX 5060 Ti IQ4_XS

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `/home/sunnycase/.cache/flagtree-gguf-validation/qwen3.8-27b-IQ4_XS-pure.gguf` |
| Task | llm-decode |
| Hardware | NVIDIA GeForce RTX 5060 Ti (1 card) |
| Target | `nvidia-sm120` |
| Precision | IQ4_XS · GGUF |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export PATH="/home/sunnycase/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/mnt/home-nas/work/repo/FlagMega/src:/mnt/home-nas/work/repo/flagtree/python:${PYTHONPATH:-}"
CHECKPOINT="/home/sunnycase/.cache/flagtree-gguf-validation/qwen3.8-27b-IQ4_XS-pure.gguf"
WORK_DIR="/mnt/home-nas/work/repo/FlagMega/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4"
```

### Compile and verify

```bash
python "$WORK_DIR/mtp/build_mtp_suite.py" \
  --checkpoint "$CHECKPOINT" \
  --placement x=1/b \
  --suite "$WORK_DIR/.local/repro-mtp-suite"
```

### Run

```bash
python "$WORK_DIR/mtp/numerics_mtp.py" \
  --suite "$WORK_DIR/.local/repro-mtp-suite" \
  --device cuda:0

# 3. Run the 3-round end-to-end mtp = 1..5 benchmark (32-token prefill + 127 timed host-visible tokens/depth)
python "$WORK_DIR/mtp/benchmark_mtp.py" \
  --suite "$WORK_DIR/.local/repro-mtp-suite" \
  --device cuda:0 \
  --runs 3 \
  --runs-json "$WORK_DIR/.local/repro-mtp-runs.json" \
  --detail-json "$WORK_DIR/.local/repro-mtp-detail.json"
```

## Measurements

**Median speculative decode throughput** — 73.6387 tok/s · mtp=5

FlagTree revision `649f646c0dc5ef4c563f153425113215be359304`.

Batch-1 greedy speculative decode sweep over `k in {1, 2, 3, 4, 5}` built-in `blk.64` NextN draft proposals/step and batched `T = k + 1 in {2, 3, 4, 5, 6}` target verification rows/step, generating `128` tokens after untimed prefill of the shared 32-token prompt in `prompts.json` (`127` timed host-visible tokens, **including** `k` draft steps, batched `T=k+1` target verification, greedy prefix acceptance, GDN ping-pong prefix commit, headless `draft_kv` synchronization, and host CPU readback; excluding load, JIT, CUDA Graph capture, warmup, and prefill)

| Baseline | tok/s | Reported comparison |
| --- | --- | --- |
| llama.cpp@aa631e0 | 48.1126 | +53.05% |

## Figures

![Comparison](assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/comparison.svg)

![History](assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/history.svg)

![Operator latency](assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/operator-latency.svg)

![Graph trace](assets/qwen3.8-27b-nvidia-rtx5060ti-iq4/graph-trace.svg)
