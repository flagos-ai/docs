# 算子开发指南

请按这个顺序添加：公开的 C++ 入口、降级实现、内核注册表条目与编译计划。Python 评测也使用同一套内核、注册表与计划。派发与缓存的说明见[架构](../overview/architecture.md#compile-and-launch-path)。

## 1. 声明 C++ API

在 `include/flagcv/` 下相关的公开头文件中声明入口，并在该算子族的源文件中实现。显式重载以 `Handle&` 为首个参数、以可选的 `Stream` 为末个参数，把 `LoweredOp` 与 stream 传给运行时。便捷重载通过 `detail::currentHandle()` 调用显式重载。参见 [bitwise.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/core/bitwise.cpp) 与[显式调用与便捷调用](../user_guide/cpp-operators.md#explicit-and-convenience-calls)。

需要说明 depth、通道数、饱和或舍入、掩码、pitch、ROI 与别名行为。`dst` 由调用方分配，设备缓冲区与 stream 需保持存活直到执行完成。参见[操作数与 stream](../user_guide/cpp-operators.md#operands-and-streams)与[数值精度](../user_guide/testing.md#numerical-accuracy)。

## 2. 构建 LoweredOp

在 `src/lowering/lowering.hpp` 中声明降级函数，并在对应的算子族中实现。使用 `to_spec()`、`require_same_layout()` 等辅助函数校验尺寸范围、depth、通道数、对齐、独立行 pitch 与索引范围。检查原地别名与 ROI 重叠，避免读写竞争。公开侧的 pitch 以字节为单位，`ImageSpec::row_stride` 以元素为单位。可选掩码是同尺寸、单通道的 8U 图像，零值处保留已初始化的目标内容。参见 [pointwise.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/lowering/pointwise.cpp) 与 [flip.cpp](https://github.com/flagos-ai/FlagCV/blob/main/src/lowering/flip.cpp)。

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

| 方法 | 内核参数 | 缓存特化 |
| --- | --- | --- |
| `add_param` | 运行时 i32 或 i64 | 整数类型。 |
| `add_hinted_param` | 带可整除提示的运行时整数 | 整数类型以及是否能被 16 整除。 |
| `add_constexpr` | 编译期常量 | 常量取值。 |

小集合（例如通道数或模式）请使用 constexpr。尺寸与 stride 通过运行时参数传入，在影响向量化时附带可整除提示。图像内容不参与缓存键。

## 3. 实现内核并注册其计划

把 `@triton.jit` 入口放在 `kernels/common/<family>.py` 中。其参数顺序依次为：来自 `op.images` 的各个 `<ImageSpec.name>_ptr` 指针、来自 `op.params` 的具名参数，以及计划给出的调优 constexpr。

```{code-block} python
@triton.jit
def my_op_kernel(
    src1_ptr, src2_ptr, dst_ptr,
    width, height,
    src1_row_stride, src2_row_stride, dst_row_stride,
    CHANNELS: tl.constexpr,
    BLOCK_X: tl.constexpr, BLOCK_Y: tl.constexpr,
):
    # 行 stride 以元素为单位。行偏移的算术需使用足够宽的整数类型。
    ...
```

编译器会校验参数名与顺序。请处理好 tile 边界、独立行 stride 与交错通道。保留填充区，并把可选掩码并入 store 谓词。示例见 [pointwise.py](https://github.com/flagos-ai/FlagCV/blob/main/kernels/common/pointwise.py)。

在[内核注册表](https://github.com/flagos-ai/FlagCV/blob/main/kernels/registry.json)的 `kernels` 数组中添加一个条目。

```{code-block} json
{
  "name": "my_op",
  "source": "common/my_op.py",
  "function": "my_op_kernel",
  "plan": "my_op"
}
```

`name` 必须与 `op.kernel` 一致。源码路径相对于注册表所在目录。请通过 `dependencies` 列出被导入的共享源码，使其纳入编译器身份与安装内容。签名一致时可以复用已有计划。新计划请在 [providers.py](https://github.com/flagos-ai/FlagCV/blob/main/compiler/flagcv_codegen/providers.py) 中注册。

```{code-block} python
def plan_my_op(request, facts):
    # 在提供方限制之内选择 block 尺寸与 warp 数量。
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

请把末尾的 constexpr 名称用作调优键。grid 表达式引用降级参数，由运行时代入实际尺寸。平台注册表优先，编译失败会直接上报。参见[内核解析](../overview/architecture.md#kernel-resolution)与[编译与启动路径](../overview/architecture.md#compile-and-launch-path)。

## 4. 构建与验证

把新的 C++ 源文件加入 [src/CMakeLists.txt](https://github.com/flagos-ai/FlagCV/blob/main/src/CMakeLists.txt) 中的 `add_library(flagcv ...)`。公开头文件与通用内核沿用已有的安装规则。请对照参考实现验证公开的 C++ 路径与 Python 实现。参见[测试指南](../user_guide/testing.md)、[性能基准测试](../user_guide/benchmarking.md)与[贡献指南](https://github.com/flagos-ai/FlagCV/blob/main/CONTRIBUTING.md)，并更新[算子清单](../overview/operators.md)。

(python-evaluation)=
### Python 评测

1. 在 `reference/<op>.py` 中添加 CPU 参考实现，在 `tests/test_<op>.py` 中添加正确性测试。在[内核候选适配层](https://github.com/flagos-ai/FlagCV/blob/main/helpers/kernel_candidate.py)中添加参数编码与预置好的启动方式。
2. 注册 [Core 负载](https://github.com/flagos-ai/FlagCV/blob/main/workloads/core.py)。参考[输入构造](https://github.com/flagos-ai/FlagCV/blob/main/workloads/add.py)与[基准测试](https://github.com/flagos-ai/FlagCV/blob/main/benchmark/test_add_benchmark.py)。Python 基准测试与 Optest recipe 共用输入定义，C++ 用例也来自同一份 Core 定义。
3. 如需使用同一 stream 与预先分配输出的等价原生对比方案，请参照[基线 recipe](https://github.com/flagos-ai/FlagCV/blob/main/baseline/add.py)及其[正确性预检](https://github.com/flagos-ai/FlagCV/blob/main/baseline/__recipe.py)。请保持[算子元数据](https://github.com/flagos-ai/FlagCV/blob/main/conf/operators.yaml)、[pytest 标记](https://github.com/flagos-ai/FlagCV/blob/main/pytest.ini)与 recipe 名称一致。参见[用 Optest 采集 NVIDIA 基线](../user_guide/benchmarking.md#nvidia-baseline-collection-with-optest)。

算子的 `@pytest.mark.OP` 决定其负载与 CPU 参考实现。`--builtin` 使用生产配置。用 `--override OP:FILE[:FUNCTION]` 指定替代实现，或用 `--reference FILE:FUNCTION` 校验独立参考实现。报告包含稳定的用例 ID。

```{code-block} shell
python -m pytest benchmark -m add --list-cases --output /tmp/add-cases.json
python -m pytest tests/test_add.py --device cpu --ref-as-candidate
python -m pytest tests/test_add.py --override add:/path/to/candidate.py --device cuda:0
python -m pytest benchmark -m add --profile-only --builtin --case-id "$CASE_ID" \
  --profile-warmup 10 --profile-iterations 1
```

用 `--dummy-candidate add --dummy-report PATH` 检查调用覆盖情况。性能分析在预热之后进入 `pytest_flaggems_profile_scope(backend, case_id)` 插件钩子。
