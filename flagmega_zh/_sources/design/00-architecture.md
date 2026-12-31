# 系统分层与五轴分类法

**阅读目标与耗时。** 在 12 分钟内，你将能够把一项改动准确归位到分层 DAG 中，识别其所属 Host，并检查拟议源码路径是否符合分类法规范。

**前置条件。** 请先阅读[设计评审中心](index.md)与[管线总览](02-pipeline-and-selection.md)。在本地 [FlagMega 检出环境](../start/installation.md)中运行源码查询命令。

```{mermaid}
flowchart TB
  subgraph L6B["L6 · CompilerHost, CompileSession, RuntimeHost"]
    H["CompilerHost, CompileSession, RuntimeHost"]
  end
  subgraph L5B["L5 · Runtime adapters and device HALs"]
    R["Runtime adapters and device HALs"]
  end
  subgraph L4B["L4 · Dialects, importers, targets, codegen · Artifact codecs"]
    direction LR
    P["Dialects, importers, targets, codegen"]
    A["Artifact codecs"]
  end
  subgraph L3B["L3 · Stages, passes, selection"]
    S["Stages, passes, selection"]
  end
  subgraph L2B["L2 · ABI, evaluation, rewriting, diagnostics"]
    E["ABI, evaluation, rewriting, diagnostics"]
  end
  subgraph L1B["L1 · IR, pattern matching, protocols"]
    I["IR, pattern matching, protocols"]
  end
  subgraph L0B["L0 · Storage, hashing, errors"]
    F["Storage, hashing, errors"]
  end

  H --> R & P & A & S
  R -->|"verified artifact reader surface"| A
  R -->|"typed execution ABI"| E
  P -->|"target extensions use pass contracts"| S
  P --> E
  A --> E
  S --> E --> I --> F
```

上图展示了具有代表性的依赖路径。[Atlas 分层视图](../atlas/index.md#layer-dependencies)给出了实际观测到的 import 计数。运行时对 L4 的访问仅限于特定的 artifact 读取模块；L4 插件的实际权限也比层级示意图所呈现的更加严格。

| 层级 | 包路径 | 职责 |
| --- | --- | --- |
| **L0** | `io/`、`errors.py`、`cli_schema.py` | Checkpoint 存储、字节区间读取、哈希校验、原子写入与公共 CLI schema。 |
| **L1** | `ir/`、`contracts/`、`compiler/core/rewrite/pattern_match/` | 类型化 SSA IR、`@op_definition` + `OpTraits` 注册表、模式匹配器与扩展 protocol。 |
| **L2** | `abi/`、`compiler/core/{evaluator,rewrite,diagnostics}/`、`compiler/ops/<domain>/evaluate.py`、`compiler/ops/fused/` | 执行包 ABI（`abi.package/v1`、`abi.programs/v1`）、`MaterializationContract/v2`、`@register_evaluator` 参考求值、`@register_fusion_matcher` 重写引擎与诊断体系。 |
| **L3** | `compiler/core/{passes,stages.py,selection}/`、`compiler/ops/<domain>/distribute.py`、`compiler/ops/fused/fuse_regions.py` | 与 target 无关的 pass 分组、具名 stage 边界、`@register_distributed_provider` 分布式算子切片与选择机制。 |
| **L4** | `compiler/core/{dialects,importer,targets,codegen}/`、`compiler/{models,targets}/`、`artifacts/` | 编译器核心框架搭配自动发现垂直切片（`compiler/ops/`、`compiler/models/`、`compiler/targets/`），以及分层的 `artifacts/{core,readonly,package,serve,expert_bank,host_staging,speculative}/`。 |
| **L5** | `runtime/{core,hal,memory,states,profiling,programs,entries,backends}/` + 垂直切片 `runtime/{offload,host_staged,pipelines}/` | 独立 artifact 加载、`BaseCallGraphRuntime`、对等的 `TritonCallGraphRuntime` 与 `CppCallGraphRuntime`、`DeviceHal` 插件及隔离的运行期业务切片。 |
| **L6** | `hosting/`、`compiler/core/driver.py`、`cli.py`、`lint/`、`query/`、`optimize/`、`analyze/`、`serving/` | 编译器与运行时装配、用户入口、服务层（`core/engine/backends/registry/lifecycle/transport` + `speculative`/`providers` 切片）及开发者工具。 |

<a id="four-pillars-from-nncase"></a>
## 源自 nncase 的四大支柱

| 支柱 | 评审问题 |
| --- | --- |
| 严格分层 | 该 import 是否流向允许依赖的基础层，或通过类型化 protocol 间接解耦？ |
| 职责清晰 | 状态与决策能否唯一归属于单一所有者？ |
| 核心稳定 | 新增芯片、模型或后端能否直接通过核心已暴露的契约完成注册？ |
| 外围可扩展 | Host 能否在不产生全局可变状态、不新增核心分发分支的前提下选中插件？ |

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 所有者 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| `CompilerHost` | Dialect、importer、target、stage 定义与后端提供者的编译器注册表 | 加载或对外服务可执行包 |
| `CompileSession` | 每次编译调用的不可变容器，保存已解析的 target、后端、选项与诊断信息 | 运行时设备准入与进程级全局默认值 |
| `RuntimeHost` | 执行包后端适配器与设备 HAL 的注册管理 | Target 编译策略与 pass 排序 |
| L0–L3 基础层 | 存储、IR、protocol、ABI、通用引擎与 stage 契约 | 具体模型家族、硬件 dialect 与 kernel 发射 |

Host 负责解析具体实现。Session 在整次编译期间（包括从已验证边界恢复时）决定生效的 stage 与 target 扩展。进入执行阶段后，artifact 会提供后端标识及类型化执行包信息，供 `RuntimeHost` 消费。

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="dependency-rules"></a>
### 依赖规则

编译器插件在其接入点上只依赖窄契约。L4 各后端彼此对等，可以共享 L4 代码生成基础设施。L5 运行时仅消费 L2 ABI 与受限的 artifact 读取接口。编译器与运行时共享数据 schema，但彼此不依赖对方的具体实现。L6 负责顶层装配，可依赖上述任一层。

<a id="five-axes-for-file-placement"></a>
### 文件放置五轴分类法

| 轴 | 放置决策 | 示例 |
| --- | --- | --- |
| 层级（Layer） | 依赖允许指向哪个方向？ | L4 代码生成消费 L2 ABI |
| 角色（Role） | 该文件承担什么职责？ | `families/microkernel/`、`families/bindings/` 或 `families/selection/` |
| 平台（Platform） | 该实现归属哪个厂商与架构？ | `platforms/nvidia/sm120/` |
| 算子类别（Operator category） | 实现的是哪一类算子家族？ | `quantized/` 或 `attention/` |
| 数据类型或格式（Data type or format） | 受限于哪种载荷表示形式？ | `iq4_xs_q8_1/` 或 `block_fp8/` |

把角色与平台体现在目录层级中，以便文件名专注于描述具体实现。Pass 与 rule 文件名以动作动词开头。单个平铺目录下的直接 Python 模块上限为 20 个（不含 `__init__.py`，指定的枚举目录除外）。原生源码与 Jinja 模板片段各自拥有专用位置。

即便某种角色在路径中不会同时用到全部五个轴，这五个轴依然清晰界定了归属关系。涉及多种文件角色时，应对每种角色分别运行放置查询。即使微内核与运行时辅助模块都服务于同一款芯片，它们也应分置在不同目录中。

[实时放置矩阵](../vendors/matrix.md#five-axis-placement)列出了各角色对应的路径规则，[内置 Target 列表](../vendors/matrix.md#built-in-targets)则给出平台目录与 target 名称的映射。跨平台共享实现放入 `common/`。FTT 的 RISC-V 向量支持位于原生头文件的 `riscv64/rvv` 目录下。源码命名应采用规范平台拼写（如 `ascend/c220` 与 `iluvatar/bi_v150`），省略已被外层目录表达的冗余角色后缀与架构前缀。

<a id="zero-legacy-boundary-contracts"></a>
### 零历史包袱的边界契约

带版本号的 IR、物化（materialization）与 artifact 契约能在加载时直接暴露不匹配问题。源码路径应直接使用规范位置，不保留迁移重定向钩子。整个代码包必须在当前配置下通过 Ruff 检查；生成的存根（stub）必须与用户和编译器实际导入的 op 声明保持一致。

类型化边界要求新增扩展时显式完成注册与验证，同时也让评审者能够将行为逻辑改动与启用该功能的顶层装配改动分开审视。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --rule arch/layer-dag --rule arch/plugin-isolation --json
flagmega lint --pack taxonomy --json
flagmega query ext --json
flagmega query deps hosting --json
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
```

使用 `arch/layer-dag` 检查 import 方向，使用 `taxonomy/max-flat-files` 检查目录宽度。放置查询会直接返回指定角色的规范路径、文件命名约定及相关检查项。

<a id="drill-down"></a>
## 深入查看

- [Code Atlas](../atlas/index.md)：查看实测依赖图。
- [I/O and errors](../atlas/subsystems/io.md) 与 [contracts](../atlas/subsystems/contracts.md)：查看 IR 边界两侧的基础设施。
- [Hosts and tooling](../atlas/subsystems/tooling.md#module-inventory)：查看 Host 与 Session 定义。
- [Review Radar](../atlas/radar.md#directories-near-the-20-file-cap)：查看逼近 20 文件上限的目录。

<a id="next"></a>
## 下一步

继续阅读[核心 IR、融合与 Dialect](01-ir-and-dialects.md)，判断一个新 op 应纳入核心词表还是归入特定 dialect。
