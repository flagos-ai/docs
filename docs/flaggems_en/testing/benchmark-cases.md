# Benchmark Case API

`pytest --collect-only` lists Python test nodes, not the shape/dtype/parameter combinations generated inside a benchmark. The Case API separates lightweight workload planning from input construction: `get_case_iter(dtype)` describes cases without allocating tensors, and `build_inputs(case)` materializes only the workloads selected for execution.

## List, then replay

```bash
python -m pytest benchmark/test_softmax.py::test_softmax --level core --dtypes float32 --list-cases --output /tmp/softmax-cases.json
```

The output uses `flaggems.benchmark-case-list/v2`. Each case has `case_id`, `ordinal`, `dtype`, `shape` and `params`. Copy an exact `case_id` to replay it:

```bash
python -m pytest benchmark/test_softmax.py::test_softmax --level core --dtypes float32 --case-id 'benchmark/test_softmax.py::test_softmax::core::float32::0' --record json --output /tmp/softmax-replay.json
```

Repeat `--case-id` to select multiple workloads. Unknown IDs and requested-but-unexecuted IDs fail the session. Duplicate CLI IDs and combining `--list-cases` with `--case-id` are usage errors.

IDs are `pytest_nodeid::level::dtype::ordinal`, not content hashes. Keep the checkout, pytest root, shape file, dtype filters, level, case ordering, and environment-dependent shape filters fixed between listing and replay.

## Supported providers and legacy benchmarks

Common unary, binary, scalar-binary, unary-out, reduction, BLAS and TransformerEngine GLU benchmark families provide case descriptions. `GenericBenchmark` accepts a two-stage pair instead of `input_fn`:

```python
import pytest
import torch
from benchmark import base, consts

def case_fn(shape, dtype):
    yield consts.BenchmarkCasePlan(
        shape={"input": shape},
        params={"dim": -1},
        builder_args=(shape,),
    )

def build_inputs_fn(plan, dtype, device):
    x = base.generate_tensor_input(plan.builder_args[0], dtype, device)
    return x, plan.params["dim"]

@pytest.mark.softmax
def test_softmax_cases():
    bench = base.GenericBenchmark(
        op_name="softmax",
        torch_op=torch.nn.functional.softmax,
        case_fn=case_fn,
        build_inputs_fn=build_inputs_fn,
    )
    bench.run()
```

## Validation

```bash
PYTHONPATH=. python -m pytest --confcutdir=tests/core tests/core/test_benchmark_case_contract.py
```
