# Development

FlagRAND follows the FlagGems contribution model: a public entry point, vendor
discovery and per-vendor overrides, with correctness and performance evidence
kept in the same repository as the kernels.

## Backend directories

```text
src/flagrand/
├── ops/                         # stable distribution API
├── rng/                         # shared Philox and the other generator families
├── fused/_internal/             # shared fused generation and transforms
└── runtime/backend/
    ├── device_finder.py         # vendor discovery
    ├── backend_utils.py         # vendor descriptors
    └── _<vendor>/               # registration, operator overrides, specialization
```

New Hygon work stays in `_hygon/ops.py`, and the native library is used only by
`benchmark/hygon_matrix/` as a baseline. The other backends keep their
`corex/`, `metax/`, `nvidia/` and `ascend/` kernel modules and are called from
the matching `runtime/backend/_<vendor>/ops.py`. A new vendor specialization
follows the same directory shape, and shared code stays reusable across chips.

## Operator registration

Every public API must be registered in `conf/operators.yaml` with a pointer to its
stable interface under `flagrand.ops.philox`, its correctness test and its
performance test. `tools/validate_operator_registry.py` checks that the registry
matches the full 32-API inventory (the seven Philox entries plus the 21
family distribution entries and the 4 Poisson entries), that IDs are unique, and
that the test files and their pytest markers exist:

```{code-block} shell
python tools/validate_operator_registry.py
```

Registering an operator without a test, or adding a test marker that the registry
does not reference, fails that check.

## Correctness criteria

Random operators are not validated by elementwise alignment with a CPU float
implementation. The suite is layered:

- a Philox raw32 golden vector;
- bulk versus split calls and offset-stream continuity;
- seed replay;
- output range and finiteness;
- uniform moments;
- normal and log-normal mean and variance, including distribution tails.

Vendor FP64 behaviour is validated against that baseline's real contract. A
storage dtype is not the same claim as the number of random effective bits, and
tests are written to keep the two apart.

```{code-block} shell
pytest -q tests/accuracy
```

## Performance criteria

Every formal number in `benchmark` is end-to-end. Each case warms up, then repeats
and takes the median; the timing interval synchronizes the device before and after
the operation, and enqueue, device and total metrics are stored separately.

Acceptance uses `baseline total_ms_median / FlagRAND total_ms_median` per shape,
aggregated inside a single API. There is no cross-API average, no upper bound on a
speedup, and no removal of slow points.

## CI layering

| Workflow | Purpose |
| --- | --- |
| `.github/workflows/linter.yml` | code style |
| `.github/workflows/build-check.yml` | build and inspect the wheel and sdist |
| `.github/workflows/unittest.yaml` | pick a hardware backend from `.github/backends.json` and call the reusable `.github/workflows/backend-test.yaml` |
| `.github/workflows/weekly.yaml` | weekly backend matrices |
| `.github/workflows/cpp-wrapper-test.yaml` | C++ wrapper tests |
| `.github/workflows/command.yaml` | pull-request commands |
| `.github/workflows/triage.yaml` | triage automation |

Five self-hosted runner labels serve the hardware jobs: `nvidia-h20`, `iluvatar`,
`thead`, `cann9` and `hygon`, mapped to the `nvidia`, `iluvatar`, `thead`,
`ascend-cann900` and `hygon` backends in `.github/backends.json`. Hygon uses the
same unified runner with DTK hipRAND as its native baseline, and offline delivery
does not depend on the Actions label. MetaX uses the canonical backend name
`metax`, accepts `muxi` and `maca` as aliases, and currently runs manually inside
its container because no C550 runner label is registered.

`scripts/ci/run_backend_ci.sh <backend>` is the single hardware entry point. It
records the environment, checks the registry, runs the runner self-test, executes
the correctness and performance matrices and writes the delivery `summary.json`.

A formal acceptance run looks like this:

```{code-block} shell
./setup.sh thead
source scripts/ci/backend_env.sh thead
FLAGRAND_RUN_ID="ppu_$(date +%Y%m%d_%H%M%S)" \
FLAGRAND_PERF_PROFILE=acceptance \
bash scripts/ci/run_backend_ci.sh thead
```

Backends and result directories map as follows:

| Backend | Result directory |
| --- | --- |
| `nvidia` | `nvidia_results/ci_<RUN_ID>/summary.json` |
| `hygon` | `hygon_results/ci_<RUN_ID>/summary.json` |
| `metax` | `muxi_results/ci_<RUN_ID>/summary.json` |
| `iluvatar` | `corex_results/ci_<RUN_ID>/summary.json` |
| `thead` | `ppu_results/ci_<RUN_ID>/summary.json` |
| `ascend-cann900` | `ascend_910c_results/ci_<RUN_ID>/summary.json` |

## Before you commit

```{code-block} shell
python tools/validate_operator_registry.py
pre-commit run --all-files
pytest -q tests/accuracy
```

The same checks are available as one static entry point:

```{code-block} shell
bash scripts/check_quality.sh
```

The development install used for these checks is
`python -m pip install -e ".[dev]"`; see [Install FlagRAND](../getting_started/install.md).
