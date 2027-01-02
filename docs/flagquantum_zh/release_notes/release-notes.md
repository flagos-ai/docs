# 发布说明

## v0.4.0

FlagQuantum 0.4.0 是一个包含破坏性变更的次版本发布。它新增解析期望值梯度、前向模式微分与量子自然梯度工作流；扩展了仿真路由选择与 Triton CUDA 覆盖；并引入动态线路、混合维度线路以及显式作用域的分布式程序。同时完成了会影响已保存 Python 对象的命名空间与 QEC 包迁移。

## 新特性

- `fq.gradient` 可接受静态 CPU `Circuit` 与 `Observable`，`method="adjoint"` 要求完成可逆扫掠；`GradientResult` 新增可选字段 `fallback_reason` 与 `evidence`。
- `fq.jvp` 在 PyTorch 态向量、MPS、张量网络路由、选定的 JAX 路由以及部分 Triton CUDA 路由上使用前向模式自动微分。
- 在 `flagquantum.algorithms.optimization` 下新增 `QNG`、`QNGOptimizer`、`QNGOptimizerResult` 与 `quantum_natural_gradient`。
- Torch、JAX、Triton CUDA 与 FlagOS 配置共用一套路由选择模型；`backend="auto"` 使用已记录的 CPU 与 A800 CUDA 证据。
- Triton CUDA 覆盖态向量、MPS、密度矩阵与张量网络工作流，按路由分别支持 complex64 与 complex128。
- 本地动态线路：`fq.Circuit` 新增 `measure()`、`reset()` 与 `conditional()`；`DynamicCircuit` 程序可通过 `fq.plan`、`fq.run` 在本地 CPU 上执行。
- 通过 `fq.save` 与 `fq.load` 读写版本化 `.fqx` 实验归档。
- 混合维度寄存器与可观测量：新增 `fq.Register`、带维度信息的 `Circuit` 构造与寻址、混合维度门，以及根级自旋可观测量 `fq.Sx`、`fq.Sy`、`fq.Sz`。需要寄存器或维度元数据的布局使用 CircuitIR 2.0。
- 显式作用域的分布式执行：`with fq.distributed(...)` 为 `fq.run`、`fq.train` 与规划绑定进程组、world size、rank 与设备策略。
- `Circuit` 与 `DynamicCircuit` 新增类型化门 `ch`、`csx`、`csxdg`、`dcx`、`ecr`、`iswap` 与 `iswapdg`。
- 给定拓扑时 `fq.compile` 默认 `routing_strategy="auto"`；满足条件的目标编译还可重新合成静态数值 CZ 块；被接受的集体重写会输出编译器证据版本 4。
- QEC 包改用规范职责模块；`flagquantum.qec` 的 108 个有序导出与 `RotatedSurfaceCode` 全部保留。
- 合格路径写出的训练检查点为版本 3，包含参数冻结标志与有序优化器参数名。
- 静态 CPU Lindblad 工作流支持显式有序有限维度、稠密数值期望张量、基标签与玻色算符。
- 受限的 `fq.run` 输入新增命名符号标量角度与显式 `initial_state` 执行，适用于精确、非批处理的 CPU PyTorch 态向量配置。

## 变更特性

- `fq.jvp` 现在返回 `(value, Jv)`，原先仅返回乘积的返回值已移除。
- 九个历史顶层包被移除且不保留别名：`flagquantum.deployment`、`flagquantum.lindblad`、`flagquantum.noise`、`flagquantum.observables`、`flagquantum.operators`、`flagquantum.realtime`、`flagquantum.remote`、`flagquantum.services`、`flagquantum.testing`。请改用上游迁移表中的替代模块。
- 23 个历史 QEC 扁平模块退役；引用已退役模块的 pickle 将无法查找。
- `RuntimePolicy(execution_options=...)` 改为 `RuntimePolicy(options=...)`；`ExecutionOptions(method=...)` 及对应的 plan、runtime-policy 的 `mode` 字段改为 `method`。
- `fq.Module` 接受 `"torch"` 作为 `"pytorch"` 的别名。
- 支持的运行时为 CPython 3.10 至 3.12 与 PyTorch `>=2.10,<2.15`；`invertible` extra 要求 PyTorch `>=2.13,<2.15`。

## v0.3.1

## 新特性

- 通过 `flagquantum.services` 发现并描述有界的研究能力。

- 校验并估算类型化请求、执行受支持的本地 CPU 操作，并校验结构化证据。

- 提供两比特 Pauli-sum 基态 VQE 路径以及一份版本化证据包。

## 变更特性

- 保留 0.3.0 的公开 API 与 Python 3.10–3.12 支持。

## v0.3.0

## 新特性

- 面向 Python 3.10–3.12 的稳定 ABI wheels，覆盖 Linux x86_64、macOS arm64 与 Windows amd64。

- PyTorch 优先的量子模拟、训练与远程执行。

- 九鼎与 Quafu 的可恢复任务（opt-in receipt），以及 Quafu 多电路的有序结果。

- 六课 FlagOS 2026 workshop 的中英双语版。

## v0.2.0

## 新特性

- 统一线路 API：`fq.Circuit` 采用 `n_qubits` 写法，支持语义化量子比特关键字，并兼容旧的别名。

- FlagQuantum IR：一份版本化、可序列化并经过校验的表示，由编译、执行与部署共享。

- 运行时规划：`fq.plan` 与 `Circuit.runtime_plan` 在执行之前解释所选的表示、执行策略与阻塞项。

- 唯一执行入口：`fq.run` 返回 `fq.ExecutionResult`，提供稳定的值、态、采样、规划、精度、指标、溯源、运行时与兼容性接口面，并对未知关键字失败即拒绝。

- PyTorch 原生训练：`fq.Module` 返回可自动微分的张量，`fq.train` 运行由调用方掌握的优化循环并返回 `fq.TrainingResult`，模块检查点支持保存与恢复。

- 一份程序背后的三套模拟表示：态向量、矩阵乘积态与张量网络，并可在同一套 PyTorch 接口之后使用可选的 JAX 内核。

- 编译：用 `compiler.optimize` 做与目标无关的优化，用显式耦合图做面向目标的编译并记录路由决策，编译器插件通过扩展注册表发现。

- 测量与噪声：泡利可观测量配合 `expectation`、`probabilities`、`samples`、`counts` 输出；同一个后端中立的 `NoiseModel` 驱动精确密度矩阵演化、批态向量轨迹与 MPS 量子轨迹。

- 分布式执行：分片态向量的前向、反向、训练与优化器状态，以及按 rank 拥有的分布式 MPS 训练。

- 硬件执行路径：通过显式的 `compiler` 与 `target` 选择完成远程提交、有序的逻辑到物理映射、哈密顿量测量的量子位逐位对易分组，以及已封装的部署包。

- 生态与研究接口：Qiskit、PennyLane、Cirq、Braket 与 CUDA-Q 的互操作适配器；QPU 数字孪生；重复码存储实验；线路绘制；以及算法包。

- `flagquantum.errors` 中的稳定错误类别，并与对应的 Python 内置异常保持兼容。

- **移除与替换**

  - 预发布阶段面向设备的 API——`DistributedQuantumDevice`、`GeneralEncoder`、可逆酉模式、DTensor 交换辅助工具，以及面向设备的门与测量——都不属于 v0.2.0 的产品范围，已在不提供兼容层的情况下移除。

## v0.1.0

## 新特性

- FlagQuantum 首个版本，作为构建在 PyTorch 之上的分布式量子态向量模拟器发布。
- 使用 `DTensor` 进行多卡分布式态向量模拟，并在门操作期间自动重分片。
- 支持泡利门、Clifford 门、旋转门与受控门及参数化能力，并支持自定义门注册。
- 支持角度编码、振幅编码与基编码，以及用户自定义的通用编码器。
- 通过可逆反向传播实现内存高效的梯度计算，并提供测量后选择与去极化噪声模型。
- 支持文本与 Matplotlib 线路绘制，以及 OpenQASM 2.0/3.0 导出。

---

仓库中的开发版本还额外提供 QPU 数字孪生研究、带回执的非阻塞远程任务提交、动态线路以及更多模拟表示。如需使用请从源码安装。
