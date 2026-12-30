# Testing with Dynamic Operator Override

The `flag_gems.dynamic_registry` and `flag_gems.cli_override` modules let a test process swap out the implementation bound to a `flag_gems.<op_name>` attribute at runtime, without touching operator source code.

## 1. Overriding an operator from Python

```python
import torch
import flag_gems
from flag_gems.dynamic_registry import DynamicOpOverride

def my_softmax(input, dim=-1, dtype=None):
    return torch.softmax(input, dim=dim, dtype=dtype)

with DynamicOpOverride() as registry:
    registry.override("softmax", my_softmax)
    x = torch.randn(10, 10, device=flag_gems.device)
    result = flag_gems.softmax(x)  # uses my_softmax
# original flag_gems.softmax is restored here
```

Without the context manager, call `restore()` or `restore_all()` explicitly.

## 2. Loading an implementation from a standalone file

```python
registry.override_from_file(
    op_name="softmax",
    filepath="./candidates/softmax_v2.py",
    func_name="my_softmax",  # defaults to op_name when omitted
)
```

Multiple operators in one call:

```python
registry.override_batch_from_files({
    "softmax": ("./candidates/softmax_v2.py", "my_softmax"),
    "rms_norm": "./candidates/rms_norm_v2.py",
})
```

## 3. Driving overrides from the command line

```shell
pytest tests/test_softmax.py \
    --override softmax:./candidates/softmax_v2.py:my_softmax
```

For a larger set of overrides, use a YAML config file:

```yaml
overrides:
  softmax:
    file: ./candidates/softmax_v2.py
    function: my_softmax
  rms_norm: ./candidates/rms_norm_v2.py
  layer_norm: ./candidates/layer_norm_v2.py:my_layer_norm
```

```shell
pytest tests/test_softmax.py --override-config ./overrides.yaml
```

`--override` and `--override-config` can be combined; `--override` entries take precedence.

## 4. Integrating with `pytest`

The `--override` and `--override-config` options are already integrated into `tests/conftest.py` and `benchmark/conftest.py`. No test code changes are needed:

```shell
pytest tests/test_softmax.py --override softmax:./candidates/softmax_v2.py:my_softmax
pytest benchmark/test_reduction_perf.py --override sum:./candidates/sum_v2.py:my_sum --level core -s
```

## 5. Unused overrides fail the test run

`override_from_file` wraps the loaded candidate with a call tracker. If `restore()` or `restore_all()` runs and finds a tracked override was never invoked, it raises `AssertionError` — a misspelled operator name or unreachable candidate becomes a hard test failure rather than a silently useless run.

## 6. Concurrent testing of multiple implementations

Each `DynamicOpOverride` only mutates attributes within its own process, so independent pytest invocations can test different implementations concurrently:

```shell
pytest tests/test_softmax.py --override softmax:./variant_a.py &
pytest tests/test_softmax.py --override softmax:./variant_b.py &
pytest tests/test_softmax.py &   # baseline, no override
wait
```

> [!WARNING]
> Within a *single* process, overrides from different `DynamicOpOverride` instances are not isolated from each other. Prefer one registry per process/test session, scoped with the `with` statement.

## Candidate-only profiling

`--profile-only --case-id <id>` replays exactly one case from `--list-cases`. FlagGems constructs the inputs, runs `--profile-warmup` calls, then runs `--profile-iterations` calls inside an optional external capture context:

```python
from contextlib import contextmanager
import pytest

class CapturePlugin:
    @pytest.hookimpl
    @contextmanager
    def pytest_flaggems_profile_scope(self, backend, case_id):
        start_capture()
        try:
            yield
        finally:
            stop_capture()

pytest.main(pytest_args, plugins=[CapturePlugin()])
```

## Candidate-only preflight

`--preflight-only` invokes the selected candidate once per case and synchronizes the device — it does not run the correctness reference, benchmark warmup/timing, or speedup calculations:

```bash
python -m pytest -q benchmark/test_addmm_.py --level core \
  --preflight-only --override addmm_:/path/candidate.py:run \
  --record json --output /tmp/preflight.json
```
