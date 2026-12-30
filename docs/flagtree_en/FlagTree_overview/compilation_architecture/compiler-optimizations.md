# Compiler optimizations and FlagOSTune

FlagTree 0.8.0 extends its compiler optimizations and FlagOSTune over key Qwen and DeepSeek operators, targeting configuration-search cost, layout conversion, scheduling, register usage and synchronization. The capabilities on this page are applied to a cumulative twenty operator/device combinations across NVIDIA, T-Head PPU, Hygon, MetaX and Moore Threads. The twenty-pair target is cumulative rather than twenty new pairs in this release, each operator/device pair is counted once regardless of the number of shapes, tuning variants or optimizations, and the five-vendor scope does not require every optimization on every vendor.

## FlagOSTune: model-guided autotuning

FlagOSTune ranks the legal configurations of a kernel with a model of that kernel on that platform, and measures only the candidates the model keeps. On an adapted kernel it replaces `triton.autotune`.

A model bundle is identified by `(platform_key, op_id, variant, dtype_key)`. The bundle supplies the parameter space, input rules, safe feature expressions, version metadata and the XGBoost model, so no prior operator registration is required and model loading is lazy.

FlagOSTune is opt-in per process; when it is off, the decorator behaves exactly like Triton's autotuner. How to enable it, the decorator arguments, the direct proposer API and the packaging rules are described in [Use FlagOSTune](../../user_guide/use-flagtune.md).

## Layout conversion

Unnecessary layout conversions are removed, and the layout encoding and data movement of the selected operators are improved. On NVIDIA the enhanced removal pass resolves related values together and respects explicit TLE layouts; it is controlled by the `FLAGTREE_RLC_ENHANCE` environment variable, which is enabled by default and can be set to `0` to fall back to the previous behaviour. Coverage on domestic accelerators is still being extended.

## Scheduling

Scheduling work has two parts: explicit barrier control for warp-specialized tasks, so that a task keeps the correct participant count and barrier identity across task and helper-call boundaries, and reordering and fusion of instructions on selected domestic accelerators, which preserve arithmetic and memory dependencies.

## Mixed precision

Selected low-precision floating-point and integer formats are supported, and accumulators are reused across operations with different operand precisions to reduce register usage. Support is specific to the operation, format, shape and architecture: backend capability checks distinguish native, non-native and unsupported paths, and support for one format on one device does not imply support for every combination. On Moore Threads, accumulator reuse keeps a compatible physical FP32 C layout across SQMMA operations with different operand precisions and instruction K values, and it requires shared A and B operands.

## Synchronization

Redundant barriers and waits are removed in warp-specialized and TMA-store paths, and only synchronization proven redundant is eliminated. TMA-store scheduling keeps the waits required before a source buffer is reused or reaches the end of its lifetime, including inside branches and loops.

## Measuring the effect

Run each selected operator through its normal invocation path with a correctness check at the same entry point and input configuration, then measure steady-state latency after warmup. A compiler-only comparison keeps the operator source and SDK/framework dependencies fixed; when those dependencies change as well, report the result as a full-stack comparison instead.
