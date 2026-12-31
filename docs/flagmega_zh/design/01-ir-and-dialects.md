# 核心 IR、融合与 Dialect

**收益与时间。** 12 分钟之后，你就能把一条算子声明追进一个带类型的 checkpoint，并在
归属边界上评审一处融合或 dialect 改动。

**前置条件。** 阅读[系统分层](00-architecture.md)。用[快速开始](../start/quickstart.md)
拿到一个小的可信 checkpoint，用于下面的校验命令。

```{mermaid}
flowchart LR
  Core["L1 · Neutral operator declarations"]
  Dialect["L4 · Dialect operator declarations"]
  Registry["Typed operator registry"]
  Stub["Generated constructor and matcher stubs"]
  Build["IRBuilder and typed SSA"]
  Fusion["Closed typed Fusion bodies"]
  Check["Verified Python checkpoint"]
  Eval["L2 · Reference evaluator providers"]

  Core --> Registry
  Dialect --> Registry
  Registry --> Stub & Build
  Fusion --> Build
  Build --> Check
  Eval -->|"implements reference behavior"| Registry
```

算子描述带类型的语义。校验器可以在编译器选择目标之前检查导入的计算图，后端也可以
消费一个带有显式放置与启动决策的后续 checkpoint。

## 负责范围与非目标

| 所有者 | 负责 | 不负责 |
| --- | --- | --- |
| L1 `ir/` | 带类型的 SSA、builder、校验、中性 op 与 checkpoint 源码 | 芯片后端、kernel 调度策略与参考求值分派实现 |
| `pattern_match/` | 针对算子词汇表的带类型匹配 | 选择代价与重写调度 |
| L4 `dialects/` | 使用共享 schema 的 FTT、硬件与量化算子扩展 | 从 L1 指向插件包的边 |
| L2 求值提供方 | 已注册运算的参考行为 | 由哪个硬件候选实现某次调用 |

## 关键权衡与不变量

### 模块标识与序列化

一个 `IRModule` 包含带类型的 SSA 函数、一个入口函数、常量 recipe、编译器元数据，
以及阶段与 dialect 声明。张量类型携带维度与元素类型。向量类型包含 lane 几何，
分布式类型携带放置与 SBP。checkpoint 记录自身的语义哈希与父哈希，因此一次编辑可以
穿过后续阶段被追溯。

```python
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
```

`emit_module` 写出可执行的 Python builder。加载时会执行这些 builder，所以请使用可信的
checkpoint。CLI 会针对边界校验结果，并可以渲染一份可读的 `.script` 或 `.il` 伴生文件。
它的局部 SSA 名在行尾注释中保留原始节点 ID。`weights { ... }` 组对已证明的常量表达式
与冻结 recipe 使用单独的 `%w0` 显示序列。常量参数的证明会用到每一个调用点。在调用方
上下文不完整时，这些表达式会留在计算体中。Splat 保持压缩，打印时不需要权重载荷。
这些显示选择不会改变 Python 源码、语义标识与选择 ID。

### 一处算子声明

`@op_definition` 把带类型的算子与其注册名和参数绑定在一起。从这些定义生成的 stub
向编辑器与类型工具暴露构造器与模式。对照声明、它的参考行为以及它的调用点来评审一处
算子改动。stub 检查能抓出生成面被落下的声明。

当运算表示的是其向量或硬件词汇表特有的语义时，dialect 可以添加带类型的扩展。
dialect 算子模块可以使用中性 IR，并在自己的 dialect 内组合算子。L1 通过暴露注册契约
保持与扩展无关。具体 dialect 的安装发生在组装阶段。

这样划分词汇表，使中性算子可以跨导入器、求值路径与后端复用。dialect 算子仍然有精确的
类型与校验契约，因此下游消费者可以拒绝它无法实现的形式。

### 融合是一个带类型的值

`Fusion` 是一个封闭的一元 SSA 体。PreOp 绑定到某个具体输入，PostOp 绑定到某个具体
结果字段。这种绑定把类型转换或激活的放置贯穿 checkpoint，因此评审者可以把一个可观测
的舍入边界追到实现它的生产者或消费者。

```{mermaid}
flowchart LR
  X["Typed input"] --> Pre["PreOp · typed conversion"]
  Pre --> Op["Registered operator"]
  Op --> Post["PostOp · typed activation"]
  Post --> Y["Typed result"]
```

| 评审重点 | 不变量 |
| --- | --- |
| 区域作用域 | 融合体使用的每个值都在该体的封闭作用域内解析。 |
| 重写资格 | 跨融合边界运作的规则必须声明 `supports_fusion=True`。 |
| 标识 | 该体参与推断缓存、e-graph 标识与代价统计。 |
| 序列化 | `@fm.fusion` 定义与 `F.with_ops` 调用在 Python checkpoint 中保留该体。 |

如果一个 op 获得新的融合，请同时评审语义行为与受支持的下降路径。类型正确的体仍然
可能需要边界生成器的显式支持。

### 融合准入与具体边界

`F.with_ops` 通过带类型的输入描述符（如 `Softmax.value`）绑定 PreOp，通过结果字段
绑定 PostOp。访问者可以进入这些体。`body.rewrite(rules)` 在融合自身的 SSA 作用域内
运行数据流重写。PyFTT 路径围绕逐元素运算与标量轴 softmax 形成一元类型转换与激活。
`BroadcastTo` 与 `ReduceSum` 上保持坐标的类型转换保留归约树与基础舍入。物化的 Boxing
拷贝可以在目标存储处转换，从而保留源所有权与同级读取。恒等拷贝、独占或部分值以及
副作用需要各自独立的支持。

当类型与所有权不变时，私有类型转换可以穿过分片视图与保持 lane 的位重解释。
每次转换仍然按顺序舍入。共享或导出的生产者保留其原始行为。后端准入会拒绝不受支持的体。

`FTT.PagedAttentionGatedCombine` 把 max、sum、累加器部分量与 gate 作为显式操作数。
它保留两次 BF16 生产者舍入与结果类型。gate 与输出具有相同的类型与所有者，被释放的
部分轴可以成为输出分片。形成作用于私有的注意力结果，位于资源规划之前。

`nn.qkv_parallel_linear` 在独立的 gate 投影之前使用显式的 Q、K 与 V。
导入器通过常量视图解开按 head 交错的 checkpoint。在 `QKVRoPEWithCache` 中，Q 与 K
被物化，两个 FP32 归一化统计量是独立的必选操作数。类型关系只允许在 rotary 对同属一个
所有者时对 head 维度做分片。`rotary_dim` 是以标量坐标跨向量 lane 度量的正偶数前缀长度，
以上界为 head 宽度。Apply 保留归一化后的尾部与 cache/position 效应。

`F.nn.update_paged_attention_kv_cache_pair` 接受一个 BF16 `[T,H,2D]` 输入，其中 K 与 V
在每个 head 内相邻。它的参考实现提供 cache 几何与 lane。两个字段读取同一个旧位置，
只有在所有所有者完成且调用请求推进时，序列才按 `T` 推进。每款芯片都需要完整的块。
由独立的 K 与 V 更新形成时，保留共享使用者，并拒绝中间状态观察者或介入的副作用。

`FTT.AddNormStats` 接受一个物化的或 Sum 部分量的加数，返回舍入后的和与加性统计量。
`FTT.MatMulNormStats` 单独拥有该投影。旧的 `MatMulNormStatsCombine` 名称需要从更早的
边界重新生成。`NormApply.output_dtype` 在输入 dtype 舍入之后转换，
`MatMulNormStats.addend_cast_dtypes` 指定加法之前的有序转换。

## 表示与归属

块缩放 MatMul、ReduceSum 与 KDA 递归运算上可选的 `output_lanes` 属性把最后一个结果
维度划分成向量 lane，同时保持 dtype 与舍入。FP8 权重打包使用它自己的 K 布局。
对 KDA，输出 lane 只作用于激活字段。递归状态保持其标量 FP32 类型与变更顺序。

`nn.sparse_experts` 在分布之前分解为 Dispatch、GateUp、按 route 的 FP32 Down 与 Combine。
Dispatch 把 `[T,H]` 映射为 `[T,R,H]`，其中 `R` 索引被选中的 route 槽位。专家库轴保持
广播。分布之后，私有的 Dispatch/GateUp 与 Down/WeightedSum 对可以融合。Route 与 split-K
归约在最终类型转换之前保持显式的 Boxing 运算。Qwen3.5 的共享专家作为独立的常驻组
运行，拥有自己的 sigmoid 系数与中间宽度。

## 代码强制的护栏

```sh
flagmega lint --rule arch/core-purity --rule arch/plugin-isolation --json
flagmega lint --rule static/stubs-and-types --json
python scripts/generate_op_stubs.py --check
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
```

`query op` 从声明与相关源码开始。沿着求值器或重写条目评审行为，用 Atlas 依赖检查包归属。

用阶段与 dialect 一起校验一个可信的 quickstart checkpoint。

```sh
flagmega verify silu.py --expect-stage imported --expect-dialect high_level
```

## 下钻

- [核心 IR](../atlas/subsystems/ir.md#core-types) 查看类型与注册表定义。
- [Dialect](../atlas/subsystems/dialects.md#file-placement) 查看扩展放置。
- [Review Radar](../atlas/radar.md#cross-subdomain-dependency-hotspots) 查看跨包依赖。

## 下一步

阅读[分阶段流水线、重写与选择](02-pipeline-and-selection.md)，跟随一个算子走过重写、
选择与下降。
