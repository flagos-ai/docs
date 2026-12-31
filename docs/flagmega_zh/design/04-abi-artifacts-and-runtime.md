# ABI、自验证 v2 Artifact 与运行时隔离

**阅读目标与耗时。** 在 13 分钟内，你将能够把执行 ABI 从 bufferized TIR 一路追踪过 artifact 验证，直至后端选择与设备准入。

**前置条件。** 请先阅读[Target 与代码生成](03-targets-and-codegen.md)以及 [artifact 指南](../guides/artifacts.md)。下文验证命令假设你已具备本地构建的可信 artifact 路径。

```{mermaid}
flowchart LR
  IR["Bufferized TIR"] --> P["abi.package/v1 · 调用、缓冲区、调度"]
  IR --> L["abi.programs/v1 · 后端启动事实"]
  L --> D["launch_contract_sha256"]
  P --> V["v2 Artifact 读取器校验区段与类型化 ABI"]
  D --> V
  V --> R["BaseCallGraphRuntime"]
  R --> T["TritonCallGraphRuntime"]
  R --> C["CppCallGraphRuntime"]
  T --> H["DeviceHal"]
  C --> H
```

Manifest 声明了后端类型以及运行时可读区段。读取器会逐一校验其路径、大小与摘要，并将执行契约与最终 Python IR 进行交叉核对。[Artifact 格式参考](../reference/artifact-format.md)列出了所有区段与 schema。

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 所有者 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| L2 执行包 ABI | 调用调度、参数投影、缓冲区、资源以及类型化执行模型 | Triton JIT 与原生动态库加载 |
| Artifact 读取器 | v2 manifest 校验、区段完整性与 IR/ABI 一致性检查 | 重新编译或修复候选 |
| `BaseCallGraphRuntime` | 调用图绑定、内存分配、校验与生命周期管理 | 渲染器契约与 target 启发式策略 |
| 对等的 Triton 与 C++ 适配器 | 后端专属的启动准备与调用派发 | 从模型 IR 编译缺失的程序 |
| `DeviceHal` | 通过运行时 Host 执行设备与资源准入 | 模型选择或编译器策略 |

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="bind-the-schedule-to-its-implementation"></a>
### 将调度与实现牢牢绑定

| 字段或区段 | 评审不变量 |
| --- | --- |
| `abi.package/v1` | 持久化的执行包描述符必须与最终 IR 导出的调度、绑定和缓冲区完全一致。 |
| `abi.programs/v1` | 后端启动事实携带 IR 语义哈希，且与声明的程序几何和绑定一致。 |
| `codegen.launch_contract_sha256` | 该摘要将规范化的启动事实绑定至最终 IR 语义哈希。 |
| 后端源码或原生库 | 每个运行时可读载荷都对应一个 manifest 区段。Triton 会校验源码声明，C++ 适配器则在使用调用槽位前校验原生程序表。 |
| 只读数据 | 打包字节或源码快照遵循显式索引与摘要方案。 |

IR 与 ABI 之间的冗余描述为读取器提供了独立的一致性校验手段。每当绑定或调度发生变化，请从已验证的 IR 重新构建 artifact，以确保封装契约与发射代码同步生成。

<a id="runtime-hosts-compose-peers"></a>
### 运行时 Host 装配对等后端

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

`RuntimeHost` 独立于编译器装配来注册适配器与 HAL。运行时加载仅使用受限的 artifact 读取模块、核心 schema 与 ABI，运行时层不依赖任何编译器、target、pass、代码生成或 importer 模块。

这种隔离使部署仅聚焦于已发射的执行包以及所选适配器和设备的前置环境。评审部署行为时，可直接核查 manifest 中具名列出的源码与原生库。

<a id="physical-storage-and-bufferization"></a>
## 物理存储与缓冲区分配

![白盒静态内存池、双后端与静态瓶颈扫描器](../assets/diagrams/whitebox-ir-analysis.svg)

`MemSpan` 分析跟踪别名、生命周期、对齐与容量。在逻辑坐标与局部 shard 坐标下均被证明连续的同所有者切片，会转为类型化的 `F.tir.buffer_subspan` 视图，保留父缓冲区的跨步与生命周期。非连续读取、跨所有者访问、强制快照以及不兼容的逃逸 ABI 均需物化拷贝。只读别名必须具备类型化证明（如 `OpDefinition.zero_copy_input_index`）；仅靠字节等价性不足以授权对不透明或带跨步布局创建视图。

`PlanTIRAlignments` 会在 `LowerTensorSubspans` 与微内核提案前设置 `T.prim_parameter(..., alignment_bytes=...)`。对齐约束会沿别名及可复用函数边界传播，并在必要时对所有者跨步做填充；候选准入以此 ABI 为准。若需调整存储权衡，应在对齐规划与 subspan lowering 之前恢复编译。同芯片跨所有者的 Boxing 声明芯片级作用域读取，利用经证明的分量跨步与所有者坐标，在无需规范中转拷贝的前提下保留 lane 结构。

可通过 `--bufferize-opt-level fast` 选择确定性首次适应（first-fit）算法，或使用 `optimized` 启用 CP-SAT 峰值显存最小化并可选叠加复用冲突削减。两种模式共享验证与同步检查；求解器在各目标间共享同一时间预算，并记录上下界与证明状态。当解与对齐后的活跃峰值下界吻合时，即可证明同时达到根节点最优。如需切换模式，请从 Bufferize 之前恢复；不带该标志恢复已分配的 checkpoint 会保留既有模式。

持久化窗口（persistent window）声明字节大小、对齐、零初始化及有序的程序使用者。经验证互不相交的区间紧随芯片临时内存区（scratch arena），并在模块生命周期内持久存在；普通函数保持原有 scratch 边界。程序在复用内存前仍须证明对端读取已完成：规划器依据依赖边与内存屏障推导完成生命周期，最终同步阶段则复核每一处复用冒险。Target 可序列化 `memory_synchronization_protocol`，该协议参与模块哈希并在 target 策略恢复时刷新。

<a id="program-partitions-and-completion"></a>
## Program 分区与完成语义

`kernel_program_partition` 将符号、启动几何及选定的调用标识绑定到完整合法化的入口。串行启动保留原始存储所有者，并以调用方流（stream）上的顺序完成替代局部网格顺序；跨芯片顺序仍保持显式。

若直线分区中每个程序都携带 `depends_on`，则采用 `flagmega.kernel-programs/v3-dag-completion`。生命周期分析涵盖无序使用者，代码生成会拒绝存在冲突的无序副作用。多流分配遵循链覆盖（chain cover），事件（event）用于保护汇合点、输出发布与 scratch 复用。运行时会对照最大并发前沿校验组合资源驻留性，并在图捕获前选定统一的共享内存 carveout 偏好。对等访问程序需要设备会合（rendezvous）与协作驻留；需要独立会合通道的无序对等程序、可写外部别名及不兼容的物理网格均会被拒绝。

`flagmega.kernel-programs/v4-functions` 允许多个调用点复用同一个已编译 GPU 入口，其标识包含被调函数、启动几何、物理跨步以及保留的屏障；每次调用独立维护自身地址、值、描述符来源与 scratch。运行时从类型化 TIR 重建汇合与绑定证明。`FunctionStage` 与 `outline_function_stages` 可在内存分配前的计算图 checkpoint 上暴露可复用的纯计算阶段；它们将可变副作用保留在第一阶段，并在修改函数边界后要求重新生成 ABI、分配与同步证明。

当所选实现能够证明对每个逻辑所有者存在完整且互不相交的输出划分时，`tasks_per_owner` 扩展允许使用平坦网格；物理网格按先所有者后任务排序，并保持存储坐标不变。DAG 中的缓冲区捐赠（donation）要求所有其他读取者（包括经由视图与包装函数的读取者）均早于捐赠调用；若存在无序读取者，该值将保持借用状态。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --rule arch/runtime-isolation --rule arch/layer-dag --json
flagmega query deps runtime --json
flagmega query symbols runtime.programs.call_graph_runtime --json
flagmega query ext DeviceHal --json
flagmega artifact verify "$ARTIFACT" --json
```

验证前请将 `ARTIFACT` 设为本地 artifact 目录。源码门禁检查运行时 import 面；运行时架构测试还会在屏蔽编译器 import 的条件下验证 artifact 加载。

```sh
python -m pytest tests/architecture/test_runtime_compiler_isolation.py -q
```

<a id="drill-down"></a>
## 深入查看

- [ABI](../atlas/subsystems/abi.md#core-types)：查看执行包、程序与资源描述符。
- [Artifacts](../atlas/subsystems/artifacts.md#module-inventory)：查看 manifest 与读取器校验逻辑。
- [Runtime](../atlas/subsystems/runtime.md#core-types)：查看基础运行时、对等后端适配器与 HAL。
- [Review Radar](../atlas/radar.md#highest-fan-in)：查看对稳定性敏感的高扇入共享模块。

<a id="next"></a>
## 下一步

继续阅读[数值契约、Lint 门禁与 Agent 查询](05-numerics-and-gates.md)，了解连接结构正确性与数值、优化证据的各项检查。
