# 校准模型

为 GPTQ、AWQ、AutoRound 或其他需要代表性激活的方法使用校准数据。校准执行使用原始 Transformers 模型定义，并要求 `transformers>=5.5,<6` 以及可用的已选择后端。与非校准路径不同，当请求的加速器不可用时，它不会静默使用 CPU 回退。

## 前提条件

校准前，请准备：

- 与 tokenizer 兼容的源模型目录
- 本地 `.txt`、`.text`、JSON 或 JSONL 校准文件，或 Hugging Face 数据集名称
- 适用于结构化数据的文本列
- 用于 Hugging Face 数据集名称的可选 `datasets` extra
- 适合可用内存的样本数量和序列长度
- 可用的后端和设备
- 仅当 Transformers 模型或 tokenizer 需要且你已审查该要求时，才使用 `--trust-remote-code`

`--trust-remote-code` 标志适用于模型和 tokenizer 加载。它不会向 Hugging Face 数据集加载传递信任设置。

The optional `datasets` dependency is loaded only for Hugging Face dataset names. Local files do not require that extra. Local text files contain one non-empty sample per line. JSONL accepts a string per line or an object with a text field. JSON accepts a top-level list, `{"data": [...]}`, or `{"text": [...]}` (and an object whose selected text column contains the records). A list or tuple of text strings is also accepted by the policy interface. Empty and over-length examples are skipped.

现成的校准 recipes 位于 `examples/recipes/` 下。请将它们作为起点，然后针对目标 checkpoint 检查模型选择器、后端和校准输入。

默认校准策略为：

| 设置 | 默认值 |
|---------|---------|
| 最大有效样本数 | `128` |
| 序列长度 | `512` |
| 种子 | `42` |
| 数据集划分 | `train` |
| 文本列 | `text` |
| 信任远程代码 | `false` |

## 准备有代表性的数据

默认情况下，校准会将分词后的文本打包为固定大小的 512-token 块。打包器不会将单个源样本拆分到不相关的示例中。请选择能代表目标工作负载的数据。对于 MoE 模型，数据应将 token 路由到所选专家。实现会把所选 token 路由到专家，但不会仅因为语料未命中每个所选专家而拒绝运行。

为每次运行记录来源、划分、有效样本数、序列长度、种子、模型修订版本和后端。可复现配置请参见 [recipe reference](../reference/recipes.md)。

## 运行本地文件校准

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select linear \
  --bits 4 \
  --strategy group \
  --group-size 32 \
  --method gptq \
  --calibration-data /data/calibration/prompts.jsonl \
  --calibration-text-column text \
  --calibration-samples 128 \
  --calibration-seq-length 512 \
  --calibration-seed 42 \
  --backend cuda \
  --device cuda:0 \
  --dry-run
```

校准空运行会打印计划，不会写入权重。它不能替代完整校准或运行时测试。

## 运行数据集校准

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select linear \
  --bits 4 \
  --strategy group \
  --group-size 32 \
  --method awq \
  --calibration-data wikitext \
  --calibration-split train \
  --calibration-text-column text \
  --calibration-samples 128 \
  --calibration-seq-length 512 \
  --backend cuda \
  --device cuda:0 \
  --dry-run
```

仅当模型或 tokenizer 加载需要自定义代码时，才为模型加载使用 `--trust-remote-code`。启用前请审查代码。

## 运行校准量化

空运行正确后，移除 `--dry-run`：

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select linear \
  --bits 4 \
  --strategy group \
  --group-size 32 \
  --method gptq \
  --calibration-data /data/calibration/prompts.jsonl \
  --calibration-text-column text \
  --calibration-samples 128 \
  --calibration-seq-length 512 \
  --calibration-seed 42 \
  --backend cuda \
  --device cuda:0
```

在 Transformers 加载校准模型之前，源 FP4 或 FP8 权重会暂存为 BF16。在 Transformers-v5 场景中，融合专家可能会临时暴露为按专家划分的 `nn.Linear` 模块以便校准。

GPTQ, AWQ, and AutoRound can also calibrate groupwise W4A16/W8A16 in one
checkpoint. See [per-selector quantization](per-selector-quantization.md#calibrate-mixed-int4-and-int8-weights)
for shared CLI settings, export formats, and AWQ symmetry constraints.

## 控制采样

使用这些选项让校准可复现：

| 选项 | 目的 |
|--------|---------|
| `--calibration-samples` | 最大有效样本数 |
| `--calibration-seq-length` | 最大 token 序列长度 |
| `--calibration-seed` | 采样种子 |
| `--calibration-split` | 数据集划分 |
| `--calibration-text-column` | 结构化本地数据或数据集行的文本字段 |

## 验证结果

先运行结构验证：

```bash
flagos-compressor validate --input "$OUTPUT"
```

原生 GPTQ、AWQ 和 AutoRound 导出通过其原生配置和张量进行检查。它们不会以同样方式使用 compressed-tensors 清单/报告契约。然后在目标推理框架中运行运行时加载和任务级质量检查。

## 回退处理

如果校准失败：

- 降低 `--calibration-samples` 或 `--calibration-seq-length` 以适配内存
- 验证结构化数据中存在 `--calibration-text-column`
- 使用小型本地 JSONL 文件来区分数据问题和数据集访问问题
- 确认所选后端可用，而不是期待校准式 CPU 回退
- 检查模型或 tokenizer 是否需要 `--trust-remote-code`
- 在使用更改后的输入重新运行之前，归档校准命令
