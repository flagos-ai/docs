# 编辑与恢复编译

这正是 FlagMega 为之设计的核心工作流：在任意阶段边界暂停编译器，修改你不认同的决策或结构，校验修改，然后继续编译。编译器不会强迫你重写一个 pass，也不需要你去给生成的源码打补丁。

**你将获得：** 一份选择覆盖方案与一份手工编辑过的 checkpoint，两者均会恢复编译为经过校验的 artifact。**预计耗时：** 20 分钟。

## 核心闭环

```text
import → compile to a boundary → read → change → verify → resume → verify artifact → measure
            ↑                         │
            └──── diff / candidates ──┘
```

每一个箭头都对应一个具体文件和一条命令，没有任何隐藏的会话状态。

## 路径 A —— 覆盖编译选择

当编译器已经提出了分布方案或 kernel 实现候选，而你希望改用另一个候选时，请走这条路径，不要直接改写计算图。

### 1. 在提交前暂停

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --stop-after distribute \
  --output "$WORK_DIR/candidates"
```

`--stop-after distribute` 会保存待决的分布选择。编译器会在运行流水线前校验 stage 名称的合法性。

### 2. 查看候选项

```sh
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

每条记录包含 `id`、`kind`、`owner`、`default`、`selected` 和 `alternatives`。`alternatives` 中携带了用于唯一标识候选的数据；请直接使用这些标识，不要凭空猜测名称。

### 3. 编写选择计划

```sh
flagmega select "$WORK_DIR/candidates/ir/final.py" \
  --point <point-id> \
  --candidate <candidate-id> \
  --rationale "measured 4% lower decode latency on this card" \
  --output "$WORK_DIR/selection.json"
```

`select` 会输出一份选择计划文件，不会修改原 checkpoint。选择理由会随决策一起记录；请写明实测依据，而不是“看起来更好”。

### 4. 提交决策

```sh
flagmega stage distribute --input "$WORK_DIR/candidates/ir/final.py" \
  --target nvidia-sm120 --decisions "$WORK_DIR/selection.json" \
  --output "$WORK_DIR/distributed.py"
```

`--decisions` 仅由 `stage` 命令提供，该命令只执行消费该决策的那个 stage。`compile` 和 `resume` 不接受选择计划文件，它们直接从传入的 IR 继续向下编译。

### 5. 恢复编译并校验

```sh
flagmega resume --input "$WORK_DIR/distributed.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"

flagmega artifact verify "$WORK_DIR/artifact"
```

最终 artifact 会记录本次选择及其理由。后续读者可以清晰看到选了什么以及为何这样选。

## 路径 B —— 编辑计算图

当变更属于结构性改动时使用此路径：替换算子、新增调用、修改融合体（fusion body），或调整数值类型。

### 1. 创建可编辑副本

```sh
cp "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

只编辑 Python IR checkpoint。**切勿**编辑生成的 kernel 源码（`program_sources/*.py`、`generated_kernels.cpp`）、`artifact.json` 或 `.script` 伴随文件。

### 2. 修改构建器调用

使用 `flagmega inspect` 或文本形式定位目标节点，然后修改定义该节点的 builder 调用。例如，节点 `y` 原本的调用为：

```python
y = fm.call('math.silu', [x], TYPE_0004, id='y')
```

可以改为类型兼容的另一个算子：

```python
y = fm.call('math.sigmoid', [x], TYPE_0004, id='y')
```

类型修改绝不只是改一行代码：该值的所有使用方都必须与新类型一致。校验器会拒绝不一致的计算图，这正是校验的意义所在。

### 3. 在预期边界执行校验

```sh
flagmega verify "$WORK_DIR/edited.py" \
  --expect-stage distribute --expect-dialect high_level
```

`--expect-stage` 和 `--expect-dialect` 可防止误编错误的 checkpoint。一旦校验失败，错误信息会指出具体节点或 schema 问题；请先修复后再恢复编译。

### 4. 确认语义差异

```sh
flagmega diff "$WORK_DIR/candidates/ir/final.py" "$WORK_DIR/edited.py"
```

`diff` 会报告新增、删除和修改的节点与常量配方（constant recipe），以及两者的语义哈希是否相等。纯格式调整不会引起语义变化。如果你预期只改了 1 个节点却看到 5 处变更，请立刻停下来核查。

### 5. 恢复编译

```sh
flagmega resume --input "$WORK_DIR/edited.py" \
  --checkpoint "$CHECKPOINT" --target nvidia-sm120 --emit-executable \
  --output "$WORK_DIR/artifact"
```

`resume` 会从该 checkpoint 所处的状态之后重新运行后续 stage。依赖已编辑计算图的决策会重新计算；不再成立的证明会直接失败，而不会错误复用。

## 各边界允许编辑的内容

| 边界 | 可编辑内容 | 不可编辑内容 |
| --- | --- | --- |
| `imported` | 图结构、算子属性、类型 | 分布选择（此时尚未生成） |
| `fuse-regions` 之前 | 常量参数表达式、权重预处理 | 已物化的 TIR |
| `distribute` | 候选属性、选择计划 | Buffer 偏移（尚未规划） |
| `fuse-regions` | `launch.<node>` 候选与选择计划 | 已提交的分布方案 |
| `lower-tir` | lowerer 接受的 TIR 级属性 | Buffer 规划 |
| `bufferized_tir` | 不可做结构性编辑 | 偏移量、生命周期、调用绑定 |

两条硬性规则：

1. **已冻结或已 lower 的 TIR 不可进行结构性编辑。** 请退回更早的 checkpoint 恢复编译。普通 Python 常量表达式应在 `plan-layout` 处（即分布阶段冻结只读配方之前）进行编辑。
2. **Buffer 规划是封闭契约。** 在 Bufferize 之后修改 bufferize 优化级别会被拒绝；如需调整，请从 `bufferize` 之前恢复编译。

## 审查门禁（Review gates）

```sh
flagmega compile ... --require-review
```

在遇到选择点时，该选项会抛出 `ReviewRequired`（退出码 30）而不是自动决策。在 CI 或 agent 循环中，这标志着需要将 checkpoint 交由人工或独立审查者确认。由于进程返回非零退出码，流水线不会静默继续执行。

## 检查清单

- [ ] 我在暴露目标决策的最早边界暂停了编译。
- [ ] 我已在预期的 stage 和 dialect 上校验了编辑后的 checkpoint。
- [ ] `diff` 显示的变更与预期完全一致，没有多余改动。
- [ ] 恢复编译时使用了与原始构建相同的 `--target` 和 `--checkpoint`。
- [ ] `artifact verify` 已通过。
- [ ] 我不仅完成了编译，还运行了数值正确性检查。
- [ ] 我已按规范记录所有性能测量及其方法。

## 下一步

- [Artifact 产物](artifacts.md) —— 恢复编译后生成的产物结构与用法。
- [CLI 参考](../reference/cli.md) —— `stage`、`select`、`resume` 的完整参数说明。
- [Agent 提示词](../agents/prompts.md) —— 将上述闭环表述为 agent 任务目标。
