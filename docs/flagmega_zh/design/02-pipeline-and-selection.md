# 分阶段管线、重写与选择

**阅读目标与耗时。** 在 14 分钟内，你将能够定位任意 stage 契约、区分图重写与决策提交，并在恢复编译前完成对已编辑 checkpoint 的评审。

**前置条件。** 请先阅读[核心 IR 与 Dialect](01-ir-and-dialects.md)。如需实操以下命令，请先参考[编辑与恢复指南](../guides/edit-and-resume.md)准备好可信 checkpoint 与工作目录。

![46 阶段白盒管线与独立编译器门禁](../assets/diagrams/staged-pipeline-gates.svg)

当前版本中，注册表包含 46 个共享具名 stage 以及 9 个 target 扩展 stage。具体 target 会解析出适用于自身编译的路径。关于最新顺序、状态名与 dialect，请查阅 [stage 参考](../reference/stages.md)或运行 `flagmega query stage`。

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 所有者 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| Stage 注册表 | 具名输入/输出状态、兼容输入集以及 pass 入口 | 后端启动实现 |
| 重写引擎 | 模式合法性、等价类维护、最优图提取与诊断 | 评审批准或基准测试证据 |
| Target 扩展 | 在已声明接入点上执行硬件特定变换 | 通用管线的核心 import 方向 |
| 选择机制（Selection） | 候选标识、默认或显式决策及其理由记录 | 代用户直接修改 checkpoint 源码 |

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="stage-groups-and-verification"></a>
### Stage 分组与验证

导入阶段产出 `high_level` IR。早期 pass 会绑定形状分桶（shape bucket）、分解复合算子，并在传播函数边界布局前提出向量化与打包（packing）候选。随后分布规划选择所有权、显式重分片（reshard）与通信。紧接着 TIR 选择、lowering、微内核选择、显存放置、分配与同步阶段产出 `bufferized_tir`。

Pass 管理器会在每个边界校验输入结构、检查可接受的 stage 与 dialect、执行变换、校验输出及 target 不变量并记录溯源信息。`--require-adapter-free` 会在声明该约束的 stage 检查 adapter 清单。`compile` 执行完整分组，`stage` 执行单步迁移，`resume` 或 `replay` 从给定 checkpoint 继续。`--stop-after` 可接受 stage 名、分组名或输出状态名；在可执行产物发射之前中止的编译会产出 `compiler_ir` 类型的 artifact。配合 `--work-dir` 与 `--dump-flags` 可以检查 pass 转储与诊断信息。

<a id="equivalence-and-extraction"></a>
### 等价性与图提取

类型化重写规则可向 e-graph 中加入等价形式；饱和（saturation）阶段探索这些等价形态，CP-SAT 提取器则根据声明的代价模型选出无环计算图。这只是管线中的工具之一：当编辑必须保持区域副作用或同时作用于多个输出时，管线仍使用有序数据流重写。

评审一条重写规则时，应先在当前生效的数值契约下验证语义等价性，再检查代价模型。对于图提取，即便多个等价选择共享公共子表达式，最终提取出的计算图也必须保持良好类型且无环。

<a id="propose-review-commit"></a>
### 提案、评审与提交

向量化、打包、分布规划、TIR 变体及微内核均设有具名提案点（proposal point）。提案携带候选数据与标识符，由下游消费 stage 将兼容的选择提交至新的 checkpoint。评审人工覆写时，应核对原始提案点、兼容性以及选择计划中记录的依据。

`--require-review` 会在选择点处以退出码 30 暂停，便于交接候选 checkpoint 做出决策后再运行消费 stage。手握已预选的边界后，兼容的 stage 状态正是后续能够无缝 `resume` 的前提。

<a id="stop-edit-and-resume"></a>
### 中止、编辑与恢复

设 `CHECKPOINT` 指向可信模型路径、`WORK_DIR` 为可写目录，可以先在分布提案边界中止并检查产出：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py" --json
```

如需记录选择决策，可依据 `candidates` 输出的提案点与候选 ID 运行 `flagmega select`，再将生成的计划传给 `flagmega stage auto-distributed --decisions`。若需做结构性修改，可复制并编辑发射出的 Python checkpoint，并在交回编译器前验证其状态与 dialect：

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribution_candidates --expect-dialect high_level
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
flagmega resume --input "$WORK_DIR/edited.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"
```

在采纳新 artifact 之前，应先评审语义 diff。请始终把对计算图的修改保留在 Python IR 中，以便编译器校验改动并重新计算下游依赖决策。

<a id="packing-and-distribution"></a>
## 打包与分布规划

- `HoistCallInvariantExpressions` 将基于相同不可变 SSA 实参的纯表达式外提到调用方。`LiftConstantParameterExpressions` 在所有调用点（含嵌套包装函数）上证明定长不可变输入，即便各调用方权重不同也会分别计算并精炼公共被调函数的 ABI。`constant_parameters_lifted` 边界会在常量冻结前暴露这些表达式。
- `PackResultProducers` 将 embedding 特征打包前移至查表侧，并赋予旋转编码表生产者向量结果，同时保持共享标量消费者与单次位置读取可见。位宽扩展元素可在同一逻辑轴上将一个向量包拆分为两个分量。表示形式提取规则对等价算子（包括元组字段与视图）优先选择打包结果，该偏好独立于物理代价模型。`LowerVectorizationContracts` 保留合法的字节视图链。
- `pre-distribution-freeze` 在不加载权重的前提下，将确定性常量孤岛外提为不透明的 `const_asset` 叶子节点；求解器仍负责选择运行时布局与重分片边。`post-distribution-thaw` 按选定边界类型与显式 Boxing 恢复普通表达式，再由 CSE、常量提升与最终冻结封闭只读配方。通用重写会尊重冻结边界。
- 分布规划提供者负责推导前向与逆向类型关系，每个逆向元组在前向推导中都必须精确还原请求的输出类型。在进入 CP-SAT 之前，单调工作表（monotone worklist）会先传播生产者与消费者布局。请保持 SplitStage 坐标顺序，并将 `SBPPartial.axes` 视为所有者集合；既有提案保留其已保存选择。
- 代价模型采用单芯片带宽，按执行块轴缩放局部流量，并以最繁忙分片刻画带掩码或不规则（ragged）所有权。共享不可变视图与多结果发布可在每次调用中分摊一次完成开销，而 partial 归约与独立生产者各自计价。若布局与解析代价兼容，求解器可联合评估私有的打包 MatMul/AddNormStats 算子对。在真机验证所选方案时，需考虑缓冲区复用屏障与后续融合的影响。
- `fuse-attention-gate` 会在冻结常量之前根据选定的分布式类型形成私有门控合并；后续的分布式融合 pass 也兼容旧版可恢复 checkpoint。在未中断的连续编译中，分析管理器可以复用已证明未变更的提案；而 `resume` 则会构建全新的分析管理器。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

<a id="egraph-stream-makespan"></a>
### E-graph 并发 Makespan 提取与一等 `StreamSchedule`

`EGraphRewriter`（`src/flagmega/compiler/core/rewrite/egraph/`）基于 OR-Tools CP-SAT 支持两种全局提取模式：

- **加性代价模式（默认）**：在无环表达 DAG 上最小化 $\sum c_n x_n$。
- **资源受限 Makespan 调度模式**（`schedule_cost` + `ScheduleHardwareBudget`，见 `src/flagmega/compiler/core/rewrite/egraph/schedule_cost.py`）：为候选 e-node 构建 CP-SAT `OptionalIntervalVar`、带跨队列同步开销的数据依赖偏序以及多引擎累计资源约束（`AddCumulative` / `AddNoOverlap`，统一建模 SM 计算单元、显存带宽、异步 Copy/DMA 与 Collective 通信队列），以端到端**关键路径（Makespan）**为主目标、总功为次目标联合权衡代数重写、融合与多流并发。
- **一等 `StreamSchedule` IR 契约**（`src/flagmega/ir/schemas/program_order.py`）：与张量空间 `Placement` 正交，通过区间图着色（`assign_streams_by_intervals`）按 `(device_domain, QueueKind)`（`compute` / `copy` / `collective`）为正耗时区间自动分配理论最少 `stream_index`，并由 `plan_execution_programs` 自动生成带显式 `depends_on` 的并发多程序 DAG，结合严格的 happens-before 生命周期闭包无缝衔接 `bufferize` 与运行时 `ProgramDAG`。

<a id="heterogeneous-device-domain-and-explicit-graphs"></a>
### 异构 `device_domain`、统一搬运/Offload 与显式设备图执行

FlagMega 按三轴正交原则区分**异构 MPMD 设备域**与**同构 SPMD 网格**，在中前端保持单 Module 联合优化，到后端按 Target 与图边界拆分子程序执行：

- **异构设备域（`device_domain`）**：作为一等类型字段挂在 `TensorType`、`QuantizedTensorType`、`MemorySpace` 与 `NodeStreamBinding` 上（在 `.script` 中显示为 `@<device_domain>`，在 `.py` checkpoint 中无损往返）。普通计算算子与零拷贝视图（`tir.buffer_view`、单域 `tir.kernel`）在校验期强制禁止隐式跨 `device_domain` 混用，跨端访问必须经显式 `mem.*` 搬运算子。
- **同构多卡/多节点网格（`Placement(c/d/b)` + `SBP`）**：与 `device_domain` 零重叠——`SBP` 继续负责单个设备域内部的对称分片与集合通信（`distributed.boxing` 声明式归属 `QueueKind.COLLECTIVE`），与跨端搬运（`QueueKind.COPY`）和本地计算（`QueueKind.COMPUTE`）在 `HeterogeneousTopology`（`src/flagmega/ir/schemas/heterogeneous_topology.py`）和 `schedule_estimators.py` / `schedule_cost.py` 下实现**三路重叠 CP-SAT Makespan 联合求解**。
- **统一跨端搬运与 MoE Offload 原语（`mem.copy` / `mem.gather` / `mem.scatter`）**：纳入核心 `mem` dialect（`src/flagmega/ir/ops/mem/`），声明 `cross_device_domain = True` 与 `execution_queue_kind = "copy"`。其中 `mem.gather` 将 MoE 专家权重 offload、大词表 Embedding offload 与 Host KV-Cache 换入统一为同一种模型无关原语；`plan_transfers`（`src/flagmega/compiler/core/passes/core/plan_transfers.py`）将其降级为经校验的 `ProgramExecution`（`TransferInvocation` / `HostActionInvocation` / `GraphCaptureRegion`），并对动态间接 gather 自动在路由边界切分为“前置图 → 启动间隙 Host 索引解析与原地 memcpy 参数更新 → 下游并发图”两阶段边界。
- **显式设备图构建（`cuGraphAddNode`）**：通过硬件无关协议 `ExecutionGraphBuilder`（`src/flagmega/runtime/hal/graph_builder.py`）与统一编排器 `HeterogeneousOrchestrator`（`src/flagmega/runtime/programs/orchestrator.py`），在 NVIDIA HAL 上调用 CUDA 12.3+ `cuGraphAddNode` + `cuGraphExecNodeSetParams`（`src/flagmega/runtime/hal/nvidia/graph_builder.py`）直接按 DAG 构图并支持动态搬运原地更新地址；销毁与 GC 前强制同步已发射流以保护回调生命周期，在不支持显式构图的驱动上平滑回退至多流 HAL 执行。

<a id="analytical-schedule-solver-and-declarative-tuning-rules"></a>
### 解析调度求解器与声明式调优规则

Kernel 变体与启动几何选择在通过硬合法性过滤（硬件能力、`dtype`/对齐/编码契约与共享内存上限）后，严格遵循**配置优先的五级确定性优先级**：

1. **显式节点级决策**（`--decisions` 或手工编辑 IR checkpoint 中的 `tir.<node>` / `launch.<node>`）。
2. **外部覆写表**（`FLAGMEGA_SCHEDULE_TUNING_FILE`，`flagmega.schedule-tuning/v1` TOML/JSON），同时覆盖单阶段调度算子与多候选算子族，实验级调优无需改编译器源码。
3. **内置目标声明式规则**（`src/flagmega/compiler/ops/<category>/codegen/platforms/<vendor>/<arch>.toml` 中的 `[[schedule_rules]]`，结合 `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 的硬件上限/`[calibration]`/`[policy_thresholds]` 及 `extends = "../base_gpu.toml"` 继承与 `nbytes_range`/`elements_range` 匹配），统一驱动 **kernel `variant` + `tile`/`num_warps`/`num_stages`/`maxnreg`/`cluster_size`/`program_kind`/`num_blocks`/`ctas_per_sm` 联合分发**。由声明式规则配置的候选在 `launch.<node>` 阶段保持 `default`，不会被 cost model 静默改写。可用 `flagmega query schedule --m ... --n ... --k ... --allowed-variants ...` 直接查询解析结果，或用 `--format table|tree|mermaid` 渲染规则表、决策树与流程图。
4. **目标显式 `priority` 策略与解析 Roofline 代价模型**（`cost_model.py`、`ScheduleSolver` / `contracts/schedule_heuristics.py`），仅在未命中声明式配置时生效。
5. **Portable / Local 回退实现**，确保所有目标均具备可执行基线。

每条声明式规则都会依据目标 `HardwareModel` 做资源合法性校验（量化分组对齐、`max_threads_per_block`、`max_warps_per_block`、`max_blocks_per_unit`、寄存器与片上内存），同时校验死规则遮蔽（dead rule shadowing）与 `extra_params` 字段白名单，并受 `flagmega lint`（`arch/schedule-config-purity`）与 `flagmega opt tuning validate` 门禁保护。

<a id="analytical-region-fusion-and-declarative-fusion-policies"></a>
### 解析区域融合与声明式融合策略

区域融合（`FusionPolicy` / `fuse_regions`）遵循相同的三层声明式架构：外部 `FLAGMEGA_FUSION_TUNING_FILE`（`flagmega.fusion-tuning/v1`）覆写 > `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 内置的 `[fusion]` 与 `[[fusion_rules]]` > 硬件无关解析收益模型（`FusionPolicy.evaluate`，综合省去的片外流量与标定 launch 开销、扣除高扇入寄存器压力惩罚，并受 `max_region_ops`、`max_live_intermediates` 与片上 SRAM 占比 `max_sram_fraction` 约束）。可用 `flagmega query fusion` 直接检索当前配置。

```sh
flagmega lint --rule arch/layer-dag --rule arch/schedule-config-purity --rule taxonomy/transform-verb-prefix --json
flagmega query stage --json
flagmega query stage propose-distribution --json
flagmega query deps passes --json
```

Stage 查询会返回输入输出状态、dialect、target 扩展及源码位置；借助这些字段可以精确测试改动生效的边界。

<a id="drill-down"></a>
## 深入查看

- [Passes and stages](../atlas/subsystems/passes.md#module-inventory)：查看 stage 与 pass 定义。
- [Rewrite engines](../atlas/subsystems/engines.md#subpackage-dependencies)：查看规则与提取器依赖。
- [Review Radar](../atlas/radar.md#highest-complexity-functions)：定位高密度 pass 逻辑以供重点评审。

<a id="next"></a>
## 下一步

继续阅读[Target、代码生成后端与微内核](03-targets-and-codegen.md)，了解候选实现从何而来以及选中的实现如何变成源码。
