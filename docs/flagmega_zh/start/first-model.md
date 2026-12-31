# 跑通第一个模型

**目标：** 将真实模型 checkpoint 编译为经过校验的 GPU 可执行 artifact，运行一步 decode，并
读取 logits 与 paged KV 状态。

前置条件：已安装对应后端的 FlagTree 与 FlagMega（见[安装](installation.md)）、本地
`safetensors` checkpoint（下文以 H800 / `nvidia-sm90` 上的 Llama 3.2 1B Instruct BF16 为例）
以及空闲 GPU。若想无 GPU 体验 IR 基础流程，请先阅读[快速开始](quickstart.md)；其余模型与
目标的命令见[示例目录](https://github.com/flagos-ai/FlagMega/blob/main/examples/README.md)。

## 1. 编译可执行 Artifact

显式指定 GPU（AMD 平台设 `HIP_VISIBLE_DEVICES`），并在脚本中始终传入 `--target`（默认
`nvidia-sm90`）。`--bucket decode` 编译有界动态解码器的单 token 执行点，`--emit-executable`
会同时生成已编译 kernel、`ir/final.py`、manifest 与打包只读权重：

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

若想在编译前先检查或编辑导入后的 IR，可拆分步骤并同时传入 `--input` 与 `--checkpoint`
（含只读权重缓冲区时必填）：

```sh
flagmega import --model "$CHECKPOINT" --full-model --output "$WORK_DIR/imported.py"
flagmega compile --input "$WORK_DIR/imported.py" --checkpoint "$CHECKPOINT" \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

重复构建可加 `--rdata-cache-dir "$WORK_DIR/cache"` 复用打包权重镜像。完整 import → rewrite →
select → lower → emit 阶段说明见[阶段参考](../reference/stages.md)。

## 2. 校验 Artifact

每次运行前（以及跨机拷贝后）务必执行校验：

```sh
flagmega artifact verify "$WORK_DIR/artifact"
```

校验会核对 manifest、最终 IR 以及每个登记 section 的摘要。目录结构见
[Artifact 格式](../reference/artifact-format.md)。

## 3. 运行一步 Decode

写入单个 `int32` token id 张量并在 GPU 上运行 artifact：

```sh
python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

传入 `--steps N` 可执行多步有状态推理：提供 1 份输入时每步复用该张量，提供 N 份输入时逐份消费，
paged KV 状态会在各步间自动传递。

## 4. 读取 Logits 与 KV 状态

```sh
python - "$WORK_DIR/output.pt" <<'PY'
import sys, torch

output = torch.load(sys.argv[1], weights_only=True)
assert torch.isfinite(output["logits"]).all()
print("next token:", output["next_token"].item())
print("logits shape:", tuple(output["logits"].shape))
print("keys:", sorted(output.keys()))
PY
```

`output.pt` 包含 `logits`（可用于与参考实现做数值核对）、主机端可读的贪心 `next_token`，
以及执行本步后更新的 paged KV cache 状态。

## 常见报错

| 报错 | 常见原因 | 解决方法 |
| --- | --- | --- |
| `FlagMega has no full-model importer for architectures=…` | 模型家族不受支持或路径错误 | 对照根目录 README 支持表，将 `--model` 指向包含 `config.json` 的目录。 |
| `Importer dispatch is ambiguous` | 多个导入器规格同时匹配 | 请上报缺陷；注册表分派必须唯一。 |
| `Executable artifacts with readonly-data buffers require a checkpoint` | `--input` IR 加 `--emit-executable` 但缺少源权重 | 补充 `--checkpoint "$CHECKPOINT"`。 |
| `Unknown FlagMega target` | 拼写错误或构建未包含该 target | 运行 `python -m flagmega --help` 查看受支持的 target。 |
| 打包阶段 OOM | 源权重与打包镜像同时超出主机内存 | 使用 `--rdata-cache-dir`、释放内存或先编译单层验证。 |
| 编辑后 `artifact verify` 失败 | 生成源码过期 | 重新生成 artifact，切勿手改生成文件。 |

更多排查见[故障排查](../troubleshooting.md)。

## 下一步

- [编辑与恢复](../guides/edit-and-resume.md) —— 在决策前停下、覆盖方案并恢复编译。
- [Artifact 产物](../guides/artifacts.md) —— 产物目录构成与 Python 运行时加载。
- [服务部署](../guides/serving.md) —— 将 artifact 接入 HTTP 服务或交互式对话。
