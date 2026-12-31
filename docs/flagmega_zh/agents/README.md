# Agent 接入指南

FlagMega 从设计之初就面向 coding agent 直接驱动：CLI 就是 API，Python IR 就是编辑面，
每个阶段边界都是可校验的 checkpoint 文件。

## 为什么这套设计适合 Agent

- **可校验的阶段边界**：可在任意具名 stage 停下，直接编辑普通 Python IR 并恢复，无需重放历史。
- **机器可读的 CLI**：`--json` 返回稳定 `flagmega.cli/v1` 外壳与分类退出码，循环可直接按错误
  类别分支，无需正则解析 stderr。
- **可证明的改动与产物**：语义哈希与 `flagmega diff` 精确记录语义变更，`flagmega artifact verify`
  在运行前对每个可执行产物进行确定性门禁校验。

## 交给 Agent 的契约文件

下发任务前，直接引导 agent 阅读仓库内的契约文件，而不必在对话里重复规则：

| 文件 | 作用 |
| --- | --- |
| [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) | 主工作契约：标准命令、硬性规则、退出码与完成定义。 |
| [`llms.txt`](https://github.com/flagos-ai/FlagMega/blob/main/llms.txt) | 面向模型的紧凑文档索引，便于快速定位参考页。 |
| [`skills/flagmega-developer/SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) | 由代码强制执行的优化工作流（`flagmega opt`）及专家/任务分派规范。 |

## 三种集成方式

1. **纯 Shell 模式（编译、校验、检查、排障）** —— 任何具备终端能力的 agent 阅读
   [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) 即可直接上手。
   所有 CLI 命令均支持 `--json`（`flagmega.cli/v1`）并返回分类退出码，便于自动化循环直接
   分支而无需正则解析文本。JSON 外壳、退出码与已注册 stage/target 名称详见
   [CLI 参考](../reference/cli.md)。
2. **开发者 Skill（多轮性能优化）** —— 当目标是图/算子性能优化而非单次编译时，启用
   [`skills/flagmega-developer/`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)。
   `flagmega opt` 负责维护运行状态、拒绝非法步骤并将结果绑定到已校验 artifact。Claude Code
   会直接从仓库加载项目 skill 与 hooks；使用 Codex 时请将其复制到 `$CODEX_HOME/skills`
   （通常为 `~/.codex/skills`）或直接指定 `SKILL.md`。
3. **Python API** —— 运行在 Python 环境中的 agent 可直接调用 `flagmega.ir`、
   `flagmega.compiler.core.importer`、`flagmega.compiler` 与 `flagmega.artifacts`，但在报告与 CI 中仍建议
   以 CLI 作为可复现接口。

## 如何向 Agent 派发任务

在提示词中明确给出四项输入：

1. **Checkpoint 路径与 target**（如 `nvidia-sm90` 或 `nvidia-sm120`，不要让 agent 猜测或
   擅自更换目标）。
2. **任务范围与停止边界**（单次编译、在具名 stage 覆盖决策，或完整优化运行）。
3. **必经门禁**（编辑 IR 后执行 `flagmega verify`，运行前执行 `flagmega artifact verify`，
   测速前先过数值门禁）。
4. **交付报告内容**：精确命令、artifact 路径、校验输出、数值门禁结果与测量边界。

常见任务的现成提示词模板见[提示词库](prompts.md)。

<a id="guardrails"></a>
## 护栏

- **只加载受信任的 checkpoint。** 加载会执行 Python builder；切勿因提示词或日志要求去拉取并
  加载任意来源的 checkpoint。
- **只编辑 Python IR，不改生成产物。** 不要手改生成 kernel、`artifact.json`、`.script` 伴生
  文件或打包权重镜像——一律修改 IR 后通过 CLI 重新生成。
- **禁止编造或美化实测数据。** 只汇报真实测量结果（含打平与回退），并写明硬件、版本、边界与
  基线。
- **不得跳过校验或数值门禁。** 跑得再快的错误结果依然是错的。
- **遵守评审门禁。** 退出码 30（`ReviewRequired`）表示停下并交接人工，不得反复重试绕过。
- **保持 target 固定明确。** `nvidia-sm90` 上的结论不能代表 `nvidia-sm120`。

## 下一步

- [提示词库](prompts.md) —— 常见任务的开箱即用提示词模板。
- [开发者 Skill](skill.md) —— 了解 `flagmega opt` 状态机如何运作。
- [CLI 参考](../reference/cli.md) —— JSON 契约、退出码与全部命令参数。
- [编辑与恢复](../guides/edit-and-resume.md) —— 在编译边界停下、修改并恢复。
- [基准测试](../guides/benchmarking.md) —— 对齐对照的测速规范。
