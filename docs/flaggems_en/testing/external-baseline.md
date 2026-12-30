# External NVIDIA Performance Baselines

Pass `--base-data` to compare candidate timings with an `ops-baseline` JSON file:

```bash
pytest benchmark/test_add.py --level core --record json \
  --base-data=/absolute/path/pytorch_baseline.json
```

The file must use the `ops-baseline` layout:

```json
{
  "neg": {
    "shapes": {
      "[64, 64]": {
        "torch.float32": {"latency_ms": 0.01}
      }
    }
  }
}
```

`T_us` is also accepted, converted to milliseconds when `latency_ms` is absent. Missing/unreadable or invalid JSON files produce a warning and disable external comparison.

## Matching

Operator names and dtype keys must match exactly, including leading underscores. For records with `config.inputs.args` and `config.inputs.kwargs`, the matcher checks nested input structure, scalar values/types, and recorded tensor shape, dtype, stride, and `requires_grad`.

The benchmark passes its chosen execution device to the matcher. A named `device` parameter recorded as `cuda` or `cuda:0` can match the chosen accelerator (for example `npu` or `mlu:2`).

Legacy records without input metadata are accepted only for a single direct tensor argument with no keywords, using its exact shape key and dtype. Multiple matching records are ambiguous and are not used. An unmatched record retains native behavior and records `base_miss_reason`.

## Results and hardware scaling

A match adds a `vs Base` column and `compared_speedup` to the benchmark JSON:

```
raw ratio = external NVIDIA latency / current Gems latency
compared_speedup = raw ratio / scaling factor
```

If `_scaling_factors.chips` provides a matching vendor/chip, the factor uses `bottle_neck_unit`: `mem` selects bandwidth, `cuda` selects vector compute, `tensor` selects Tensor Core compute. Missing/invalid factors leave the raw ratio unchanged.

`tools/run_tests.py` uses `compared_speedup` as the final per-case `speedup`, falling back to native speedup on each miss.

`--base-data` does not disable native execution and does not change correctness, preflight, reference-only, profiling, or timing input generation.
