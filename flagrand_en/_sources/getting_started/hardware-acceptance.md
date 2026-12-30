# Hardware Acceptance

Hardware acceptance is the formal entry point for a new chip or a new SDK. It
covers clone, install, device validation, the correctness and performance
matrices, and the check that decides whether a delivery passed. The procedure is
the same on every backend; only the backend name and the vendor environment
change.

## Before you start

- The node already has the vendor driver and runtime installed.
- The device-visibility mask from the node agent is passed to every test
  subprocess. Logical GPU0 in the logs is the first card of the assigned mask and
  must not be rewritten to physical card 0.
- A networked clone uses `main` by default. `FLAGRAND_REF` selects an existing
  branch or tag, and `git rev-parse HEAD` records what was actually tested.
- Each round uses its own result directory. Keep the source revision and the raw
  failure records with it.

## Clone, install and validate

```{code-block} shell
git clone --branch "${FLAGRAND_REF:-main}" --single-branch \
  git@github.com:flagos-ai/FlagRAND.git FlagRAND
cd FlagRAND
git rev-parse HEAD
```

Install with the vendor extra or through `setup.sh`, then load the environment
and check the device. The backend name selects both scripts:

| Backend | Environment setup | Device check | Result directory |
| --- | --- | --- | --- |
| `nvidia` | `./setup.sh nvidia` | `bash tools/gpu_check_nvidia.sh` | `nvidia_results/ci_<RUN_ID>/summary.json` |
| `iluvatar` | `./setup.sh iluvatar` | `bash tools/gpu_check_iluvatar.sh` | `corex_results/ci_<RUN_ID>/summary.json` |
| `thead` | `./setup.sh thead` | `bash tools/gpu_check_thead.sh` | `ppu_results/ci_<RUN_ID>/summary.json` |
| `ascend-cann900` | `./setup.sh ascend-cann900` | `bash tools/gpu_check_ascend.sh` | `ascend_910c_results/ci_<RUN_ID>/summary.json` |
| `metax` | `docker/metax/build.sh`, then `docker/metax/run.sh` | `bash tools/gpu_check_metax.sh` | `muxi_results/ci_<RUN_ID>/summary.json` |
| `hygon` | `./setup.sh hygon` | `bash tools/gpu_check_hygon.sh` | `hygon_results/ci_<RUN_ID>/summary.json` |

Every round also sources `scripts/ci/backend_env.sh <backend>` before running
anything. Installation details are in [Install FlagRAND](install.md).

## Run the acceptance matrix

`FLAGRAND_PERF_PROFILE=acceptance` selects the full profile: environment
recording, the registry check, the unified runner self-test, the correctness
matrix, the performance matrix and result aggregation.

```{code-block} shell
export FLAGRAND_RUN_ID="h20_$(date +%Y%m%d_%H%M%S)"
FLAGRAND_PERF_PROFILE=acceptance \
  bash scripts/ci/run_backend_ci.sh nvidia
export SUMMARY="$PWD/nvidia_results/ci_${FLAGRAND_RUN_ID}/summary.json"
```

Replace `nvidia` with the target backend. Hygon exposes the same runner through
`scripts/delivery/run_hygon.sh`, and MetaX runs it with `PYTHON_BIN=python3`
because the MACA image supplies the interpreter.

The acceptance root holds the unified `summary.json`. Each API keeps its raw
benchmark directory under `performance_raw/`, containing `manifest.json`,
`records.jsonl`, `records.csv`, `summary.json` and `summary.md`. The `summary.md`
next to each matrix is for human reading only; the acceptance decision uses the
machine-readable files.

```{note}
Ascend 910C takes one process per API for the formal result, so that process
lifetime, runtime state and device execution order cannot leak between APIs.
Do not substitute a single-process seven-API matrix for the formal run.
```

## Check `summary.json`

```{code-block} shell
PYTHON_BIN="${PYTHON_BIN:-$PWD/.venv/bin/python}"
"$PYTHON_BIN" tools/check_acceptance.py "$SUMMARY" \
  --output "$(dirname "$SUMMARY")/acceptance_check.json"
```

The checker verifies the root fields `timestamp`, `total_duration`, `env` and
`result`, the delivery names in their fixed order — the five base entries
`PHILOX4_32_10`, `RAW_BITS`, `UNIFORM`, `NORMAL`, `LOGNORMAL`, plus `XORWOW`,
`MRG32K3A`, `MTGP32` and `POISSON` when `FLAGRAND_STAGES=all` runs the full
32-API set — and the correctness counts. It then
recomputes `total_ms_median` ratios from each API's native and FlagRAND
`records.jsonl`, using the backend's configured shape list, and compares them
with the per-shape values and means in `summary.json`.

A passing round ends with:

```text
SUMMARY_JSON_CHECK=PASS
```

Missing or unsupported APIs, a non-zero correctness failure count, raw records
that disagree with the summary, or an API mean below target produce a specific
reason and `SUMMARY_JSON_CHECK=FAIL`. Keep the original summary; never adjust the
statistics to satisfy the check.

An acceptance round passes when the entry point finishes normally, produces
`summary.json` with the right delivery names and schema, reports zero accuracy
failures for every delivery entry, and gives every API an arithmetic mean of
`native total_ms_median / FlagRAND total_ms_median` of at least `0.95x` across all
configured shapes for that API. There is no cross-API mean, no upper bound, and
no deletion of slow points. A missing API, a missing shape or a native library
that cannot run must be reported as such, not counted as a passing seven-API
result.

## Validated platforms

The table summarizes what each platform's documents report; the full matrices,
per-shape records and diagnostic notes stay in the repository file linked in the
last column.

| Platform | Backend | SDK / runtime | Generators covered | Comparison baseline | Verdict |
| --- | --- | --- | --- | --- | --- |
| NVIDIA H20 | `nvidia` | node CUDA, Hopper/GH100 with compute capability `9.0` | seven Philox APIs | native cuRAND | Standard CUDA backend and the first formally validated hardware; the seven-API matrix is 300 API/shape points (44 raw/uniform and 42 normal/log-normal shapes per API), aggregated per API |
| Iluvatar BI-V150 | `iluvatar` | CoreX 4.4.0, torch `2.7.1+corex.4.4.0`, Triton `3.1.0+corex.4.4.0` | seven Philox APIs implemented, four comparable against the native library | CoreX host RNG, `libcurand.so` version `10102` | Partial: deduplicated accuracy run reported 106 passed, 0 failed; `uniform_f64` has no native comparison because all three native double entry points returned `DOUBLE_PRECISION_REQUIRED` (106), and `normal_f64`/`lognormal_f64` are not in the implemented matrix |
| PPU-ZW810E | `thead` | PPU SDK 2.0.0, FlagTree `0.6.0+ppu3.6`, torch `2.9.0+ppu2.0.0.oe`, Triton `3.5.0+ppu2.0.0.oe` | seven Philox APIs, plus the four-generator and Poisson paths | `ppu_acrand` (`libacrand.so`) | Implemented; the eight ACRAND MTGP32 APIs return `Unimplemented API`, so that family has no native speedup, and eight skipped FP64 exact-construction cases are recorded as a platform capability difference rather than a failure |
| Huawei Ascend 910C | `ascend-cann900` | CANN 9.0.0, Python 3.11, torch `2.10.0+cpu`, `torch-npu 2.10.0`, Triton `3.5.0`, `triton_ascend 3.2.1` | seven Philox APIs | CANN random operators (ACLNN) | Implemented; the three FP64 APIs are compatibility paths built to match the CANN baseline, not independent implementations, and the formal run is per-API |
| MetaX C550 | `metax` | MACA AI 3.7.0.107, torch `2.8.0+metax3.7.0.7`; Triton `3.1.0` in the Philox round and `3.6.0` with FlagTree `0.7.0.post2+metax3.6` in the four-generator round | seven Philox APIs on the pre-main branch, four generators plus Poisson in the newer delivery | mcRAND, `libmcrand.so` version `100000` | A 216-record matrix passed on the pre-main branch (7/7 APIs at target); the main integration must be re-measured on C550 before its ratios are quoted; the newer delivery covers 32 APIs and 1,888 paired points with 32/32 at a shape geometric mean of 0.95 or better |
| Hygon BW1000 | `hygon` | DTK 26.10, HIP `7.2.26365`, torch `2.13.0+dtk2610.2610261432.gefb4e1`, Python `3.12.13`, Triton `3.6.0` / FlagTree `0.7.1a1+hcu3.6`, target `hip / gfx936 / warp_size=64`; DTK 26.04 (HIP `6.3.26113`, torch `2.10.0`) remains supported | seven Philox APIs | hipRAND, `libhiprand.so` version `400200` on DTK 26.10 and `300200` on DTK 26.04 | 300 API/shape pairs and 600 implementation/baseline records passed with zero failures; after the baseline optimization all seven API means reached `0.95x` or better |

Full per-chip documents:

- [Hardware acceptance procedure](https://github.com/flagos-ai/FlagRAND/blob/main/docs/getting-started/hardware-acceptance.md)
- [NVIDIA H20](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/nvidia-h20.md)
- [Iluvatar BI-V150](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/bi-v150.md)
- [PPU-ZW810E](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ppu.md)
- [Ascend 910C](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ascend-910c.md)
- [MetaX C550 runtime guide](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/muxi.md)
  and [C550 acceptance record](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-acceptance-20261021.md)
- [Hygon BW1000](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/hygon.md)

```{warning}
A passing delivery means the tests and the benchmark completed correctly. It does
not mean every shape beats the native library. Keep the per-shape records, and
report results with the source revision, SDK version and shape configuration that
produced them.
```
