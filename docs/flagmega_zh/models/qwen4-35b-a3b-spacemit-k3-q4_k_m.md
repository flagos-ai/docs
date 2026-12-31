# Qwen4-35B-A3B · SpacemiT K3 (8x X100 + 8x A100 IME2/TCM, 31.3 GiB LPDDR5 + NVMe SSD) Q4_K_M

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen4-35B-A3B-Q4_K_M` |
| Task | llm-prefill-decode |
| Hardware | SpacemiT K3 (8x X100 + 8x A100 IME2/TCM, 31.3 GiB LPDDR5 + NVMe SSD) (1 card) |
| Target | `spacemit-k3` |
| Precision | Q4_K_M · GGUF |
| Backend | cpp-ftt |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export PATH="$PWD/.venv/bin:$PATH"
WORK_DIR="examples/04-qwen4-35b-a3b/spacemit-k3-q4_k_m"
OUT_DIR="$WORK_DIR/.local/repro-artifact"
```

### Compile and verify

```bash
FLAGMEGA_K3_Q8_BF16_PANELS=1 FLAGMEGA_K3_Q8_ROUTER_PANEL=1 FLAGMEGA_QWEN4_MAX_CONTEXT=65536 \
  python "$WORK_DIR/compile.py" \
    --checkpoint "/mnt/nvme/models/ggml-org-Q4_K_M/Qwen4-35B-A3B-Q4_K_M-00001-of-00003.gguf" \
    --output "$OUT_DIR"
```

### Run

```bash
"$OUT_DIR/k3_runner" "$OUT_DIR" "<prompt-token-ids>" --steps 128 --runs 3 --warmup 1
```

## Measurements

**Median tg128 decode throughput at 64K context (co-measured with pp512 prefill, no MTP)** — 8.6289 tokens/s · pp64..512 / tg128@d64..512 (64K context, 3 warm runs, no MTP)

FlagTree revision `None`.

Warm batch-1 greedy `pp64..512 / tg128@d64..512` (no MTP) on idle `baai-k3` (`55–59 °C`) with NVMe SSD staging enabled, excluding model load, compilation, and 1 warmup run (`3` measured runs). Every FlagMega `tg128@dN` run times 128 decode steps **after** prefilling the `N`-token prompt (`KV = N..N+128`).

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| llama.cpp + ggml-flagos@fb09cbc (multi-scenario tg128@d512) | 6.9558 | +24.05% |
| FlagMega Previous Published 4K External-GGUF Winner (g004, c66166a7; tg128@d512, 16x smaller context) | 8.4813 | +1.74% |
| FlagMega S1 Published Winner (g001, 2ee29b) | 6.9804 | +23.62% |
| llama.cpp + ggml-flagos-qwen4 (tg128@d512; pp512: 70.28 -> 79.22 tok/s, +12.7%) | 6.8752 | +25.51% |
| spacemit-com/llama.cpp@a6d4a24 SPACEMIT0 (tg128@d512; pp512: 33.96 -> 79.22 tok/s, 2.33x) | 6.7999 | +26.90% |
| FlagMega S0 Native Baseline (baseline-156681; pp512: 1.006 -> 79.22 tok/s, 78.7x) | 0.8981 | 9.61x |

## Figures

![Comparison prefill](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/comparison-prefill.svg)

![Comparison decode](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/comparison-decode.svg)

![History](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/history.svg)

![Operator latency](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/operator-latency.svg)

![Graph trace](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/graph-trace.svg)

![Kernel k3_q8_0_linear](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/kernel-k3_q8_0_linear.svg)

![Kernel swimlane k3_q8_0_linear](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/kernel-swimlane-k3_q8_0_linear.svg)

![Kernel k3_q4k_moe](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/kernel-k3_q4k_moe.svg)

![Kernel swimlane k3_q4k_moe](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/kernel-swimlane-k3_q4k_moe.svg)

![Kernel swimlane k3_gdn_qsa_seq](assets/qwen4-35b-a3b-spacemit-k3-q4_k_m/kernel-swimlane-k3_gdn_qsa_seq.svg)
