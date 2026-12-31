# 开发者 skill

`skills/flagmega-developer/` 把“让这个模型更快，并且证明它更快”变成一套
由代码强制执行的流程。这套流程本身就是 `flagmega opt` 子命令：一个只追加的
状态机，它拒绝非法步骤、把每个候选都绑定到一个已校验的 artifact 上，并且
只有在增益超出噪声带时才推进最优结果。这个 skill 告诉编排 agent 该如何驱动它，
并附带它所派发的专家提示词与任务提示词。
当任务是优化时使用它；当任务只是“编译这个模型”时，使用普通 CLI。

## 它是什么

| 组成 | 内容 |
| --- | --- |
| `SKILL.md` | 编排者的契约：每一轮、两个阶段、测量、图表。 |
| `references/workflow.md` | 阶段、大循环的各个 stage、计划、任务、门禁、豁免、停止条件。 |
| `references/roles.md` | 谁写什么，以及每个 codex 任务返回的 `result.json`。 |
| `references/measurement.md` | 边界、运行次数、统计、噪声带、争议。 |
| `references/sota.md` | 如何寻找、测量并锁定 SOTA（vLLM、SGLang、TRT-LLM、llama.cpp、Strata）。 |
| `references/figures.md` | 采集器、打包好的模板、仪表盘。 |
| `references/kernel-trace-method.md` | 工具记录的 kernel 泳道图、它的 INTEGRATE 门禁，以及如何解读。 |
| `assets/prompts/` | 图专家、kernel 专家、执行者、采集器、校验者。 |
| `assets/examples/plan.json` | 一份状态机可接受的计划。 |

CLI 那一半住在包里（`src/flagmega/optimize/`），因此它与编译器的其余部分
一起被测试；`tests/optimize/test_skill.py` 会检查 skill 打印出的每条命令
都能被解析，以及示例计划确实被接受。

## 角色

| 角色 | 模型 | 产出 |
| --- | --- | --- |
| 编排者 | 当前会话的模型 | 派发、向用户提问、进度汇报 |
| 图专家 | Opus 5.5，effort xhigh | 循环的计划：把 SOTA 融合映射到 IR 上、kernel 单元、逐算子的 SOTA 锁定 |
| kernel 专家 | Opus 5.5，effort xhigh | 单个 kernel 的方案、bound、测量方式，以及执行者提示词 |
| 执行者 | `codex exec`，`gpt-6.2-sol`，effort xhigh | 在租用的任务里写代码并跑计时 |
| 采集器 | `codex exec` | `flagmega opt figures collect` 的输出，以及变了什么 |
| 校验者 | 异步任务 | 对某一次测量给出结论 |

专家写计划，不写数字。只有在任务设备上派发的任务才能产出数字，
并且只有 `flagmega opt measure` 才会记录它。

## 一次运行：双环优化与硬门禁

`flagmega opt` 把整图规划与快速的逐算子迭代分离开来：

- **外环（整图）：** 捕获设备热点（`opt profile capture`），扫描 launch graph、TTGIR 和 cubin（`opt analyze`、`analyze cubin`），规划全局融合与静态内存复用（`Graph Expert`），集成已收敛的 kernel，并且只有在反复的端到端测量在每道门禁下都击败噪声带时，才把 `best` 推进。
- **内环（逐算子）：** 在租用的 GPU 与隔离的 git worktree 上并行派发相互独立的热点 kernel（`Kernel Expert` + `codex exec`），用秒级微基准和硬件泳道图（`opt kernel trace`）迭代，然后再合回外环。

![双环：整图与逐算子优化](../assets/diagrams/dual-loop-optimization.svg)

1. **契约。** `flagmega opt init` 起草 `optimize/task.yaml`；用户回答每一个
   `ASK`（checkpoint、device、metric boundary、target），然后
   `flagmega opt init --answers ... --apply` 把它冻结。
2. **基线。** `flagmega opt measure --kind baseline`，然后 `flagmega opt start`。
3. **阶段 1 —— 对齐 SOTA。** 测量 SOTA 的端到端参考实现。每个大循环都会
   做剖析、做规划（图专家把 SOTA 的融合算子映射到 IR 上）、为每个 kernel
   跑一个小循环直到达到其 SOTA 对应实现的 95%、集成、校验 artifact 并测量。
   门禁既逐算子也端到端；如果不通过，运行就停下来询问用户。
4. **阶段 2 —— 自由优化。** 任何合法的图或 kernel 改动。运行会在任务的
   目标达成时、连续三个无增益循环之后、预算耗尽时，或用户叫停时停止。

每一次编辑都要通过两道相互独立的校验门禁，它们由编译器和 harness 持有——
绝不交给 agent：

![46 阶段白盒流水线与两道独立的编译器门禁](../assets/diagrams/staged-pipeline-gates.svg)

每个阶段边界都是一条状态机会检查的命令；见
[`references/workflow.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/references/workflow.md)。

## 守住流程

长运行会漂移：编排者会忘记流程，或者去轮询一个任务而不是等它。项目里已提交的
Claude Code hook（`.claude/settings.json`，由仅依赖标准库的
`src/flagmega/optimize/hook.py` 实现）会在运行活跃期间把它拉回正轨：

| Hook | 作用 |
| --- | --- |
| `SessionStart`（startup、resume、clear、compact）、`UserPromptSubmit` | 把契约和 `flagmega opt brief`——下一步动作——注入上下文 |
| `PreToolUse`（Bash、Write、Edit、MultiEdit、NotebookEdit） | 在有任务运行时拒绝轮询、拒绝直接 `codex exec`、拒绝对运行状态的任何写入 |
| `Stop` | 当有任务在跑且没有任何东西在等它们时，拒绝结束这一轮 |

每个 hook 都是 fail open 的：没有活跃运行，或者出现任何错误时，它什么都不做。
当会话的工作目录在别处时，`FLAGMEGA_OPT_WORK_DIR` 用来显式指定这次运行。
其他 agent 从 `SKILL.md` 和 `flagmega opt brief` 拿到同一份契约；
hook 只是让它更难被忽视。

## 安装

Claude Code 会直接从 checkout 里拾取项目 skill 与 hook。对于 Codex，
把这个目录复制到 skills 目录（`$CODEX_HOME/skills`，通常是 `~/.codex/skills`）：

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R skills/flagmega-developer "${CODEX_HOME:-$HOME/.codex}/skills/"
```

不支持 skill 的 agent 可以直接读
[`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)；
它是自包含的。

## 何时使用

| 任务 | 用 skill 吗？ |
| --- | --- |
| 编译一个模型、运行它、校验它 | 不——CLI 和[第一个模型](../start/first-model.md)就够了。 |
| 让模型在指定卡上更快并证明它 | 用。 |
| 对齐或击败一个参考实现 | 用——阶段 1 做的正是这件事。 |
| 新增一个目标或一个 pass | 用[厂商指南](../vendors/index.md)或[流水线设计](../design/02-pipeline-and-selection.md)。 |

## 护栏

这个 skill 继承了 [agent 护栏](README.md#guardrails)。此外：

- 计划、构建结果或 bound 都不是结果；只有被记录下来的测量才是。
- 落在噪声带之内的增益是打平，并按打平来报告。
- 来自另一台设备的数字是另一个结果，不是可比较项。
- 图表来自 `flagmega opt figures collect`，绝不来自手写来源。

## 下一步

- [`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)——编排者的契约。
- [CLI 参考：`flagmega opt`](../reference/cli.md#flagmega-opt)——每一个子命令。
- [基准测试](../guides/benchmarking.md)——这个 skill 所假定的测量契约。
