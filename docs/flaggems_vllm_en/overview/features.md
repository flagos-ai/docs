# Features

FlagGems-vLLM provides the following key features:

- **Deeply performance-tuned operators** — Each operator is optimized for throughput and latency across supported hardware backends, with pre-tuned autotune configs for NVIDIA Ampere/Hopper and per-vendor overrides under `src/flaggems_vllm/runtime/backend/_<vendor>/`.
- **Triton/FlagTree kernel call optimization** — Kernel launch overhead is minimized through `@libentry` / `@libtuner` decorators, TLE (warp-specialization) fast paths via FlagTree, and backend-specific codegen.
- **Flexible multi-backend support** — 17 hardware backends (NVIDIA, AMD, Ascend, Hygon, MetaX, Moore Threads, Iluvatar, Cambricon, Enflame, Kunlunxin, T-Head, Tsingmicro, Biren, SpacemiT, Sunrise, AIPU, ARM) driven by the `src/flaggems_vllm/backends.yaml` registry.
- **Broad vLLM operator coverage** — 254 registered operators covering MoE routing, Flash Attention variants (standard, varlen, MLA, sparse, NSA, FLA), quantization (FP8, FP4, INT8, W8A8), fused normalization + RoPE, activation fusions, and model-specific kernels for Qwen4, DeepSeek-v4, RWKV, and MiniMax M3.
- **Direct-invocation design** — Operators are called explicitly via `flaggems_vllm.<op>()`; FlagGems-vLLM does not register into PyTorch dispatch (general op replacement is handled by the FlagGems dependency).
- **NO_TORCH_COMPUTE_FALLBACK** — Production paths raise `NotImplementedError` for unsupported shapes/dtypes instead of silently falling back to PyTorch compute, ensuring predictable performance and correctness.
- **Structured operator metadata** — Every operator carries `id`, `description`, `for`, `labels`, `kind`, and `stages` (alpha/beta/stable) in `conf/operators.yaml`, validated by CI.
- **Optional C++ native extensions** — Performance-critical operators can be compiled via pybind11 and enabled with `USE_C_EXTENSION=1`.

## Supported Hardware Backends

FlagGems-vLLM supports **17 hardware backends** (NVIDIA plus 16 non-NVIDIA backends). Backend selection is automatic, or set `DNN_VENDOR=<vendor>` / `FLAGGEMS_VENDOR=<vendor>` to force a backend.

| Backend | Maturity | Autotune | Compiler | Notes |
|---------|----------|----------|----------|-------|
| NVIDIA (Ampere/Hopper) | ★★★★★ | Yes | Triton / FlagTree | Pre-tuned configs; TLE fast paths via FlagTree |
| AMD (ROCm) | ★★★☆☆ | Partial | Triton | Baseline tuning, ongoing work |
| Ascend (Huawei) | ★★☆☆☆ | No | FlagTree | Experimental; requires `tools/ascend/pytest_custom_ops` for sparse flash attention tests |
| Hygon DCU | ★★☆☆☆ | Partial | FlagTree | Vendor image with `--no-venv` |
| MetaX | ★★☆☆☆ | Partial | FlagTree | Vendor `vllm-metax` wheel |
| Moore Threads | ★☆☆☆☆ | No | FlagTree | Vendor image |
| Iluvatar CoreX | ★☆☆☆☆ | No | FlagTree | Vendor image |
| Cambricon MLU | ★☆☆☆☆ | No | FlagTree | Vendor image |
| Enflame GCU | ★☆☆☆☆ | No | FlagTree | Vendor image |
| Kunlunxin XPU | ★☆☆☆☆ | No | FlagTree | Vendor image |
| T-Head PPU | ★☆☆☆☆ | No | FlagTree | Vendor `vllm` wheel |
| Tsingmicro | ★☆☆☆☆ | No | FlagTree | Vendor image |
| Biren, SpacemiT, Sunrise | ★☆☆☆☆ | No | FlagTree | Vendor image |
| AIPU, ARM | ★☆☆☆☆ | No | FlagTree | Basic functionality |

EVAS/EPOCH100 backend support is **planned (FEP-0218, Provisional)** and is not yet available in this release.

## Operator Maturity Lifecycle

Operators in `conf/operators.yaml` carry a `stages` field recording maturity:

- **alpha**: Early prototype or experimental (often AI-generated); API may change.
- **beta**: Stable API, performance tuning in progress; new handwritten fused operators typically start here.
- **stable**: Thoroughly verified, integrated with autotuning, passing full CI and real-world inference workloads for at least one release cycle.

Operators can be demoted (stable → beta/alpha) if major defects are discovered.

Current stage distribution (computed mechanically from `conf/operators.yaml`, using the last entry in each operator's `stages` list as its current maturity):

- **stable**: 33 operators
- **beta**: 100 operators
- **alpha**: 120 operators
- **removed**: 1 operator

Total: 254 operators. See the [Operator List](../reference/operator_list.md) for per-operator stage history.

## Design Rules

- **vLLM operators only** — FlagGems-vLLM does not accept general PyTorch operators (those belong in FlagGems).
- **Generic baseline + vendor overrides** — Code in `src/flaggems_vllm/ops/` is portable Triton; vendor-specific optimizations live under `src/flaggems_vllm/runtime/backend/_<vendor>/`.
- **Logging convention** — Each operator emits a `DEBUG` log at entry with prefix `GEMS <OP_NAME>` (generic baseline) or `GEMS_<VENDOR> <OP_NAME>` (vendor override); unit tests assert this log to confirm dispatch.
- **C++ extensions optional** — If build dependencies are satisfied, C++ operators are compiled automatically; enable at runtime with `export USE_C_EXTENSION=1`.

See the [Operator List](../reference/operator_list.md) for the full 254-operator inventory.

## Relationship with FlagGems and vllm-plugin-fl

The three repositories work together, each with a distinct role:

- **FlagGems**: The general-purpose FlagGems operator library. It provides common PyTorch/Triton operator replacements and registers them into PyTorch dispatch via `flag_gems.enable()` / `flag_gems.use_gems()`.
- **FlagGems-vllm**: This repository. It contains vLLM-scenario operator implementations plus tests and benchmarks, keeping implementations aligned with FlagGems for shared operators. Operators are exposed through the `flaggems_vllm` Python package — for example `flaggems_vllm.grouped_topk`, `flaggems_vllm.fused_experts_impl`, and `flaggems_vllm.moe_align_block_size`.
- **vllm-plugin-fl**: The vLLM plugin layer. It imports FlagGems and calls `flag_gems.enable()` to use FlagGems as the global operator backend; for vLLM-specific fused kernels that are not enabled through PyTorch dispatch, it imports and calls operators from FlagGems-vLLM explicitly.

The call flow in a typical vLLM plugin environment:

```text
vLLM
    -> vllm-plugin-fl
            -> flag_gems.enable()  registers general FlagGems operators
            -> flaggems_vllm.<operator>()  calls vLLM-specific fused operators
```

`FlagGems` and `FlagGems-vllm` are complementary: `FlagGems` provides the general operator foundation, while `FlagGems-vllm` provides vLLM-oriented kernels and the compatibility tests/benchmarks consumed by `vllm-plugin-fl`.
