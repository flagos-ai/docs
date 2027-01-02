# 能力参考

FlagQuantum 公开每个能力的成熟度，而不是靠示例去暗示。本页是摘要；仓库中经机器校验的能力矩阵才是权威来源。

## 按目标检索能力

仓库按「目标」索引每个能力。由 `config/capability-maturity.toml` 生成的矩阵
[`docs/generated/CAPABILITIES.md`](https://github.com/flagos-ai/FlagQuantum/blob/main/docs/generated/CAPABILITIES.md)
逐条列出目标、回答该目标的能力、该能力的成熟度与起步示例，它是权威索引；本页只把同一批能力归成三张摘要表，不复述该索引。

## 如何理解成熟度

| 等级 | 含义 |
| --- | --- |
| 发布认证 | 有受发布门禁约束、经审计且可复现的证据，且无未解决的发布阻塞项 |
| 生产支持 | 具备兼容性、运维指引与目标硬件证据的受支持路径 |
| 开发证据 | 可执行且经过测试的开发结果，不构成生产或通用可扩展性主张 |
| 实验性 | 研究性接口，不提供兼容性或生产保证 |

成熟度只对每个能力所声明的范围成立。本地、复制、切片或仅停留在规划阶段的执行路径都不构成分布式可扩展性证据。稳定的公开 API 也不会提升某个实验性后端的等级。

## 构建、模拟与训练

| 能力 | 成熟度 | 边界简述 |
| --- | --- | --- |
| 统一线路 API 与 FlagQuantum IR | 发布认证 | IR v1；不兼容的 schema 变更需要显式迁移 |
| 程序优化与面向目标的编译 | 生产支持 | 在 CPU 上对单份 FlagQuantum IR 程序做进程内变换：规范化优化、逻辑层调度，以及 lower 到调用方给定的耦合拓扑；编译器从不执行程序，也不认证硬件行为 |
| 本地态向量模拟与训练 | 生产支持 | 容量受单设备限制 |
| 分片态向量训练 | 生产支持 | 多机发布认证取决于已提升的审计硬件证据 |
| 可微与分片 MPS 训练 | 开发证据 | 已有单机与双机证据；层并行收缩与容量长跑仍不完整 |
| 张量网络执行与训练 | 实验性 | 通用反向收缩与生产级分布式传输尚未认证；实验性 Triton CUDA 路径支持单卡 complex64/complex128、batch 为 1、全态输出与一阶梯度，不支持 shots、外部初态与噪声 |
| 受限本地 MPS TEBD | 实验性 | 仅支持静态实系数的一体与相邻二体泡利项、批大小为 1、二阶虚时间 |
| 精确与轨迹式含噪模拟 | 实验性 | 脉冲重叠、串扰、泄漏、提供方标定适配器与含噪梯度均不支持 |
| 连续时间 Lindblad 演化 | 生产支持 | 仅限时不变稠密哈密顿量的 CPU complex64/complex128 |
| Double-Single FP32 数值原语 | 实验性 | 面向 FP32 硬件的软件扩展精度；不等价于 FP64 |
| 分离实部/虚部 FP32 态向量（P0–P5） | 实验性 | 默认运行时永不选择的显式前向、期望值与 Double-Single 路径 |
| 量子态制备 | 实验性 | 演示规模；输入本身已是指数级大小 |
| Oracle 构建块与真值表合成 | 实验性 | 可逆经典逻辑；辅助位必须初始化为零态 |
| Grover 搜索与振幅估计 | 实验性 | 优势体现在查询复杂度，且前提是 oracle 或态制备免费 |
| 量子 PCA、k-medians、核估计 | 实验性 | 优势前提是数据访问模型，而这些单元并不提供 |
| 特征选择与 QUBO 到 Ising 映射 | 实验性 | 多项式级的经典变换；本身没有求解器，也没有优势 |
| 相位估计求奇异值 | 实验性 | 演示规模；经典计算部分是显式付出的 |

## 分布式与 FlagOS 执行

| 能力 | 成熟度 | 边界简述 |
| --- | --- | --- |
| FlagOS 本地态向量 CUDA 参考 | 开发证据 | 基于 CUDA 的参考路径，未认证任何国产加速器 |
| FlagOS 分布式态向量负载 | 开发证据 | 单台 A800 节点上 2、4、8 卡；多机行为尚未确立 |
| FlagOS 态向量容量扩展 | 开发证据 | 八卡 A800 节点上一个确切的 32 比特 complex128 前向负载 |
| FlagOS 分布式传输可观测性 | 开发证据 | 2、4、8 rank 的集合通信；设备活动捕获不完整 |
| 国产单卡认证试验台 | 开发证据 | 采集由供方独占证明的候选结果，本身不提升任何能力等级 |

## 部署、互操作与研究性接口

| 能力 | 成熟度 | 边界简述 |
| --- | --- | --- |
| 线路打包与云端部署 | 开发证据 | 提供方支持与凭据行为各不相同；没有提供方获得发布认证 |
| 带证据约束的 QPU 数字孪生 | 开发证据 | 一致性指测量分布的全变差一致性，且只对所声明的线路成立 |
| 互操作适配器契约 | 实验性 | 协议处于候选稳定级，尚未获得 API 负责人批准 |
| Qiskit、PennyLane、Cirq 与 CUDA-Q 互操作 | 实验性 | 在版本化边界上做静态转换；外部对象不会进入运行时或加速层 |
| PennyLane Lightning、Cirq Simulator 与 Qiskit Aer 桥接 | 实验性 | 仅支持一个完全绑定、单批次的线路，不支持梯度、噪声、动态线路、路由或回退 |
| 基于证据的模拟器顾问 | 实验性 | 建议绑定到已入库的线路与环境，绝不按规模推断性能 |
| 动态线路与后端评估 | 实验性 | 本地动态噪声仅限一比特比特翻转信道与读出混淆 |
| 扩展 SDK | 实验性 | 协议已批准但未冻结；编译器插件只交换 `CircuitIR` |
| 重复码存储实验 | 开发证据 | 仅一个固定的三数据比特配置；不主张逻辑抑制或阈值结论 |

## 已公开的性能主张

FlagQuantum 公布实测性能主张时，会同时给出原始产物、其摘要、记录环境与确切范围，并继承所属能力的成熟度。没有经过审计的产物时，本页不做任何性能主张。

## 合并行对应的上游能力名

上表中 21 行直接使用上游能力名。其余各行合并了多个上游能力，或使用了生成矩阵中没有的名称，对应关系如下：

| 本页行 | 上游能力名 |
| --- | --- |
| 连续时间 Lindblad 演化 | Continuous-time Lindblad density-matrix evolution |
| 分离实部/虚部 FP32 态向量（P0–P5） | Split real/imag FP32 local statevector P0；Split real/imag FP32 observable and parameter-shift P1；Selective Double-Single split statevector precision P2；Full Double-Single split statevector P3；Device-generated Double-Single split statevector P4；CPU PyTorch autograd bridge over Double-Single P5 |
| Oracle 构建块与真值表合成 | Oracle building blocks；Truth-table oracle synthesis |
| Grover 搜索与振幅估计 | Grover search；Quantum amplitude estimation；Frequent-item fractions by amplitude estimation |
| 量子 PCA、k-medians、核估计 | Quantum principal component analysis；Quantum k-medians；Quantum kernel estimation and kernel ridge classification |
| 特征选择与 QUBO 到 Ising 映射 | Feature selection as a QUBO；QUBO to Ising mapping |
| 相位估计求奇异值 | Singular values by phase estimation over the Hermitian embedding |
| Qiskit、PennyLane、Cirq 与 CUDA-Q 互操作 | Qiskit IR interoperability；PennyLane QuantumScript interoperability；Cirq circuit interoperability；CUDA-Q kernel export |
| PennyLane Lightning、Cirq Simulator 与 Qiskit Aer 桥接 | PennyLane Lightning execution bridge；Cirq Simulator execution bridge；Qiskit Aer execution bridge |
| 国产单卡认证试验台 | 生成矩阵中没有对应能力；该行描述的是我们自己的单卡认证流程 |

## 研究能力服务（0.4.0）

研究能力层**不在**上游生成的能力矩阵里（`docs/generated/CAPABILITIES.md`，433 行）。在
`flagquantum==0.4.0` 中它被拆分到规范职责模块；原 `flagquantum.services` 包已被移除且不保留别名：

- `flagquantum.runtime.planner.preflight` —— `preflight_deployment`、`preflight_execution`、`capabilities`，以及 `DeploymentPreflightReport`、`ExecutionPreflightReport` 与 `ValidationReport`。
- `flagquantum.runtime.capabilities` —— 运行时能力发现。
- `flagquantum.algorithms.optimization._research_capabilities` —— `search_research_capabilities`、`describe_research_capability`、`estimate_research_capability`、`validate_research_capability_input`。
- `flagquantum.algorithms.optimization._research_execution` —— `execute_research_capability`、`validate_research_evidence` 与 `ResearchCapabilityEvidenceBundle`。
- `flagquantum.algorithms.optimization._research_options` —— `ResearchExecutionOptions`。
- `flagquantum.algorithms.optimization._research_schemas` —— `list_research_schemas`、`describe_research_schema`。
- `flagquantum.algorithms.optimization.ground_state` —— `run_ground_state_vqe`、`validate_ground_state_vqe_request`、`ground_state_vqe_capability`、`energy_variance_reference`、`exact_sector_reference`。
- `flagquantum.runtime.managed_simulator` —— `managed_quafu_simulator_device`、`run_managed_quafu_simulator`。

该层的边界：不从化学规格构造分子哈密顿量、不在量子硬件上执行、也不包含 MCP server 或 agent runtime；MCP 适配器是另一个包。
