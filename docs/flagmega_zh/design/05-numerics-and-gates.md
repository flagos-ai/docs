# 数值契约、lint 门禁与 agent query

**收获与耗时。** 读完这 12 分钟，你将能够区分数值证据、结构证据与性能证据，并把
agent 引导到某次改动所对应的源码与检查上。

**前置条件。** 先读 [artifact 评审](04-abi-artifacts-and-runtime.md)。使用 `opt gate`
时，用一个已有[优化运行](../agents/skill.md)的工作目录。

```{mermaid}
flowchart LR
  I["Import profile"] --> IR["IR rounding and quantization choices"]
  IR --> M["Versioned materialization"]
  IR --> L["Lowering and buffer plan"]
  M --> A["Verified artifact"]
  L --> A
  A --> N["Numerical comparison against fixed reference"]
  N --> B["Matched baseline and candidate timing"]
  G["Source and generalization checks"] --> O["Optimization gate"]
  A --> O
  B --> O
```

优化门禁的每一项输入回答的是不同的评审问题。在收集数据之前，用
[基准测试指南](../guides/benchmarking.md) 固定参考实现、负载、硬件与计时边界。

## 负责范围与非目标

| 契约或工具 | 负责 | 不负责 |
| --- | --- | --- |
| 导入 profile | 来源运行时行为、profile 修订，以及记录在 IR 中的可观测数值选择 | 跨所有后端与放宽重写的逐位一致 |
| `MaterializationContract/v2` | 只读值的带版本存储表示与数值准备 | 推理期的采样选择 |
| `flagmega lint` | 架构、分类、静态检查与编码风格 | 模型级数值验收 |
| `flagmega opt gate` | 一次优化运行所需的已校验证据与已记录决定 | 用看似实测的摘要替代证据 |
| `flagmega query` | 带路径与行号的只读源码与注册表查找 | 执行 pass、应用选择或证明正确性 |

## 关键权衡与不变量

### 让数值在边界上保持可见

导入 profile 指明其参考行为。默认的 `nncase` profile 与按修订限定的 vLLM profile
在模块 metadata 中携带各自的舍入约定。比较时保持 profile 固定。某次转换可以移入
融合的发射器，同时可观测的舍入点仍在 IR 中保持显式。若一个放宽变换丢掉了某个
舍入点，就需要针对真实负载的验收证据。

`flagmega.materialization-contract/v2` schema 固定写入器版本、字节序、dtype，以及
用于准备常量的算子的数值版本。这把可复用的打包数据与创造它的语义绑定在一起。在
复用任何先前物化的数据之前，对照已记录的契约评审格式与布局改动。

### 导入 profile 与舍入

`--numerical-profile` 选择一份带版本的导入器契约，它以 `numerical_contract` 存储
在模块中。在 `compile --input` 上给出一个显式且冲突的 profile 是错误。profile 要
在导入后的图边界上应用。

| Profile | 范围 |
| --- | --- |
| `nncase` | 默认的导入器舍入与算子语义 |
| `vllm-493bd8323-inductor-level3` | 面向 Llama 与 Qwen3 的固定 vLLM 约定 |
| `vllm-ae10e855a-inductor-level3` | 面向 Qwen3.5 MoE 的固定 vLLM 约定，包括更宽的残差与投影舍入 |

RoPE 把输入与表各自独立提升到 FP32，然后对旋转后的输出舍入。表可以用
`output_dtype` 声明更窄的存储边界。融合的归一化、GLU 与 QKV 路径保留显式的投影、
缓存与舍入语义。在契约允许不同归约树的地方，C++ 与 Triton 的结果可能在低位上
不同。真正的 FP32 MatMul 输出会省略 BF16 存储。用这种形式替换「BF16 MatMul 后接
一次加宽 cast」是一次放宽变换。当丢弃浮点 `A → B → A` 往返中的中间舍入时，
`FoldCast` 同样是放宽的。PreOps 与 PostOps 保留这些转换。

## 激活量化

量化某个投影的激活是一个数值选择，因此它是带类型 IR 中该投影的一个属性
（`math.block_scaled_matmul` 与 `nn.matmul_glu` 上的 `activation_quantization`），
是语义哈希的一部分，被每个 checkpoint 与续跑保留，并封存在 artifact 的 IR 里。
模板实现 IR 已经做出的选择；它们不做这个选择。

| 取值 | 权重 | 契约 |
| --- | --- | --- |
| `dynamic_fp8`（默认） | FP8 E4M3 | 逐 block 动态 FP8 激活 |
| `dynamic_fp8_sm90` | FP8 E4M3 | SM90 倒数 FP8 量化，BF16 输入 |
| `none` | FP8 E4M3 | 原始激活 |
| `q8_1_rne` | native IQ4_XS | 每组 32 个 BF16 激活：`inverse = fl32(127 / amax)`（正确舍入的 FP32 商），`q = rne(fl32(x * inverse))`（乘积先舍入到 FP32，再按 half-to-even 舍入为 INT8），`scale = fp16(fl32(amax / 127))`；即 llama.cpp 的 MMVQ `q8_1` 激活格式。原生权重 scale 保持不变。 |

CPU 求值器与 RDNA kernel 遵循相同的算术（IEEE FP32 除法与乘法，不使用融合乘加），
因此在每个舍入平局点上都一致；CPU 求值器会在原生 IQ4_XS 点积之前先应用这次往返，
因此 IR 的参考结果遵循被选中的契约。`q8_1_rne` 由
[AMD Qwen3.8 示例](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/amd-rdna-iq4/README.md)
的 RDNA 原生 IQ4_XS 模板实现；codegen 会拒绝没有已安装模板实现的 `q8_1_rne` 调用，
而这些模板会拒绝未请求它的 IQ4_XS 调用。该示例把它的验收标准记录在这个选择旁边，
即模块的 `numerical_acceptance` metadata 中：greedy token 与同一 GGUF 上的 llama.cpp
HIP golden 一致，遵循那里描述的 near-tie 规则，且 logits 有限。

## 该比较什么

token 一致性检验的是被测 prompt 与 profile，logit 余弦相似度或最大绝对差衡量的是
选定边界上的误差。logits 有限与 top-1 一致检验取值有效性以及 greedy 决策。端到端
门禁还可以比较 eager、graph 与 reset 三条轨迹。保持参考修订、prompt 模板、采样、
token 数与上下文固定。在把不匹配归因于某个后端之前，先用 `flagmega diff` 与阶段
诊断。

### 在证据所测量的边界上使用证据

| 证据 | 评审什么 |
| --- | --- |
| 数值验收 | 参考 checkpoint 与 profile、指标与阈值、输出有限，以及必需的 token 或状态比较 |
| Artifact 完整性 | 已校验 artifact 的 digest 与被测量的那一个一致 |
| 匹配运行 | 硬件、软件修订、checkpoint、prompt、采样、时钟、上下文与计时窗口都与基线匹配 |
| 优化门禁 | 架构、泛化、artifact 完整性，以及其他不可豁免检查都已在该运行中记录证据 |

架构与泛化检查不可豁免。artifact 准入步骤检查源码卫生，并在 CPU 上为 SM90 与
SM120 编译合成的投影 shape。通过源码门禁只能支撑一个结构性论断。性能论断来自真实
硬件与所述负载，包括重复运行以及落在噪声带内的结果。

## 代码强制的护栏

```sh
flagmega lint --json
flagmega lint --pack arch --pack taxonomy --pack static --pack style --json
flagmega opt gate --work-dir "$RUN" --stage done --json
```

完整的 lint 命令运行四个包共 16 条规则。`arch` 检查分层与隔离（5 条），`taxonomy`
检查放置与命名（7 条），`static` 检查模板、stub 与安全（3 条），`style` 运行仓库的
Ruff 门禁（1 条）。优化门禁评估 `RUN` 处已有运行所记录的证据。

### 面向 agent 的渐进披露

从领域问题开始。等第一次回答缩小了相关模块之后，再查询依赖与符号。用 JSON 外壳
保留精确的源码引用。

```sh
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
flagmega query deps ir.ops.nn --json
flagmega query symbols ir.ops.nn --json
flagmega query radar --top 15 --json
```

radar 使用 Ruff C901 复杂度。每个嵌套函数给外层得分加一分，该得分同时计入嵌套
函数体与类体中的分支。目录排名统计直接包含的 `.py` 文件（不含 `__init__.py`），
并标出分类上限适用的位置。

## 深入阅读

- [Host 与工具链](../atlas/subsystems/tooling.md#module-inventory)——lint、优化与 query 的实现。
- [ABI](../atlas/subsystems/abi.md#module-inventory)——物化与执行契约。
- [Review Radar](../atlas/radar.md)——导入耦合、分支数与包宽度。

## 下一步

用 [query 参考](../reference/cli.md#query) 为你的改动构建一次源码查找，或用
[设计中枢](index.md#published-benchmark-gallery) 查看已发布的结果。
