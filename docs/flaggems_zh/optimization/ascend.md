# 华为昇腾后端优化指南

## 1. 硬件架构与存储层级

昇腾 AI Core 采用异构计算流水线：**Cube 路径**执行矩阵乘法，
**Vector 路径**处理逐元素操作与归约，**Scalar 路径**管理地址计算和循环控制。
数据通过存储传输引擎（MTE）从全局存储（GM，通常为 HBM）移入片上缓冲区。
Cube 单元专用访问 L1、L0A、L0B 和 L0C 缓冲区；Vector 单元在统一缓冲区（UB）中运行。

> [!IMPORTANT]
> **UB 和 L0 是完全独立的物理存储空间**；**L1 是 Cube 专用的片上缓冲区**，
> 而非跨核共享的 L2 缓存。
> 将 `tl.dot` 与 Vector 收尾（epilogue）组合的复合内核通常需要中间数据传输和跨路径同步。

| 存储空间 | IR 标识符 | 910B / 910_93 | 910_95 / 950 系列 | 主要用途与对齐要求 |
| :------- | :-------- | :------------ | :---------------- | :----------------- |
| GM | `gm` | 设备相关 | 设备相关 | 全局存储，经 L2 缓存 |
| L1 | `cbuf` | 512 KiB | 512 KiB | Cube 输入缓冲区；建议 32 B 对齐 |
| L0A / L0B | `ca` / `cb` | 各 64 KiB | 各 64 KiB | 矩阵 A/B 操作数片上输入缓冲区 |
| L0C | `cc` | 128 KiB | 256 KiB | 矩阵累加输出；传输建议 512 B 对齐 |
| UB | `ub` | 192 KiB | 可用 248 KiB（标称 256 KiB，保留 8 KiB） | Vector 工作空间；建议 32 B 对齐 |
| BT / FP 缓冲区 | — | 1 / 7 KiB | 1 / 7 KiB | 偏置表 / FixPipe 中间缓冲区 |

- **典型 Cube 数据流**：`GM → L1 → L0A/L0B → L0C → GM`
- **典型 Vector 数据流**：`GM → UB → GM`

### 1.1 核心数量与 Grid 映射

典型规格：
- **910B1 / 910B2**：24 Cube / 48 Vector
- **910B3 / 910B4**：20 Cube / 40 Vector
- **910_95 系列**：按 SKU 动态配置

> [!WARNING]
> 请勿将 Cube 核心数与 Vector 核心数相加来配置单个内核的启动网格。

*FlagGems* 对 Vector 内核查询 `num_vectorcore`，对矩阵内核查询 `num_aicore`：

```python
import torch
import torch_npu
import triton.runtime.driver as driver

device_index = torch.npu.current_device()
props = driver.active.utils.get_device_properties(device_index)
vector_cores = props["num_vectorcore"]
cube_cores = props["num_aicore"]
```

在 Triton-Ascend 中，`coreDim = x * y * z` 不得超过 **65535**。
对于大张量形状，应将网格限制为物理核心数并使用 grid-stride 循环：

```python
import triton
import triton.language as tl

@triton.jit
def kernel(x, y, N, BLOCK_SIZE: tl.constexpr):
    for block in range(
        tl.program_id(0), tl.cdiv(N, BLOCK_SIZE), tl.num_programs(0)
    ):
        offsets = block * BLOCK_SIZE + tl.arange(0, BLOCK_SIZE)
        values = tl.load(x + offsets, mask=offsets < N, other=0)
        tl.store(y + offsets, values, mask=offsets < N)

grid = (min(triton.cdiv(N, BLOCK_SIZE), vector_cores),)
kernel[grid](x, y, N, BLOCK_SIZE)
```

### 1.2 分块容量与内存对齐

- **UB 预算**：若单个分块占满 910B 的 192 KiB UB，其理论容量为 98,304 个 FP16/BF16 元素
  或 49,152 个 FP32 元素。实际使用中，同时存活的输入、输出、临时变量、对齐填充和多缓冲
  均会消耗空间。如果出现 `ub overflow` 编译报错，请减小 `BLOCK_*` 或使用内部的
  `BLOCK_SIZE_SUB` 循环。
- **Cube 对齐**：512 B 一行对应 256 个 FP16/BF16 或 128 个 FP32 元素；
  未对齐的维度可能触发编译器填充和冗余内存传输。

### 1.3 910C 与 950DT 硬件规格

**Ascend910C**（A3 架构）常见 SKU 配置：

| SoC 版本 | AI Core（Cube） | Vector Core | Cube 频率 | HBM 容量 | L2 缓存 | UB / AI Core |
| :------- | :-------------- | :---------- | :-------- | :-------- | :------- | :----------- |
| `Ascend910_9362` | 20 | 40 | 1.5 GHz | 32 GiB | 168 MiB | 192 KiB |
| `Ascend910_9372` | 20 | 40 | 1.8 GHz | 64 GiB | 192 MiB | 192 KiB |
| `Ascend910_9381` | 24 | 48 | 1.8 GHz | 64 GiB | 192 MiB | 192 KiB |
| `Ascend910_9382` | 24 | 48 | 1.8 GHz | 64 GiB | 192 MiB | 192 KiB |
| `Ascend910_9391` | 24 | 48 | 1.85 GHz | 64 GiB | 192 MiB | 192 KiB |
| `Ascend910_9392` | 24 | 48 | 1.85 GHz | 64 GiB | 192 MiB | 192 KiB |

**Ascend950DT**（`Ascend950DT_9582`，CANN 9.0.0/9.1.0）：

| 参数 | 值 |
| :--- | :--- |
| `cube_core_cnt` / `vector_core_cnt` | 32 / 64 |
| `l1_size` | 512 KiB |
| `l2_size` | 128 MiB |
| `ub_size` | 248 KiB（253,952 B） |
| `cube_freq` / `vec_freq` | 1.65 GHz |
| `memory_size` | 96 GiB |

## 2. Triton 编译器与启动选项

| 选项 | 调优建议 |
| :--- | :------- |
| `BLOCK_SIZE`、`BLOCK_M/N/K` | 在核心占用率、UB/L1 缓冲预算与掩码尾块开销之间取得平衡 |
| `num_warps` | 与分块大小一并测量；SIMD 语义与 GPU warp 调度不同 |
| `num_stages` | 控制异步预取；确认你安装的编译器版本是否支持 |
| `compile_mode` | 默认 `simd`；仅在验证精度后，对合适的工作负载尝试 SIMT |
| `multibuffer` | 在检查本地缓冲预算后，对循环内核进行测试；注意 UB 用量会翻倍 |
| `enable_flatten` | 对简单 Vector 内核有用，可消除分支开销 |
| `enable_mixed_cv`、`sync_solver` | 仅对矩阵乘法与向量操作组合的复合内核启用 |
| `enable_fp_fusion` | 切换时需重新验证数值容差 |

## 3. 常见性能瓶颈与排查方法

| 性能问题 | 诊断与缓解措施 |
| :------- | :------------- |
| **`aiv_scalar_ratio` 偏高** | 检查生成的 IR 中是否存在标量循环。在 910B 上，`int64` 向量运算可能退化为标量模式；若值域允许，请转换为 `int32`。 |
| **掩码加载阻塞计算重叠** | 仅在填充数据绝对不会参与归约或无掩码存储时，才使用 `tl.load(..., care_padding=False)`。 |
| **非连续步长访问** | 重构张量索引或分块方式，以保证内存访问的连续性。 |
| **大矩阵 L2 缓存颠簸** | 实现分组调度；避免在昇腾上调用不支持的 `tl.swizzle2d`。 |
| **低精度累加溢出** | 对 FP16/BF16 输入，确保归约使用 FP32 累加器。 |

## 4. 推荐优化流程

1. **分类计算路径**：确定内核属于 Vector、Cube 还是混合型；建立精度和延迟基线。
2. **确保连续内存访问**：对齐步长和指针偏移，最大化内存带宽利用率。
3. **规划片上内存预算**：将分块尺寸控制在 UB（192 KiB / 248 KiB）和 L1（512 KiB）的物理限制之内。
4. **探索重叠与流水线**：对循环内核评估 `multibuffer=True` 并调整 `num_stages`。
5. **在设备上进行性能分析**：使用昇腾 Profiler 检查 Cube 与 Vector MTE 的利用率。

## 5. 参考资料

- [cannbot-knowledge: NPU 编译器选项](https://gitcode.com/cann/cannbot-knowledge/blob/2dc417d1e7419f7b6f2f9a926860876ef8ae0887/knowledge/ops/triton/optimizations/techniques/compile_params.md)
- [cannbot-knowledge: 性能优化概览](https://gitcode.com/cann/cannbot-knowledge/blob/2dc417d1e7419f7b6f2f9a926860876ef8ae0887/knowledge/ops/triton/optimizations/techniques/perf_optimization_overview.md)
- [Triton-Ascend 后端编译器（`NPUOptions`）](https://github.com/triton-lang/triton-ascend/blob/main/third_party/ascend/backend/compiler.py)
- [Triton-Ascend：环境变量与编译器选项参考](https://triton-ascend.readthedocs.io/en/v3.6.0/environment_variable_and_compiler_options_reference.html)
