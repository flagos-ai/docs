# 量化权重

当你需要面向推理测试的 W4A16、W8A16、W8A8、GPTQ、AWQ 或 AutoRound 产物时，量化选定的检查点权重。

## 前置条件

量化之前，请准备：

- 本地 HuggingFace `safetensors` 输入目录
- 空的输出目录
- 用于生成分片和元数据的足够磁盘空间
- 选定的量化方法、权重位宽、激活位宽和输出 ABI
- 如果使用 GPTQ、AWQ、AutoRound，或任何需要校准的工作流，请准备校准数据

选择器之前先运行 `inspect`：

```bash
flagos-compressor inspect --input "$INPUT_MODEL"
```

## 选择量化系列

| 系列 | 典型命令选项 | 输出用途 |
|--------|-------------------------|----------------|
| MSE W4A16 | `--method mse --bits 4 --activation-bits 16 --strategy group --group-size 32` | 最大权重压缩候选方案 |
| MSE W8A16 | `--method mse --bits 8 --activation-bits 16 --strategy group --group-size 128` | 保守基线 |
| MSE W8A16 通道模式 | `--method mse --bits 8 --activation-bits 16 --strategy channel` | 普通 Linear 或注意力通道权重测试 |
| MSE W8A8 | `--method mse --bits 8 --activation-bits 8 --strategy channel` | INT8 权重和动态逐 token 激活测试 |
| GPTQ | `--method gptq --format gptq` 或推断出的格式 | 兼容 GPTQ 的校准导出 |
| AWQ | `--method awq --format awq` 或推断出的格式 | 兼容 AWQ 的校准导出 |
| AutoRound | `--method autoround` | 校准 AutoRound 工作流 |

```{important}
对于 W8A8，不要传入 `--group-size`。请使用 `--bits 8 --activation-bits 8 --strategy channel`。
```

W8A16 通道模式也是普通 Linear 和注意力权重的有效 INT8 策略。不要将其用于路由 MoE 权重；请使用 W8A16 分组模式，或完整的 W8A8 策略。通道策略从不接受 `--group-size`。

## 运行保守的 W8A16 dry-run

使用 W8A16 分组量化作为第一个基线：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --method mse \
  --backend cuda \
  --dry-run
```

生成之前请验证：

- 已选权重与预期层组匹配
- 没有选择器未匹配
- 每个已选层都满足组大小约束
- 没有拆分融合对和路由专家权重组
- 报告的输出格式和量化方案与目标运行时一致

## 生成 W8A16 产物

移除 `--dry-run`：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --method mse \
  --backend cuda
```

## 生成 W4A16 产物

当你需要最大压缩候选方案时，使用 W4A16：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w4a16-g32" \
  --select linear \
  --bits 4 \
  --activation-bits 16 \
  --strategy group \
  --group-size 32 \
  --method mse \
  --backend cuda
```

在将 W4A16 产物视为可部署之前，应重点对准确率敏感的工作负载进行回归测试。

## 生成 W8A8 产物

仅当目标运行时支持动态逐 token INT8 激活处理时，才使用 W8A8：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a8" \
  --select linear \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --method mse \
  --backend cuda
```

对于融合的路由专家权重组，W8A8 会展开面向加载器的张量，例如 `experts.<id>.<projection>.weight` 和 `experts.<id>.<projection>.weight_scale`。

不要仅根据权重大小推断加速比。运行时内核支持、图编译、KV cache 和框架开销都会影响实际内存占用和吞吐量。

## 使用配方

当你需要可复现性时，将稳定的量化设置移入 YAML：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-w8a8-recipe" \
  --recipe /data/recipes/w8a8-linear.yaml \
  --backend cuda
```

显式传入的 CLI 值会覆盖配方值。来自 CLI 和配方的选择器会合并。

## 验证输出

验证每个生成的产物：

```bash
flagos-compressor validate --input "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128"
```

预期结果：

```text
Valid
```

## 回退方案

如果量化失败：

- 再次运行 `inspect` 并确认选择器名称
- 使用 `--dry-run` 和新的空输出目录重新运行
- 如果某一层违反约束，则缩小选择范围
- 只有检查已选层形状和运行时支持后，才调整 `--group-size`
- 仅将 `--backend cpu` 作为回退方案，不要以此证明目标加速器运行时可用
