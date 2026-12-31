# 编译器核心、IR 与架构治理

**阅读目标与耗时。** 在 10 分钟内评审 FlagMega 完全硬件无关的编译器底座——12 阶段可编辑 Python IR、E-graph 代数重写与融合、显式数值契约、候选代价模型与选择、静态内存池规划以及仓库治理工具链（`lint`、`query`、`opt`），并明确所有新后端如何零适配继承这些保障。

**前置条件。** 若需查阅这些能力背后的 L0–L6 横向分层契约，请配合阅读[系统分层与五轴分类法](../design/00-architecture.md)与[核心 IR 与方言](../design/01-ir-and-dialects.md)。

```{mermaid}
flowchart LR
  IR["L1 · 可编辑 Python IR\nstage / resume / replay / diff"] --> EG["L2/L3 · E-Graph 代数重写与融合"]
  EG --> SEL["L3 · 候选枚举与选择\nHardwareModel + CostCalibration"]
  SEL --> BUF["L3 · 静态内存池与 Bufferize"]
  BUF --> NUM["L2/L4 · 显式数值契约\nverify 与 artifact verify"]
  GOV["L6 · 治理与 Agent 工具链\nlint · query · opt"] -.-> IR & SEL & NUM
```

## 后端支持与泛化矩阵

本域全部 6 项能力位于 L0–L3 与 L6 工具层，**100% 硬件无关**（图例与后端列定义见[特性矩阵总览](index.md#legend)）。

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**12 阶段可编辑 Python IR**](#editable-ir)（`stage`、`resume`、`replay`、`diff`） | **高 · 零适配**（各后端无需自行实现） | 硬件无关（L1/L3 核心 IR） | 加载 checkpoint 会执行 Python IR builder（仅限受信任文件）；无二进制/MLIR 通用交换格式；手工编辑必须通过 stage/dialect 强校验。 | `tests/features/compiler_core/test_editable_ir.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**E-graph 代数重写与图融合**](#egraph-rewrites)（`egraph`） | **高 · 零适配**（后端仅可选追加规则） | 硬件无关（L2/L3 引擎；各 target 可注册附加规则） | 等价饱和受规则集与迭代预算上限约束；代价提取为启发式静态模型，不支持跨过程全局调优或运行时实测反馈闭环。 | `tests/features/compiler_core/test_egraph_rewrites.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**显式数值契约与产物流水线校验**](#numerical-contracts)（`verify`、`artifact verify`） | **高 · 零适配**（各后端无需自行实现） | 硬件无关（`abi.package/v1`、SHA-256） | `artifact verify` 仅校验结构、ABI 与摘要，不在设备上执行数值精度比对；端到端数值一致性需单独跑参考对比。 | `tests/features/compiler_core/test_numerical_contracts.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**候选枚举、代价模型与选择持久化**](#candidate-selection)（`candidates`、`select`） | **较高 · 仅少量参数/声明**（提供 `HardwareModel` + `CostCalibration`） | 引擎硬件无关；消费 target 提供的 `HardwareModel` 与 `CostCalibration` | 静态解析代价模型在接近候选间可能误判，仍需真机标定；遇到未覆盖选择点直接快速失败（exit 20），不会自动合成新 kernel。 | `tests/features/compiler_core/test_candidate_selection.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**静态内存池与生命周期缓冲规划**](#static-buffer-planning)（`bufferize`） | **高 · 零适配**（只需声明 SRAM/对齐参数） | 硬件无关（L3 静态内存规划器） | 要求静态已知或有界区间 shape；kernel 内不支持动态堆分配；按区间上界规划的 scratch 池在小输入下会存在显存冗余。 | `tests/features/compiler_core/test_static_buffer_planning.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**架构治理与 Agent 工具链**](#governance-tooling)（`lint`、`query`、`opt` 双闭环） | **高 · 零适配**（仅在 taxonomy 登记厂商名） | 硬件无关（`opt` 真机调度需可见加速卡） | `flagmega opt` 真机评测依赖本地可见/租用加速卡及匹配口径基线；`lint`/`query` 为纯静态源码分析，不验证运行时性能。 | `tests/features/compiler_core/test_governance_tooling.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

<a id="editable-ir"></a>
## 1. 12 阶段可编辑 Python IR

- **纵向链路：** `src/flagmega/ir/`（L1 类型化 SSA IR 与规范哈希）→ `src/flagmega/compiler/core/stages.py`（L3 具名阶段契约）→ `src/flagmega/compiler/core/driver.py` 与 `cli.py`（L6 `stage`、`resume`、`replay`、`diff`）。
- **核心不变量：** 每个编译阶段边界都产出可人工审阅与编辑的 Python checkpoint，附带确定性 SHA-256 身份与强校验（`flagmega verify --expect-stage ... --expect-dialect ...`）。
- **深入底座：** [核心 IR、融合与方言 —— 模块身份与序列化](../design/01-ir-and-dialects.md#module-identity-and-serialization)与[编辑与继续 IR 指南](../guides/edit-and-resume.md)。

<a id="egraph-rewrites"></a>
## 2. E-graph 代数重写与图融合

- **纵向链路：** `src/flagmega/compiler/core/rewrite/`（L2 等价饱和、模式匹配与代价提取）→ `src/flagmega/compiler/ops/fused/`（L2/L3 `@register_fusion_matcher` 与区域融合策略）。
- **核心不变量：** 除非显式开启宽松数值变换，代数重写必须保持数值契约；融合结果以类型化 IR 值承载，而非不透明的后端字符串。
- **深入底座：** [分阶段流水线、重写与选择 —— 等价饱和与提取](../design/02-pipeline-and-selection.md#equivalence-and-extraction)。

<a id="numerical-contracts"></a>
## 3. 显式数值契约与产物流水线校验

- **纵向链路：** `src/flagmega/ir/`（导入数值配置与舍入属性）→ `src/flagmega/abi/package/`（`abi.package/v1`）→ `src/flagmega/artifacts/core/`（SHA-256 清单完整性校验）→ `flagmega verify` / `flagmega artifact verify`。
- **核心不变量：** 舍入模式、激活量化契约与导入配置在全流水线显式可见；所有可执行 artifact 在加载前必须通过结构与摘要自验证。
- **深入底座：** [数值契约、Lint 门禁与 Agent 查询 —— 让数值契约在边界可见](../design/05-numerics-and-gates.md#keep-numerics-visible-at-the-boundary)。

<a id="candidate-selection"></a>
## 4. 候选枚举、代价模型与选择持久化

- **纵向链路：** `src/flagmega/compiler/core/selection/`（L3 提议-评审-提交引擎）→ `src/flagmega/compiler/targets/<vendor>/`（`HardwareModel` 与 `CostCalibration` 配置）→ `flagmega candidates` / `flagmega select`。
- **核心不变量：** 每个候选携带确定性身份与解析代价依据；未覆盖选择点直接以退出码 `20`（`UnsupportedSelection`）快速失败，需人工评审的决策点以退出码 `30`（`ReviewRequired`）停下。
- **深入底座：** [分阶段流水线、重写与选择 —— 提议、评审与提交](../design/02-pipeline-and-selection.md#propose-review-commit)。

<a id="static-buffer-planning"></a>
## 5. 静态内存池与生命周期缓冲规划

- **纵向链路：** `src/flagmega/ir/bufferization/`（内存池 schema）→ `src/flagmega/compiler/core/passes/tir/bufferize/`（生命周期分析、静态与仿射内存池分配器）→ `src/flagmega/abi/package/`（供 L5 运行时消费的内存池描述符）。
- **核心不变量：** 全部 scratch 与只读权重缓冲在编译期静态规划并证明生命周期互不重叠，kernel 内部不允许动态设备堆分配。
- **深入底座：** [ABI、Artifact 与运行时 —— 物理存储与缓冲规划](../design/04-abi-artifacts-and-runtime.md#physical-storage-and-bufferization)。

<a id="governance-tooling"></a>
## 6. 架构治理与 Agent 工具链

- **纵向链路：** `src/flagmega/lint/`（32 条架构、分类法、静态、风格、预算与棘轮规则）· `src/flagmega/query/`（实时源码依赖图、`where`/`deps`/`symbols`/`radar`、Code Atlas）· `src/flagmega/optimize/`（`flagmega opt` 双闭环调优框架）。
- **核心不变量：** 分层与切片边界（`arch/layer-dag`、`arch/module-slice-boundaries`、`arch/runtime-isolation`、`arch/abi-and-core-purity`）由 CI 机械强制执行，而非依赖口头评审。
- **深入底座：** [数值契约、Lint 门禁与 Agent 查询 —— 面向 Agent 的渐进披露](../design/05-numerics-and-gates.md#progressive-disclosure-for-agents)。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/compiler_core/ -q
flagmega lint --json
flagmega query deps compiler.core --json
```

- [系统底座：分层规范](../design/00-architecture.md) · [核心 IR](../design/01-ir-and-dialects.md) · [流水线与选择](../design/02-pipeline-and-selection.md) · [数值契约与门禁](../design/05-numerics-and-gates.md)
- [代码图谱：IR](../atlas/subsystems/ir.md) · [Passes](../atlas/subsystems/passes.md) · [Engines](../atlas/subsystems/engines.md) · [Tooling](../atlas/subsystems/tooling.md)
