# DreamWaQ · ESP32-P4 FP32

[Model catalog](index.md) · [Example README](https://github.com/flagos-ai/FlagMega/blob/main/examples/06-dreamwaq/esp32p4/README.md) · [Published artifact manifest](https://github.com/flagos-ai/FlagMega/blob/main/examples/06-dreamwaq/esp32p4/artifacts/published.json)

| Field | Value |
| --- | --- |
| Checkpoint | `Seeded DreamWaQ FP32 (seed 2023)` |
| Task | proprioceptive policy inference |
| Hardware | ESP32-P4 (1 card) |
| Target | `espressif-esp32p4` |
| Precision | FP32 · safetensors |
| Backend | cpp-ftt |

## Build from Source

Run these commands in the same shell after following the example README's prerequisites. Adjust checkout and checkpoint paths for your machine.

### Set up paths and prerequisites

```bash
export PYTHONPATH="$PWD/src"
py=/home/sunnycase/miniconda3/envs/flagtree/bin/python
example=examples/06-dreamwaq/esp32p4
final="$example/.local/reproduction-fpu"
```

### Compile and verify

```bash
"$py" "$example/compile.py" --output "$final"
"$py" -m flagmega artifact verify "$final"
```

### Run

```bash
"$py" "$example/benchmark/numerics.py" --artifact "$final"
"$py" "$example/benchmark/benchmark.py" --artifact "$final" --output "$final/runs.json"
```

## Measurements

**Median policy latency** — 9.8660 ms/step · g002 (candidate-322a97)

FlagTree revision `N/A (native C++/FTT)`.

101.36 Hz on the seeded DreamWaQ FP32 checkpoint, more than twice the 50 Hz policy target (20.0 ms/step). Five runs (ms/step) were [9.8367, 9.8660, 9.9315, 9.8813, 9.8518]. Against PyTorch 2.8.0+cu128, max_abs = 4.17e-7 and min_cos = 0.9999999999995106. The independent GPT verifier rerun was 9.8255 ms/step. The timing job recorded FlagMega HEAD 53d4183b47055db3b0b7b14de150d0a930785249.

Warm, batch-one DreamWaQ policy call on ESP32-P4, with in-memory FP32 input and output. Timing starts after the input buffers are populated and ends when the action buffer is ready. SSH, weight loading, warmup, and output serialization occur outside the timed region.

| Baseline | ms/step | Reported comparison |
| --- | --- | --- |
| ESP-DSP ANSI RV32IMAFC (sota_e2e-a654cd, espressif/esp-dsp@84c1e1ab) | 17.3718 | 176.1% |
| FlagMega scalar soft-float RV32IMAC FTT (baseline-1b5abc) | 148.6268 | 15.06× |

## Figures

![Comparison](assets/dreamwaq-espressif-esp32p4-fp32/comparison.svg)

![History](assets/dreamwaq-espressif-esp32p4-fp32/history.svg)

![Operator latency](assets/dreamwaq-espressif-esp32p4-fp32/operator-latency.svg)

![Graph trace](assets/dreamwaq-espressif-esp32p4-fp32/graph-trace.svg)

![Kernel dense_matmul_fpu](assets/dreamwaq-espressif-esp32p4-fp32/kernel-dense_matmul_fpu.svg)

![Kernel elu_fpu](assets/dreamwaq-espressif-esp32p4-fp32/kernel-elu_fpu.svg)

![Kernel swimlane dense_matmul_fpu](assets/dreamwaq-espressif-esp32p4-fp32/kernel-swimlane-dense_matmul_fpu.svg)

![Kernel swimlane elu_fpu](assets/dreamwaq-espressif-esp32p4-fp32/kernel-swimlane-elu_fpu.svg)
