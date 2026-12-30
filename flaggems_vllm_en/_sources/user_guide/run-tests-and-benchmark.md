# Run Tests and Benchmarks

This page covers how to run unit tests, measure coverage, and run performance benchmarks for FlagGems-vLLM operators. It also summarizes benchmark results and MiniMax M3 operator validation.

## Import Smoke Test

```bash
cd FlagGems-vllm
PYTHONPATH=src python - <<'PY'
import torch
import flag_gems
import flaggems_vllm

flag_gems.enable()
print('torch:', torch.__version__)
print('cuda available:', torch.cuda.is_available())
print('flaggems_vllm vendor:', flaggems_vllm.vendor_name)
print('flaggems_vllm device:', flaggems_vllm.device)
print('grouped_topk:', callable(flaggems_vllm.grouped_topk))
PY
```

## Unit Tests

FlagGems-vLLM functional tests validate operator correctness against reference implementations (vLLM native ops, PyTorch, or custom references).

### Ascend dispatch reproducibility helper

Before running Ascend tests, use the helper to validate collection and save the complete node ID list:

```bash
python tools/repro_ascend_dispatch.py tests/test_unpack_seq.py \
    --output-dir /tmp/flag-gems-vllm-unpack
```

On an Ascend-enabled host, add `--execute --quick` to run the same node IDs through normal and generic-fallback dispatch and record per-node outcomes:

```bash
FLAGGEMS_VENDOR=ascend python tools/repro_ascend_dispatch.py \
    tests/test_unpack_seq.py --execute --quick \
    --output-dir /tmp/flag-gems-vllm-unpack
```

### Collect tests

```bash
cd FlagGems-vllm
PYTHONPATH=src pytest -q tests --collect-only
```

### Quick validation

```bash
PYTHONPATH=src pytest -q tests --quick
```

`--quick` uses reduced shapes, fewer dtypes (typically float16 only), and smaller tensor sizes for rapid iteration.

### Full test suite

```bash
PYTHONPATH=src pytest -q tests
```

### Single operator

```bash
PYTHONPATH=src pytest -v tests/test_grouped_topk.py
PYTHONPATH=src pytest -v tests/test_moe_align_block_size.py
PYTHONPATH=src pytest -q tests/test_fused_inv_rope_fp8_quant.py --quick
```

### Test options

| Option | Meaning |
| --- | --- |
| `--quick` | Reduced shapes/dtypes for fast validation |
| `--ref {device\|cpu}` | Reference device (default `device`; use `cpu` when GPU reference is unavailable) |
| `--record` / `--output FILE` | Record test results to JSON |
| `-m <marker>` | Run only tests with a given pytest marker (e.g. `-m grouped_topk`) |

### Accuracy utilities

`tests/accuracy_utils.py` provides:

- `to_reference(tensor)` — move tensor to the reference device (respects `--ref`)
- `gems_assert_equal(result, expected)` — exact equality
- `gems_assert_close(result, expected, rtol, atol)` — numerical closeness
- `gems_assert_shape_equal(result, expected)` — shape-only match

### Log assertions in unit tests

In addition to numerical correctness, unit tests assert that execution truly dispatches to the FlagGems-vLLM Triton implementation (or vendor specialization) using `caplog` and helpers from `tests.accuracy_utils`:

```python
import pytest, torch, flaggems_vllm
import tests.accuracy_utils as utils

@pytest.mark.grouped_topk
@pytest.mark.parametrize("shape", [(16, 64), (64, 128)])
@pytest.mark.parametrize("dtype", [torch.float16, torch.bfloat16])
def test_grouped_topk(shape, dtype, caplog):
    scores = torch.randn(shape, device=flaggems_vllm.device, dtype=dtype)
    entry = flaggems_vllm.grouped_topk
    with caplog.at_level("DEBUG", logger=utils.gems_log_logger(entry)):
        out_weights, out_indices = entry(scores, num_groups=4, topk_group=2, top_k=4)
    assert f"{utils.gems_log_prefix(entry)} GROUPED_TOPK" in caplog.text
    # ... accuracy checks
```

Use `utils.gems_log_prefix(entry)` instead of hardcoding `"GEMS"` so tests stay portable across vendor backends (NVIDIA, Ascend, Hygon, MetaX, etc.).

### Writing new tests

When adding a new operator, create `tests/test_<op>.py`, decorate with `@pytest.mark.<op>`, parametrize over representative shapes and dtypes, compare against reference using `gems_assert_close`, and test edge cases (empty tensors, identity, boundary conditions).

## Test Coverage

Coverage varies by operator maturity (computed from `conf/operators.yaml`, using the last entry in each operator's `stages` list as its current stage):

- **stable (33 ops)**: Production operators with comprehensive shape/dtype/edge-case coverage (target ≥ 90%).
- **beta (100 ops)**: Stable-API operators with expanded shapes/dtypes (target ≥ 70%).
- **alpha (120 ops)**: Experimental operators with basic coverage (target ≥ 50%).
- **removed (1 op)**: Removed from the current release.

Coverage includes shape coverage (representative vLLM workload shapes), dtype coverage (float16, bfloat16, float32, int8, fp8), and edge cases.

### HTML coverage report

```bash
PYTHONPATH=src pytest tests --cov=flaggems_vllm --cov-report=html
open htmlcov/index.html
```

### Coverage goals by stage

- **alpha**: 50%+ (basic functionality)
- **beta**: 70%+ (expanded shapes/dtypes)
- **stable**: 90%+ (comprehensive coverage including edge cases)

## Benchmarks

FlagGems-vLLM includes a comprehensive benchmark suite driven by pytest options defined in `benchmark/conftest.py`.

### Quick start

```bash
# Collect all benchmarks
PYTHONPATH=src pytest -q benchmark --collect-only

# Fast smoke test
PYTHONPATH=src pytest -q benchmark/test_grouped_topk.py \
    --level core --iter 1 --warmup 1

# Focused MoE / fused-norm benchmarks
PYTHONPATH=src pytest -q benchmark/test_moe_align_block_size_triton.py::test_moe_align_block_size_triton \
    --level core --iter 1 --warmup 1
PYTHONPATH=src pytest -q benchmark/test_fused_inv_rope_fp8_quant.py \
    --level core --iter 1 --warmup 1
```

### Benchmark options

| Option | Meaning |
| --- | --- |
| `--level core` (default) | Core shapes from `benchmark/core_shapes.yaml` |
| `--level comprehensive` | Extended shape coverage |
| `--shape_file FILE` | Override with a custom shapes YAML |
| `--model-profile FILE` | Load model-profiling shapes YAML (e.g. `benchmark/model_shapes/285B.yaml`); adds a **Time Share** column |
| `--warmup N` | Warmup iterations (default 10) |
| `--iter N` | Measurement iterations (default 100) |
| `--dtypes a,b,c` | Comma-separated dtype list |
| `--mode kernel\|operator\|wrapper` | Kernel time / operator call / full wrapper |
| `--metrics latency,throughput,memory` | Metrics to report |
| `--parallel N` | Run across N GPUs in parallel |
| `--record --output FILE` | Record JSON results (default `benchmark_result.json`) |

### Model-profile mode

`--model-profile` loads shapes captured from a real model profiling trace and attaches each operator's GPU time share / call counts as a **Time Share** column so you can weigh kernel latency against real workload weight:

```bash
PYTHONPATH=src pytest -q benchmark/test_fused_add_rms_norm.py \
    --model-profile benchmark/model_shapes/285B.yaml \
    --level core --iter 10 --warmup 5
```

### SpeedUp calculation

```text
SpeedUp = latency_vllm_baseline / latency_flaggems_vllm
```

- **SpeedUp > 1.0**: FlagGems-vLLM is faster
- **SpeedUp < 1.0**: vLLM baseline is faster
- **Acceptance target**: SpeedUp ≥ 0.9 on core shapes

### Example commands

```bash
# Core shapes, quick validation
PYTHONPATH=src pytest -q benchmark/test_moe_align_block_size_triton.py \
    --level core --iter 10 --warmup 5

# Comprehensive shapes, production benchmarking
PYTHONPATH=src pytest -q benchmark/test_grouped_topk.py \
    --level comprehensive --iter 100 --warmup 20 \
    --record --output grouped_topk_perf.json

# Specific dtypes
PYTHONPATH=src pytest -q benchmark/test_flash_attention_forward.py \
    --level core --dtypes float16,bfloat16 --iter 50

# Multi-GPU
PYTHONPATH=src pytest -q benchmark/test_fused_experts_impl.py \
    --level core --parallel 4
```

## Benchmark Results

Performance results vary by backend. NVIDIA has the most mature tuning with pre-tuned autotune configs for Ampere/Hopper; AMD has baseline tuning; Ascend and other vendors are experimental and require FlagTree.

### Per-operator highlights (NVIDIA H100, core shapes)

#### MoE operators

| Operator | SpeedUp (H100) | Notes |
|----------|----------------|-------|
| `moe_align_block_size` | 1.2–1.5× | Pre-tuned for block_size=32,64,128 |
| `grouped_topk` | 1.1–1.3× | Optimized for n_group=4,8 |
| `fused_experts_impl` | 1.0–1.2× | Fused matmul + activation |

#### Attention operators

| Operator | SpeedUp (H100) | Notes |
|----------|----------------|-------|
| `flash_attention_forward` | 0.95–1.05× | Parity with Flash Attention 2 |
| `flash_attn_varlen_func` | 0.98–1.1× | Variable-length optimization |
| `triton_unified_attention` | 1.0–1.15× | Multi-head attention fusion |

#### Quantization

| Operator | SpeedUp (H100) | Notes |
|----------|----------------|-------|
| `per_token_group_quant_fp8` | 1.3–1.6× | FP8 quantization with grouping |
| `scaled_int8_quant` | 1.2–1.4× | INT8 symmetric quantization |

### Benchmark conditions

- **Device**: NVIDIA H100 (default CI runner)
- **Shapes**: Core shapes from `benchmark/core_shapes.yaml`
- **Iterations**: 100 (warmup: 20)
- **Baseline**: PyTorch reference implementations or vLLM native ops

### Reproducing results

```bash
PYTHONPATH=src pytest -q benchmark \
    --level core --iter 100 --warmup 20 \
    --record --output my_results.json
```

## MiniMax M3 Support and Quantization Fusion

FlagGems-vLLM provides dedicated operators for MiniMax M3 inference workloads, covering router GEMM, top-k sigmoid gating, fused QK-norm/RoPE/KV-cache insertion, ViT flash attention, OAI MoE (swigluoai_uninterleave), dynamic INT8 fusion, and short INT8 reductions.

### Environment flag

`FLAG_GEMS_W8A8_QUANT_FUSION=quant|quant_oai` is opt-in and read before import; default is off:

```bash
export FLAG_GEMS_W8A8_QUANT_FUSION=quant
```

### Validation (NVIDIA H100)

- **214 targeted numerical tests**: passed, including 36 native CUDA cache-writer comparisons (BF16/E4M3, NHD/HND, three rotary sizes, three token counts), 12 full expert OAI cases (fused/unfused quantization, both half dtypes, K1024 accumulation boundary), mutable buffers, empty inputs, ties/NaN routing, dynamic CUDA Graph inputs/sequence boundaries, and strided inputs.
- **3 fullgraph compilation boundary tests**: passed.
- **6 existing W8A8 expert regression tests**: passed.

### Synthetic performance (H100)

CUDA Graph timing: 25 warmup calls, 100 captured calls, 5 event samples, 2 reversed-order rounds.

| Operator / shape | Baseline (μs) | Candidate (μs) | Speedup |
|---|---:|---:|---:|
| `fp32_router_gemm` [1, 6144, 128] | 7.263 | 2.271 | **3.199×** |
| `fp32_router_gemm` [4, 6144, 128] | 14.172 | 3.489 | **4.061×** |
| `fp32_router_gemm` [8, 6144, 128] | 15.760 | 3.945 | **3.995×** |
| `fp32_router_gemm` [16, 6144, 128] | 16.264 | 5.068 | **3.209×** |
| `fp32_router_gemm` [32, 6144, 128] | 15.375 | 6.997 | **2.197×** |
| `per_token_int8_quant` [1, 6144] | 18.380 | 5.426 | **3.387×** |
| `per_token_int8_quant` [64, 6144] | 33.058 | 5.558 | **5.948×** |
| `per_token_int8_quant` [4096, 6144] | 446.016 | 60.878 | **7.326×** |
| `per_token_int8_quant` [5089, 768] | 66.883 | 12.298 | **5.438×** |
| `per_token_int8_quant` [8192, 768] | 107.506 | 18.474 | **5.819×** |
| `vit_attention` [1, 128, 16, 64] | 6.599 | 5.196 | **1.270×** |
| `vit_attention` [1, 512, 16, 80] | 12.282 | 14.998 | 0.819× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [1, 4, 2, 2, 128] | 3.042 | 3.107 | 0.979× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [64, 4, 2, 2, 128] | 3.573 | 3.410 | 1.048× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [4096, 4, 2, 2, 128] | 21.257 | 35.222 | 0.604× |

Notes: the router is compared against PyTorch `F.linear` (TF32 disabled), not a native specialized router; the cache writer is slower than native CUDA on large prefill batches; ViT attention at D80 shapes is slower than optimized SDPA.

## CI Integration

Benchmarks and tests run in CI for changed operators via `tools/select_tests.py` (maps changed files to test/benchmark targets) and `tools/select_backends.py`. Tests run with `--quick` for fast feedback; full suite runs on scheduled builds. Backend CI is driven by data files (`.github/backends.json`, `.github/backend-capabilities.json`); a backend runs when its path changes (if `auto_select` is true) or when a maintainer adds its `vendor/*` label.

```{note}
- Most tests/benchmarks require a GPU runtime matching the selected backend.
- `--collect-only` is recommended first to check import and test discovery.
- Use `--quick` for fast functional validation.
- Use `--level core --iter 1 --warmup 1` for fast benchmark smoke tests.
- Full benchmark runs can take a long time and should be reserved for performance validation.
```

## Next Steps

- [Operator List](../reference/operator_list.md)
- [Features](../overview/features.md)
