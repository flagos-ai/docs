# Qwen4-35B-A3B · AMD Ryzen AI Max+ 395 (Radeon 8060S, gfx1151) Q4_0X8

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32` |
| Task | llm-prefill-decode |
| Hardware | AMD Ryzen AI Max+ 395 (Radeon 8060S, gfx1151) (1 card) |
| Target | `amd-gfx1151` |
| Precision | Q4_0X8 · onnx-int4-gs32 |
| Backend | cpp-hip |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
CHECKPOINT="/path/to/amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32"
CHECKPOINT_REVISION="ddd740721c058a6cb261f39b37251c7f224fc874"
OUT_ROOT="/path/to/artifacts"
```

### Compile and verify

```bash
python3 examples/04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/compile.py \
  --checkpoint "$CHECKPOINT" \
  --revision "$CHECKPOINT_REVISION" \
  --tokens 1,256,1024,4096 \
  --context-tokens 32768 \
  --output "$OUT_ROOT"
```

### Run

```bash
python3 -m flagmega serve "$OUT_ROOT/serve-bundle" \
  --checkpoint "$CHECKPOINT" \
  --models-dir "$OUT_ROOT/serve-models" \
  --name qwen4-amd-395
```

## Measurements

**Historical batch-1 decode throughput (no MTP, 3-run median)** — 81.67 tokens/s · Historical build 471fdba5 · decode 128 tokens (16-tok prompt) and 16K/32K TTFT

FlagTree revision `None`.

The README links the archived benchmark JSON and records its SHA-256 and rendering command.

The archived run used the four-bucket C++ HIP `serve-bundle` (`s1`, `s256`, `s1024`, `s4096`) with 19.035 GiB of shared leading weights, exact per-row QSA, and no MTP/DFlash. The bundle was compiled, verified, and run at FlagMega `471fdba5` on Linux ROCm 7.2.

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| AMD HIP EP v0.5.4 (Windows Day-0 blog reference) | 63.8 | N/A (different OS/runtime boundary) |

## Figures

![Comparison](assets/qwen4-35b-a3b-amd-ryzen-ai-max-395-int4-gs32/comparison.svg)
