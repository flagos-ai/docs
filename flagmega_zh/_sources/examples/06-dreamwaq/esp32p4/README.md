# DreamWaQ FP32 on ESP32-P4

FlagMega's C++/FTT backend runs the batch-one DreamWaQ policy in **9.8660 ms/step
(101.36 Hz)** on one ESP32-P4-GY hart at 360 MHz. The verified final artifact
(`g002`, `candidate-322a97`) delivers **15.06×** the scalar FTT baseline's rate
and **176.1%** of the upstream ESP-DSP reference's rate. Its median rate is more
than twice the 50 Hz policy target (20.0 ms/step per call).

The `Seeded DreamWaQ FP32 (seed 2023)` checkpoint exercises the DreamWaQ policy topology. Five
45-element observations feed the CENet encoder and its 19-element velocity and
latent head. The actor combines that code with the current observation and
produces 12 joint actions. The graph has 236,352 multiply-accumulates and 237,471
FP32 parameters. The safetensors checkpoint uses seed 2023, Xavier-initialized
weights, and small biases for compiler validation.

![Verified end-to-end comparison between ESP-DSP and the final FlagMega artifact](./figures/comparison.svg)

![Verified optimization history from the scalar FTT baseline through g002](./figures/history.svg)

The comparison and history figures plot the recorded median latency in ms/step.

## 1. Environment and measurement boundary

| Item | Recorded configuration |
| --- | --- |
| Board | ESP32-P4-GY, NOMMU Linux `7.2.11`, one 360 MHz hart, 128 KiB L2 cache, 16 MiB PSRAM |
| Compiler and runtime | FlagMega `espressif-esp32p4` target, native C++/FTT backend, Espressif GCC `14.2.0`, Buildroot `2025.02.15` bFLT linker with `elf2flt` |
| Revisions | The S0 and S1 timing jobs recorded FlagMega HEAD `37fdb21e4cea420e737c11820380197d6b428d1d`. The S2 timing job recorded HEAD `53d4183b47055db3b0b7b14de150d0a930785249`. These are the harness HEADs. The artifact digests below identify the exact compiled variants. The published kernel changes are in `a805d86f5ce9a7b0fb6fe2d1467e4f43966b4c39`. |
| FP32 reference | Host PyTorch `2.8.0+cu128`, using the same checkpoint and eight seeded observation pairs |
| End-to-end boundary | Warm, batch-one DreamWaQ policy call on ESP32-P4, with in-memory FP32 input and output. Timing starts after the input buffers are populated and ends when the action buffer is ready. SSH, weight loading, warmup, and output serialization occur outside the timed region. |
| Timing statistic | Five runs with 50 warmup and 50 measured steps per run. The board records elapsed `CLOCK_MONOTONIC` time and `rdcycle` deltas. The reported value is the median of the five per-run mean latencies. |
| Numerical gate | All eight outputs must be finite and satisfy `max_abs <= 1e-4` and `min_cos >= 0.999999` against PyTorch FP32. The FlagMega harness verifies the executable and checks its packed weights against the checkpoint byte for byte before inference. |

The S0 ESP-DSP reference uses upstream `dsps_dotprod_f32_ansi` from
`espressif/esp-dsp@84c1e1abdc8cac1e72d788c7a21c4cb5817b04c4`, compiled with
`-O3` and the RV32IMAFC FPU ISA. It uses the same FP32 tensors and observation
pairs. The upstream ARP4 hardware-loop entry faulted on this NOMMU Linux build.
[ESP-DSP source at the pinned revision](https://github.com/espressif/esp-dsp/tree/84c1e1abdc8cac1e72d788c7a21c4cb5817b04c4)

## 2. End-to-end progression

All rows use the same end-to-end boundary. Runs are listed in recorded order.
The optimization state retains the unrounded samples.

| Stage | Verified measurement | Median (ms/step) | Rate (Hz) | Five runs (ms/step) | Max absolute error |
| --- | --- | ---: | ---: | --- | ---: |
| S0 scalar soft-float RV32IMAC FTT | `baseline-1b5abc` | 148.6268 | 6.73 | `[148.6453, 148.6268, 148.4947, 148.7978, 148.5080]` | `5.66e-7` |
| S0 ESP-DSP ANSI RV32IMAFC FPU | `sota_e2e-a654cd` | 17.3718 | 57.56 | `[17.3541, 17.4202, 17.2746, 17.5387, 17.3718]` | `6.41e-7` |
| S1 `g001` RV32IMAFC FPU | `candidate-038fa5` | 15.2228 | 65.69 | `[15.1629, 15.3155, 15.0526, 15.2228, 15.4652]` | `3.43e-7` |
| **S2 `g002` RV32IMAFC FPU** | **`candidate-322a97`** | **9.8660** | **101.36** | `[9.8367, 9.8660, 9.9315, 9.8813, 9.8518]` | `4.17e-7` |

The baseline recorded `min_cos > 0.999999`. The final candidate recorded
`min_cos = 0.9999999999995106`. Independent GPT verifier jobs reran S1
(`j1797701911-1204`, **15.1948 ms/step**) and S2
(`j1797704343-d465`, **9.8255 ms/step**) on the board. The recorded medians in
the table are the primary comparison.

| FlagMega measurement | Executable artifact SHA-256 |
| --- | --- |
| `baseline-1b5abc` | `1354987db3303826157f005e77b90869d846740e7cbce0961167f2737e322bf5` |
| `candidate-038fa5` | `811722055b2cf4eae45ae498271ff810341d5aefd1c99912f5ba7edf19ad23d3` |
| `candidate-322a97` | `79277f897c1074768e4cfcd58d69e1f5434a3781cc099f09c0fdd3981b10df7c` |

![Per-operator device latency on the final verified artifact](./figures/operator-latency.svg)

![Recorded full-policy execution timeline on the final verified artifact](./figures/graph-trace.svg)

## 3. Kernel optimization

### S1 `g001` · Hardware FPU GEMV

The scalar FTT baseline uses one accumulator per output row and the system
`expf` for ELU. S1 enables the RV32IMAFC FPU and uses a two-row GEMV tile with
four reduction elements unrolled (`NR=2, KU=4`). The kernel uses `fmadd.s` to
accumulate each output row. The resulting policy reaches **114.1% of the ESP-DSP
reference rate** and **9.76× the scalar baseline rate**.

### S2 `g002` · Inline ELU and software-pipelined GEMV

- **ELU.** The inline RV32IMAFC implementation uses Cody–Waite range reduction
  and a degree-6 minimax approximation for `expm1`. Across the four profiled
  ELU hotspots, latency falls from **4.70 ms/step** in S1 to **0.1305 ms/step**,
  a **36.0×** speedup on that operator boundary.
- **GEMV.** The four-row kernel unrolls eight reduction elements
  (`NR=4, KU=8`) and double-buffers the loads to overlap them with the
  `fmadd.s` sequence. Across the four profiled GEMV hotspots, it measures
  **9.2478 ms/step**, or **125.4%** of the rate of the ESP-DSP reference at
  **11.59 ms/step**. The GEMV change versus S1 is within the run's 2% noise
  band, as is the sweep comparison between the two four-row unroll settings.
- **PIE prefetch.** The best 128-bit PIE prefetch variant recorded a
  **−4.83%** performance result against the fastest FPU-only variant in the
  four-hotspot FP32 GEMV sweep (`j1797703364-c0e7`). The final build uses the
  FPU-only ISA.

The kernel figures summarize separate profiling measurements. The GEMV boundary
sums `act_fc2.matmul`, `act_fc3.matmul`, `act_fc1.matmul`, and `enc_fc1.matmul`
device spans per warm policy step. The ELU boundary sums `act_fc1.elu`,
`act_fc2.elu`, `enc_fc1.elu`, and `act_fc3.elu`.

![Verified four-hotspot GEMV comparison with ESP-DSP](./figures/kernel-dense_matmul_fpu.svg)

![Verified four-hotspot ELU latency](./figures/kernel-elu_fpu.svg)

![Recorded GEMV kernel swimlane](./figures/kernel-swimlane-dense_matmul_fpu.svg)

![Recorded ELU kernel swimlane](./figures/kernel-swimlane-elu_fpu.svg)

## 4. Reproduction

The host needs PyTorch, safetensors, Espressif's C++20 compiler, and the
Buildroot Linux compiler with `elf2flt`. Set `ESP32P4_CXX` and `ESP32P4_CC`
to the compiler executables if needed. The benchmark harness uses batch-mode
SSH and a temporary bFLT on the board. Use `ESP32P4_HOST` and
`ESP32P4_KNOWN_HOSTS` to select the board.

Run from the repository root. The build uses the target's default FPU ISA
(`rv32imafc_zicsr_zifencei`) for the final configuration.

```sh
export PYTHONPATH="$PWD/src"
py=/home/sunnycase/miniconda3/envs/flagtree/bin/python
example=examples/06-dreamwaq/esp32p4
final="$example/.local/reproduction-fpu"

"$py" "$example/compile.py" --output "$final"
"$py" -m flagmega artifact verify "$final"

"$py" "$example/benchmark/numerics.py" --artifact "$final"
"$py" "$example/benchmark/benchmark.py" --artifact "$final" --output "$final/runs.json"
```

For the S0 scalar soft-float baseline, pass `--isa rv32imac_zicsr_zifencei`
to `compile.py` and use a separate output directory throughout. For the
ESP-DSP reference, run `"$py" "$example/benchmark/benchmark_sota.py" --per-op`.

## Published files

- [Artifact manifest](./artifacts/published.json) pins the final executable's
  digest and the hashes of the exported IR, bufferized TIR, and generated C++.
- [Model catalog entry](./model.json) records the final benchmark and lists the
  published figures.
- [Board timing harness](./benchmark/benchmark.py),
  [numerical gate](./benchmark/numerics.py), and
  [profile capture](./benchmark/profile_capture.py) provide the on-board workflow.
- [Figures](./figures/) were generated from the recorded optimization state and
  refreshed by `flagmega opt report`.
