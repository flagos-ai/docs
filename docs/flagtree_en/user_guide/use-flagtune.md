# Use FlagTune

FlagTune is FlagTree's model-guided autotuner. This page covers how to enable and configure it. For what FlagTune does and which operators it optimizes, see [Compiler optimizations and FlagTune](../FlagTree_overview/compilation_architecture/compiler-optimizations.md).

## Enable FlagTune

FlagTune is enabled per process with `FLAGTUNE_ENABLE=1`; the value must be exactly `1` after whitespace stripping, and the switch is read once.

```bash
export FLAGTUNE_ENABLE=1
```

With the switch unset, the decorator behaves exactly like Triton's autotuner and ordinary autotuning runs. Contract errors from an enabled model propagate to the caller, so an integration can apply its own fallback policy, and XGBoost is imported only when a model is actually requested.

## Replace `triton.autotune` on an adapted kernel

```{code-block} python
from triton.flagtune import flagtune

@flagtune(
    configs=[...],
    key=["M", "N", "K"],
    op_id="flaggems/mm",
    variant="general_tma",
    prune_configs_by={"perf_model": estimate_time, "top_k": 10},
)
@triton.jit
def kernel(...):
    ...
```

- `configs` and `key` keep the meaning they have in `triton.autotune`; they remain the baseline and the fallback configuration set.
- `op_id` is a globally namespaced operator identifier and `variant` a single-segment implementation variant. The two must be supplied together.
- `prune_configs_by` keeps the standard Triton pruning keys; when the model is used, the pruned list is replaced by the predicted Top-K candidates.
- `benchmark_mode` selects `replay` (the default) or `event` timing, and `benchmark_retries` splits the `rep` budget over timed replay samples. The other arguments keep their Triton autotuner meaning.

The model bundle is identified by `(platform_key, op_id, variant, dtype_key)`; it supplies the parameter space, input rules, safe feature expressions, version metadata and the XGBoost model, so no prior operator registration is required and model loading is lazy.

## Drive the model directly

```{code-block} python
from triton.flagtune import is_enabled, load_model_bundle, make_config_proposer

proposer = make_config_proposer(
    "flaggems/mm",
    "general_tma",
    platform_key="nvidia-h800-80gb-hbm3",
    dtype_key="bf16-bf16-bf16",
)
```

`make_config_proposer` resolves, compiles and validates the model bundle and returns the XGBoost/GA proposer, `load_model_bundle` returns the bundle itself, and `is_enabled()` reports the process switch.

## Packages and versions

Predictor packages are distributed separately from the FlagTree wheel, so keep the matching package and child-model versions with the release artifacts.

## Report tuning cost and kernel latency separately

Report tuning cost and selected-kernel latency as two separate measurements; one does not replace the other.
