# 发布说明

## v0.1.0

FlagMega 以 `v0.1.0` 标签发布。这是分阶段模型编译器与运行时的首个公开发布版本，提供从模型检查点到经验证可执行产物的端到端编译能力，并在每个阶段边界支持停止、编辑与续跑。

### 端到端 megakernel 编译

FlagMega 将模型检查点端到端编译为经验证的可执行产物——生成的 kernel、清单（manifest）与打包的只读权重——并在每个已注册阶段边界处提供停止/续跑点。

- 支持模型：Qwen3.8、GLM-5.3 Flash。
- 执行模式：`bs=1` decode，可集成到 vLLM 服务栈。
- 编译器流水线共注册 46 个阶段。每个阶段读取一个状态下的模块、验证后写出新状态；输入与输出状态是阶段身份的一部分，因此编辑无法静默跳过任何边界。
- 任意边界导出的检查点均可编辑、可续跑：`flagmega stage`、`resume`、`replay`、`diff`、`select` 构成完整的编辑闭环。
- Python IR 是可执行的序列化格式，不是调试转储；中间表示章节详细说明其结构。

### Target 与代码生成后端

- **Target 矩阵：**

| Target | 架构 | 典型硬件 |
| --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 系列（如 5060 Ti） |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 |
| `amd-gfx1201` | RDNA4 | RX 9070 |
| `iluvatar-bi-v150` | BI-V150 | 天数智芯 BI-V150(CoreX 5.0) |

- **代码生成后端：**Triton(默认，`--codegen-backend triton`)与 C++(`--codegen-backend cpp`，基于 FTT C++20 头库构建)。两者消费同一份包描述符（buffer 规划、调用 ABI、事件调度、索引/谓词代数）；一个包完全属于某一个后端，没有 C++ 模板的 kernel 族会在编译时报错，而非静默回退。
- **C++ 后端验证：**C++ 路径在 BI-V150 上完成正确性验证——完整 28 层 Qwen3-1.7B decode 模型在 9-token 与 47-token 贪心生成下，与 Triton 路径输出 token 完全一致。这是正确性结果，不是跨后端性能结论。

### 性能

在 H800 单机 4 卡上，GLM-5.3 Flash decode 相比 vLLM 端到端提升 5% 以上。性能数字为实测值，roofline 模型的估算分数仅用于指导选择，报告性能前请在目标设备上实测所选产物。该 5% 数字为 FlagOS 在 4 卡 H800 节点上的内部实测值，未在上游组件仓库中发布。

### 示例

| 示例 | 模型 | 硬件 | 内容 |
| --- | --- | --- | --- |
| 01 | Llama 3.2 1B BF16 | NVIDIA H800(SM90) | 端到端路径：编译、验证、运行、读取 logits 与 KV 状态 |
| 02 | Qwen3 1.7B BF16 | AMD RDNA3 / RDNA4 | AMD 后端、脚本化运行、decode 基准测试 |
| 03 | Qwen3.8 27B IQ4_XS | NVIDIA RTX 5060 Ti(SM120) | 量化权重流式加载、MTP 投机、匹配基准测试 |
| 03 | Qwen3.8 27B IQ4_XS | AMD R9700 / W7900(RDNA4 / RDNA3) | RDNA 上 64 层 IQ4 megakernel，为 llama.cpp HIP 的 1.12–1.15 倍 |

### Agent 就绪

v0.1.0 从 API 层面为 agent 驱动做好准备：每条命令返回稳定的 `flagmega.cli/v1` JSON 信封与带类型的退出码；`AGENTS.md` 与 `llms.txt` 为 agent 提供简短契约；`flagmega opt` 在代码层面强制执行优化工作流。详细说明见 Agent 指南章节。

### 已知限制

- v0.1.0 聚焦 `bs=1` decode;prefill、去噪步与训练路径暂未覆盖。
- C++ 后端在 BI-V150 上完成验证；其他 target 的覆盖正在扩展。
- PyFTT 路径上的自动融合目前覆盖逐元素和标量轴 softmax kernel 周边的一元 cast 与激活；其他算子族需要显式的边界发射器支持。

- **发布状态（发布清单）**
  - 交付 NVIDIA 与 AMD 上的 Qwen3.8-27B IQ4_XS 示例。
- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0163。
- **已知问题**
  - 缺少天数 CoreX 5.0 上的全模型验证。
  - 缺少四卡 H800 上 GLM5.3 Flash `bs=1` 与 vLLM 的对比结果（对标 >5% 吞吐目标）。

## 下一步

- [快速开始](../getting_started/quickstart.md) — 编译并运行你的第一个模型。
- [Targets](../user_guide/targets.md) — 支持的 target 矩阵与策略。
- [CLI 参考](../references/cli.md) — 每条命令与选项。
