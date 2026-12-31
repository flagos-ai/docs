# Qwen3 1.7B · RDNA3 / RDNA4 BF16

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/02-qwen3-1.7b/amd-rdna-bf16/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen3 1.7B BF16 safetensors checkpoint` |
| Task | llm-decode |
| Hardware | RDNA3 / RDNA4 (1 card) |
| Target | `amd-gfx1100`, `amd-gfx1201` |
| Precision | BF16 · safetensors |
| Backend | triton |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Run

```bash
python examples/02-qwen3-1.7b/amd-rdna-bf16/run.py \
    --checkpoint /path/to/Qwen3-1.7B --arch gfx1100 \
    --work-dir "$(mktemp -d)"
```

## Measurements

The example README provides a runnable workflow.
