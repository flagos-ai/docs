# 编辑与继续

这是 FlagMega 存在的意义所在：在边界停下编译器，改掉你不同意的部分，verify 这个改动，然后
继续。编译器不会要求你重新实现一个 pass，也不会要求你 patch 生成的源码。

**你将获得：** 一次 selection 覆盖与一个手工编辑的 checkpoint，两者都 resume 到已 verify 的
artifact。**耗时：** 20 分钟。

## 循环

```text
import → compile to a boundary → read → change → verify → resume → verify artifact → measure
            ↑                         │
            └──── diff / candidates ──┘
```

每个箭头都是一个文件加一条命令。没有隐藏的会话状态。

## 路线 A —— 覆盖一个 selection

当编译器已经提出某个分布或 kernel 实现、而你想要另一个候选时用它。不要重写图。

### 1. 在提交之前停下

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after propose-distribution \
  --output "$WORK_DIR/candidates"
```

`--stop-after` 接受阶段名（`propose-distribution`）、组名，或输出状态
（`distribution_candidates`）。停止点在任何东西运行之前就被校验。

### 2. 读候选

```sh
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

每个条目有 `id`、`kind`、`owner`、`default`、`selected` 与 `alternatives`。`alternatives`
携带标识它们的候选数据；用这些身份，而不是猜名字。

### 3. 写一个 plan

```sh
flagmega select "$WORK_DIR/candidates/ir/final.py" \
  --point <point-id> \
  --candidate <candidate-id> \
  --rationale "measured 4% lower decode latency on this card" \
  --output "$WORK_DIR/selection.json"
```

`select` 写的是 plan。它不改动 checkpoint。rationale 会随选择一起被记录；写测量结果，
而不是「看起来更好」。

### 4. 提交决策

```sh
flagmega stage auto-distributed --input "$WORK_DIR/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK_DIR/selection.json" \
  --output "$WORK_DIR/distributed.py"
```

`--decisions` 只在 `stage` 上可用，也就是恰好运行消费该 plan 的那个阶段的命令。`compile`
与 `resume` 不接受 plan；它们从给定的 IR 继续。

### 5. 继续并 verify

```sh
flagmega resume --input "$WORK_DIR/distributed.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"

flagmega artifact verify "$WORK_DIR/artifact"
```

artifact 记录了这次 selection 及其 rationale。后来的读者能看到选了什么、为什么选。

## 路线 B —— 编辑图

当改动是结构性的时用它：替换一个操作、增加一个调用、改一个融合体，或重新定型某个值。

### 1. 做一份可编辑的副本

```sh
cp "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

编辑这个 Python checkpoint。**不要**编辑 `generated_kernels.py`、`artifact.json` 或
`.script` 伴随文件。

### 2. 改 builder 调用

用 `flagmega inspect` 或文本形式找到节点，然后改定义它的 builder 调用。例如，节点 id 为 `y`
的调用是：

```python
y = fm.call('math.silu', [x], TYPE_0004, id='y')
```

可以换成类型兼容的另一个 op：

```python
y = fm.call('math.sigmoid', [x], TYPE_0004, id='y')
```

类型改动不是一行就能完事：该值的每个使用者都必须同意新类型。verifier 会拒绝不一致的图——
这正是它的用意。

### 3. 在你以为所在的边界上 verify

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribution_candidates --expect-dialect high_level
```

`--expect-stage` 与 `--expect-dialect` 用来发现改错了 checkpoint。verification 失败会指出
节点或 schema 问题；resume 之前先修好。

### 4. 确认语义 diff

```sh
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

`diff` 报告新增、删除与变化的节点和常量 recipe，以及 semantic hash 是否相等。纯格式改动
不是语义变化。如果你预期只有一个节点变化却看到五个，停下来看看。

### 5. Resume

```sh
flagmega resume --input "$WORK_DIR/edited.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"
```

Resume 会重跑该 checkpoint 状态之后的阶段。依赖被编辑图的决策会重新计算；不再成立的证明
会失败，而不是被复用。

## 哪里可以改什么

| 边界 | 可编辑 | 不可编辑 |
| --- | --- | --- |
| `imported` | 图结构、op 属性、类型 | 分布选择（此时还不存在） |
| `freeze-constants` 之前 | 常量参数表达式、权重预处理 | 已物化的 TIR |
| `distribution_candidates` | 候选属性、selection plan | buffer offset（还没有 plan） |
| `selected_tir_variants` | `launch.<node>` 候选与 selection plan | 已提交的分布 |
| `selected_tir` | lowerer 接受的 TIR 级属性 | buffer plan |
| `bufferized_tir` | 结构性内容一律不可 | offset、生命周期、调用绑定 |

两条硬规则：

1. **已冻结或已下降的 TIR 不能做结构性编辑。** 从更早的 checkpoint resume。特别地，要在
   `FreezeConstantIslands` 物化之前编辑普通 Python 常量表达式，请停在
   `lift-constant-parameters`。
2. **buffer plan 是封闭契约。** 在 Bufferize 之后修改 bufferize 优化级别会被拒绝；要改它，
   请在 `bufferize` 之前 resume。

## Review 门禁

```sh
flagmega compile ... --require-review
```

在 selection point 上，这会抛 `ReviewRequired`（退出码 30）而不是直接选择。在 CI 或 agent
循环中，这就是把 checkpoint 交给人或另一位 reviewer 的时刻。进程以非零码退出，所以流水线
无法静默继续。

## 检查清单

- [ ] 我停在了暴露该决策的最早边界。
- [ ] 我在预期的 stage 与 dialect 上 verify 了编辑后的 checkpoint。
- [ ] `diff` 只显示了我想改的内容。
- [ ] 我用与原始构建相同的 `--target` 与 `--checkpoint` resume。
- [ ] `artifact verify` 通过。
- [ ] 我跑了数值检查，而不只是编译。
- [ ] 我记录了每项测量及其方法。

## 下一步

- [Artifact](artifacts.md) —— resume 后的编译产出了什么。
- [CLI 参考](../reference/cli.md) —— `stage`、`select`、`resume` 的确切标志。
- [提示词](../agents/prompts.md) —— 同一个循环写成 agent 目标。
