# Qwen4-35B-A3B · Ascend 910 Q4_0

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/ascend-910-q4_0/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen4-35B-A3B Q4_0 GGUF checkpoint` |
| Task | llm-decode |
| Hardware | Ascend 910 (1 card) |
| Target | `ascend-910` |
| Precision | Q4_0 · GGUF |
| Backend | triton |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Compile and verify

```bash
python examples/04-qwen4-35b-a3b/ascend-910-q4_0/compile.py \
  --checkpoint "$CHECKPOINT" --output "$ARTIFACT" --topology ascend-910c-24aic
```

### Run

```bash
flagmega artifact run "$ARTIFACT" --input "$INPUT" --device npu:0 --output "$OUTPUT"
```

## Measurements

The example README provides a runnable workflow.
