# Qwen4-35B-A3B · Snapdragon X2 Elite Extreme (Hexagon v81) Q4_K_M

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/README.md)

| Field | Value |
| --- | --- |
| Checkpoint | `Qwen4-35B-A3B-Q4_K_M.gguf` |
| Task | llm-prefill-decode |
| Hardware | Snapdragon X2 Elite Extreme (Hexagon v81) (1 card) |
| Target | `hexagon-v81` |
| Precision | Q4_K_M · gguf |
| Backend | cpp-ftt |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
Set-ExecutionPolicy -Scope Process Bypass
cd D:\fm\FlagMega\examples\04-qwen4-35b-a3b\qualcomm-x2-elite-extreme-q4_k_m
.\setup.ps1 -Python C:\path\to\x64\python.exe
```

### Compile and verify

```bash
& $PY build.py --gguf $MODEL_GGUF --force
```

### Run

```bash
.\run.ps1 server
```

## Measurements

**Mean decode throughput (tg128)** — 28.46 tokens/s · Qwen4-35B-A3B Q4_K_M, tg128 (<= 2048 QSA budget)

FlagTree revision `N/A (native C++/FTT, FlagMega 520c7bc)`.

llama-bench -r 2 -t 12 -b 1024 -ub 1024 -fa 1 on AC power, excluding model load, within the 2,048-token QSA budget

| Baseline | tokens/s | Reported comparison |
| --- | --- | --- |
| llama.cpp Hexagon (18e1bd7, HTP0) | 20.48 | 1.39x |

## Figures

![Qwen4 x2ee prefill mixed](assets/qwen4-35b-a3b-qualcomm-x2-elite-extreme-q4_k_m/qwen4-x2ee-prefill-mixed.svg)

![Qwen4 x2ee decode](assets/qwen4-35b-a3b-qualcomm-x2-elite-extreme-q4_k_m/qwen4-x2ee-decode.svg)
