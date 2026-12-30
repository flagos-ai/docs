# Reference as Candidate

`--ref-as-candidate` runs an explicitly declared reference on the candidate side of correctness tests and standard benchmarks. It defaults to false.

## Correctness

Tests remain ordinary pytest functions. Select the candidate explicitly:

```python
from flag_gems.testing.reference import get_candidate

def test_example():
    candidate = get_candidate("example", reference=explicit_reference)
    expected_inputs, candidate_inputs = build_independent_inputs()
    expected = explicit_reference(*expected_inputs)
    actual = candidate(*candidate_inputs)
    original_comparison(actual, expected)
```

Normal mode resolves the current public `flag_gems` export, including overrides. Reference mode uses the supplied callable without looking up the real candidate.

`negative` is the initial migrated test:

```sh
pytest tests/test_negative.py -m negative --ref-as-candidate
pytest tests/test_negative.py -m negative --ref-as-candidate --ref cpu
```

Selected tests must declare a callable reference and invoke it on the candidate side. Missing declarations or caught contract errors cannot be hidden by skip/xfail; an all-skip run fails.

## Benchmark

Standard benchmarks use their declared `torch_op` as the candidate outside Gems dispatch. The existing inputs, timer and metrics are retained. Each candidate timing must invoke that callable; records identify `candidate_source: reference`.

```sh
pytest benchmark/test_add.py -m add --level core --ref-as-candidate
```

The mode is incompatible with override, reference-only, preflight, profiling, case listing/query, marker collection, collection-only and parallel execution.
