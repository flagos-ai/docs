# Design

FlagRAND separates a stable public facade from shared kernels, per-vendor
adapters and benchmark matrices. The layout follows the FlagGems convention:
operators under `ops`, shared implementation under `rng` and `fused`, backend
selection and vendor overrides under `runtime/backend`, and reproducible entry
points under `scripts`.

## Repository layout

```text
FlagRAND/
├── src/flagrand/
│   ├── __init__.py              # curand re-export, generator classes, __version__
│   ├── curand.py                # cuRAND-shaped host API entry points
│   ├── _curand_handle.py        # CurandGenerator, RNG type constants, seed/offset validation
│   ├── ops/philox.py            # canonical operator facade (raw32 … lognormal_f64)
│   ├── rng/                     # generator engines, kernels and math
│   ├── fused/                   # fused generation/transform, Poisson paths
│   ├── runtime/                 # backend discovery, dispatch, launchers
│   ├── nvidia/philox.py         # NVIDIA contract adapter
│   ├── corex/philox.py          # Iluvatar CoreX adapter
│   ├── metax/                   # MetaX adapter: philox, transforms, launcher, memory
│   └── ascend/huawei910c.py     # Ascend 910C adapter
├── conf/operators.yaml          # operator registry and required test coverage
├── conf/backends.yaml           # per-backend Python/Triton/torch pins used by setup.sh
├── benchmark/                   # per-vendor native comparison matrices
├── tests/accuracy               # contract, deterministic and statistical tests
├── scripts/                     # platform, delivery and CI entry points
├── docker/                      # Ascend 910C and MetaX containers
├── cpp/                         # optional C++ wrapper (CMake build)
└── docs/                        # installation, usage and contribution guides
```

## The operator facade

`src/flagrand/ops/philox.py` is the canonical location of the seven distribution
operators. It does not implement kernels; it binds the stable names to the host
API functions and adds the short operator names used by the registry:

| Facade name | Host API function |
| --- | --- |
| `raw32` | `generate` |
| `uniform_f32` | `generate_uniform` |
| `uniform_f64` | `generate_uniform_double` |
| `normal_f32` | `generate_normal` |
| `normal_f64` | `generate_normal_double` |
| `lognormal_f32` | `generate_lognormal` |
| `lognormal_f64` | `generate_lognormal_double` |

`flagrand.curand` holds the dispatch layer. Philox calls go through the Philox
host API module; every other generator delegates to the engine carried by the
generator handle, so a new family only has to implement the engine methods.
Poisson follows the same split, with vendor host dispatch for the backends that
ship a specialized sampler.

## Shared implementation

| Package | Responsibility |
| --- | --- |
| `rng/` | Generator engines (`philox.py`, `xorwow.py`, `mrg32k3a.py`, `mtgp32.py`), their state, `_xorwow/` kernels and math profiles, the `_mtgp32_*` state/tables/transform modules, and the per-vendor variants used by Ascend, Hygon, Iluvatar and PPU |
| `fused/` | Fused generation plus distribution transform, `fused/poisson.py` and the `_internal` Poisson and transform kernels shared by the backends |
| `runtime/` | `backend/` discovery and dispatch, `compiled_launcher.py` and `ascend_launcher.py` for cached binary launch, `ppu_compiler.py` for the PPU namespace normalization, `libtuner.py`, `specialization.py`, and `csrc/` tensor-copy helpers |

Shared code stays portable across chips; anything that depends on a vendor
compiler, a vendor math library or a vendor binary format lives in a vendor
directory instead.

## Backend organization

Vendor selection follows the FlagGems backend structure:

```text
src/flagrand/runtime/backend/
├── __init__.py          # get_vendor_info(), current_vendor(), SpecOpRegistrar
├── device_finder.py     # vendor discovery
├── backend_utils.py     # vendor descriptors
└── _<vendor>/ops.py     # discovery, operator overrides and hardware specialization
```

`device_finder.py` identifies the vendor from the runtime, and
`activate_backend()` loads the descriptor and the ops module for it. A backend
registers overrides through `SpecOpRegistrar`; the public API and the generic
Philox and transform paths do not need to know which vendor answered the call.

## Vendor adapter isolation

The MetaX adapter is the clearest example of the intended boundary, and the same
pattern applies to the other vendors:

1. The seven host APIs are routed in `runtime/backend/_metax/ops.py` and never
   enter the NVIDIA-specific dispatcher.
2. Raw, float32 and float64 Philox kernels live in `src/flagrand/metax/philox.py`
   and do not import the shared `rng/philox.py`, the direct kernels or an NVIDIA
   kernel.
3. `src/flagrand/metax/transforms.py` pins the uniform and Box–Muller transforms
   verified on C550, with portable math for float32 normal and log-normal.
4. `src/flagrand/metax/launcher.py` caches the `CompiledKernel` after the first
   JIT compile and reuses it through the MACA Triton binder specialization key.
5. Counter handling, seed and offset advance, bulk/split and replay semantics stay
   identical to the shared contract.

Hygon shows the same split from the other direction: its new implementation lives
in `_hygon/ops.py`, the HIP library is only a benchmark baseline, and the backend
is selected by HIP `gfx936`, the `hcu` target, the `hy-smi` query or an explicit
`FLAGRAND_VENDOR=hygon`.

## Operator registry

`conf/operators.yaml` is the contract between implementation and tests. Every
public API is registered with its entry point under `flagrand.ops.philox`, labels,
kind, dtypes, an accuracy test, per-platform accuracy tests, a performance test
and a stage:

```{code-block} yaml
ops:
  - id: raw32
    description: Counter-based Philox4x32-10 raw 32-bit output.
    for:
      - flagrand.ops.philox.raw32
    dtypes: [int32]
    accuracy_test: tests/accuracy/test_philox_cuda.py
    performance_test: benchmark/test_random_perf.py
    stages:
      - stable: '0.1'
```

The excerpt omits `labels`, `kind` and `platform_accuracy_tests`, which the real
entry carries.

`tools/validate_operator_registry.py` checks that the registry matches the public
API inventory — the seven Philox operators, the 21 family distribution operators
and the four Poisson operators — that IDs are unique, and that the referenced test
files and pytest markers exist. New families are registered at stage
`alpha: '0.2'` so that the stable set keeps its default coverage.

## Benchmarks and result schema

`benchmark/` holds one matrix per vendor and a shared runner:

| Directory | Platform |
| --- | --- |
| `benchmark/nvidia_matrix/` | NVIDIA H20 against native cuRAND |
| `benchmark/corex_matrix/` | Iluvatar BI-V150 against the CoreX host RNG |
| `benchmark/ppu_matrix/` | PPU-ZW810E against `libacrand.so` |
| `benchmark/muxi_matrix/` | MetaX C550 against mcRAND |
| `benchmark/hygon_matrix/` | Hygon BW1000 against hipRAND |
| `benchmark/ascend_910c/` | Ascend 910C against CANN |
| `benchmark/rng_delivery/` | Four-generator and Poisson delivery matrices |

Each run keeps `manifest.json`, `records.jsonl`, `records.csv` and per-run
summaries next to the timing samples. The unified runner aggregates them into the
same `summary.json` schema on every chip, with `timestamp`, `total_duration`,
`env`, `result` and `profile` at the root and `customized`, `accuracy` and
`performance` per delivery entry.

## Tests, scripts and containers

- `tests/accuracy` holds contract, deterministic and statistical tests, selected
  by the pytest markers declared in `pyproject.toml`.
- `scripts/ci/run_backend_ci.sh <backend>` is the single hardware entry point;
  `scripts/ci/backend_env.sh <backend>` sets up the vendor environment and
  `scripts/delivery/` keeps the offline delivery wrappers.
- `scripts/check_quality.sh` runs the static checks used before a commit.
- `docker/ascend910c/` and `docker/metax/` provide the two container recipes the
  repository maintains, and `cpp/` holds the optional C++ wrapper, which is built
  with CMake and covered by its own workflow.
