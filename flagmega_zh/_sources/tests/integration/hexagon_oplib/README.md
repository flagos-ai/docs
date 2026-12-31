# Hexagon v73 ggml Operator Test Harness (`oplib`)

`build_oplib.py`, `oplib_libm.cpp`, and `oplib_cases/` compile a multi-program Hexagon v73 operator
library (`libflagmega_oplib.so`) and manifest (`oplib.txt`) covering the contiguous, non-broadcast
`llama.cpp` `test-backend-ops` cases for `RMS_NORM`, `UNARY_SILU`, `ADD`, `MUL`, `GET_ROWS`,
`SOFT_MAX`, and `MUL_MAT` (`Q4_K` / `Q8_0`).

## Prerequisites

- Hexagon SDK 6.5.0.0 and Hexagon Tools 19.0.02 (`HEXAGON_SDK_ROOT`, `HEXAGON_TOOLS_ROOT`).
- FlagMega installed (or `PYTHONPATH=src`) on the host.
- A Qualcomm QCS9075 (Hexagon v73) board with `ggml-flagos` built with the `hexagon` provider and
  `llama.cpp`'s `test-backend-ops`.

## Build the operator library (host)

```sh
export HEXAGON_SDK_ROOT=/path/to/Hexagon_SDK/6.5.0.0
export HEXAGON_TOOLS_ROOT=/path/to/HEXAGON_Tools/19.0.02/Tools
export PYTHONPATH=$PWD/src

# Build all supported operator cases into /tmp/hexagon-oplib:
python tests/integration/hexagon_oplib/build_oplib.py /tmp/hexagon-oplib --jobs 8

# Or filter to a subset of test-backend-ops cases:
python tests/integration/hexagon_oplib/build_oplib.py /tmp/hexagon-oplib --only 'RMS_NORM|MUL_MAT'
```

Outputs in `/tmp/hexagon-oplib/`:

- `libflagmega_oplib.so` — linked multi-program DSP library (built with
  `FTT_HEXAGON_OPLIB_STAGE_WEIGHTS` and the `oplib_libm.cpp` `expf` shim).
- `oplib.txt` — program/argument manifest consumed by the `ggml-flagos` Hexagon op-library runner.
- `refused.txt` — unsupported cases with explicit reasons.
- `p*/` — per-case FlagMega artifacts (`generated_kernels.cpp`, `assets/rdata.bin`).

Copy `/tmp/hexagon-oplib` to the QCS9075 board and point the `ggml-flagos` Hexagon provider's
op-library test runner at `oplib.txt` and `libflagmega_oplib.so` before running `test-backend-ops`.
