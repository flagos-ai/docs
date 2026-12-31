# 多芯片分布式执行

**阅读目标与耗时。** 在 10 分钟内评审 FlagMega 如何把多芯片分布式作为一等编译决策——涵盖 SBP/Placement 候选提议、`distributed.*` 显式 Boxing、多芯片 `rdata` v4 分块索引表，以及基于 FlagCX 的集合通信与跨芯片完成会合契约。

**前置条件。** 请结合阅读[分阶段流水线与选择](../design/02-pipeline-and-selection.md)、[ABI、Artifact 与运行时 —— 程序分区与完成契约](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)以及[多卡分布式工作流指南](../guides/distributed.md)。

```{mermaid}
flowchart LR
  PL["L4 · Target with_placement / 分布策略"] --> PROP["L3 · propose-distribution\nSBP + Placement 候选"]
  PROP --> BOX["L1/L3 · distributed.* 方言与 Boxing\nauto-distributed"]
  BOX --> BUF["L3/L4 · 每芯片 Bufferize 与 rdata v4\n按芯片有序分块表"]
  BUF --> SYNC["L2/L5 · 程序分区与完成契约\n协作网格驻留 + 显式会合"]
  SYNC --> FCX["L5 · FlagCX 集合通信\nNCCL / RCCL 通信器"]
```

## 后端支持与泛化矩阵

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Mesh 张量并行与分布式 Boxing**](#mesh-tp-boxing)（`--placement`、`distributed.*` 算子） | **较高 · 仅少量参数/声明**（分布式 IR 与 boxing 通用；需实现 `with_placement`） | L1/L3 分布式方言与放置规划硬件无关；依赖 target `with_placement` 与 boxing kernel | 仅支持编译期静态切分（加载期不可动态变更 TP 卡数）；`ContinuousBatchEngine` 尚无流水线并行（PP）微批调度器或跨机专家并行（EP）all-to-all。 | `tests/features/distributed/test_mesh_tp_boxing.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗（单 DSP 目标） | ✗（单机多线程 worker，非多芯片 TP） | ✗（单芯片 SoC） | ✗（单核 MCU） |
| [**基于 FlagCX 的跨芯片集合通信**](#flagcx-collectives)（`FlagCX` 通信器与 peer-access 会合） | **中 · 需微内核或 HAL 适配**（运行时接口共享；需厂商 FlagCX 集合通信插件与 HAL 会合） | 依赖目标加速卡部署 `FlagCX` 运行时及多芯片 HAL/集合通信后端 | 跨芯片设备会合要求协作网格驻留与显式完成契约；直接拒绝无序的 peer-access 会合；仅在单机多卡 NVIDIA/AMD 验证（无跨机 RDMA/IB 验证，Ascend/Iluvatar/Enflame 集合通信未接入验证）。 | `tests/features/distributed/test_flagcx_collectives.py` | ✓（FlagCX + NCCL 后端；需多卡硬件） | ✓（FlagCX + RCCL 后端；需多卡硬件） | ✗（FlagCX Ascend 集合通信路径尚未在运行时/CI 中验证） | ✗（FlagCX COREX 集合通信路径尚未接入验证） | ✗（FlagCX GCU 集合通信路径尚未接入验证） | ✗（单 DSP，无跨芯片集合通信互联） | ✗（使用宿主机线程屏障，非 FlagCX） | ✗（单 SoC） | ✗（单 MCU） |

---

<a id="mesh-tp-boxing"></a>
## 1. Mesh 张量并行与分布式 Boxing

### 背景与动机
如果在单芯片图之外仅靠运行时包装通信，融合优化、内存池规划与缓冲区复用都无法感知切分代价。FlagMega 将分布式建模为一等编译阶段，使 SBP 切分、物理放置几何与集合通信 Boxing 都可在阶段边界被提议、评估、校验与人工编辑。

### 实现架构
- **编译流水线（`propose-distribution` → `auto-distributed`）：** 生成携带确定性身份的 `(SBP, placement)` 候选；任意实现 `with_placement` 的 target 均可通过 `--placement` 在提议前固定网格几何。
- **分布式方言与算子提供者（`compiler/ops/<domain>/distribute.py`、`@register_distributed_provider`）：** 传播布局与函数边界契约，插入显式 `distributed.*` boxing/集合通信算子，并在产出 `bufferized_tir` 前完成传输流水线区域降级。
- **多芯片 `rdata` v4 索引：** 对每个芯片分片的有界权重块做分域哈希与有序分块表校验，要求覆盖完整芯片段且无空洞与重叠；离线审计可验证全镜像，运行时每个 rank 校验自身映射分片。

### 泛化性与局限
评定为 **较高 · 仅少量参数/声明**——分布式方言、SBP 传播与放置规划均硬件无关，只需 target 实现 `with_placement` 并提供对应 boxing kernel。切分在编译期静态固定（变更 TP 卡数需重新编译），且 `ContinuousBatchEngine` 暂未支持流水线并行微批或跨机 EP all-to-all。

---

<a id="flagcx-collectives"></a>
## 2. 基于 FlagCX 的跨芯片集合通信

### 背景与动机
设备侧发起的跨芯片同步与集合通信必须在复写可复用临时缓冲区之前保证跨芯片内存可见性——单个本地 kernel 退出并不意味着对端芯片已完成对共享/对等映射存储的读取。

### 实现架构
- **FlagCX 运行时与 HAL 契约：** 多芯片产物在 `abi.package/v1` 与 `abi.programs/v1` 中声明显式集合通信与 peer-access 完成契约，运行时通过 FlagCX 通信器绑定到底层通信库（NVIDIA 走 NCCL、AMD 走 RCCL）。
- **显式完成与会合准入：** 跨芯片设备会合要求协作网格驻留与独立同步通道；校验/准备期直接拒绝无序的 peer-access 会合，不做隐式猜测。
- **缺失 FlagCX 时显式报错：** 不含 FlagCX 的 FlagTree 构建仍可编译单芯片产物，但加载多芯片产物时会显式失败而不会静默降级。

### 泛化性与局限
评定为 **中 · 需微内核或 HAL 适配**——完成契约与运行时接口跨后端共享，但各多芯片厂商需提供经过验证的 FlagCX 集合通信插件与 HAL 会合实现。当前已在单机多卡 NVIDIA/AMD 上完成验证；跨机 RDMA/IB 与 Ascend/Iluvatar/Enflame 集合通信路径尚未验证。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/distributed/ -q
# 在多卡 FlagCX 硬件上运行：
python -m pytest -m 'multi_gpu or requires_flagcx' -q
```

- [系统底座：程序分区与完成契约](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)
- [系统底座：打包与分布式](../design/02-pipeline-and-selection.md#packing-and-distribution)
- [工作流指南：多卡分布式执行](../guides/distributed.md)
