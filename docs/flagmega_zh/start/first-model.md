# 你的第一个模型

**你将获得：** 针对真实 checkpoint 编译并 verify 过的 artifact，以及在 GPU 上跑通的一步
batch-one decode，包含 logits 与 greedy 下一个 token。**耗时：** 20–40 分钟，大部分花在第一次
编译上。

本页使用 H800 上的 Llama 3.2 1B Instruct BF16。同样的路径适用于其他受支持家族（配上匹配的
target）；具体命令见[示例](https://github.com/flagos-ai/FlagMega/blob/main/examples/README.md)。

## 开始之前

- 已安装对应后端的 FlagTree 与 FlagMega —— [安装](installation.md)。
- 一个本地 checkpoint。本页使用：包含 `config.json` 与权重的 Llama 3.2 1B Instruct BF16
  `safetensors` 目录。请按发布方条款获取。
- 一张空闲 GPU。显式设置 `CUDA_VISIBLE_DEVICES`（AMD 上是 `HIP_VISIBLE_DEVICES`）。

CLI 默认 `--target nvidia-sm90`；在脚本里每次都显式传 target。

## 1. 导入并 inspect

导入整个 decoder，而不只是 layer 0：

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega import --model "$CHECKPOINT" --full-model \
    --output "$WORK_DIR/imported.py"

flagmega verify "$WORK_DIR/imported.py" --expect-stage imported
flagmega inspect "$WORK_DIR/imported.py" | head -40
```

导入器产出一个有界的动态 decoder。本演练中用 `--bucket decode` 编译它的单 token 点。

`inspect` 显示 stage、dialect、节点数、metadata、常量 recipe 与 selection point。在这个边界上
还没有分布或 kernel 选择——那些要等流水线提出之后才出现。

## 2. 编译

一条命令完成端到端导入与编译：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

或者编译你刚 inspect 过的 IR checkpoint：

```sh
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

对于带只读权重 buffer 的已编辑 `--input` IR，`--checkpoint` 是必需的：编译器需要源权重来
物化打包镜像。`--emit-executable` 要求生成 kernel；不带它你得到的是 compiler-IR artifact。

第一次编译较慢，因为 FlagTree 要编译一次 kernel。重复构建可以用
`--rdata-cache-dir "$WORK_DIR/cache"` 复用打包镜像。

### 编译做了什么

| 阶段 | 发生了什么 |
| --- | --- |
| Import | `config.json` 分派到 Llama 导入器；图变成带类型的 Python IR。 |
| Rewrite | 门控/注意力分解、norm/stat 融合、打包与常量处理。 |
| Select | 为 `nvidia-sm90` 提出并选定了分布与 kernel 实现。 |
| Lower | 选定的图变成 TIR，随后是 buffer plan 与调用调度。 |
| Emit | 生成的 kernel、`ir/final.py`、manifest 与打包好的只读权重。 |

确切的阶段列表及其输入/输出状态见[阶段参考](../reference/stages.md)。

## 3. Verify artifact

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

Verification 加载 manifest 与最终 IR，检查每个记录的 section 都存在且一致。运行前做一次，
在机器之间搬运 artifact 之后再做一次。目录布局见 [Artifact 格式](../reference/artifact-format.md)。

## 4. 跑一步 decode

创建一个 `int32` 的单 token id 张量，然后运行 artifact：

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys
import torch

torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

`--steps` 让有状态 artifact 跑多步。一个输入配 `--steps 3` 时，同一个张量在每一步复用；三个
输入时，每个张量就是一步。paged KV state 在步与步之间延续。

## 5. 读结果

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

保存的输出包含 logits、greedy 下一个 token，以及这一步之后的 paged KV cache。next token 是
host 可读的标量；logits 让你能对照参考实现，而不是只信 token id。

## 失败时

| 报错 | 可能原因 | 处理 |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | 家族不受支持，或 `config.json` 在别处 | 查根 README 的支持表；把 `--model` 指向含 `config.json` 的目录。 |
| `Importer dispatch is ambiguous` | 有两个导入器 spec 匹配该 config | 上报；registry 要求唯一匹配。 |
| `Executable artifacts with readonly-data buffers require a checkpoint` | 用 `--emit-executable` 编译了已编辑 IR 但没给 `--checkpoint` | 加上 `--checkpoint`。 |
| `Unknown FlagMega target` | 拼写错误，或该 target 不在本次构建里 | `python -m flagmega --help` 列出可接受的 target。 |
| 打包时内存不足 | 权重镜像加源 checkpoint 超出内存 | 使用 `--rdata-cache-dir`、关掉其他任务，或先编译一个 layer。 |
| 换 codegen 后 `artifact verify` 失败 | 生成的源码过期 | 重新生成 artifact；不要手改生成的源码。 |

更多见[故障排查](../troubleshooting.md)。

## 下一步

- [编辑与继续](../guides/edit-and-resume.md) —— 在决策之前停下、改掉它、继续。
- [Artifact](../guides/artifacts.md) —— 目录里有什么，以及如何用程序运行它。
- [服务](../guides/serving.md) —— 把 artifact 变成带指标的 chat 会话。
