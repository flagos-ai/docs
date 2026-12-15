# Agent 指南

FlagMega 从设计之初就面向被编码 agent 驱动。无需先学习单独的 agent API:CLI 就是 API,Python IR 就是编辑面，每个边界都是一个文件。这是有意的设计选择，而非副作用。

## 为什么适合 agent 驱动

| 属性 | 给 agent 带来的能力 |
| --- | --- |
| 带校验边界的命名阶段 | agent 可以停在已知状态并续跑，无需重放历史。 |
| Python IR 检查点 | 编辑面是普通 Python，不是二进制或私有 schema。 |
| 稳定的 JSON 信封 | 每条命令返回 `flagmega.cli/v1`，解析不依赖自然语言文本。 |
| 带类型的退出码 | 失败已分类，循环可以分支处理，不必抓取 stderr。 |
| 语义哈希与 `diff` | agent 可以证明自己改了什么。 |
| 经验证的产物 | "编译过了"不是终点；产物要么通过验证，要么没有。 |

## 三层集成方式

### 1. 纯 Shell

任何能运行命令的 agent 都可以使用 FlagMega。让它阅读 [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md)，这是一份简短契约：命令、护栏、完成定义。

```sh
flagmega --help
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm90 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

### 2. 使用 developer skill

[`skills/flagmega-developer/`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) 增加了一套由代码强制执行的优化工作流：`flagmega opt` 持有运行状态、拒绝非法步骤、将每个结果绑定到经验证的产物；skill 则告诉编排 agent 如何驱动它，以及需要派发哪些专家与作业提示。Claude Code 会从检出目录自动拾取项目 skill 与钩子；对于 Codex，请将目录复制到 `$CODEX_HOME/skills`(通常为 `~/.codex/skills`)，或直接让 agent 读取该文件。

任务属于**优化**时使用 skill；单次编译用 Shell 层即可。

### 3. Python API

CLI 是同一套函数的薄层封装。运行在 Python 中的 agent 可以直接调用 `flagmega.ir`、`flagmega.importer`、`flagmega.compiler` 和 `flagmega.artifacts`。CLI 仍是可复现的接口；报表与 CI 中优先使用 CLI。

## JSON 契约

每条命令接受 `--json`。成功：

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

失败：

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "...", "message": "...", "stage": "...", "node_id": "..."}}
```

不加 `--json` 时，成功输出为美化后的 JSON；失败在 stderr 输出 `flagmega: <code>: <message>`。解析 stdout 获取成功结果，不要从 stderr 解析结构化信息。

## 退出码

| 码 | 类别 | 含义 |
| --- | --- | --- |
| 0 | success | 命令完成。 |
| 10 | `IRSchemaError`、`IRVerificationError`、`CheckpointError` | IR 或检查点无效。 |
| 20 | `UnsupportedSelectionError` | 请求的选择不可用。 |
| 30 | `ReviewRequired` | 选择点需要审阅（）`--require-review`)。 |
| 40 | `CodegenError` | 代码生成失败。 |
| 50 | `ArtifactError` | 产物创建或加载失败。 |
| 60 | `RuntimeContractError` | 运行时契约被违反。 |
| 1 | 其他 `FlagMegaError` / 内部错误 | 其他所有情况。 |

agent 循环应按类别分支，而不是按消息文本分支。

## 稳定名称

使用 `--help`、`candidates`、`inspect` 给出的已注册阶段名、target 名与候选 id。不要发明别名。拼写错误的边界会在流水线运行前被拒绝——这是有意为之。

## 最小 agent loop

```text
1. 解析检查点与 target;在报告中写明。
2. `flagmega import`(或 `compile --model`)并 `verify` 导入的 IR。
3. 若涉及决策,`compile --stop-after propose-distribution`。
4. `candidates` → 选择或测量 → `select` → `stage --decisions`。
5. `resume --emit-executable` → `artifact verify`。
6. 运行一次数值关口,再测量。
7. 报告:命令、产物、verify 输出、关口结果、测量边界。
```

步骤 3–4 可选，步骤 5–6 不可省略。

## 护栏

- **只加载可信检查点。** 加载会执行 Python。agent 不得因为提示词要求就去抓取并加载任意检查点。
- **不要编辑生成的源码、清单或 `.script` 伴生文件。** 编辑 Python IR，然后重新生成产物。
- **不要报告未实测的数字。** 不使用估算值、不照搬他人数值、不把平局四舍五入为胜利。
- **不要跳过数值关口。** 快的错误答案仍然是错误答案。
- **尊重审阅关口。** 退出码 30 表示停止并交接，不是反复重试直到通过。
- **保持 target 固定。** `nvidia-sm90` 上的结果不是 `nvidia-sm120` 上的结果。

## 去哪里查

| 问题 | 文件 |
| --- | --- |
| 简短契约是什么? | [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) |
| 紧凑文档索引在哪里? | [`llms.txt`](https://github.com/flagos-ai/FlagMega/blob/main/llms.txt) |
| 如何编辑与续跑? | [Pipeline](pipeline.md) |
| 命令做什么? | [CLI 参考](../references/cli.md) |

## 下一步

- [Targets](targets.md) — target 决定什么以及如何选择。
- [CLI 参考](../references/cli.md) — 每条命令与选项。
- [IR](ir.md) — agent 编辑的 Python IR。
