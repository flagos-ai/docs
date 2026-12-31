# Qwen3.5-4B · Qualcomm QCS9075 (Hexagon v73) Q4_K_M

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/07-qwen3.5-4b/qualcomm-qcs9075-q4_k_m/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen3.5-4B-Q4_K_M.gguf` |
| Task | llm-prefill-decode |
| Hardware | Qualcomm QCS9075 (Hexagon v73) (1 card) |
| Target | `hexagon-v73` |
| Precision | Q4_K_M · gguf |
| Backend | cpp-ftt |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
$FLAGMEGA/src/flagmega/runtime/device/hexagon_host/transport/build.sh ~/fm-transport
```

### Compile and verify

```bash
python $TUTORIAL/build.py --gguf Qwen3.5-4B-Q4_K_M.gguf --out ~/q35-4b-w4a16
```

### Run

```bash
python benchmark.py q35-4b-w4a16 --llama-json lp-w4a16.json --out w4a16.json
```

## Measurements

**Median decode latency** — 67.18 ms/token · W4A16 (Q4_K_M), 64 decode steps

FlagTree revision `N/A (native C++/FTT, FlagMega 3c73cb7)`.

one step = one token through the model plus the greedy token back on the host

| Baseline | ms/token | Reported comparison |
| --- | --- | --- |
| llama.cpp Hexagon (e8906e6, HTP0-2) | 99.58 | 1.48x |

## Figures

![Qwen3.5 qcs9075 decode](assets/qwen3.5-4b-qualcomm-qcs9075-q4_k_m/qwen3.5-qcs9075-decode.svg)
