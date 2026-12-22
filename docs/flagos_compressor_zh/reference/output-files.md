# 输出文件

生成文件文档。

## 输出目录结构

确切的文件集取决于命令是转换为 BF16、写入 compressed-tensors 输出，还是写入原生校准格式。每个工作流都要复制完整目录。

## compressed-tensors 输出

分片的 compressed-tensors 输出通常包含：

```text
output-directory/
├── config.json
├── model.safetensors.index.json
├── model-00001-of-000xx.safetensors
├── model-00002-of-000xx.safetensors
├── ...
├── quantization_manifest.json
├── quantization_report.json
├── tokenizer.json
├── tokenizer_config.json
├── special_tokens_map.json
└── ...
```

单文件源可能生成 `model.safetensors` 而不是索引和分片文件。compressed-tensors 路径会生成：

- 带有 `quantization_config` 声明的 `config.json`
- the 标准 safetensors index and 分片， or a single safetensors file
- `quantization_manifest.json`
- `quantization_report.json`
- tokenizer and other 源 support files when present

当按选择器策略生成混合 W4A16/W8A8 输出时，`config.json` 使用 `mixed-precision` 顶层格式，并为每个配置组单独声明存储格式。

`quantization_manifest.json` 记录量化权重、缩放因子、位宽、逻辑形状、存储形状和存储格式。`quantization_report.json` 记录处理数量、执行时间、请求和实际后端、CPU 回退次数、操作事件和回退原因。

## 原生 GPTQ 和 AutoRound 输出

原生 GPTQ 和原生 AutoRound 使用 GPTQ 张量 ABI，而非 compressed-tensors 清单契约。它们的主要文件是：

```text
output-directory/
├── config.json
├── quantize_config.json
├── model.safetensors.index.json
├── gptq_model-<bits>bit-<group_size>g<suffix>.safetensors
└── ...
```

根据分片布局和导出器行为，原生输出可能改为包含标准原生分片名称和索引，例如：

```text
gptq_model-<bits>bit-<group_size>g.index.json
```

原生张量包括 `qweight`、`qzeros`、`scales` 和 `g_idx`。AutoRound 在使用 GPTQ ABI 的同时保留 `algorithm: autoround` 溯源。除非特定导出器独立生成这些文件，否则原生 GPTQ 和 AutoRound 不应被记录为需要 `quantization_manifest.json` 或 `quantization_report.json`。

## 原生 AWQ 输出

原生 AWQ GEMM 输出主要包含：

```text
output-directory/
├── config.json
├── quant_config.json
├── model.safetensors.index.json
├── native AWQ weight shards
└── ...
```

原生张量包括 `qweight`、`qzeros` 和 `scales`。原生 AWQ 使用 `quant_config.json`，而非 `quantize_config.json`。原生 AWQ 不应被记录为需要 compressed-tensors 清单或执行报告。

## 核心文件

### config.json

模型配置，以及对于受支持格式的运行时量化声明。一个 compressed-tensors 示例是：

```json
{
  "quantization_config": {
    "quant_method": "compressed-tensors",
    "format": "pack-quantized"
  }
}
```

原生 GPTQ、AutoRound 和 AWQ 配置使用目标加载器所期望的方法特定元数据。

### model.safetensors.index.json

权重分片索引。索引引用的每个张量必须存在于所引用的分片文件之一中。

### model-*.safetensors

当带索引的 compressed-tensors 和转换路径以该命名约定生成时使用的标准模型权重分片。

### model.safetensors

当输出不分片时使用的单文件 safetensors 权重文件，替代索引和分片集。

## 转换专用文件

### conversion_report.json

BF16 转换输出可以包含 `conversion_report.json`，它记录转换统计信息、识别到的源格式、处理时间、请求和实际后端，以及转换路径报告的回退事件。

## 发布要求

```{warning}
请复制整个输出目录，而不是仅复制 `.safetensors` 文件。保留配置、索引或单文件权重、方法元数据、量化元数据，以及存在时的支持分词器文件。
```

对于 compressed-tensors 输出，请保留：

```text
config.json
model.safetensors.index.json or model.safetensors
model-*.safetensors when using indexed shards
quantization_manifest.json
quantization_report.json
tokenizer files
```

对于原生 GPTQ 或 AutoRound，保留 `config.json`、`quantize_config.json`、原生索引或单文件权重、原生分片，以及存在时的分词器文件。对于原生 AWQ，保留 `config.json`、`quant_config.json`、原生权重和存在时的分词器文件。对于 BF16 转换，保留生成时的 `conversion_report.json`。

## 大小比较

```bash
# Compare directory sizes
du -sh \
  "$MODEL_QWEN_DENSE" \
  "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w4a16-g32" \
  "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a8"
```

## 文件说明

| 文件 | 格式 | 用途 |
|------|--------|---------|
| `config.json` | JSON | 模型和运行时配置 |
| `model.safetensors.index.json` | JSON | 带索引的分片映射 |
| `model.safetensors` | Safetensors | 单文件权重数据 |
| `model-*.safetensors` | Safetensors | 生成时的标准权重分片 |
| `quantization_manifest.json` | JSON | compressed-tensors 量化元数据 |
| `quantization_report.json` | JSON | compressed-tensors 处理报告 |
| `conversion_report.json` | JSON | 生成时的 BF16 转换报告 |
| `quantize_config.json` | JSON | 原生 GPTQ 或 AutoRound 配置 |
| `quant_config.json` | JSON | 原生 AWQ 配置 |
| `tokenizer.json` | JSON | 存在时的分词器数据 |
| `tokenizer_config.json` | JSON | 存在时的分词器设置 |
| `special_tokens_map.json` | JSON | 存在时的特殊词元设置 |
