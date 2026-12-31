# 数值契约、Lint 门禁与 Agent 查询

**阅读目标与耗时。** 在 12 分钟内，你将能够区分数值证据、结构证据与性能证据，并将 Agent 精准引导至拟议改动对应的源码与检查项。

**前置条件。** 请先阅读 [artifact 评审](04-abi-artifacts-and-runtime.md)。如需运行 `opt gate`，请准备一次现有[优化运行](../agents/skill.md)的工作目录。

```{mermaid}
flowchart LR
  I["导入配置档（Import profile）"] --> IR["IR 舍入与量化选择"]
  IR --> M["版本化物化（Materialization）"]
  IR --> L["Lowering 与缓冲区规划"]
  M --> A["已验证 Artifact"]
  L --> A
  A --> N["对照固定参考的数值比对"]
  N --> B["条件匹配的基线与候选计时"]
  G["源码与泛化检查"] --> O["优化门禁（Optimization gate）"]
  A --> O
  B --> O
```

优化门禁的每项输入都回答一个不同的评审问题。在采集运行数据前，请遵循[基准测试指南](../guides/benchmarking.md)固定参考实现、工作负载、硬件及计时边界。

<a id="owns-and-non-goals"></a>
## 职责归属与非目标

| 契约或工具 | 负责内容 | 不负责内容 |
| --- | --- | --- |
| 导入配置档（Import profile） | 源运行时行为、配置档版本以及记录在 IR 中的可观测数值选择 | 跨所有后端和放宽重写的逐比特完全一致 |
| `MaterializationContract/v2` | 只读数据的版本化存储表示与数值预处理约定 | 推理时的采样策略选择 |
| `flagmega lint` | 架构、分类法、静态检查、代码风格、规模/表面预算与债务棘轮 | 模型级数值验收 |
| `flagmega opt gate` | 优化运行所需的已验证证据与已记录决策 | 用看似像实测的摘要替代真实证据 |
| `flagmega query` | 只读的源码与注册表查询，返回精确路径与行号 | 执行 pass、应用选择或认证正确性 |

<a id="key-trade-offs-and-invariants"></a>
## 关键权衡与不变量

<a id="keep-numerics-visible-at-the-boundary"></a>
### 让数值语义在边界清晰可见

导入配置档（import profile）具名指代其参考行为。默认的 `nncase` 配置档与带版本号的 vLLM 配置档都会把舍入约定写入模块元数据；在横向对比中必须保持配置档固定。类型转换可以迁入融合发射器内部，但可观测的舍入点仍需在 IR 中显式保留；凡是省去舍入点的放宽变换（relaxed transform），都必须提供针对真实工作负载的数值验收证据。

`flagmega.materialization-contract/v2` schema 固定了用于准备常量数据的写出器版本、字节序、dtype 及各算子的数值版本，从而将可复用的打包数据与生成它的语义牢牢绑定。复用任何历史物化数据前，请先对照记录的契约检查格式与布局变动。

<a id="import-profiles-and-rounding"></a>
### 导入配置档与舍入语义

`--numerical-profile` 用于选择版本化导入契约，并以 `numerical_contract` 存储在模块中。在 `compile --input` 上显式指定与之冲突的配置档会直接报错；配置档应在导入计算图边界应用。

| 配置档 | 适用范围 |
| --- | --- |
| `nncase` | 默认 importer 舍入与算子语义 |
| `vllm-493bd8323-inductor-level3` | 面向 Llama 与 Qwen3 固定的 vLLM 数值约定 |
| `vllm-ae10e855a-inductor-level3` | 面向 Qwen3.5 MoE 固定的 vLLM 数值约定，包含更宽残差与投影舍入 |

RoPE 会将输入与旋转表各自独立提升至 FP32，再对旋转输出执行舍入；旋转表可通过 `output_dtype` 声明更窄的存储边界。融合后的归一化、GLU 与 QKV 路径均保留显式的投影、缓存与舍入语义。若契约允许采用不同的归约树，C++ 与 Triton 的结果可能在低位存在差异。真正的 FP32 MatMul 输出省去了中间 BF16 写回，将 BF16 MatMul 后接位宽扩展转换替换为该形式属于放宽变换。在浮点 `A → B → A` 往返转换中丢弃中间舍入时，`FoldCast` 同样属于放宽变换；PreOp 与 PostOp 则会保留这些转换。

<a id="activation-quantization"></a>
## 激活量化

对投影算子的激活执行量化是一项数值决策，因此它作为类型化 IR 中投影算子的属性存在（`math.matmul` 上的 `activation_quantization`），参与语义哈希，在每次 checkpoint 与 resume 中保持不变，并封装进 artifact 的 IR 中。模板只负责实现 IR 做出的选择，而不会擅自替 IR 做决定。

| 取值 | 权重格式 | 契约语义 |
| --- | --- | --- |
| `dynamic_fp8` | FP8 E4M3 | 按块动态 FP8 激活量化 |
| `dynamic_fp8_sm90` | FP8 E4M3 | SM90 倒数法 FP8 量化，BF16 输入 |
| `none` | FP8 E4M3 | 保持原始激活 |
| `q8_1_rne` | 原生 IQ4_XS | 每 32 个 BF16 激活为一组：`inverse = fl32(127 / amax)`（正确舍入的 FP32 商）、`q = rne(fl32(x * inverse))`（乘积舍入为 FP32 后按最近偶数取整为 INT8）、`scale = fp16(fl32(amax / 127))`，即 llama.cpp 的 MMVQ `q8_1` 激活格式。原生权重缩放因子保持不变。 |

CPU 求值器与 RDNA kernel 遵循完全相同的算术规则（IEEE FP32 除法与乘法，不使用融合乘加），因此在每个舍入平局点上都能完全一致；CPU 求值器会在原生 IQ4_XS 点积前执行该量化往返，从而使 IR 的参考结果严格符合所选契约。`q8_1_rne` 由 [AMD Qwen3.8 示例](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/amd-rdna-iq4/README.md)中的 RDNA 原生 IQ4_XS 模板实现；若没有任何已安装模板实现 `q8_1_rne`，代码生成会拒绝该调用，而这些模板也会拒绝未请求 `q8_1_rne` 的 IQ4_XS 调用。该示例还在模块的 `numerical_acceptance` 元数据中紧邻该选择记录了验收标准：在同一份 GGUF 上，贪心生成的 token 与 llama.cpp HIP 黄金参考一致（遵循示例所述的近乎平局规则），且 logits 全为有限值。

<a id="what-to-compare"></a>
## 比对内容

Token 完全一致用于检验所测 prompt 与配置档下的输出，而 logit 余弦相似度或最大绝对误差则用于衡量选定边界上的数值偏差。有限 logits 与 top-1 一致性分别检验数值有效性与贪心决策。端到端门禁还可比对 eager、CUDA Graph 与 reset 轨迹。请始终固定参考版本、prompt 模板、采样参数、token 数量与上下文；在将偏差归因于后端之前，先使用 `flagmega diff` 与 stage 诊断定位原因。

<a id="use-the-evidence-at-the-boundary-it-measures"></a>
### 在对应测量边界使用证据

| 证据类型 | 评审重点 |
| --- | --- |
| 数值验收 | 参考 checkpoint 与配置档、指标与阈值、输出全为有限值以及必需的 token 或状态比对 |
| Artifact 完整性 | 经验证的 artifact 摘要与实际测量的对象一致 |
| 条件匹配运行 | 硬件、软件版本、checkpoint、prompt、采样、时钟、上下文及计时窗口均与基线一致 |
| 优化门禁 | 架构、泛化、artifact 完整性及其他不可豁免检查均已在运行记录中留存证据 |

架构检查与泛化检查不可豁免。Artifact 准入步骤会检查源码规范，并在 CPU 上为 SM90 与 SM120 编译合成投影形状。通过源码门禁支撑的是结构性结论；性能结论必须来自真实硬件与明确声明的工作负载，包含多次重复运行以及落在噪声带内的结果。

<a id="code-enforced-guardrails"></a>
## 代码级强制护栏

```sh
flagmega lint --json
flagmega lint --pack arch --pack taxonomy --pack static --pack style --pack budget --pack ratchet --json
flagmega opt gate --work-dir "$RUN" --stage done --json
```

完整 lint 命令运行 **6 个规则包中的 28 条规则**：`arch` 检查分层 DAG、隔离与纯净度（14 条，含 `arch/portable-template-purity`、`arch/schedule-config-purity` 与 `arch/abi-and-core-purity`）、`taxonomy` 检查放置与命名（7 条）、`static` 检查模板、存根与安全性（3 条）、`style` 运行仓库的 Ruff 门禁（1 条）、`budget` 约束文件/目录规模与核心表面积上限（2 条）、`ratchet` 校验债务台账单调性（1 条）。完整规则列表见 [CLI lint 参考](../reference/cli.md#lint)。优化门禁则评估 `RUN` 目录下现有运行所记录的证据。

<a id="progressive-disclosure-for-agents"></a>
### 面向 Agent 的渐进式信息披露

先从领域问题切入，待首次响应缩小目标模块范围后，再查询依赖关系与符号清单，并使用 JSON 封装保留精确源码位置。

```sh
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
flagmega query deps ir.ops.nn --json
flagmega query symbols ir.ops.nn --json
flagmega query radar --top 15 --json
```

Review Radar 采用 Ruff C901 复杂度指标：每个嵌套函数会为其外层得分加 1，外层得分同时计入嵌套函数与类主体中的分支数。目录排名统计不含 `__init__.py` 的直接 `.py` 文件数，并标出受分类法数量上限约束的目录。

<a id="drill-down"></a>
## 深入查看

- [Hosts and tooling](../atlas/subsystems/tooling.md#module-inventory)：查看 lint、优化与查询工具的实现。
- [ABI](../atlas/subsystems/abi.md#module-inventory)：查看物化与执行契约。
- [Review Radar](../atlas/radar.md)：查看 import 耦合、分支计数与包宽度。

<a id="next"></a>
## 下一步

查阅[查询参考](../reference/cli.md#query)为你的改动构建源码查询，或前往[设计评审中心](index.md#published-benchmark-gallery)查看已发布的实测证据。
