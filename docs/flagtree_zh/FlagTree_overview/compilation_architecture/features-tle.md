# TLE-Lite、TLE-Struct 和 TLE-Raw

本节介绍 TLE-Lite、TLE-Struct 和 TLE-Raw 以及它们在编译过程中的处理方式。

## TLE-Lite、TLE-Struct 和 TLE-Raw 简介

TLE-Lite、TLE-Struct 和 TLE-Raw 是编译器语言，位于 AI 生态系统的中间层。上层通过图编译器和算子库连接 AI 框架，下层连接各种硬件运行时。

下图展示了 TLE-Lite、TLE-Struct 和 TLE-Raw 在 AI 生态系统中的位置。

![alt text](../../assets/images/three-level-tle.png)

这三种编译器语言为不同用户提供了不同级别的性能优化：

- TLE-Lite 允许用户以最小的改动修改现有的 Triton 内核，同时兼容各种硬件后端。可供算法工程师在快速优化场景中使用。
- TLE-Struct 允许用户为不同硬件架构（如 GPGPU 和 DSA）的不同集群显式定义计算与数据之间的结构化映射。可供对目标硬件特性和优化有一定了解的开发者使用。
- TLE-Raw 允许用户直接修改厂商的原生编程语言。可供对目标硬件有深入了解的开发者使用，这些开发者主要是性能优化专家。

Hints、TLE-Lite 和 TLE-Struct 最终将通过 FLIR（即 FlagTree IR）lowering 到 LLVM（低级虚拟机）IR（中间表示），而 TLE-Raw 将通过相应语言的编译管线（如厂商的私有编译器）lowering 到 LLVM IR。最终，它们将被链接在一起，共同生成一个完整的内核，供运行时加载和执行。

跨卡/跨节点的底层通信也按层级划分：TLE-Lite 和 TLE-Struct 的分布式原语通过 FlagCX 完成跨设备通信；TLE-Raw 更底层，与 Raw 处于同一级别，通过 NVSHMEM 直接提供设备端通信接口，且 NVSHMEM 仅用于 NVIDIA 卡。在 HCU 后端，FlagCX/RDMA 传输还取决于各 rank 所选的 SHCA 接口之间能否互通；接口选择指引见[使用 TLE-Lite](/user_guide/use-tle-lite.md)。

下图展示了 TLE-Raw 与现有 DSL（TileLang 和 cuTile）以及必要的库和工具（PyCUDA 和 MLIR Pybind）的兼容性，以及其在 AI 生态系统中的位置。

![alt text](../../assets/images/tle-raw.png)

有关如何使用 TLE，请参见[使用 TLE-Lite](/user_guide/use-tle-lite.md)、[使用 TLE-Struct](/user_guide/use-tle-struct.md) 和[使用 TLE-Raw](/user_guide/use-tle-raw.md)。

## TLE 在编译过程中的处理

- 目的和范围
  - 扩展 Triton，提供显式的共享内存和张量内存管理、通过张量内存加速器（TMA）进行异步数据移动，以及针对 NVIDIA Hopper 级 GPU 优化的流水线控制（目前）。
  - 前端 API 位于 `tle` 下，lowering 到自定义 MLIR 方言，并由 `tle` 下的 Pass 处理。
- 前端 DSL 层（Python）
  - `tle.language.core` 重写了关键的 `tl` 内置函数，以附加额外的属性（例如 `"tt.load.async"`），并返回表示共享或张量内存分配的 `buffered_tensor` 句柄（core.py）。例如，关键的 `tl` 内置函数包括 `load`、`alloc`、`copy`、`local_load`、`local_store` 和循环辅助函数。
  - GPU 特定的辅助函数在 GPU 中定义布局（`swizzled_shared_layout`、`nv_mma_shared_layout` 等）、作用域（`smem`、`tmem`）以及 `buffered_tensor` 语义。这些语义包装了 IR memdesc 类型，同时保持 Triton 风格的类型检查。
  - 用户在 `@triton.jit` 内核中导入这些符号（例如 `tle.alloc`、`tle.copy`、`tle.pipeline`），以分配 SMEM 瓦片、启动异步拷贝或编排分阶段循环。
- 语义验证
  - `semantic.py` 中的 `TLESemantic` 与 Triton 的语义层并行运行。它在 lowering 之前验证形状、数据类型和拷贝兼容性，提供早期错误消息并适配 constexpr 输入。
  - 语义辅助函数调用自定义 builder 钩子（通过 C++ 桥接暴露），以生成 `LocalAllocOp`、`TMACopyOp` 等，确保 Python API 与 TTIR 构造一一映射。
- TLE-Raw 和 EDSL 层
  - TLE-Raw（raw）暴露了一个轻量级的基于 MLIR 的 EDSL（嵌入式领域特定语言），用于直接编写方言特定的内建函数。像 `@dialect(name="mlir")` 这样的装饰器通过 `EdslMLIRJITFunction` 从 Python AST 构建 LLVM IR，使后端开发者能够在高层 Triton 语法之外原型化内核或辅助操作。
  - TLE-Raw 运行时（`call()` 辅助函数）物化 `tle::DSLRegionOp` 节点，其主体随后由 Pass 内联。
- C++ 桥接和方言
  - `triton_tle.cc` 在 Triton 的 `TritonOpBuilder` 上注册了额外的 builder 方法（创建编码属性、memdesc 类型、TMACopy 操作、DSL 区域），并通过 `pybind11` 将新的 Pass 和原始 IR 辅助函数连接到 Python。
  - MLIR 方言位于 dialect 目录中，包含 IR 定义以及 Analysis、Conversion 和 Transforms 基础设施，与上游 Triton 的惯例保持一致。
- Pass 和 Lowering 管线
  - Pass 注册在 `Passes.td` 中定义，并作为 Python API 暴露，包括 `add_early_assign_memory_space`、`add_lower_async_load`、`add_lower_tma_copy`、`add_tle_convert_arg_to_memdesc`、`add_tle_dsl_region_inline`。
  - 关键转换：
    - Early Assign Memory Space 将标记为 `tt.memory_space="shared_memory"` 的张量重写为显式的本地分配和存储序列，并移除该属性，为后续 Pass 暴露具体的 SMEM 操作（`TleEarlyAssignMemorySpace.cpp`）。
    - Lower Async Load 查找标记为 `"tt.load.async"`（由 `tle.load` 设置）的加载操作，并将其转换为 Hopper 风格的异步拷贝加提交或等待链，为 `LocalLoadOps` 提供数据。它还会去重冗余分配（`TleLowerAsyncLoad.cpp`）。
    - Lower TMA Copy 将高层 `TMACopyOp`（由 `tle.copy` 使用张量描述符生成）lowering 为 NVIDIA TMA 内建函数，处理 GM→SMEM 和 SMEM→GM 两个方向，并进行屏障管理（`TleLowerTmaCopy.cpp`）。
    - Convert Arg To MemDesc 通过插入临时的本地分配和加载序列，在 DSL 区域内物化兼容 memdesc 的操作数和结果。这使得通用的 Triton Pass 能够对这些操作数和结果进行推理（`ConvertArgToMemDesc.cpp`）。
    - DSL Region Inline 将 `tle::DSLRegionOp` 主体拼接到周围的 CFG（控制流图）块中，在 TLE-Raw 内核被 lowering 后，将 yield 替换为分支（`DSLRegionInline.cpp`）。
- 后端分发
  - 后端特定逻辑目前针对 NVIDIA（参见 `nvidia` 以及在 Pass 内部使用 `triton::nvidia_gpu` 内建函数）。其他硬件后端可以通过复用 TLE-Raw DSL 和 Pass 钩子，并在 `third_party/<backend>/backend/compiler.py` 下实现自己的 lowering Pass 和编码来添加。此扩展机制与 HINTS 的分发方式类似。
  - 从 `triton_tle.cc` 导出的 Pass 包装器允许每个后端在组装其管线时仅选择其支持的 Pass。例如，NVIDIA 启用 TMA lowering，而其他后端可能在内存空间标记后停止。
- 测试和示例
  - `tle` 下的集成测试涵盖流水线循环、GEMM 和 TMA 拷贝的端到端内核。这些测试确保 Python API、语义检查和 Pass 之间的一致性。
  - 开发者在修改 Python DSL 或 MLIR Pass 后，可以运行 `python/test/tle/run_tests.py` 来快速捕获回归问题。
- 扩展 TLE
  - 新的 API 应遵循既定的模式：添加带有语义验证的 Python 表面操作 → 暴露必要的 builder 钩子 → 创建和扩展方言操作 → 添加 lowering Pass 并为后端注册。
  - 将布局和作用域抽象集中在 `types.py` 中，以便在不触及用户代码的情况下切换未来的硬件（例如张量内存），并在 `Passes.td` 中记录任何新的 Pass。
## Common IR

Common IR 是 FlagTree 置于 TLE 前端产出的 Triton IR 与各后端硬件方言之间的中间层。TLE-Lite、TLE-Struct 与 TLE-Raw 把 buffer、view 与流水线语义保留在 Common IR 中，而不是直接 lowering 到某一家厂商方言，因此后端可以显式拿到存储层次、计算单元绑定与同步意图。

![alt text](../../assets/images/flagtree-common-ir-architecture.png)

该方言在 [FLIR](https://github.com/flagos-ai/flir) 中定义，名称为 `tile`，它编码：

- **存储层次**：DSA 上的 GM、L1、L0A、L0B、L0C 与 UB，以及 GPU 上的 global、shared、local 与 register 空间。
- **计算单元绑定**：Cube、Vector、MTE2 与 MTE3。
- **数据布局**：ND 与 NZ fractal。
- **Buffer 策略**：单 buffer 与双 buffer。
- **跨单元同步**：`tile.set_flag`、`tile.wait_flag` 与 `tile.pipe_barrier`。
- **异步计算**：`tile.cube_launch` 与 `tile.cube_wait`。

数据由两种类型承载：

|类型|含义|
|---|---|
|`!tile.buf<[shape], dtype, space>`|在特定存储空间中分配的可变 buffer。|
|`!tile.tensor<[shape], dtype, space>`|某个存储空间中数据的不可变视图，通常是 `tile.to_tensor` 或 `tile.load` 的结果。|

该方言包含以下操作：

|操作|用途|
|---|---|
|`tile.alloc`|在特定存储空间中分配 buffer。|
|`tile.subview`|从 buffer 中取出子视图。|
|`tile.gm_offset`|按多维步长计算全局内存偏移。|
|`tile.copy`|在内存区域之间拷贝，可选布局转换。|
|`tile.load` / `tile.store`|从全局内存加载到本地内存，以及写回。|
|`tile.to_tensor` / `tile.store_tensor`|把 buffer 转换为 ranked tensor 值，以及把 tensor 值写入 buffer。|
|`tile.vec_fill`|在 Vector 单元上用标量填充 buffer。|
|`tile.cube_launch` / `tile.cube_wait`|在 Cube 单元上发起异步矩阵乘，并等待其完成。|
|`tile.reduce` / `tile.elemwise` / `tile.broadcast` / `tile.cast`|按轴归约、逐元素运算、广播与类型转换。|
|`tile.set_flag` / `tile.wait_flag` / `tile.pipe_barrier`|跨单元标志与单元内流水屏障。|
|`tile.set_layout`|为 tensor 值指定布局。|

各后端在自身管线继续之前，把 Common IR 转换为自己的方言：

|后端|转换|
|---|---|
|GPU 构建|`CommonIRToTTGIR` 把 `tile.alloc` 转为 `ttg.local_alloc`（结果为 `!ttg.memdesc`），并消解临时的 buffer 桥接；见下文「可选的 GPU CommonIR Lowering」一节。|
|昇腾|`CommonIRToHIVM` 把 `tile.alloc` 改写为 `memref.alloc`、`tile.copy` 改写为 `hivm.copy`、`tile.load` / `tile.store` 改写为 `hivm.load` / `hivm.store`，同步操作改写为 HIVM 同步。|
|MetaX|在进入 TTGIR 管线前运行 CommonIR pass，处理显式布局、异步拷贝合并、异步组 lowering 与共享内存布局优化。|

FEP-0095 的 `Implemented` 范围是 Triton 3.5 线上的昇腾 910B/910C 概念验证，即 `tle.dsa` → Common IR → linalg IR → NPU 二进制；它并不构成生产级的 DSA/GPGPU 统一路径。FEP-0166 的昇腾与 MetaX 优化工作状态为 `Provisional`，见[FLIR：统一中间层](flir.md)。关于如何启用 Common IR 并据此编写 kernel，见[使用 Common IR](../../user_guide/use-common-ir.md)。

## 可选的 GPU CommonIR Lowering

各后端在编译期决定 TLE GPU Lowering 是否经过 CommonIR。CommonIR 构建中，前端先将结构化 buffer 操作保留为 CommonIR TileIR，再转换为原生 TTGIR：

```{code-block} text
tle.gpu.* -> tile.* / !tile.buf -> CommonIRToTTGIR -> 原生 TTGIR
```

该路径显式表达前端 buffer 语义，不改变 NVIDIA 后端最终接收的 IR 约定。`CommonIRToTTGIR` pass 必须在进入后续 TTGIR 管线前，消除全部 `tile.*`、`!tile.buf` 以及临时的 buffer-to-memdesc 桥接。

`enflame`、`hcu`、`iluvatar`、`metax`、`mthreads` 构建默认自动下载 [FLIR](https://github.com/flagos-ai/flir) 到 `third_party/flir` 并编译 CommonIR 支持；`ascend` 与 `tsingmicro` 构建同样使用 FLIR。NVIDIA 与 AMD 构建默认不编译 CommonIR；在 NVIDIA 上需在安装时显式开启：

```{code-block} bash
FLAGTREE_COMMON_IR=1 python -m pip install -e . --no-build-isolation
python test/CommonIR/native_matmul_gpu.py
```

环境变量 `FLAGTREE_COMMON_IR` 设置内部 CMake 变量 `FLAGTREE_COMMON_IR_ENABLED`。开启时，C++ 构建定义 `__FLAGTREE_COMMON_IR__`，向 Python 暴露一个统一的能力查询接口，并仅在此构建中注册 CommonIR dialect 和 conversion pass。不要同时设置 `FLAGTREE_BACKEND`。该变量同时作用于构建期与运行期。构建期设 `FLAGTREE_COMMON_IR=0` 跳过编译 CommonIR 支持，这也是 NVIDIA 与 AMD 的默认行为；运行期，含 CommonIR 支持的构建**默认走 CommonIR 路径**，在启动进程前设 `FLAGTREE_COMMON_IR=0` 可回退到原生 TTGIR 路径，不含 CommonIR 支持的构建始终走原生路径、该变量不起作用。开启或关闭编译支持仍需重新构建 FlagTree，因为它不是逐 kernel 的选项。NVIDIA 的 CommonIR 适配仍在进行中，尚未默认启用。

支持的 GPU buffer 形式如下：

|TLE / 前端形式|CommonIR 形式|原生 TTGIR 结果|
|---|---|---|
|`tle.gpu.alloc`（SMEM；CommonIR 不支持 alias）|`tile.alloc` / `!tile.buf<..., #shared>`|`ttg.local_alloc` / `!ttg.memdesc`|
|`tle.gpu.copy`（整个 buffer 的指针拷贝）|`tile.copy`|同步或异步 TTGIR 拷贝操作|
|`buf.load()`|`tile.to_tensor`|`ttg.local_load`|
|`buf.store(value)`|`tile.store_tensor`|`ttg.local_store`|
|buffered-tensor 的 slot / view|`tile.subview`|memdesc subview|
|本地 buffer 上的 `tle.gpu.local_ptr`|临时的 `!tile.buf` 到 `!ttg.memdesc` 桥接|已有 TLE local-pointer 操作|
|`tle.gpu.wgmma` 的共享内存操作数，包括转置|buffer-to-memdesc 桥接|已有 descriptor view 和 WGMMA Lowering|

`buf` 是 `tle.gpu.buffered_tensor`，其 `load()` / `store(value)` 方法在原生与 CommonIR 构建中使用相同写法。原生构建通过 `tle.gpu.local_ptr` 和 `tl.load` / `tl.store` 实现；CommonIR 构建保留整个 buffer 的 TileIR 操作，直到 conversion 阶段。原实验接口 `tle.gpu.to_tensor(buf)` / `tle.gpu.store_tensor(value, buf)` 改用这两个方法，不保留旧名称别名。

TMA descriptor 拷贝经过 buffer-to-memdesc 桥接后，保留已有 TMA 操作。GM 到 shared 的 TMA 拷贝还会保留用户提供的完成屏障和预期字节数，屏障参数校验沿用原生路径。

CommonIR 构建目前会对下列形式给出明确的前端错误，而不是静默绕过 CommonIR：

- 带 alias 的 `tle.gpu.alloc` buffer；
- 带 mask 的 `tle.gpu.copy`，或在 GM 到 shared 的 TMA 拷贝之外使用完成屏障；
- remote-buffer `tle.gpu.local_ptr`；
- 普通指针拷贝携带 offsets（应改为对指针操作数本身添加偏移）。

构建完成后，可运行以下针对性检查：

```{code-block} bash
python -m pytest -q test/CommonIR/test_gpu_semantics.py
python -m pytest -q test/CommonIR/test_gpu_wgmma_bridge.py python/test/tle/integration/test_tle_tma_copy.py
python -m pytest -q python/test/tle/unit/test_tle_whitelist.py
python -m pytest -q python/test/tle/unit/test_tle_gpu_buffer_access.py
lit -sv --filter='gpu-tileir' build/cmake.*/test
```

lit 用例同时检查中间 TileIR 约定，以及最终 TTGIR 中不存在 CommonIR 操作或未消除的桥接 cast。
