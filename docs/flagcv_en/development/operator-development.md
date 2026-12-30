# Operator Development Guide

Add the public C++ entry point, lowering, kernel registry entry and compile plan in that order. Python evaluation uses the same kernel, registry and plan. See [Architecture](../overview/architecture.md#compile-and-launch-path) for dispatch and caching.

## 1. Declare the C++ API

Declare the entry point in the relevant public header under `include/flagcv/` and implement it in the operator family's source file. The explicit overload takes `Handle&` first and an optional `Stream` last. It passes the `LoweredOp` and stream to the runtime. The convenience overload uses `detail::currentHandle()` to call the explicit overload. See [bitwise.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/core/bitwise.cpp) and [Explicit and convenience calls](../user_guide/cpp-operators.md#explicit-and-convenience-calls).

Document depth, channels, saturation or rounding, mask, pitch, ROI and aliasing. The caller allocates `dst` and keeps device buffers and streams alive until execution completes. See [Operands and streams](../user_guide/cpp-operators.md#operands-and-streams) and [Numerical Accuracy](../user_guide/testing.md#numerical-accuracy).

## 2. Build a LoweredOp

Declare the lowering function in `src/lowering/lowering.hpp` and implement it in the relevant operator family. Use helpers such as `to_spec()` and `require_same_layout()` to validate extents, depth, channels, alignment, independent row pitches and index ranges. Check in-place aliasing and ROI overlap to avoid read/write races. Public pitch is in bytes and `ImageSpec::row_stride` is in elements. An optional mask is a same-size, single-channel 8U image. Zero values preserve the initialized destination. See [pointwise.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/lowering/pointwise.cpp) and [flip.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/lowering/flip.cpp).

```{code-block} cpp
LoweredOp op;
op.kernel = "my_op";
op.add_image(s1);  // to_spec(src1, "src1")
op.add_image(s2);  // to_spec(src2, "src2")
op.add_image(d);   // to_spec(dst, "dst")
op.add_hinted_param("width", s1.width);
op.add_param("height", s1.height);
op.add_hinted_param("src1_row_stride", s1.row_stride);
op.add_hinted_param("src2_row_stride", s2.row_stride);
op.add_hinted_param("dst_row_stride", d.row_stride);
op.add_constexpr("CHANNELS", s1.channels);
```

| Method | Kernel parameter | Cache specialization |
| --- | --- | --- |
| `add_param` | Runtime i32 or i64 | Integer type. |
| `add_hinted_param` | Runtime integer with a divisibility hint | Integer type and divisibility by 16. |
| `add_constexpr` | Compile-time constant | Constant value. |

Use constexprs for small sets such as channel counts or modes. Pass extents and strides at runtime, with divisibility hints where they affect vectorization. Image contents are outside the cache key.

## 3. Implement the kernel and register its plan

Place the `@triton.jit` entry point in `kernels/common/<family>.py`. In order, its arguments are the `<ImageSpec.name>_ptr` pointers from `op.images`, the named parameters from `op.params`, and the tuning constexprs from the plan.

```{code-block} python
@triton.jit
def my_op_kernel(
    src1_ptr, src2_ptr, dst_ptr,
    width, height,
    src1_row_stride, src2_row_stride, dst_row_stride,
    CHANNELS: tl.constexpr,
    BLOCK_X: tl.constexpr, BLOCK_Y: tl.constexpr,
):
    # Row strides are in elements. Use wide enough arithmetic for row offsets.
    ...
```

The compiler checks parameter names and order. Handle tile boundaries, independent row strides and interleaved channels. Preserve padding and combine the optional mask with the store predicate. For an example, see [pointwise.py](https://github.com/flagos-ai/FlagCV/blob/main/kernels/common/pointwise.py).

Add an entry to the `kernels` array of the [kernel registry](https://github.com/flagos-ai/FlagCV/blob/main/kernels/registry.json).

```{code-block} json
{
  "name": "my_op",
  "source": "common/my_op.py",
  "function": "my_op_kernel",
  "plan": "my_op"
}
```

Match `name` to `op.kernel`. The source path is relative to the registry. List imported shared sources under `dependencies` so the compiler identity and installation include them. Reuse an existing plan when the signature matches. Register new plans in [providers.py](https://github.com/flagos-ai/FlagCV/blob/main/compiler/flagcv_codegen/providers.py).

```{code-block} python
def plan_my_op(request, facts):
    # Choose block dimensions and warps within the provider limits.
    block_x = _power_of_two_at_most(max(facts["tile"] // 4, 64))
    tuning = {"BLOCK_X": block_x, "BLOCK_Y": 1}
    grid = [
        {"product": ["width", "CHANNELS"], "block": block_x},
        {"product": ["height"], "block": 1},
        1,
    ]
    return tuning, min(4, facts["max_warps"]), grid


PLANS["my_op"] = plan_my_op
```

Use the trailing constexpr names as tuning keys. Grid expressions refer to lowering parameters and the runtime substitutes the actual dimensions. Platform registries take precedence and report a compile failure directly. See [Kernel resolution](../overview/architecture.md#kernel-resolution) and [Compile and launch path](../overview/architecture.md#compile-and-launch-path).

## 4. Build and verify

Add new C++ source files to `add_library(flagcv ...)` in [src/CMakeLists.txt](https://github.com/flagos-ai/FlagCV/blob/main/src/CMakeLists.txt). Public headers and common kernels use the existing installation rules. Validate the public C++ path and the Python implementation against the reference. See the [Testing Guide](../user_guide/testing.md), [Performance Benchmarking](../user_guide/benchmarking.md) and the [Contribution Guide](https://github.com/flagos-ai/FlagCV/blob/main/CONTRIBUTING.md), and update the [operator inventory](../overview/operators.md).

### Python evaluation

1. Add a CPU reference in `reference/<op>.py` and a correctness test in `tests/test_<op>.py`. Add argument encoding and prepared launches to the [kernel candidate adapter](https://github.com/flagos-ai/FlagCV/blob/main/helpers/kernel_candidate.py).
2. Register the [Core workload](https://github.com/flagos-ai/FlagCV/blob/main/workloads/core.py). See the [input builder](https://github.com/flagos-ai/FlagCV/blob/main/workloads/add.py) and [benchmark](https://github.com/flagos-ai/FlagCV/blob/main/benchmark/test_add_benchmark.py). Python benchmarks and Optest recipes share input definitions. C++ cases come from the same Core definition.
3. For an equivalent native comparator that uses the same stream and a preallocated output, follow the [baseline recipe](https://github.com/flagos-ai/FlagCV/blob/main/baseline/add.py) and its [correctness preflight](https://github.com/flagos-ai/FlagCV/blob/main/baseline/__recipe.py). Keep [operator metadata](https://github.com/flagos-ai/FlagCV/blob/main/conf/operators.yaml), [pytest markers](https://github.com/flagos-ai/FlagCV/blob/main/pytest.ini) and recipe names aligned. See [NVIDIA baseline collection](../user_guide/benchmarking.md#nvidia-baseline-collection-with-optest).

The operator's `@pytest.mark.OP` selects its workload and CPU reference. `--builtin` uses the production configuration. Use `--override OP:FILE[:FUNCTION]` for an alternative implementation or `--reference FILE:FUNCTION` to check an independent reference. Reports include stable case IDs.

```{code-block} shell
python -m pytest benchmark -m add --list-cases --output /tmp/add-cases.json
python -m pytest tests/test_add.py --device cpu --ref-as-candidate
python -m pytest tests/test_add.py --override add:/path/to/candidate.py --device cuda:0
python -m pytest benchmark -m add --profile-only --builtin --case-id "$CASE_ID" \
  --profile-warmup 10 --profile-iterations 1
```

Use `--dummy-candidate add --dummy-report PATH` to check invocation coverage. Profiling enters the `pytest_flaggems_profile_scope(backend, case_id)` plugin hook after warmup.
