# 开发者 Skill

`skills/flagmega-developer/` 将“把这个模型优化得更快并拿出证据”转化为一套由代码强制执行的
工作流。工作流的核心是 `flagmega opt` 子命令：一个只追加（append-only）的状态机，负责拒绝
非法步骤、将每个候选方案绑定到已验证的 artifact，并且只有在收益超出噪声带时才更新最优结果。
Skill 本身则指导编排 agent 如何驱动该状态机，并附带分派给各专家与执行任务的提示词模板。
需要做性能优化时请使用此 skill；仅需“编译这个模型”时，直接使用普通 CLI 即可。

## 组成结构

| 组件 | 内容 |
| --- | --- |
| `SKILL.md` | 编排者契约：每轮动作、两个优化阶段、测量规则与图表规范。 |
| `references/workflow.md` | 优化阶段、大循环步骤、计划、任务、门禁、豁免与终止条件。 |
| `references/roles.md` | 角色职责边界，以及每个 codex 任务必须返回的 `result.json` 规范。 |
| `references/measurement.md` | 测量边界、运行次数、统计方法、噪声带与争议仲裁。 |
| `references/sota.md` | 检索、实测并锁定 SOTA（vLLM、SGLang、TRT-LLM、llama.cpp、Strata）。 |
| `references/figures.md` | 图表采集器、内置模板与看板。 |
| `references/kernel-trace-method.md` | 工具记录的 kernel 泳道图、对应的 `INTEGRATE` 门禁以及读图方法。 |
| `assets/prompts/` | 图专家、算子核专家、执行者、采集器、校验器的提示词模板。 |
| `assets/examples/plan.json` | 状态机接受的示例优化计划。 |

CLI 侧实现位于包内（`src/flagmega/optimize/`），与编译器其他部分一起接受测试；
`src/flagmega/optimize/workflow/tests/test_skill.py` 会校验 skill 中打印的每一条命令都能通过真实解析器，且示例
计划能被状态机接受。

## 角色分工

| 角色 | 模型 | 产出 |
| --- | --- | --- |
| Orchestrator（编排者） | 当前会话模型 | 任务分派、向用户确认问题、进度汇报 |
| Graph expert（图专家） | Opus 5.5, effort xhigh | 本轮大循环计划：将 SOTA 融合映射到 IR、划分 kernel 单元、锁定单算子 SOTA |
| Kernel expert（算子核专家） | Opus 5.5, effort xhigh | 单个 kernel 的实现思路、性能上界、测量方案与执行者提示词 |
| Executor（执行者） | `codex exec`, `gpt-6.2-sol`, effort xhigh | 在租用任务中完成代码修改与计时运行 |
| Collector（采集器） | `codex exec` | `flagmega opt figures collect` 输出及变更摘要 |
| Verifier（校验器） | 异步任务 | 对单次测量的独立裁决 |

专家只产出计划，不产出性能数字。只有被分派到目标设备上运行的任务才能产生实测数字，且只有
`flagmega opt measure` 能将其写入记录。

## 运行流程：双循环优化与硬门禁

`flagmega opt` 将整图级规划与快速单算子迭代解耦为两层循环：

- **外层循环（整图级）：** 采集设备热点（`opt profile capture`），扫描 launch graph、TTGIR
  与 cubin（`opt analyze`、`analyze cubin`），规划全局融合与静态内存复用（`Graph Expert`），
  集成收敛后的 kernel，并仅在重复端到端实测通过全部门禁且收益超出噪声带时才晋升为 `best`。
- **内层循环（单算子级）：** 将彼此独立的热点 kernel 并行分派到租用的 GPU 与隔离的 git
  worktree 中（`Kernel Expert` + `codex exec`），借助秒级微基准测试与硬件泳道图
  （`opt kernel trace`）快速迭代，收敛后再合回外层循环。

![双循环整图与单算子优化架构](../assets/diagrams/dual-loop-optimization.svg)

1. **立契约。** `flagmega opt init` 起草 `optimize/task.yaml`；用户逐一回答每个 `ASK` 字段
   （checkpoint、设备、指标边界、目标），随后通过 `flagmega opt init --answers ... --apply`
   冻结契约。
2. **建基线。** 执行 `flagmega opt measure --kind baseline`，然后调用 `flagmega opt start`。
3. **阶段 1 —— 对齐 SOTA。** 实测端到端 SOTA 参考。每轮大循环依次完成 profiling、规划（图专家
   将 SOTA 的融合算子映射到 IR）、对每个 kernel 跑一轮小循环直到达到对应 SOTA 的 95%、集成、
   验证 artifact 并实测。门禁同时作用于单算子和端到端；未通过时运行会暂停并请示用户。
4. **阶段 2 —— 自由优化。** 允许任意合法的图级或 kernel 级优化。达到任务目标、连续三轮无有效
   收益、预算耗尽，或用户指示停止时结束运行。

每一次代码改动都必须通过由编译器和评测框架（而非 agent）掌控的两道独立验证门禁：

![46 阶段白盒流水线与两道独立编译器门禁](../assets/diagrams/staged-pipeline-gates.svg)

每个阶段边界都对应一条受状态机校验的命令；详见
[`references/workflow.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/references/workflow.md)。

## 保持流程不跑偏

长周期运行容易跑偏：编排者可能会忘掉步骤，或者轮询任务状态而不是阻塞等待。仓库中提交的
Claude Code hooks（`.claude/settings.json`，由仅依赖标准库的
`src/flagmega/optimize/harness/hook.py` 实现）会在优化任务处于活跃状态时持续纠偏：

| Hook | 作用 |
| --- | --- |
| `SessionStart` (startup, resume, clear, compact), `UserPromptSubmit` | 向当前上下文注入契约以及 `flagmega opt brief` 给出的下一步动作 |
| `PreToolUse` (Bash, Write, Edit, MultiEdit, NotebookEdit) | 任务运行期间禁止轮询、禁止直接调用 `codex exec`、禁止手动写入运行状态文件 |
| `Stop` | 存在未等待的运行中任务时，阻止编排者提前结束回合 |

所有 hook 均采用 fail-open 策略：在没有活跃优化任务或发生任何异常时不做拦截。当会话工作目录
不在运行目录时，可通过 `FLAGMEGA_OPT_WORK_DIR` 显式指定优化运行目录。其他 agent 同样通过
`SKILL.md` 和 `flagmega opt brief` 获得一致的契约；hook 只是让这套契约更难被忽略。

## 安装

Claude Code 会自动识别仓库内的项目 skill 与 hooks。对于 Codex，请将目录复制到 skills 目录
（`$CODEX_HOME/skills`，通常为 `~/.codex/skills`）：

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R skills/flagmega-developer "${CODEX_HOME:-$HOME/.codex}/skills/"
```

不支持 skill 机制的 agent 也可以直接阅读
[`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)，
文件内容是自包含的。

## 适用场景

| 任务 | 是否使用此 Skill？ |
| --- | --- |
| 编译模型、运行并验证 | 不需要 —— 直接使用 CLI 和[跑通第一个模型](../start/first-model.md)即可。 |
| 在指定硬件上提升模型速度并给出实测证据 | 需要。 |
| 追平或超越参考实现 | 需要 —— 阶段 1 正是为此设计的。 |
| 新增硬件 target 或编译 pass | 请参阅[硬件接入指南](../vendors/index.md)或[流水线设计](../design/02-pipeline-and-selection.md)。 |

## 护栏

该 skill 继承[agent 护栏](README.md#guardrails)，并额外强调：

- 计划、构建产物或理论性能上界都不是结果；只有经记录的实测数据才是结果。
- 落在噪声带内的提升属于打平，必须按打平汇报。
- 来自不同设备的数字属于另一组实验结果，不能混作同一对比。
- 图表必须由 `flagmega opt figures collect` 生成，严禁手写数据源。
- 实测胜出的 tile/warp/maxnreg 调度规则通过 `flagmega opt tuning export` 沉淀至 `targets/<vendor>/<arch>.toml`（`[[schedule_rules]]`），并用 `flagmega opt tuning validate` 校验。

## 下一步

- [`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) —— 编排者契约原文。
- [CLI 参考：`flagmega opt`](../reference/cli.md#flagmega-opt) —— 全部子命令说明。
- [基准测试](../guides/benchmarking.md) —— 该 skill 遵循的测量契约。
