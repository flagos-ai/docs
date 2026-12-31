# 快速开始：五分钟上手 IR

**你将获得：** 一个用 Python 构建、已 verify 并 inspect 的小 IR checkpoint，以及两个变体之间
的 `diff` 演练。**不需要 GPU、不需要 checkpoint、不需要权重。** **耗时：** 5 分钟。

前置：[安装](installation.md)。包必须可 import；`verify` 与 `inspect` 不需要 GPU。

## 1. 构建一个 module

IR 就是普通 Python。`IRBuilder` 记录带类型的变量与调用；`emit_module` 写出一个可编辑的
checkpoint。

```sh
python - <<'PY'
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
PY
```

`silu.py` 不是 JSON dump。它是一个 Python 文件，加载时会重建该 module：先是类型定义，然后是
builder 调用，最后是入口函数。用编辑器打开它，你会看到 `DIALECT`、`STAGE`、parent
semantic hash，以及普通的函数调用。

> 只加载你信任的 checkpoint。加载会执行该文件里的 Python builder。

## 2. Verify

```sh
flagmega verify silu.py
```

该命令加载 module、检查其 schema 与 SSA 形式，并打印摘要：

```json
{
  "schema": "flagmega.cli/v1",
  "ok": true,
  "command": "verify",
  "input_semantic_hash": "…",
  "module": {
    "stage": "imported",
    "dialect": "high_level",
    "entry": "main",
    "nodes": 2,
    "functions": 1,
    "selections": 0
  }
}
```

`verify --expect-stage imported --expect-dialect high_level` 断言你以为所在的那个边界。
agent 就是靠它在 resume 之前发现「我改错文件了」。

## 3. Inspect

```sh
flagmega inspect silu.py
flagmega inspect silu.py --json
```

`inspect` 额外给出 module metadata、常量 recipe 与 selection point。普通形式已经是格式化的
JSON；`--json` 给出单行的机器形式。selection point 是后续 `select` 命令可以覆盖的决策——
在这个两个节点的 module 里一个都没有。

## 4. 比较两个变体

把同一个 module 里的 `math.silu` 换成 `math.sigmoid` 再构建一次，然后 diff 两个 checkpoint：

```sh
python - <<'PY'
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.sigmoid", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "sigmoid.py")
PY

flagmega diff silu.py sigmoid.py
```

diff 会报告变化的节点、semantic hash，以及两个 module 是否相等。它比较的是节点数据与常量
recipe，而不是渲染后的文本，所以纯格式改动不会被报成语义变化。

## 字段含义

| 字段 | 含义 |
| --- | --- |
| `stage` | module 所在的流水线边界。`imported` 是起点，`bufferized_tir` 是终点。 |
| `dialect` | IR 家族。图 IR 用 `high_level`，tensor IR 用 `tir`，分配之后是 `bufferized_tir`。 |
| `semantic_hash` | module 语义的内容哈希。resume 与 provenance 通过它串起来。 |
| `nodes` | module 各函数中的操作数量。 |
| `selection_points` | 可 inspect 或覆盖的决策（分布、kernel 实现）。 |
| `constant_recipes` | 常量/权重预处理如何描述，且不加载权重。 |

## 5. 继续

你现在手上已经是编译器其余部分搬运的那个工作单元。下一步是真实 checkpoint：

- [第一个模型](first-model.md) —— 导入、编译、verify、运行。
- [IR](../design/01-ir-and-dialects.md) —— 完整模型：dialect、builder、文本 dump 与哈希。
- [编辑与继续](../guides/edit-and-resume.md) —— 在边界停下编译并修改它。
