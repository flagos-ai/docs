# 流水线

FlagMega 是一串**命名阶段**。每个阶段读取某一状态的模块、变换、校验、写出新状态。阶段的输入与输出状态属于其身份的一部分，所以修改无法悄悄跳过边界。

流水线终点是 `bufferized_tir`：每个张量都有物理缓冲区、偏移、生命周期与调用调度。之后代码生成把这份规划变成源码。

## 阶段读法

主要状态序列（便于理解，不是全集）：

| 顺序 | 状态 | 含义 |
| --- | --- | --- |
| 1 | `imported` | 模型 importer 产出的带类型图 IR |
| 2 | `shape_buckets_bound` | 声明的 shape bucket 已特化 |
| 3 | `vectorized` | lane 几何已选定 |
| 4 | `packed` | 权重/激活已打包，含融合布局 |
| 5 | `boundary layouts`、`norm stats threaded` | 边界布局与归一化统计穿透 |
| 6 | `distribution_candidates` | 给出 SBP/placement 候选 |
| 7 | `distributed` | 分布式已提交 |
| 8 | `selected_tir` | TIR 变体已选定 |
| 9 | `memory_placed_tir` → `allocated_tir` → `synchronized_tir` | 内存放置、分配、同步 |
| 10 | `bufferized_tir` | 物理缓冲区、偏移、生命周期、调用调度 |
| — | codegen | Triton 或 C++ 源码 |

这些只是阅读辅助，不是全部。流水线共注册 **46 个阶段**，中间状态包括 `call_invariants_hoisted`、`stats_combined`、`qkv_combine_lowered`、`frozen_constants`、`selected_microkernels`、`scheduled_tir`。完整表在上游 `docs/reference/stages.md` 维护。

实践中支持“停下—编辑—续跑”的边界包括布局阶段、`distribution_candidates` 与 `selected_tir`。

## 一个阶段保证什么

阶段在 `PassManager` 下运行，然后：

1. **校验输入**模块的结构；
2. **检查边界**——`Stage.accepts()` 会拒绝不在输入状态（或声明的兼容状态）的模块；
3. 用选定 target **执行变换**；
4. 在声明的 stage 与 dialect 上**重新校验输出**；
5. **让 target 校验**其不变量；
6. **追加 provenance**——父语义哈希与 `flagmega.stage:<name>`。

任何一步失败都会得到带阶段信息的类型化错误。若设置 `--require-adapter-free`，带 adapter checkpoint 的阶段还会跑 G3 adapter 清单检查。

这就是续跑的 checkpoint 可信的原因：边界是被校验的，不是从文件名推断的。

## 三种驱动方式

### 一次跑完

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

`compile` 按顺序跑各流水线组并写出产物。这是常规用法。

### 停在边界

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
  --target nvidia-sm90 --stop-after propose-distribution \
  --output "$WORK_DIR/stopped"
```

`--stop-after` 接受阶段名（`propose-distribution`）、组名或输出状态（`distribution_candidates`）。命令在运行前先校验名字，所以拼错的边界会直接失败，而不会把你想改的决定先冻结掉。

停下的编译仍会写产物目录，但状态是 `compiler_ir` 而非 `executable`：只有 `artifact.json`、`ir/final.py` 与 `ir/final.script`，没有生成 kernel、没有打包权重。

### 一次一个阶段

```sh
flagmega stage propose-distribution --input "$WORK_DIR/imported.py" \
  --target nvidia-sm90 --output "$WORK_DIR/distribution_candidates.py"

flagmega stage auto-distributed --input "$WORK_DIR/distribution_candidates.py" \
  --target nvidia-sm90 --output "$WORK_DIR/distributed.py"
```

`stage` 只跑一个阶段，是做精细改动时的工具：你只看到一次转换，并能 `diff` 其输入与输出。

## 继续、重放与续跑

```sh
flagmega resume --input "$WORK_DIR/stopped/ir/final.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm90 --emit-executable \
  --output "$WORK_DIR/artifact"
```

`resume` 加载 Python checkpoint，从它当前所处阶段继续。它只重跑剩余阶段，不重放历史。`replay` 是行为完全相同的别名，为兼容这样写的脚本而保留。

若你在某个组的中间停下，resume 从 checkpoint 状态之后的阶段开始。任何依赖你改过的模块的后续决定都会重算，而不是复用。provenance 记录新的父哈希，因此被修改过的血缘在产物里可见。

`resume` 上的 `--stop-after` 可以分步推进：

```sh
flagmega resume --input edited.py --stop-after lower-tir --output step1
flagmega resume --input step1/ir/final.py --stop-after bufferize --output step2
```

## 决定 vs 修改

改变编译器行为有两条路，不能互换。

| 路线 | 用于 | 机制 |
| --- | --- | --- |
| **选择覆盖** | 在已提出的候选（分布式、kernel 实现）之间做选择，而不重写计算图 | `flagmega candidates` → `flagmega select` 写出 plan → `flagmega stage <stage> --decisions plan.json` |
| **IR 修改** | 改计算图本身：增删、重连或改变操作类型 | 改 `ir/final.py`，`flagmega verify`，再 `flagmega resume` |

`select` 会记录理由并把选择绑定到候选身份，可审计、可跨 resume 生效。IR 修改更强也更贵：它改变语义哈希，因此下游证明与决定全部失效并重算。

`--require-review` 把每个选择点变成硬停：编译抛出 `ReviewRequired`（退出码 30）而不是静默选择。CI 门禁或 agent 流程就是这样在“提出”与“承诺”之间插入人工复核的。

## 转储与诊断

```sh
flagmega compile ... --work-dir "$WORK_DIR/dumps" --dump-flags all
```

转储 flag 用逗号分隔：`pass-ir`、`compile`、`rewrite`、`egraph-cost`、`evaluator`、`schedule`、`codegen`、`all`。`--emit-every-stage` 是兼容别名，等价于加上 compile 转储。转储需要 `--work-dir`，没有该目录时编译器会拒绝转储 flag。

转储是诊断，不是 checkpoint。checkpoint 是输出的 Python IR；转储只是展示每个 pass 看到了什么。

## 产物状态

`write_artifact` 依据被要求输出的内容决定状态：

| 状态 | 何时 | 包含 |
| --- | --- | --- |
| `compiler_ir` | 编译在 `bufferized_tir` 之前停下，或未传 `--emit-executable` | manifest 与最终 IR，无 kernel、无打包权重 |
| `executable` | `bufferized_tir` + `--emit-executable` + 提供 rdata 的 checkpoint | manifest、最终 IR、生成源码、打包权重 |

状态写在 `artifact.json` 里。校验会检查它；运行时会拒绝启动 `compiler_ir` 产物。

## 下一步

- [IR](ir.md) — checkpoint 里有什么、怎么读。
- [目标](targets.md) — 每个阶段 target 拥有什么。
- [命令行参考](../references/cli.md) — `stage`、`compile`、`resume`、`select` 的选项。
