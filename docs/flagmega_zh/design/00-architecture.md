# 系统分层与五轴分类

**收益与时间。** 12 分钟之后，你就能把一处改动放进层 DAG，识别它的宿主，并检查提议的
源码路径是否符合分类。

**前置条件。** 阅读[设计中心](index.md)和[流水线总览](02-pipeline-and-selection.md)。
源码查询需要在 [FlagMega checkout](../start/installation.md) 中运行。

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

这张图画的是有代表性的路径。[Atlas 分层视图](../atlas/index.md#layer-dependencies)
给出实测的 import 计数。运行时对 L4 的访问被限制在特定的 artifact 读取模块上。
L4 插件的权限也比层级别图所能展示的更窄。

| 层 | 包 | 职责 |
| --- | --- | --- |
| **L0** | `io/` | Checkpoint 存储、字节范围、哈希与原子写。 |
| **L1** | `ir/`, `pattern_match/`, `contracts/` | 带类型的 SSA IR、`@op_definition` 注册表、模式匹配器与扩展协议。 |
| **L2** | `abi/`, `evaluator/`, `rules/`, `egraph/`, `diagnostics/` | 执行包 ABI (`abi.package/v1`, `abi.programs/v1`)、`MaterializationContract/v2`、参考求值提供方、重写引擎与诊断。 |
| **L3** | `passes/`, `stages.py`, `selection/` | 与目标无关的 pass 组、具名阶段边界与选择机制。 |
| **L4** | `dialects/`, `importer/`, `targets/`, `codegen/`, `artifacts/` | 具体 dialect、模型导入器、目标机器/策略插件、Triton/C++ 后端与 artifact 编解码器。 |
| **L5** | `runtime/` | 独立的 artifact 加载、`BaseCallGraphRuntime`、同级的 `TritonCallGraphRuntime` 与 `CppCallGraphRuntime`，以及 `DeviceHal` 插件。 |
| **L6** | `hosting/`, `compiler.py`, `cli.py`, `lint/`, `query/`, `optimize/`, `analyze/`, `serving/` | 编译器与运行时的组装、用户入口与开发者工具。 |

## 来自 nncase 的四根支柱

| 支柱 | 评审问题 |
| --- | --- |
| 严格分层 | 这个 import 是流向被允许的基础层，还是经过带类型的协议？ |
| 职责清晰 | 状态与决策能否归属到唯一的所有者？ |
| 核心稳定 | 新的芯片、模型或后端能否通过核心已经暴露的契约注册？ |
| 外围可扩展 | 宿主能否在不改动全局应用、也不新增核心分派分支的前提下选择插件？ |

## 负责范围与非目标

| 所有者 | 负责 | 不负责 |
| --- | --- | --- |
| `CompilerHost` | dialect、导入器、目标、阶段定义与后端提供方的编译器注册表 | 加载或服务可执行包 |
| `CompileSession` | 每次调用冻结的容器：解析出的目标、后端、选项与诊断 | 运行时设备准入与进程级默认值 |
| `RuntimeHost` | 包后端适配器与设备 HAL 注册 | 目标编译策略与 pass 顺序 |
| L0–L3 基础层 | 存储、IR、协议、ABI、通用引擎与阶段契约 | 具体模型家族、硬件 dialect 与 kernel 生成 |

宿主解析出具体实现。会话回答一次编译适用哪个阶段与目标扩展，包括从已校验边界续跑时。
执行时，artifact 提供运行时宿主所用的后端标识与带类型的包信息。

## 关键权衡与不变量

### 依赖规则

编译器插件在插入点上依赖窄契约。L4 后端互为同级，可以共享 L4 codegen 基础设施。
L5 运行时消费 L2 ABI 与受限的 artifact 读取面。编译器与运行时共享数据 schema，但互不
依赖对方的具体实现。L6 负责组装，可以依赖其中任意一层。

### 文件放置的五个轴

| 轴 | 放置决策 | 示例 |
| --- | --- | --- |
| 层 | 依赖可以指向哪个方向？ | L4 codegen 消费 L2 ABI |
| 角色 | 这个文件做什么工作？ | `microkernels/`、`renderers/` 或 `catalogs/` |
| 平台 | 哪个厂商与架构拥有这份实现？ | `platforms/nvidia/sm120/` |
| 算子类别 | 它实现哪一族运算？ | `quantized/` 或 `attention/` |
| 数据类型或格式 | 哪种载荷表示约束它？ | `iq4_xs_q8_1/` 或 `block_fp8/` |

把角色与平台放进目录，文件名才能描述真正的实现。pass 与规则文件名以动作动词开头。
扁平目录上限是 20 个直接 Python 模块，不含 `__init__.py`，指定的枚举目录可豁免。
原生源码与 Jinja partial 有各自固定的位置。

即使某个角色在路径中没有用到全部五个轴，这些轴仍然能识别归属。对一次改动涉及的每类
文件使用角色查询。一个 microkernel 与它的运行时辅助代码即使同属某款芯片，也放在不同位置。

[实时放置矩阵](../vendors/matrix.md#five-axis-placement)给出按角色区分的路径，
[内置目标](../vendors/matrix.md#built-in-targets)把平台目录映射到目标名。
共享的平台实现使用 `common/`。FTT 的 RISC-V 向量支持位于原生头文件下的
`riscv64/rvv`。源码名使用规范平台拼写，如 `ascend/c220` 与 `iluvatar/bi_v150`。
省略外层目录已经表达过的冗余角色后缀与架构前缀。

### 零遗留边界契约

带版本的 IR、物化与 artifact 契约让不匹配在加载时就暴露出来。使用规范的源码路径，
不加重定位钩子。整个包在当前配置下通过 Ruff 门禁。生成的 stub 必须与用户和编译器
实际 import 的算子声明一致。

带类型的边界要求在新增扩展时显式注册与校验。它们也让行为改动可以与使其成立的包组装
分开评审。

## 代码强制的护栏

```sh
flagmega lint --rule arch/layer-dag --rule arch/plugin-isolation --json
flagmega lint --pack taxonomy --json
flagmega query ext --json
flagmega query deps hosting --json
flagmega query where --role microkernel --platform nvidia/sm120 --category quantized --json
```

用 `arch/layer-dag` 检查 import，用 `taxonomy/max-flat-files` 检查目录宽度。
放置结果给出所请求角色的规范路径、文件名约定与相关检查。

## 下钻

- [Code Atlas](../atlas/index.md) 查看实测依赖图。
- [I/O 与错误](../atlas/subsystems/io.md) 与 [契约](../atlas/subsystems/contracts.md)，
  查看 IR 边界两侧的基础层。
- [宿主与工具](../atlas/subsystems/tooling.md#module-inventory) 查看宿主与会话定义。
- [Review Radar](../atlas/radar.md#directories-near-the-20-file-cap) 查看目录压力。

## 下一步

阅读[核心 IR、融合与 dialect](01-ir-and-dialects.md)，判断一个新算子该属于核心词汇表
还是某个 dialect。
