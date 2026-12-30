# FlagOSTune User Manual

FlagOSTune is an automatic tuning tool for Triton operators. It aims to **widen the configuration search space, reduce tuning overhead and improve operator execution performance**. It currently supports NVIDIA, Moore Threads, MetaX, Ascend, T-Head and Hygon architectures.

## When to use it

During large-model inference, batch sizes and sequence lengths change constantly, so operator input shapes vary widely, and the best configuration differs per hardware platform.

FlagOSTune uses **performance prediction plus intelligent search** to find low-latency configurations in a larger configuration space while compiling and timing fewer candidates, which shortens the first tuning run.

## Architecture

Tuning runs in two stages: **offline model training plus online intelligent search**. FlagTree trains an XGBoost ranking model on measured device data; online, model recommendations are combined with a genetic algorithm to explore high-performance configurations, and the FlagGems / FlagGems-vLLM operator libraries finally cache the measured best configuration for later reuse.

If a matching model already exists for the target platform and operator, the offline training stage can be skipped and online tuning enabled directly. The rest of this page uses FlagGems to show how to load a published model and confirm that tuning takes effect.

```{mermaid}
flowchart TB
  subgraph OFF["Offline training · learns configuration performance patterns from measured data"]
    direction LR
    A["Configuration collection<br/>records the measured latency"] --> B["Intra-group ranking<br/>compares candidates under the same input shape"] --> C["Model training<br/>trains the XGBoost ranking model"] --> D["Model release<br/>ships model packages per platform and operator variant"]
  end
  M(["Ranking model<br/>downloaded on demand to ~/.flagtree/flagtune_models"])
  C --> M
  subgraph ON["Online tuning · triggered by an intelligent search whenever the cache misses"]
    direction LR
    E["First batch measurement<br/>narrows the candidate space"] --> F["Genetic search<br/>generates new configurations"] --> G["Select best and cache<br/>stores the fastest configuration"]
  end
  M -->|"model recommends Top-K candidates"| E
  E -.->|"first-batch results take part in the final selection"| G
  G -.->|"cache hit"| H["Cache hit<br/>later calls reuse the tuned configuration"]
```

## Enable FlagOSTune and run online inference

The example below uses an NVIDIA H20 with BF16 scalar multiplication. Run it in an environment that has PyTorch, FlagGems and a FlagTree build that provides `triton.flagtune`. First check the model dependencies and the current device.

```bash
python - <<'PY'
import flag_gems, numpy, sklearn, torch, xgboost, yaml
from triton.flagtune import __version__
print("FlagTune", __version__, "device", flag_gems.device)
PY
```

If `triton.flagtune` cannot be imported, first confirm that the current Python environment uses a FlagTree build with FlagOSTune support. On a Python 3.12 environment that already has FlagTree installed, the model dependencies can be installed with the command below.

```bash
python -m pip install "numpy>=1.26.4" "PyYAML>=6" \
  "scikit-learn>=1.4,<2" "xgboost==3.3.0"
```

### Call an adapted operator

Save the following code as `infer.py`. `use_gems` makes `torch.mul` inside the context use the FlagGems implementation, and the existing PyTorch call pattern stays unchanged.

```python
import torch
import flag_gems

x = torch.randn(32768, device=flag_gems.device, dtype=torch.bfloat16)
reference = torch.mul(x, 1.25)

with flag_gems.use_gems(include=["mul"]):
    y = torch.mul(x, 1.25)

torch.testing.assert_close(y, reference)
print("PASS", y.shape, y.dtype)
```

Enable model tuning before starting Python. The first verification uses a dedicated tuning cache so the model loading path is visible.

```bash
export USE_FLAGTUNE=1
export USE_FLAGTUNE_COST_MODEL=1
FLAGGEMS_DB_URL="sqlite:///$(mktemp -d)/check.db" python infer.py
```

On the first run FlagGems matches a model by device, operator variant and tensor type, and downloads it on demand to `~/.flagtree/flagtune_models`. `Model loaded` in the log means the model was loaded, and `PASS` means the output matches PyTorch.

During tuning XGBoost ranks the candidate configurations and the genetic algorithm adds candidates based on the first measured results. FlagGems caches the configuration with the lowest measured latency. For day-to-day use, run `python infer.py` directly; later calls that hit the same tuning cache reuse the configuration.

### Choose a tuning mode

Automatic mode is recommended for everyday use. Run `unset USE_FLAGTUNE USE_FLAGTUNE_COST_MODEL` and restart the application to restore the defaults. When validating a deployment, set both switches to `1` so model loading errors are visible immediately.

| **USE_FLAGTUNE** | **USE_FLAGTUNE_COST_MODEL** | **Kernels with a model** | **Kernels with extended search only** |
|---|---|---|---|
| unset | unset | try the model automatically | default search space |
| unset | 0 | full tuning over the extended space | default search space |
| unset | 1 | require the model | default search space |
| 1 | unset | try the model automatically | extended search space |
| 1 | 1 | require the model | extended search space |
| 1 | 0 | full tuning over the extended space | extended search space |
| 0 | any | default search space | default search space |

When `AUTO fallback` appears in automatic mode, the `reason` and `fallback_mode` fields in the log show why it happened and which mode was actually used. To enable extended search for only some operators, unset `USE_FLAGTUNE` and set `FLAGTUNE_INCLUDE=mm,mul`, or call `flag_gems.flagtune(include=["mm", "mul"])` before the first operator call. Kernels that have a model are still controlled by the model switch.

## Supported operators and platforms

The table lists the operators that have a published Cost Model and the path they reuse. `w8a8_block_matmul` from FlagGems-vLLM uses the same tuning switches; the arrows give the quantized input and output data types.

| **Hardware platform** | **FlagGems operators** | **FlagGems-vLLM · W8A8** |
|---|---|---|
| NVIDIA H20 | MM, MUL. Part of the Router GEMM path reuses MM | FP8 → FP16 |
| MetaX C550 | MM, BMM, ADDMM, BADDBMM, MV, Router GEMM, MUL | INT8 → FP16 |
| Hygon BW | MM, BMM, ADDMM, BADDBMM, MV, Router GEMM, MUL | INT8 → FP16 |
| Moore Threads MTT S5000 | MM, BMM, ADDMM, BADDBMM, MV, Router GEMM, MUL | FP8 → FP16 |
| T-Head PPU-ZW810E | MM, BMM, ADDMM, BADDBMM, MV, Router GEMM, MUL | INT8 → FP16 |
| Ascend 910C | MM, BMM, ADDMM, BADDBMM, MV, Router GEMM, MUL | INT8 → BF16 |

On **T-Head PPU-ZW810E**, ADDMM, MV and Router GEMM reuse the MM tuning path and BADDBMM reuses BMM.

On **Ascend 910C**, the MUL model covers the `broadcast_tiled` broadcast path. When calling W8A8, set `output_dtype=torch.bfloat16` to match the published model.

### Tuning time and execution performance

Once the platform and operator are known to support the Cost Model, the cost of the first configuration search and the execution speed after a cache hit can be evaluated separately.

**Tuning speedup** = time for full tuning over the extended search space ÷ time for Cost Model tuning. Above 1× means tuning time is reduced.

| **Operator** | **C550** | **Hygon BW** | **S5000** | **ZW810E** | **910C** |
|---|---|---|---|---|---|
| MM | 7.23× | 6.03× | 5.91× | 39.04× | 3.84× |
| BMM | 1.39× | 1.78× | 6.88× | 7.10× | 2.77× |
| ADDMM | 3.63× | 2.50× | 11.92× | 4.80× | 6.03× |
| BADDBMM | 2.05× | 8.38× | 13.42× | 6.17× | 2.74× |
| MV | 4.64× | 12.03× | 4.38× | 6.74× | 4.19× |
| Router GEMM | 7.39× | 1.08× | 4.71× | 4.66× | 66.18× |
| MUL | 9.38× | 8.38× | 13.41× | 14.10× | 5.18× |
| W8A8 Block Matmul | 6.145× | 3.67× | 4.59× | 2.64× | 7.64× |

**Cost Model / extended-space execution ratio** = execution latency of the configuration chosen by full tuning ÷ execution latency of the configuration chosen by the Cost Model × 100%. Full tuning over the extended search space is the baseline: 100.00% means both perform the same, and above 100.00% means the Cost Model configuration runs faster.

| **Operator** | **C550** | **Hygon BW** | **S5000** | **ZW810E** | **910C** |
|---|---|---|---|---|---|
| MM | 100.04% | 99.98% | 99.70% | 95.00% | 100.25% |
| BMM | 100.07% | 100.30% | 100.40% | 99.90% | 100.07% |
| ADDMM | 99.87% | 99.90% | 100.40% | 99.70% | 99.94% |
| BADDBMM | 99.98% | 99.90% | 101.40% | 99.90% | 99.95% |
| MV | 99.93% | 99.94% | 107.10% | 93.60% | 99.98% |
| Router GEMM | 99.88% | 99.80% | 101.30% | 99.60% | 100.03% |
| MUL | 99.60% | 99.50% | 100.20% | 100.00% | 98.74% |
| W8A8 Block Matmul | 99.90% | 99.50% | 100.50% | 100.00% | 100.11% |

## Replace `triton.autotune` on an adapted kernel

Either integration path can be used. A standalone Triton kernel uses `@flagtune`, where the model filters the candidate configurations and Triton measures them. A FlagGems kernel uses `@libtuner`, which can reuse the operator library's extended search space, genetic search and persistent cache. Both forms below use BF16 scalar multiplication on an NVIDIA H20.

### Use `@flagtune` in a standalone Triton kernel

Keep the existing `configs`, `key` and `@triton.jit`, replace `@triton.autotune` with `@flagtune`, and fill in the `op_id` and `variant` that the model expects. The example uses the `scalar` model of `flaggems/mul`. Save the code as `mul_kernel.py` in the FlagGems repository root.

```python
import torch
import triton
import triton.language as tl
from triton.flagtune import flagtune

configs = [
    triton.Config({"BLOCK_SIZE": b}, num_warps=w, num_stages=1)
    for b in (128, 256, 512, 1024, 2048, 4096)
    for w in (1, 2, 4, 8)
]

@flagtune(configs=configs, key=["n_elements"],
          op_id="flaggems/mul", variant="scalar")
@triton.jit
def mul_scalar(x, y, factor, n_elements, BLOCK_SIZE: tl.constexpr):
    i = tl.program_id(0) * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = i < n_elements
    v = tl.load(x + i, mask=mask, other=0.0)
    tl.store(y + i, v.to(tl.float32) * factor, mask=mask)

x = torch.randn(32768, device="cuda", dtype=torch.bfloat16)
y = torch.empty_like(x)
grid = lambda meta: (triton.cdiv(x.numel(), meta["BLOCK_SIZE"]),)
mul_scalar[grid](x, y, 1.25, x.numel())
torch.testing.assert_close(y, x * 1.25)
print(mul_scalar.best_config)
```

A standalone Triton kernel uses the `FLAGTUNE_ENABLE` switch and does not need FlagGems' `USE_FLAGTUNE`. Run the command below in the FlagGems repository root, pointing at the model manifest that ships with the repository.

```bash
FLAGTUNE_ENABLE=1 FLAGTUNE_TOP_K=10 \
FLAGTUNE_LOCAL_MANIFEST="$PWD/src/flag_gems/flagtune/inference/manifest.json" \
FLAGTUNE_MODEL_DOWNLOAD_LATEST=1 python mul_kernel.py
```

The model reads `n_elements` by kernel argument name and matches `bf16-bf16` against the input and output tensors. The decorator picks the top 10 predicted configurations out of the 24 and hands them to Triton for measurement, and the program prints the final configuration. Set `FLAGTUNE_ENABLE` to `0` to restore ordinary Triton tuning.

### Use `@libtuner` in FlagGems

Copy `mul_kernel.py` from the previous section as `mul_libtuner.py`. Replace `from triton.flagtune import flagtune` with `from flag_gems.utils import libentry, libtuner`, then replace everything from `@flagtune` to the end of the kernel function with the code below.

```python
@libentry()
@libtuner(
    configs=configs,
    key=["n_elements"],
    policy="flagtune",
    flagtune_op_name="mul",
    flagtune_expand_op_name="mul",
    flagtune_op_id="flaggems/mul",
    flagtune_variant="scalar",
)
@triton.jit
def mul_scalar(x, y, factor, n_elements, BLOCK_SIZE: tl.constexpr):
    i = tl.program_id(0) * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
    mask = i < n_elements
    v = tl.load(x + i, mask=mask, other=0.0)
    tl.store(y + i, v.to(tl.float32) * factor, mask=mask)
```

The outer `@libentry()` applies the tuning switches from the "Enable FlagOSTune" section at call time. `@libtuner` selects the tuning policy through `policy="flagtune"`. `flagtune_op_name` names the operator and `flagtune_expand_op_name` the extended search space; the latter can be omitted when both are the same. `flagtune_op_id` and `flagtune_variant` correspond to the `op_id` and `variant` of the previous section.

Keep the existing kernel call and result check, and change the last line to `print(mul_scalar.fn.best_config)` to read the configuration from the tuner wrapped by `@libentry()`. Run the command below in the FlagGems repository root.

```bash
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=1 \
python mul_libtuner.py
```

`configs` supplies the default configurations. With the model enabled, FlagGems tunes inside the extended MUL search space, combining XGBoost ranking with genetic search, so candidates are no longer limited to the 24 configurations in the example. The program prints the fastest measured configuration, and later calls reuse it from the cache.

## Offline training and local deployment

When a model has to be retrained for business inputs, collect configuration latencies on the target device. This section continues with BF16 scalar multiplication on an H20. Put `infer.py` in the FlagGems repository root and run the commands below in the same Bash session in that directory.

### Prepare the training input

`train.yaml` lists the input shapes to tune. The four lengths below validate the training flow; replace them with typical shapes from the business workload for real training.

```bash
export PYTHONPATH="$PWD/src${PYTHONPATH:+:$PYTHONPATH}"
ft=src/flag_gems/flagtune/offline
cfg="$ft/contracts/configs/mul_flagtune_configs.yaml"
work=$(mktemp -d "$PWD/flagtune.XXXXXX")
mkdir -p "$work/packages"
echo "$work"

cat > "$work/train.yaml" <<'YAML'
mul:
  shape_spec: [kind, lhs_shape]
  shapes:
    - [scalar, [4096]]
    - [scalar, [16384]]
    - [scalar, [65536]]
    - [scalar, [262144]]
YAML
```

### Collect data and train the model

```bash
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=0 \
python "$ft/cli/train.py" \
  --shape-config "$work/train.yaml" --flagtune-config "$cfg" \
  --variant scalar --dtypes bfloat16 --parallel 1 \
  --model-version 1.0.0 --output "$work/train"
```

`--parallel 1` uses a single device. The training program walks the extended search space, groups measured latencies by input shape and trains the XGBoost ranking model. Add `--dry-run` at the end of the training command to preview the collection plan. When training finishes, the terminal shows the training directory and the path of the child model `model.tar.gz`. The `manifest.json` in the training directory records the sample count and training result.

### Package and load the local model

```bash
python "$ft/cli/package.py" \
  --model "$work"/train/*/flaggems/mul/scalar/bf16-bf16/model.tar.gz \
  --output "$work/packages/nvidia-h20_v1.0.0.tar.gz"

export FLAGTUNE_MODEL_DIR="$work/packages"
export FLAGTUNE_MODEL_VERSION=1.0.0
export FLAGTUNE_DISABLE_REMOTE=1
USE_FLAGTUNE=1 USE_FLAGTUNE_COST_MODEL=1 \
FLAGGEMS_DB_URL="sqlite:///$work/local.db" python infer.py
```

`FLAGTUNE_MODEL_DIR` points at the directory that holds the platform package. Platform packages are named `<platform id>_v<version>.tar.gz`, with the version matching the training arguments. The example validates the local model with the length 32,768, which did not take part in training. Confirm that the log shows `Model loaded` and `version=1.0.0`, and that the program prints `PASS`.

The platform package in this example contains only the MUL scalar multiplication model. After validation, clear the local settings and restart the application to go back to automatic selection of published models.

```bash
unset FLAGTUNE_MODEL_DIR FLAGTUNE_MODEL_VERSION FLAGTUNE_DISABLE_REMOTE
unset USE_FLAGTUNE USE_FLAGTUNE_COST_MODEL
```

When switching to a different operator for training, change the input list and the training configuration together. FlagGems ships training configurations for MUL, Hopper MM and MetaX MM under `src/flag_gems/flagtune/offline/contracts/configs/`. Use `--variant broadcast_2d` for MUL's two-dimensional broadcast; MM selects its kernel variant from the input shapes.
