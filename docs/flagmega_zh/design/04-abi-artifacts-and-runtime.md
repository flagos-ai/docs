# ABI、自校验 v2 artifact 与运行时隔离

**收获与耗时。** 读完这 13 分钟，你将能够顺着执行 ABI，从 bufferized TIR 一路
跟到 artifact 校验、后端选择与设备准入。

**前置条件。** 先读[目标与 codegen](03-targets-and-codegen.md)和
[artifact 指南](../guides/artifacts.md)。校验命令假设你手上已有一个本地构建、来源
可信的 artifact 的路径。

```{mermaid}
flowchart LR
  IR["Bufferized TIR"] --> P["abi.package/v1 · calls, buffers, schedule"]
  IR --> L["abi.programs/v1 · backend launch facts"]
  L --> D["launch_contract_sha256"]
  P --> V["v2 artifact reader checks sections and typed ABI"]
  D --> V
  V --> R["BaseCallGraphRuntime"]
  R --> T["TritonCallGraphRuntime"]
  R --> C["CppCallGraphRuntime"]
  T --> H["DeviceHal"]
  C --> H
```

manifest 指明后端与运行时可读的各个段。reader 校验它们的路径、大小与 digest，并对照
最终的 Python IR 检查执行契约。各段与 schema 见
[artifact 格式](../reference/artifact-format.md)。

## 负责范围与非目标

| 所有者 | 负责 | 不负责 |
| --- | --- | --- |
| L2 包 ABI | 调用调度、参数投影、buffer、资源，以及执行的带类型模型 | Triton JIT 与原生库加载 |
| Artifact reader | v2 manifest 校验、段完整性、IR/ABI 一致性 | 重新编译或修复候选 |
| `BaseCallGraphRuntime` | 调用图绑定、分配、校验与生命周期 | renderer 契约与目标启发式 |
| 对等的 Triton 与 C++ adapter | 后端特定的启动准备与调用 | 从模型 IR 编译缺失的 program |
| `DeviceHal` | 通过运行时 host 完成的设备与资源准入 | 模型选择或编译器策略 |

## 关键权衡与不变量

### 把调度绑定到它的实现

| 字段或段 | 评审不变量 |
| --- | --- |
| `abi.package/v1` | 持久化的包描述符与从最终 IR 推导出的调度、绑定和 buffer 一致。 |
| `abi.programs/v1` | 后端启动事实携带 IR 语义哈希，并与声明的 program 几何和绑定一致。 |
| `codegen.launch_contract_sha256` | 该 digest 把规范化启动事实绑定到最终 IR 语义哈希上。 |
| 后端源码或库 | 每个运行时可读的载荷都有对应的 manifest 段。Triton 检查源码声明，C++ adapter 在使用调用槽位之前检查原生 program 表。 |
| 只读数据 | 打包字节或源码快照遵循显式的索引与 digest 方案。 |

IR 与 ABI 之间的这种重复，给了 reader 一份独立的一致性检查。当绑定或调度发生变化
时，从已校验的 IR 重新构建 artifact，让打包的契约与发射的代码一起生成。

### 运行时 host 组合对等体

```{mermaid}
classDiagram
  class BaseCallGraphRuntime
  class TritonCallGraphRuntime
  class CppCallGraphRuntime
  class DeviceHal {
    <<Protocol>>
  }
  BaseCallGraphRuntime <|-- TritonCallGraphRuntime
  BaseCallGraphRuntime <|-- CppCallGraphRuntime
  BaseCallGraphRuntime --> DeviceHal
```

`RuntimeHost` 独立于编译器组合来注册 adapter 与 HAL。运行时加载使用受限的 artifact
reader 模块、核心 schema 与 ABI。运行时层不依赖编译器、目标、pass、codegen 或导入器
模块。

这让部署只聚焦于发射出来的包，以及被选 adapter 与设备的前置条件。评审部署行为时，
检查 manifest 中指明的确切源码与库。

## 物理存储与 bufferization

![白盒静态内存池、双后端与静态瓶颈扫描器](../assets/diagrams/whitebox-ir-analysis.svg)

`MemSpan` 分析追踪别名、生命周期、对齐与容量。在逻辑坐标与本地分片坐标下都被证明
连续、且同属一个所有者的切片，会成为带类型的 `F.tir.buffer_subspan` view，保留其
父级的 stride 与生命周期。非连续读取、所有者变化、强制快照以及不兼容的逃逸 ABI，都
需要一次物化拷贝。只读别名需要带类型的证明，例如
`OpDefinition.zero_copy_input_index`。仅仅保持字节不变，不足以授权对不透明或带步长
布局的 view。

`PlanTIRAlignments` 在 `LowerTensorSubspans` 与 microkernel 提议之前设置
`T.prim_parameter(..., alignment_bytes=...)`。对齐跟随别名与可复用的函数边界，必要时
对所有者 stride 做填充。候选准入使用这份 ABI。要改变存储权衡，就在对齐与 subspan
下降之前续跑。同芯片跨所有者的 Boxing 声明芯片作用域的读取，并使用已证明的分量
stride 与所有者坐标，无需规范化 staging 拷贝即可保留 lane。

用 `--bufferize-opt-level fast` 选择确定性的 first-fit，或用 `optimized` 选择 CP-SAT
高水位最小化，再加可选的复用冲突消减。两种模式共享校验与同步检查。求解器在多个
目标之间共享一份预算，并记录边界与证明状态。一个匹配的对齐存活峰值边界可以证明
同时根最优。要改变模式，从 Bufferize 之前续跑。在不带该 flag 的情况下续跑一个已
分配的 checkpoint，会保留已保存的模式。

持久窗口声明字节大小、对齐、零初始化与有序的 program 使用者。已校验的不相交区间
跟随芯片 scratch arena，并在模块生命周期内持续存在。普通函数保留其原有的 scratch
边界。program 仍须在复用内存之前证明 peer 读取已完成。规划器从依赖与 fence 推导
完成生命周期，最终同步会重新检查每一个复用风险。目标可以序列化一个
`memory_synchronization_protocol`，它参与模块哈希，并在目标策略续跑时刷新。

## Program 分区与完成

`kernel_program_partition` 把符号、启动几何与被选中的调用身份绑定到一个完全合法化
的入口。串行启动保留原有的存储所有者，并用调用者 stream 上的完成替换本地 grid
顺序。跨芯片顺序保持显式。

一个在每个 program 上都带 `depends_on` 的直线分区使用
`flagmega.kernel-programs/v3-dag-completion`。生命周期包含无序使用者，codegen 拒绝
互相冲突的无序效应。stream 遵循链覆盖，而 event 保护 join、输出发布与 scratch 复用。
运行时会对照最大并发前沿校验合并的资源驻留，并在 capture 之前选定一个公共的偏好
共享内存 carveout。需要 peer 访问的 program 需要设备会合与协作驻留。需要独立会合
通道、可写外部别名以及不兼容物理 grid 的无序 peer program 会被拒绝。

`flagmega.kernel-programs/v4-functions` 让多次调用复用同一个编译好的 GPU 入口。
其身份包含被调函数、几何、物理 stride 与保留的 fence。每次调用保留自己的地址、
取值、描述符来源与 scratch。运行时从带类型的 TIR 重建 join 与绑定证明。
`FunctionStage` 与 `outline_function_stages` 可以在分配之前、于某个图 checkpoint 上
暴露可复用的纯阶段。它们把可变效应保留在第一个阶段，并要求在改变函数边界之后重新
给出 ABI、分配与同步证明。

当被选中的实现为每个逻辑所有者证明了一个完整且不相交的输出分区时，`tasks_per_owner`
扩展允许使用扁平 grid。物理 grid 先排所有者再排任务，并保留存储坐标。DAG 中的
donation 要求所有其他读取者都先于捐赠调用，包括经由 view 与包装的情形。无序读取者
则保持该值为借用状态。

## 代码强制的护栏

```sh
flagmega lint --rule arch/runtime-isolation --rule arch/layer-dag --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query ext DeviceHal --json
flagmega artifact verify "$ARTIFACT" --json
```

校验之前，把 `ARTIFACT` 设为本地 artifact 目录。源码门禁检查运行时的导入面。运行时
架构测试还会在阻断编译器导入的情况下演练已校验 artifact 的加载。

```sh
python -m pytest tests/architecture/test_runtime_compiler_isolation.py -q
```

## 深入阅读

- [ABI](../atlas/subsystems/abi.md#core-types)——包、program 与资源描述符。
- [Artifact](../atlas/subsystems/artifacts.md#module-inventory)——manifest 与 reader 检查。
- [运行时](../atlas/subsystems/runtime.md#core-types)——基础运行时、对等体与 HAL。
- [Review Radar](../atlas/radar.md#highest-fan-in)——对稳定性敏感的共享模块。

## 下一步

读[数值契约、lint 与 query](05-numerics-and-gates.md)，了解把结构正确性与数值、
优化证据连起来的那些检查。
