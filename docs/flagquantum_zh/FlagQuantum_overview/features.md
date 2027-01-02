# 特性

## PyTorch 原生的量子训练

- **线路即 PyTorch 模块**：`fq.Module` 把量子模型暴露给 PyTorch，因此 `loss.backward()` 与常规优化器可以在同一个循环里训练量子层与经典层。
- **平铺或命名参数分组**：既支持按位置书写的参数，也支持 `{"encoder": (4,), "readout": ()}` 这样的命名分组，并提供可复现的初始化与模块级随机种子。
- **稳定的训练结果**：`fq.train` 返回带版本化摘要的 `fq.TrainingResult`，检查点与恢复由 `fq.Module` 负责。

## 多套模拟表示，一份程序

- **态向量**：CPU 或单卡 GPU 上的精确本地路径，小规模系统会自动给出稠密参考值。
- **矩阵乘积态（MPS）**：面向低纠缠系统，可处理的比特数远超稠密态向量，并包含受限 TEBD。
- **张量网络**：面向稠密态向量与 MPS 都不合适的线路结构，支持切片与收缩。
- **可选 JAX 内核**：位于同一套 PyTorch 接口之后，跨接口支持一阶梯度。
- **一条命令切换**：`python examples/quick_start.py --mode sv|mps|tn` 不改代码即可让同一混合模型跑在三种表示上。

## 编译与导出

- **与目标无关的优化**：`flagquantum.compiler.optimize` 迭代应用规范化重写直至收敛，并返回新的 IR。
- **面向目标的编译**：`fq.compile(..., coupling_map=..., routing_strategy=...)` 只输出符合拓扑的双比特操作，并记录路由决策。
- **编译器插件**：独立安装的包可以通过扩展注册表注册编译器，例如用于 Quafu 提交的 QSteed 插件。
- **OpenQASM 与框架导出**：支持导出 OpenQASM 3.0，并提供 Qiskit、PennyLane、Cirq、Braket 与 CUDA-Q 适配器。

## 测量、噪声与纠错

- **可观测量与输出**：`fq.X`、`fq.Y`、`fq.Z` 用 `@` 组成泡利乘积、用普通算术组成哈密顿量；`fq.expectation`、`fq.probabilities`、`fq.samples`、`fq.counts` 请求结果。
- **后端中立的噪声**：同一个 `NoiseModel` 驱动精确密度矩阵演化、批态向量轨迹与 MPS 量子轨迹，覆盖热弛豫、去极化、比特/相位翻转与读出错误。
- **硬件泡利测量规划**：按量子位逐位对易分组，并为每组生成一个已封装的部署包。
- **动态线路**：支持线路中测量与经典反馈，并提供只读的后端预检。
- **量子纠错**：提供连接症状提取、译码与纠正的重复码存储实验。

## 分布式与加速器执行

- **分片态向量训练**：一份逻辑态向量跨 rank 切分，包含分布式前向、反向与优化器状态。
- **按 rank 拥有的 MPS**：针对单卡放不下的负载，提供分布式 MPS 前向、反向与优化器状态。
- **进程组下的 PyTorch 原生路径**：初始化多 rank 进程组后，同一模块与结果面会自动使用分片运行时。
- **经 Torch-FL 触达 FlagOS 加速器**：逻辑设备 `flagos:0` 通过 Torch-FL 访问，厂商探测与派发由 Torch-FL 负责。

## 部署、互操作与生态

- **已封装的部署包**：提交前把训练好的参数绑定、面向目标编译，并生成可审计的包。
- **QPU 数字孪生**：以标定数据为条件的设备模型，可预测测量分布，并附带明确的证据边界。
- **算法单元**：Grover 搜索、振幅估计、量子 PCA、量子 k-medians、量子核估计与核岭分类、以 QUBO 形式表述的特征选择，以及 QUBO 到 Ising 的映射。
- **线路可视化**：面向终端的文本绘制，以及用于论文插图的 Matplotlib 绘制。

## 梯度、优化与动态程序（0.4.0）

- **解析梯度**：`fq.gradient` 接受静态 CPU `Circuit` 与 `Observable`，`method="adjoint"` 要求完成可逆扫掠；`GradientResult` 可报告 `fallback_reason` 与 `evidence`。
- **前向模式微分**：`fq.jvp` 返回 `(value, Jv)`，覆盖 PyTorch 态向量、MPS 与张量网络路由、选定的 JAX 路由以及部分 Triton CUDA 路由。
- **量子自然梯度**：`flagquantum.algorithms.optimization` 下的 `QNG`、`QNGOptimizer`、`QNGOptimizerResult` 与 `quantum_natural_gradient`。
- **本地动态线路**：`fq.Circuit` 新增 `measure()`、`reset()` 与 `conditional()`；`DynamicCircuit` 程序通过 `fq.plan`、`fq.run` 在本地 CPU 上执行。
- **实验归档**：`fq.save` 与 `fq.load` 读写版本 1.0 的 `.fqx` 归档，内含静态 `CircuitIR` 与可选的已记录结果。
- **混合维度线路**：`fq.Register`、带维度信息的 `Circuit` 构造与寻址、混合维度门，以及根级自旋可观测量 `fq.Sx`、`fq.Sy`、`fq.Sz`。
- **作用域化分布式执行**：`with fq.distributed(...)` 为 `fq.run`、`fq.train` 与规划绑定进程组、world size、rank 与设备策略。

## 研究能力服务

- **有界研究能力**：研究能力接口（`flagquantum.runtime.capabilities`、`flagquantum.runtime.planner.preflight` 与 `flagquantum.algorithms.optimization._research_*`）可以发现并描述有界的研究能力，校验并估算类型化请求，执行受支持的本地 CPU 操作，并校验结构化证据。原 `flagquantum.services` 包在 0.4.0 中已被移除且不保留别名。
- **基态路径**：随附两比特 Pauli-sum 基态 VQE 路径，以及一份版本化证据包，通过 `flagquantum.algorithms.optimization.ground_state` 访问。
- **稳定 ABI wheels**：0.4.0 发布 `cp310-abi3` wheels，覆盖 Python 3.10–3.12 的 macOS Apple Silicon（`macosx_11_0_arm64`）、Linux x86-64（`manylinux_2_24_x86_64.manylinux_2_28_x86_64`）与 Windows x64（`win_amd64`）；macOS Intel、Linux ARM64、Windows ARM64、32 位系统与 musl 版 Linux 在本版本没有匹配的 wheel。
- **可恢复的远程任务**：`fq.submit` 返回可保存、稍后恢复的任务；九鼎与 Quafu 任务支持 opt-in receipt；Quafu 多电路结果按顺序返回。
- **workshop 材料**：六课 FlagOS 2026 workshop 提供中英双语版。
- **边界**：services 层不从化学规格构造分子哈密顿量、不在量子硬件上运行，也不包含 MCP server 或 agent runtime；MCP 适配器是另一个包。
