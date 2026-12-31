# 目标、codegen 后端与 microkernel

**收获与耗时。** 读完这 12 分钟，你将能够追踪一次 kernel 选择：从目标能力出发，
经过 catalog 与 renderer，到执行包。

**前置条件。** 先读[流水线与选择](02-pipeline-and-selection.md)和
[厂商接入](../vendors/index.md)。`flagmega query` 命令需要一份源码 checkout。

```{mermaid}
flowchart LR
  H["CompilerHost"] --> T["Target · compile policy"]
  M["TargetMachine · capabilities and topology"] --> T
  T --> C["Backend implementation catalog"]
  C --> P["Propose and select implementation"]
  P --> ABI["Bufferized TIR and execution package"]
  ABI --> TR["Triton · TLE kernels"]
  ABI --> CPP["C++ · FTT source and library"]
  TR --> A["Verified artifact"]
  CPP --> A
```

目标名与 codegen 后端描述的是两种不同的选择。目标可以为设备放置并准备一个操作；
后端则在其 catalog 与下降支持被选中的实现时把它发射出来。

## 负责范围与非目标

| 所有者 | 负责 | 不负责 |
| --- | --- | --- |
| `TargetMachine` | 能力事实、拓扑、架构，以及由硬件推导出的规划约束 | 面向特定负载的整套策略 |
| `Target` | 放置、可用 program、策略钩子与目标扩展 pass | 模板源码与运行时准入 |
| 实现 catalog | 后端特定的实现 ID、家族与查找过滤器 | 图重写的顺序 |
| renderer 与模板 | 从选定绑定与启动事实出发的具体发射 | 隐式候选选择或数值策略变更 |
| 运行时 kernel | 由运行时 adapter 拥有的设备工作，例如运行时数据搬运 helper | 编译器模板展开 |

## 关键权衡与不变量

### 通过共享执行包选择后端

Triton 用 Triton Language Extensions (TLE) 发射 Python kernel。C++ 后端用 FTT 发射
源码并构建原生库。两者消费同一套 buffer plan 与调用 ABI 词汇表，只是绑定、启动
事实与源码段是后端特定的。评审一次后端改动时，对照为它提供 buffer 与调度的执行包。
`examples/06-dreamwaq/esp32p4/` 下的 ESP32-P4 DreamWaQ 示例会构建一个带连续只读
镜像的可执行 bFLT runner。该 runner 从同一套包 ABI 绑定 tensor 与 pool，并在
ESP32-P4 时钟上记录算子时间戳。

硬件能力是候选的准入条件，同时 catalog 也必须为被选中的后端提供一个实现。可选变体
通过正常的提议与选择路径进入编译。声明的 workspace 与同步需求必须在 renderer 消费
它们之前到达 bufferization。

### 12 类导入层级

从共享 helper 往上读这些层级。跨类别的 renderer 导入指向下方层级，而同一类别内部的
导入必须保持无环。

```{mermaid}
flowchart TB
  H["matmul · attention · recurrent · moe · residual · embedding · sampling"]
  Q["quantized · norm"]
  E["tensor · elementwise"]
  D["distributed"]
  C["common helpers"]
  H --> Q --> E --> D --> C
```

这 12 个类别维护在 `flagmega.codegen.categories` 中。上图按允许的导入层级排列它们，
其中包含共享 helper 层。

### 三种设备代码

| 种类 | 放置位置 | 评审者检查 |
| --- | --- | --- |
| Microkernel | `codegen/triton/microkernels/<category>/`，带平台变体 | 被选中的家族、可接受的 shape 与格式、声明的资源 |
| 模板 | `codegen/triton/kernels/` 或 `codegen/cpp/templates/kernels/` | 显式绑定参数与启动假设、规范家族、合法的 Jinja AST |
| 运行时 kernel | `runtime/backends/` 下的后端运行时 kernel 包 | 运行时拥有该操作，且在阻断编译器导入时仍能执行它 |

评审量化变体时，沿着数据类型从 IR 声明与 catalog 条件一路追到模板。scale 舍入的
改动属于显式的数值契约；模板用可用的设备指令去实现那份契约。

## Kernel 家族

Triton kernel 家族位于 `codegen/triton/kernels/<category>/<family>/`。目标变体用
`platforms/<vendor>/<arch>/`，跨家族的 partial 用 `kernels/_shared/`。相关的
`renderers/`、`candidates/`、`microkernels/` 与 `catalogs/` 遵循同样的类别划分。
特定格式的 renderer 用 `renderers/quantized/<format>/`。原生 CUDA helper 属于
`codegen/triton/assets/cuda/<vendor>/<arch>/`。运行时 helper 用
`runtime/backends/triton/kernels/`，其中便携与厂商目录分开。具体路径见
[实时放置矩阵](../vendors/matrix.md#five-axis-placement)。

| 家族 | 变体 | 思路 |
| --- | --- | --- |
| Dense matmul | `packed_k_major_mma_prefetch` | XOR-swizzled 共享预取，保持同一 K32 MMA 顺序 |
| Dense matmul | `packed_k_major_mma_accumulator` | split-K 分区用 FP32 `add_rn` 合并 |
| Block FP8 | `cooperative_wgmma` | 全 grid raw dot，有序 scale 合并 |
| Partitioned linear | `mma`, `wgmma_local` | 每个 K 部分一次 BF16 舍入，FP32 求和 |
| Partitioned block-scaled linear | `local` | K128 部分独立舍入；`P` 保持可见 |
| Matmul GLU | `cooperative_wgmma` | 两阶段屏障，有序合并 |
| Sparse experts gate/up | `cooperative_wgmma` | 分布式 K128 raw dot，保留合并 |
| Sparse experts gate/up | `complete_k_wgmma` | 只量化一次，单个全 K 累加器 |
| KDA input projection | `wgmma_local`, `wgmma`, `mma` | 六个投影，64 行任务，TMA 双缓冲 |
| mHC pre | `cooperative_stream_fma`, `cooperative_contiguous_tf32` | 三个阶段，两次 grid 屏障 |
| FTT | `<ftt/ftt.h>` | 面向 C++ codegen 的静态 shape 与向量 API |

这些变体是显式选择的。Dense 预取保持 K32 MMA 顺序，累加器变体按升序合并等长的 K
切分。SM90 block FP8 与 FP8 GLU 把 FP32 raw dot 与 scale 发布到声明的 scratch，并
保持有序的 scale 合并。Partitioned BF16 linear 在 FP32 求和之前先对每个连续 K 部分
舍入。它的 FP8 对应版本暴露分区维度，并对每个完整的 K128 部分单独舍入。Sparse
expert gate/up 可以发布 partial 做有序合并，也可以只发布一次量化激活、供全 K 输出
任务使用。KDA 的 WGMMA 变体需要完整的 K512 tile，MMA 路径处理带 mask 的 K32 尾部。
协作式 mHC pre 用屏障与芯片可见存储把投影、合并与折叠分开。

### 目标准入与启动几何

目标策略连同实现候选一起选择合法的向量化、打包、分布与 bufferization。NVIDIA 与
RDNA 用拓扑、tile 几何，以及寄存器、共享内存和缓存代价给候选排序。普通的单芯片
BF16 与 FP16 投影可以用独立 CTA 任务和 split-KV attention。在 Hopper 上，对离线
打包的投影，估算可能偏好带 TMA 的协作路径。显式有损重量化要走数值门禁。RDNA3 支持
软件 GGUF 反量化，而原生 FP8 与动态 FP8 expert 路径需要相应能力。SM90 的 routed-bank
与 shared-expert PTX kernel 需要显式 catalog 注册与硬件支持。

`launch.<node>` 提议点可以在 `selected_tir_variants` 中记录一个替代项。手工编写的
候选把 `LaunchGeometry(...).to_data()` 绑定到它被选中的 `tir.<node>` 身份上。内置
策略会保留已评审的几何，除非某个合法替代项能至少改善 2% 的估算周期数。warp 数是
`[1, 32]` 内的 2 的幂，并受 kernel 最小值约束；`maxnreg` 是 `[8, 256]` 内 8 的倍数。
更小的 `max_ctas` 需要动态 mesh 与持久任务映射。`lower-tir` 在分布之后应用该选择。
`ScheduleGeometry` v2 还描述 tile、切分、staging 与传输。`StagedTaskLaunchRecipe` 对照
设备 SM 数量解析 grid，`validate_resources` 检查资源上限。

实现在分配之前，会在其带类型的内存效应中声明 `source_memory_scope` 与逐输入的
`source_memory_scopes`。推断出的覆盖会保留任何语义可见性要求。私有激活需要一个
同所有者的完整副本，且 pool 索引正确。peer 读取的权重与跨阶段 scratch 保留其
共享 scope。

### FTT

FTT 的公共头文件暴露定长 shape view、带 lane 感知的 `cast_elem`、load、store、
归约与 `vmma`。架构分派通过 `<ftt/ftt.h>` 选择
`arch/<vendor>/{arch_types,primitive_ops}.h`。头文件库在其第三方许可证中保留上游
声明。

C++ renderer 把共享描述符投影成标量线程跨步循环，并在需要处投影成 CTA 共享归约。
它的表达式翻译器在证明索引非负之后允许整数除法，并映射 Triton 的逐元素布尔运算符。
不支持的表达式、缺失的 C++ 模板，或不支持的描述符特性（例如生产者/消费者流水线
与 host tensor 描述符）都会导致编译错误。该库暴露
`flagmega_launch(void **arguments, void *stream)`，并在启动前报告其参数个数与 ABI
版本。当厂商编译器无法提供 C++ 资源时，这些资源不被报告。BI-V150 的 Qwen3 1.7B
检查在 9 token 与 47 token 生成上验证了与 Triton 的 greedy token 一致性。

外部 host 注册一个 `CodegenBackend`，在 `CompileOptions` 中选择它的名字，并把该后端
传给 artifact 的写入与加载。后端声明它的附加段，并在 reader 校验完 IR 与 digest 之后
校验自己的描述符。

## 代码强制的护栏

```sh
flagmega lint --rule arch/plugin-isolation --rule arch/layer-dag --json
flagmega lint --rule taxonomy/platform-placement --rule static/jinja-ast --json
flagmega query target nvidia-sm120 --json
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
flagmega query ext CodegenBackend --json
```

从目标查询开始，一处看全 machine、策略、catalog 与 HAL。评审实现时，要放在真正
发射它的那个后端下评审。

## 深入阅读

- [目标](../atlas/subsystems/targets.md#core-types)——machine 与策略声明。
- [Triton codegen](../atlas/subsystems/codegen-triton.md#file-placement)——renderer、候选与模板。
- [C++ codegen](../atlas/subsystems/codegen-cpp.md#module-inventory)——FTT 发射与原生入口。
- [Review Radar](../atlas/radar.md#highest-fan-out)——值得检查的高依赖模块。

## 下一步

读 [ABI、artifact 与运行时](04-abi-artifacts-and-runtime.md)，评审发射器必须交给
独立运行时的东西。
