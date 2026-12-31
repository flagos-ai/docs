# 快速开始：五分钟体验 IR

**目标：** 通过 Python 构建一个 IR checkpoint，完成验证、检查、编辑为另一变体并执行语义
`diff`。**无需 GPU、无需模型 checkpoint、无需权重。**

前置条件：已安装 FlagMega（见[安装](installation.md)）。

## 1. 构建 IR checkpoint

FlagMega IR 就是普通 Python 代码：`IRBuilder` 记录带类型的变量和算子调用，`emit_module`
写出可独立加载的 checkpoint 文件。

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

打开 `silu.py` 可直接看到 `DIALECT`、`STAGE`、语义哈希以及普通 builder 调用。

> 只加载你信任的 checkpoint。加载过程会执行文件中的 Python builder 代码。

## 2. 验证并检查模块

校验 schema、SSA 形式与 stage/dialect 边界，随后查看元数据与配方：

```sh
flagmega verify silu.py --expect-stage imported --expect-dialect high_level
flagmega inspect silu.py --json
```

`verify` 确认模块合法并断言其处于预期边界（防止恢复编译时改错文件），并返回结构化摘要：

```json
{
  "schema": "flagmega.cli/v1",
  "ok": true,
  "command": "verify",
  "module": {"stage": "imported", "dialect": "high_level", "entry": "main", "nodes": 2, "functions": 1, "selections": 0}
}
```

`inspect` 还会输出 metadata、`constant_recipes` 与 `selection_points`（该两节点模块中为 0）；
去掉 `--json` 即输出格式化 JSON。

## 3. 编辑、对比并再次验证

将 `math.silu` 替换为 `math.sigmoid` 得到第二个变体，执行语义 `diff` 并重新校验：

```sh
sed 's/math\.silu/math.sigmoid/g' silu.py > sigmoid.py
flagmega diff silu.py sigmoid.py
flagmega verify sigmoid.py --expect-stage imported --expect-dialect high_level
```

`flagmega diff` 比较的是节点语义与常量配方而非文本排版，因此纯格式化改动不会被报为语义变更。

## 关键字段说明

| 字段 | 含义 |
| --- | --- |
| `stage` | 流水线边界（从起点 `imported` 到代码生成前的 `bufferized_tir`）。 |
| `dialect` | IR 方言家族：计算图 `high_level`、张量 IR `tir` 或缓冲区化 `bufferized_tir`。 |
| `semantic_hash` | 模块语义的内容哈希，用于 resume 与溯源校验。 |
| `nodes` | 模块各函数中的操作节点总数。 |
| `selection_points` | 可通过 `select` 查看或覆盖的编译决策（分布策略、kernel 实现）。 |
| `constant_recipes` | 常量/权重预处理配方，无需实际加载权重。 |

## 下一步

- [跑通第一个模型](first-model.md) —— 在 GPU 上端到端导入、编译、校验并运行真实模型。
- [IR 与方言](../design/01-ir-and-dialects.md) —— 完整 IR 模型、builder 与哈希机制。
- [编辑与恢复](../guides/edit-and-resume.md) —— 在真实编译的阶段边界停下并修改 IR。
