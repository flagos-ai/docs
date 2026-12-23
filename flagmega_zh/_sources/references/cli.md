# CLI 参考

`flagmega` 是编译器的公开接口。`python -m flagmega` 等价。每条命令输出 JSON 信封；`--json` 选择单行机器可读形式。

> 加载检查点会执行其 Python builder。只加载可信检查点。

## 输出契约（）`flagmega.cli/v1`)

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

失败时：

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "stage_error", "message": "...", "stage": "...", "node_id": null}}
```

| 流 | 成功 | 失败 |
| --- | --- | --- |
| `--json` | stdout 上一个 JSON 对象 | stdout 上一个 JSON 对象 |
| 默认 | stdout 上美化 JSON | stderr 上 `flagmega: <code>: <message>` |

## 退出码

| 码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 10 | IR 或检查点无效（）`IRSchemaError`、`IRVerificationError`、`CheckpointError`) |
| 20 | 不支持的选择（）`UnsupportedSelectionError`) |
| 30 | 需要审阅（）`ReviewRequired`) |
| 40 | 代码生成失败（）`CodegenError`) |
| 50 | 产物失败（）`ArtifactError`) |
| 60 | 运行时契约违反（）`RuntimeContractError`) |
| 1 | 其他 `FlagMegaError` 或内部错误 |

## 命令总览

| 命令 | 用途 |
| --- | --- |
| `verify` | 加载并验证 Python IR 检查点。 |
| `inspect` | 展示模块摘要、metadata、recipes 与选择点。 |
| `schedule` | 展示 bufferized IR 的物理调用调度。 |
| `diff` | 语义比较两个检查点。 |
| `candidates` | 列出选择点与候选项。 |
| `select` | 写出选择覆盖方案。 |
| `import` | 将检查点导入为可编辑 Python IR。 |
| `stage` | 精确运行一个命名阶段。 |
| `compile` | 导入或加载，然后端到端编译。 |
| `resume` / `replay` | 从 Python 检查点继续。 |
| `artifact verify` | 验证产物目录。 |
| `artifact run` | 在设备上运行可执行产物；可选导出 TTGIR。 |
| `analyze` | 分析产物的每个 kernel；收集已固定的 TTGIR 证据。 |
| `opt` | 驱动优化运行（任务契约、循环、作业、关口、图表）。 |

## 共享编译选项

`stage`、`compile`、`resume`、`replay` 均接受：

| 选项 | 含义 |
| --- | --- |
| `--target NAME` | target；默认 `nvidia-sm90`。可选值为已注册的 target。 |
| `--topology {auto,nvidia-h20-sxm,nvidia-h800-sxm,nvidia-rtx4090,nvidia-rtx5060ti,nvidia-rtx5090}` | 选择 NVIDIA 设备拓扑 profile。`auto` 探测第一个可见 CUDA 设备。 |
| `--placement SPEC` | 显式物理 placement，例如 `cyx=4x8x16/cbb`;target 必须支持。 |
| `--work-dir DIR` | dump/诊断目录；设置 dump 标志时必填。 |
| `--bufferize-opt-level {fast,optimized}` | 分配策略；必须在 bufferize 之前设置。 |
| `--dump-flags FLAGS` | 逗号分隔的 `pass-ir,compile,rewrite,egraph-cost,evaluator,schedule,codegen,all`。 |
| `--require-review` | 在选择点处停止并返回退出码 30。 |
| `--shape-bucket-segment N` | 在段 N 特化已声明的 shape 桶。 |
| `--require-adapter-free` | 要求打包/分布之后运行时表示适配器数量为零。 |
| `--json` | 单行 JSON 输出。 |

## 代码生成选项

| 选项 | 含义 |
| --- | --- |
| `--codegen-backend {triton,cpp}` | 选择后端相关 pass 与提案，以及可执行源码的后端。`compile`/`resume`/`replay` 默认为 `triton`。在 `stage` 上省略该标志会将 `codegen_backend` 留空（）`None`)，保留 target 定义的阶段默认值。 |
| `--cpp-operator-profile {...}` | 独立的 eager 诊断时间戳，不计入普通计时（仅 C++ 可执行产物）。 |
| `--cpp-max-registers N` | 可选的 NVIDIA C++ 每线程寄存器上限，1–255（仅 C++ 可执行产物）。 |

## 常用形式

```sh
# 验证导入的检查点
flagmega verify imported.py --expect-stage imported --json

# 在分布提交前停止
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm120 --stop-after propose-distribution --output "$WORK/candidates"

# 应用选择并继续
flagmega stage auto-distributed --input "$WORK/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK/selection.json" --output "$WORK/distributed.py"
flagmega resume --input "$WORK/distributed.py" --checkpoint "$CHECKPOINT" \
  --target nvidia-sm120 --emit-executable --output "$WORK/artifact"
flagmega artifact verify "$WORK/artifact"

# 运行两步,复用同一个输入 tensor
flagmega artifact run "$WORK/artifact" --input step.pt --steps 2 --output out.pt
```

## `flagmega opt`

优化工作流将事件日志（）`state/events.jsonl`)、修复后的快照（）`state/run.json`)、冻结的任务契约（）`task.frozen.yaml`)、作业目录（）`jobs/`)与派生图表（）`figures/`)保存在运行目录中。关键子命令包括：`init`、`brief`、`status`、`measure`、`start`、`loop`、`profile capture`、`kernel trace`、`kernel record`、`analyze`、`plan`、`gate`、`dispatch`、`wait`、`figures`、`artifact publish`、`finish`、`report`。JSON 输出使用 `flagmega.optimize.cli/v1` 信封。

## 下一步

- [Pipeline](../user_guide/pipeline.md) — 阶段顺序与边界。
- [Agent 指南](../user_guide/agent.md) — agent 如何驱动 CLI。
- [Targets](../user_guide/targets.md) — `--target` 选择的内容。
