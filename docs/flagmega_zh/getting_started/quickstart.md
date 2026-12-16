# 快速开始

两条路径，都很短。第一条不需要 GPU、checkpoint 与权重，用来验证安装；第二条编译并运行真实模型。

## 第一部分 — 五分钟上手 IR

**得到什么：** 一个由 Python 构建的小 IR checkpoint，校验并查看过，还带一份两个变体的 `diff`。**耗时：** 5 分钟。

前提：[安装](install.md)。包必须可导入；`verify` 与 `inspect` 不需要 GPU。

### 1. 构建模块

IR 就是普通 Python。`IRBuilder` 记录带类型的变量与调用，`emit_module` 写出可编辑的 checkpoint。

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

`silu.py` 不是 JSON 转储，而是一个 Python 文件：加载时重建模块——顶部是类型定义，然后是 builder 调用，最后是入口函数。用编辑器打开就能看到 `DIALECT`、`STAGE`、父语义哈希，以及普通调用。

> 只加载你信任的 checkpoint。加载会执行文件里的 Python builder。

### 2. 校验

```sh
flagmega verify silu.py
```

命令加载模块、检查 schema 与 SSA 形式，并打印摘要：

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

`verify --expect-stage imported --expect-dialect high_level` 会断言你自以为所处的边界。agent 就是这样在续跑前发现“我改错了文件”。

### 3. 查看

```sh
flagmega inspect silu.py
flagmega inspect silu.py --json
```

`inspect` 额外给出模块元数据、常量 recipe 与选择点。默认输出已是美化 JSON，`--json` 是单行机器格式。

### 4. 对比两个变体

用 `math.sigmoid` 替换 `math.silu` 构建同一模块，然后 diff 两个 checkpoint：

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

diff 会报告变化的节点、语义哈希，以及两个模块是否相同。它比较节点数据与常量 recipe，而不是渲染文本，所以纯格式改动不算语义变更。

### 5. 字段含义

| 字段 | 含义 |
| --- | --- |
| `stage` | 模块所处的流水线边界。`imported` 是起点，`bufferized_tir` 是终点。 |
| `dialect` | IR 家族。图 IR 为 `high_level`，张量 IR 为 `tir`，分配后为 `bufferized_tir`。 |
| `semantic_hash` | 模块语义的内容哈希。续跑与 provenance 都通过它串联。 |
| `nodes` | 模块各函数中的操作数量。 |
| `selection_points` | 可查看或覆盖的决定（分布式、kernel 实现）。 |
| `constant_recipes` | 常量/权重预处理如何描述，无需加载权重。 |

## 第二部分 — 第一个模型

**得到什么：** 一个真实 checkpoint 的已编译、已校验产物，以及在 GPU 上跑一步 batch-one decode，包含 logits 与贪心下个 token。**耗时：** 20–40 分钟，主要是首次编译。

本部分用 H800 上的 Llama 3.2 1B Instruct BF16。其他受支持的模型族在对应 target 上走同一条路径；具体命令见上游 `examples/`。

### 开始前

- 已装好对应后端的 FlagTree 与 FlagMega——见[安装](install.md)。
- 本地 checkpoint：本页需要一个含 `config.json` 与权重的 Llama 3.2 1B Instruct BF16 `safetensors` 目录。
- 空闲 GPU，并显式设置 `CUDA_VISIBLE_DEVICES`（AMD 上为 `HIP_VISIBLE_DEVICES`）。

### 1. 导入并查看

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega import --model "$CHECKPOINT" --full-model --mode decode-1 \
    --output "$WORK_DIR/imported.py"

flagmega verify "$WORK_DIR/imported.py" --expect-stage imported
flagmega inspect "$WORK_DIR/imported.py" | head -40
```

`--mode decode-1` 选择单 token decode 图；`--mode prefill --num-tokens N` 则选择固定 prompt 长度。mode 与 token 范围是保存的 IR 的属性，在 import 时传，不在 compile 时传。

### 2. 编译

一条命令完成导入与端到端编译：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

也可以编译刚查看过的 IR checkpoint：

```sh
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

对被修改过、含只读权重缓冲的 `--input` IR，`--checkpoint` 是必需的：编译器需要源权重来生成打包镜像。`--emit-executable` 才要求生成 kernel，否则得到的是 compiler-IR 产物。重复构建可用 `--rdata-cache-dir` 复用打包镜像。

### 3. 校验产物

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

校验会加载 manifest 与最终 IR，检查每个记录分区存在且一致。运行前做一次，把产物换机器后再做一次。

### 4. 跑一步 decode

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys
import torch

torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

`--steps` 用有状态产物跑多步：一个输入配 `--steps 3` 表示同张量复用三次；三个输入则每个张量一步。分页 KV 状态在步与步之间保留。

### 5. 读取结果

```sh
python - "$WORK_DIR/output.pt" <<'PY'
import sys
import torch

output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("next token:", output["next_token"].item())
print("logits shape:", tuple(output["logits"].shape))
PY
```

输出包含 logits、贪心下个 token 与这一步之后的分页 KV cache。下个 token 是主机可读标量；logits 让你能与参考实现对比，而不只信 token id。

### 出错时

| 报错 | 可能原因 | 处理 |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | 模型族不支持，或 `config.json` 不在该目录 | 把 `--model` 指向含 `config.json` 的目录。 |
| `Importer dispatch is ambiguous` | 两个 importer 规格同时匹配 | 上报；注册表要求唯一匹配。 |
| `Executable artifacts with readonly-data buffers require a checkpoint` | 改了 IR 又用 `--emit-executable` 却没给 `--checkpoint` | 补 `--checkpoint`。 |
| `Unknown FlagMega target` | 拼错，或该 target 不在本构建 | `python -m flagmega --help` 列出可用 target。 |
| 打包时内存不足 | 权重镜像加源 checkpoint 超过内存 | 用 `--rdata-cache-dir`、关掉其他任务，或先编译一层。 |
| 改了 codegen 后 `artifact verify` 失败 | 生成的源码过期 | 重新生成产物，不要手改生成源码。 |

## 下一步

- [流水线](../user_guide/pipeline.md) — 在某个决定前停下、改掉它、继续。
- [IR](../user_guide/ir.md) — 完整模型：方言、builder、文本转储、哈希。
- [命令行参考](../references/cli.md) — 全部命令与选项。
