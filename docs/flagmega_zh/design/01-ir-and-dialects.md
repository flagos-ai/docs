# 核心 IR、融合与 Dialect

**阅读目标与耗时。** 在 12 分钟内，你将能够从 op 声明一路追踪到类型化 checkpoint，并在归属边界上评审 fusion 或 dialect 改动。

**前置条件。** 请先阅读[系统分层](00-architecture.md)，并参考[快速入门](../start/quickstart.md)获取一个小型可信 checkpoint，以便运行下文验证命令。

```{mermaid}
flowchart LR
  Core["L1 · 中立算子声明"]
  Dialect["L4 · Dialect 算子声明"]
  Registry["类型化算子注册表"]
  Stub["生成的构造器与匹配器存根"]
  Build["IRBuilder 与类型化 SSA"]
  Fusion["封闭的类型化 Fusion 体"]
  Check["已验证的 Python checkpoint"]
  Eval["L2 · 参考求值器提供者"]

  Core --> Registry
  Dialect --> Registry
  Registry --> Stub & Build
  Fusion --> Build
  Build --> Check
  Eval -->|"实现参考语义"| Registry
```

Op 描述的是带类型的语义。验证器可以在编译器选定 target 之前检查导入后的计算图，而后端则可消费后续已附带显式布局（placement）与启动决策的 checkpoint。

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 所有者 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| L1 `ir/` | 类型化 SSA、构建器、验证逻辑、中立 op 与 checkpoint 源码生成 | 芯片后端、kernel 调度策略与参考求值分发实现 |
| `pattern_match/` | 针对算子词表的类型化模式匹配 | 选择代价模型与重写调度 |
| L4 `dialects/` | 外部算子插件的扩展注册 | 从 L1 反向指向插件包的依赖边 |
| L2 求值器提供者 | 已注册 op 的参考计算行为 | 决定由哪个硬件候选实现某次调用 |

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="module-identity-and-serialization"></a>
### 模块标识与序列化

一个 `IRModule` 包含类型化 SSA 函数、入口函数、常量配方（constant recipe）、编译器元数据以及 stage 与 dialect 声明。张量类型携带维度与元素类型；向量类型包含 lane 几何信息；分布式类型则携带 placement 与 SBP。每个 checkpoint 都会记录其语义哈希与父哈希，使人工或自动编辑能够在后续 stage 中被完整追踪。

```python
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
```

`emit_module` 写出的是可执行 Python 构建脚本；加载时会执行这些构建器，因此只应加载可信 checkpoint。CLI 会对照目标边界验证结果，并可渲染便于阅读的 `.script` 或 `.il` 伴生文件。其中的局部 SSA 名称会在行尾注释里保留原始节点 ID。`weights { ... }` 分组使用独立的 `%w0` 显示编号序列，用于展示经证明的常量表达式与冻结配方。常量参数的证明会考察全部调用点；若调用方上下文不完整，相关表达式会保留在计算主体中。Splat 保持压缩表示，且打印过程无需加载权重数据。这些展示层优化不会改变 Python 源码、语义标识或选择 ID。

<a id="one-operator-declaration"></a>
### 单一算子声明

`@op_definition` 将类型化 op 与其注册名称及参数签名绑定在一起。基于这些定义生成的存根（stub）向编辑器和类型检查工具暴露构造器与匹配模式。评审 op 改动时，应同时对照其声明、参考行为以及各调用点；存根检查会捕获遗漏更新的生成接口。

当某个算子表达的是特定向量或硬件词表专属语义时，可通过 dialect 添加类型化扩展。Dialect 算子模块可以复用中立 IR，并在同一 dialect 内组合算子。L1 通过暴露注册契约保持对扩展的独立性，具体 dialect 的安装发生在顶层装配阶段。内置 target 共享 `ir/ops/` 中的算子，后端实现选择则存放在 target catalog 中。

以这种方式划分词表，使中立 op 能在 importer、求值路径和各后端之间充分复用；同时 dialect op 依然具备精确的类型与验证契约，下游消费者可以直接拒绝无法实现的形式。

<a id="fusion-is-a-typed-value"></a>
### 融合是类型化的一等值

`Fusion` 是一个封闭的一元 SSA 主体：PreOp 绑定到指定输入，PostOp 绑定到指定结果字段。这种绑定会把类型转换（cast）或激活函数的位置完整保留到 checkpoint 中，使评审者能够将每个可观测舍入边界追溯到具体实现它的生产者或消费者。

```{mermaid}
flowchart LR
  X["类型化输入"] --> Pre["PreOp · 类型化转换"]
  Pre --> Op["已注册算子"]
  Op --> Post["PostOp · 类型化激活"]
  Post --> Y["类型化结果"]
```

| 评审关注点 | 不变量 |
| --- | --- |
| 区域作用域 | Fusion 主体中引用的每个值都必须在主体封闭作用域内解析。 |
| 重写资格 | 跨越 fusion 边界工作的规则必须声明 `supports_fusion=True`。 |
| 标识参与 | Fusion 主体参与推理缓存、e-graph 标识及代价核算。 |
| 序列化 | `@fm.fusion` 定义与 `F.with_ops` 调用在 Python checkpoint 中完整保留主体。 |

若某个 op 引入了新的 fusion 形式，应同时评审其语义行为与受支持的 lowering 路径；即使主体本身类型正确，边界发射器仍可能需要显式支持。

<a id="fusion-admission-and-concrete-boundaries"></a>
### 融合准入与具体边界

`F.with_ops` 通过类型化输入描述符（如 `Softmax.value`）绑定 PreOp，并通过结果字段绑定 PostOp。遍历器（visitor）可以进入这些主体；`body.rewrite(rules)` 在 fusion 自身的 SSA 作用域内运行数据流重写。PyFTT 路径会围绕逐元素算子与标量轴 softmax 构建一元转换与激活融合。`BroadcastTo` 与 `ReduceSum` 上的保坐标类型转换会保留原有归约树和基础舍入行为。物化的 Boxing 拷贝可以在目标端写回时完成类型转换，同时保留源所有权与对端读取语义；恒等拷贝、独占或 partial 值以及带副作用的操作则需要单独支持。

当类型与所有权不变时，私有 cast 可以跨过分片视图与保 lane 的 bitcast 进行交换，但每次转换依然按顺序执行舍入。共享或导出的生产者保留原有行为；后端准入机制会拒绝不受支持的 fusion 主体。

所有内置算子与融合区域均位于核心 `ir/ops/` 词表（`nn.*`、`math.*`、`tensors.*`、`distributed.*`、`tir.*`）中，而 `dialects/` 严格保留给可选的外部或自定义算子插件。面向具体目标的融合与下降均直接基于该共享词表及封闭的 `Fusion` 区域完成，不再维护独立的内置 dialect。

Q、K、V 均使用普通 `math.matmul` 投影。Importer 使用 `tensors.slice` 与 `tensors.reshape` 拆分交错存储的 checkpoint 字段。旋转位置编码表由 `nn.rotary_embedding` 生成；逐元素算子在 FP32 下对偶数宽度前缀执行旋转，随后再转换回激活 dtype。

`nn.update_paged_attention_kv_cache` 每次写入单个字段。K 与 V 写入相同位置，按需在最后一次写入时推进序列位置。`nn.sparse_index_select` 为 `nn.paged_attention` 的可选索引输入筛选可见缓存索引。

MoE 导入路径使用 `math.matmul` 计算路由 logits，并通过 `nn.moe_route` 选择专家索引与合并权重；随后由三次 `nn.grouped_matmul` 投影、`math.silu`、`math.mul` 与 `nn.moe_combine` 组成专家计算。分组投影同时接受稠密或量化专家权重库。

归一化与残差融合模式保留在共享的 `nn.*` 与 `math.*` 词表（`nn.rms_norm`、`nn.layer_norm`、`math.matmul`、`math.add` 以及类型化的 PreOp/PostOp `Fusion` 主体）中，并在 TIR 下降阶段转为显式的 `tir.*` 调用，从而在不引入独立 dialect 的前提下保持可观测的舍入边界。

<a id="representation-and-ownership"></a>
## 表示形式与所有权

ReduceSum 与 KDA 循环算子上的可选 `output_lanes` 属性将结果最后一维划分为向量 lane，同时保持 dtype 与舍入语义不变。`tensors.repack` 用于表示存储布局与向量 lane 的变换。对于 KDA，`output_lanes` 仅作用于激活输出字段，循环状态保持标量 FP32 类型及原有更新顺序。

`nn.sparse_experts` 在分布规划前分解为 Dispatch、GateUp、逐路由 FP32 Down 以及 Combine。Dispatch 将 `[T,H]` 映射到 `[T,R,H]`，其中 `R` 索引选中的路由槽位，专家权重库轴保持广播。分布规划后，私有的 Dispatch/GateUp 与 Down/WeightedSum 算子对可以融合；路由归约与 split-K 归约则在最终类型转换之前保持显式 Boxing 算子。Qwen3.5 共享专家作为独立常驻激活组运行，拥有各自的 sigmoid 系数与中间维度宽度。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --rule arch/core-purity --rule arch/plugin-isolation --json
flagmega lint --rule static/stubs-and-types --json
python scripts/generate_op_stubs.py --check
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
```

`query op` 会从算子声明与关联源码出发；沿着求值器或重写规则条目即可核对行为语义，再通过 Atlas 依赖关系检查包归属。

使用 stage 与 dialect 双重约束验证一个可信的快速入门 checkpoint：

```sh
flagmega verify silu.py --expect-stage imported --expect-dialect high_level
```

<a id="drill-down"></a>
## 深入查看

- [Core IR](../atlas/subsystems/ir.md#core-types)：查看核心类型与注册表定义。
- [Dialects](../atlas/subsystems/dialects.md#file-placement)：查看扩展插件放置方式。
- [Review Radar](../atlas/radar.md#cross-subdomain-dependency-hotspots)：查看跨包依赖热点。

<a id="next"></a>
## 下一步

继续阅读[分阶段管线、重写与选择](02-pipeline-and-selection.md)，追踪一个算子如何历经重写、选择与 lowering。
