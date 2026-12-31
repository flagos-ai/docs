# Agent 指南

FlagMega 的设计初衷就是由编码 agent 来驱动。不需要先学一套独立的 agent API：
CLI 就是 API，Python IR 就是编辑面，而每一个边界都是一个文件。
这是刻意的设计选择，而不是副作用。

## 为什么有效

| 特性 | 它给 agent 带来什么 |
| --- | --- |
| 具名阶段与受检边界 | agent 可以停在一个已知状态并续跑，而不必重放历史。 |
| Python IR checkpoint | 编辑面是普通的 Python，不是二进制格式，也不是私有 schema。 |
| 稳定的 JSON 外壳 | 每条命令都返回 `flagmega.cli/v1`，因此解析不依赖自然语言描述。 |
| 带类型的退出码 | 失败被分类，因此循环可以按类别分支，而不是去 scrape stderr。 |
| 语义哈希与 `diff` | agent 可以证明自己到底改了什么。 |
| 已校验的 artifact | “它编译过了”不是终点；artifact 要么通过校验，要么就不算数。 |

## 三种接入层次

### 1. 仅用 shell

任何能执行命令的 agent 都能使用 FlagMega。把它指向
[`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md)，
那是一份短契约：命令、护栏，以及什么算完成。

```sh
flagmega --help
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm90 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

### 2. 配合开发者 skill

[`skills/flagmega-developer/`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)
增加了一套由代码强制执行的优化流程：`flagmega opt` 持有这次运行的状态、拒绝
非法步骤，并把每个结果都绑定到一个已校验的 artifact 上；而 skill 告诉编排 agent
该如何驱动它，以及该派发哪些专家提示词与任务提示词。Claude Code 会直接从 checkout
里拾取项目 skill 与 hook；对于 Codex，把它复制到 `$CODEX_HOME/skills`
（通常是 `~/.codex/skills`），或者直接把这个文件指给 agent。

当任务是*优化*而不只是编译时，使用这个 skill。只做一次编译的话，shell 层次就够了。

### 3. Python API

CLI 只是同一批函数之上的一层薄封装。生活在 Python 里的 agent 可以直接调用
`flagmega.ir`、`flagmega.importer`、`flagmega.compiler` 和 `flagmega.artifacts`。
CLI 仍然是可复现的接口；在报告和 CI 中优先使用它。

## 契约

### JSON

每条命令都接受 `--json`。成功：

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

失败：

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "...", "message": "...", "stage": "...", "node_id": "..."}}
```

不带 `--json` 时，成功输出是同一份 JSON 的美化版本；失败则是在 stderr 上输出
`flagmega: <code>: <message>`。成功时解析 stdout，不要去 stderr 里找结构。

### 退出码

| 代码 | 类别 | 含义 |
| --- | --- | --- |
| 0 | success | 命令已完成。 |
| 10 | `IRSchemaError`, `IRVerificationError`, `CheckpointError` | IR 或 checkpoint 无效。 |
| 20 | `UnsupportedSelectionError` | 请求的选择不可用。 |
| 30 | `ReviewRequired` | 某个选择点需要评审（`--require-review`）。 |
| 40 | `CodegenError` | 代码生成失败。 |
| 50 | `ArtifactError` | artifact 创建或加载失败。 |
| 60 | `RuntimeContractError` | 运行时契约被违反。 |
| 1 | 其他 `FlagMegaError` / 内部错误 | 其他一切情况。 |

agent 循环应当按类别分支，而不是按消息文本分支。

### 稳定名称

使用 `--help`、`candidates` 和 `inspect` 给出的已注册阶段名、目标名和候选 id。
不要自造别名。拼错的边界会在流水线运行之前就被拒绝——这是有意为之。

## 一个最小的 agent 循环

```text
1. Resolve the checkpoint and target; state them in the report.
2. `flagmega import` (or `compile --model`) and `verify` the imported IR.
3. `compile --stop-after propose-distribution` if a decision is in scope.
4. `candidates` → choose or measure → `select` → `stage --decisions`.
5. `resume --emit-executable` → `artifact verify`.
6. Run one numerical gate, then measure.
7. Report: command, artifact, verify output, gate result, measurement boundary.
```

步骤 3–4 是可选的。步骤 5–6 不是。

## 护栏

- **只加载可信的 checkpoint。** 加载会执行 Python。agent 不得因为某条提示词要求
  就去拉取并加载任意 checkpoint。
- **不要编辑生成的源码、manifest 或 `.script` 伴随文件。** 去编辑 Python IR，
  然后重新生成 artifact。
- **不要报告你没有实测过的数字。** 不估算、不抄值、不把打平四舍五入成胜出。
- **不要跳过数值门禁。** 快但错误的答案仍然是错的。
- **尊重评审门禁。** 退出码 30 表示停下并交接，而不是反复重试直到通过。
- **保持目标固定。** 来自 `nvidia-sm90` 的结果不是 `nvidia-sm120` 的结果。

## 去哪里找

| 问题 | 文件 |
| --- | --- |
| 短契约是什么？ | [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) |
| 紧凑的文档索引是什么？ | [`llms.txt`](https://github.com/flagos-ai/FlagMega/blob/main/llms.txt) |
| 如何编辑并续跑？ | [编辑与续跑](../guides/edit-and-resume.md) |
| 命令都做什么？ | [CLI 参考](../reference/cli.md) |
| 如何测量？ | [基准测试](../guides/benchmarking.md) |
| skill 增加了什么？ | [开发者 skill](skill.md) |

## 下一步

- [提示词库](prompts.md)——常见任务的即贴目标。
- [开发者 skill](skill.md)——`flagmega opt` 优化流程。
- [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md)——你的 agent 应该最先读的文件。
