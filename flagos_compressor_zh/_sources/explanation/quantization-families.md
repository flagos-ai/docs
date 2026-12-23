# 量化类别

FlagOS-Compressor 将量化方法、权重和激活位宽、策略以及输出 ABI 分开。请将它们作为一个策略选择，并在目标运行时验证生成的构件。

## 输出方案

| 方案 | 权重 | 激活 | 有效策略 | 典型用途 |
|--------|---------|-------------|----------------|-------------|
| BF16 | BF16 | BF16 | 无 | 转换后的浮点基线 |
| W4A16 | INT4 | 16-bit | 分组 | 高权重压缩候选 |
| W8A16 group | INT8 | 16-bit | 分组 | 保守的仅权重量化基线 |
| W8A16 channel | INT8 | 16-bit | 输出通道 | 普通 Linear 和仅注意力测试 |
| W8A8 | INT8 | 动态逐 token INT8 | 通道 | 权重和激活 INT8 测试 |

权重压缩不会按比例减少 KV cache、工作区、通信缓冲区、图捕获或框架开销。

## MSE 量化

MSE 是原生的非校准 INT4 和 INT8 路径。它可以生成 W4A16 和 W8A16 `compressed-tensors` `pack-quantized` 输出，或 W8A8 `compressed-tensors` `int-quantized` 输出。分组量化要求每个选中层的 `in_features` 都能被 group size 整除。通道策略会省略 `group_size`，目前仅对 INT8 有效。

MSE 使用候选搜索来最小化重构误差，无需代表性校准文本。MSE INT4 的默认 group size 为 32，MSE INT8 的默认 group size 为 128。INT4 的默认 chunk size 为 4096，INT8 为 1024。W8A16 channel 对普通 Linear、attention 和共享专家权重有效，但路由 MoE 权重必须使用 group 策略。W8A8 是动态 INT8 激活的 channel 策略路径。MSE W8A16 scale 以 BF16 存储。W8A8 scale dtype 可配置为 FP32 或 BF16。

## GPTQ

GPTQ 是一种校准式仅权重方法。它从代表性激活中收集运行中的 Hessian，应用基于 Cholesky 的误差反馈，并可使用激活排序。true-sequential 模式会按顺序量化投影组，使后续组能够看到较早量化带来的影响。

GPTQ 使用包含 `qweight`、`qzeros`、`scales` 和 `g_idx` 的张量 ABI。其默认值为：

- block size `128`
- damp percent `0.01`
- `desc_act=true`
- `static_groups=false`
- `true_sequential=true`
- `symmetric=true`

GPTQ 目前支持仅权重 A16 group 量化，并映射到原生 GPTQ 格式。运行时能否加载特定 GPTQ 构件取决于加载器、投影形状和内核实现。

## AWQ

AWQ 是一种校准式方法，会搜索感知激活的 scaling 候选，并可应用输出 MSE 裁剪。其原生 GEMM 路径使用非对称 zero points 和面向 GEMM 的打包。

当前策略要求：

- 4-bit 权重
- A16 激活
- group 策略
- 启用 zero points

默认设置包括 duo scaling、输出裁剪、20 点搜索网格，以及 1 GiB 的最大 chunk-memory 设置。AWQ 映射到原生 AWQ 格式。目标运行时必须支持对应的 AWQ GEMM ABI。

## AutoRound

AutoRound 会优化可学习的舍入偏移，并可通过 min/max 更新调整量化范围。量化输入级联让后续优化步骤能够消费量化输入。当前集成在单设备上运行，并使用迭代次数、学习率、batch size、梯度累积、动量、min/max 调优和量化输入级联等设置。

AutoRound 目前要求对称权重、A16 激活和 group 策略。它使用 GPTQ 张量 ABI 进行存储，但会在输出元数据中保留 `algorithm: autoround` 来源信息。算法选择和打包格式是相互独立的关注点。官方 AutoRound JSON 配置可以提供方法设置，而显式 CLI 和 recipe 值优先。官方 AutoRound 包是可选的，仅在显式参考或一致性工作流中延迟加载。原生执行不会导入它。导出的元数据使用 `provider: flagos-compressor`，同时保留与官方兼容的字段名。

## 方法与格式映射

实现会强制执行以下映射：

| 方法 | 输出格式 |
|--------|---------------|
| MSE | `compressed-tensors` |
| GPTQ | `gptq` |
| AWQ | `awq` |
| AutoRound | 带有 AutoRound 来源信息的 `gptq` |

省略格式时会根据方法推断。不兼容的显式格式会被拒绝。

## 校准与部署边界

GPTQ、AWQ 和 AutoRound 需要代表性校准数据以及可用的执行后端。校准质量取决于样本多样性；对于 MoE 模型，还取决于所选专家是否接收到具有代表性的路由 token。

结构有效的构件在运行时缺少声明的 ABI、架构映射或硬件内核时仍可能不可用。请先进行结构验证，再进行运行时加载、精度、内存和吞吐量测试。
