# Qwen3.8 27B · R9700 / W7900 IQ4_XS

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/amd-rdna-iq4/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `qwen3.8-27b-IQ4_XS-pure.gguf` |
| Task | llm-decode |
| Hardware | R9700 / W7900 (1 card) |
| Target | `amd-gfx1201`, `amd-gfx1100` |
| Precision | IQ4_XS · GGUF |
| Backend | triton-tle |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
env FLAGTREE_BACKEND=amd FLAGTREE_TLE=1 python -m pip install /path/to/FlagTree
python -m pip install -e '.[gguf]'

export EXAMPLE="$PWD/examples/03-qwen3.8-27b/amd-rdna-iq4"
export LOCAL="$EXAMPLE/.local"
export CHECKPOINT="$LOCAL/checkpoint/qwen3.8-27b-IQ4_XS-pure.gguf"
export TRITON_CACHE_DIR="$LOCAL/triton-cache"
export ARCH=gfx1201   # gfx1100 on a W7900
# State that this GPU runs nothing else (see "Launch"); without it HIP's rejection stands.
export FLAGMEGA_RDNA_RESIDENT_LAUNCH=1
python -m pip install -r "$EXAMPLE/protocol/requirements.txt"
python "$EXAMPLE/protocol/download_checkpoint.py" --output "$LOCAL/checkpoint"
```

### Compile and verify

```bash
python "$EXAMPLE/compile.py" --checkpoint "$CHECKPOINT" --arch $ARCH --trial "$LOCAL/trials/$ARCH"
```

### Run

```bash
python "$EXAMPLE/run.py" --artifact "$LOCAL/trials/$ARCH/artifact" --steps 4
```

## Measurements

**Decode throughput** — 38.25 tok/s · Radeon AI PRO R9700 (gfx1201) · Synthetic32

FlagTree revision `ci/flagtree-ref.txt`.

- Measured with `benchmark.py --measurement host-token`: graph replay, GPU
  sampling and one token returned to the host per step, the same boundary as
  `llama_performance.py`.

| Baseline | tok/s | Reported comparison |
| --- | --- | --- |
| llama.cpp (HIP) | 34.03 | 1.12x |

## Figures

![Backend comparison](assets/qwen3.8-27b-amd-rdna-iq4/backend-comparison.svg)

![Graph trace](assets/qwen3.8-27b-amd-rdna-iq4/graph-trace.svg)

![Operator latency](assets/qwen3.8-27b-amd-rdna-iq4/operator-latency.svg)
