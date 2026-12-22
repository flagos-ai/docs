# 输出文件

生成文件文档。

## 输出目录结构

The exact file set depends on whether the command converts to BF16， writes compressed-tensors 输出， or writes a 原生 calibrated format。 Copy the 完整 目录 for every 工作流。

## compressed-tensors 输出

A 分片的 compressed-tensors 输出 commonly 包含：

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

A single-file 源 may produce `model.safetensors` instead of the index and shard files。 The compressed-tensors 路径 emits：

- 带有 `quantization_config` 声明的 `config.json`
- the 标准 safetensors index and 分片， or a single safetensors file
- `quantization_manifest.json`
- `quantization_report.json`
- tokenizer and other 源 support files when present

When per-选择器 policies produce mixed W4A16/W8A8 输出， `config.json` 使用 the `mixed-precision` top-level format and declares the 存储 format separately for each 配置 分组。

`quantization_manifest.json` records quantized 权重， scales， 位 widths， 逻辑 形状， 存储 形状， and 存储 格式。 `quantization_report.json` records processing counts， execution time， requested and actual backends， CPU 回退 occurrences， operation events， and 回退 reasons。

## 原生 GPTQ 和 AutoRound 输出

原生 GPTQ and 原生 AutoRound use the GPTQ tensor ABI rather than the compressed-tensors manifest contract。 Their primary files are：

```text
output-directory/
├── config.json
├── quantize_config.json
├── model.safetensors.index.json
├── gptq_model-<bits>bit-<group_size>g<suffix>.safetensors
└── ...
```

Depending on shard layout and exporter behavior， the 原生 输出 can instead contain 标准 原生 shard 名称 and an index such as：

```text
gptq_model-<bits>bit-<group_size>g.index.json
```

The 原生 tensors 包含 `qweight`， `qzeros`， `scales`， and `g_idx`。 AutoRound keeps `algorithm： autoround` 来源 while using the GPTQ ABI。 原生 GPTQ and AutoRound should not be documented as requiring `quantization_manifest.json` or `quantization_report.json` unless a specific exporter 独立 emits those files。

## 原生 AWQ 输出

原生 AWQ GEMM 输出 primarily 包含：

```text
output-directory/
├── config.json
├── quant_config.json
├── model.safetensors.index.json
├── native AWQ weight shards
└── ...
```

The 原生 tensors 包含 `qweight`， `qzeros`， and `scales`。 原生 AWQ 使用 `quant_config.json`， not `quantize_config.json`。 原生 AWQ should not be documented as requiring the compressed-tensors manifest or execution report。

## 核心文件

### config.json

Model 配置 and， for supported 格式， the 运行时 量化 declaration。 A compressed-tensors 示例 is：

```json
{
  "quantization_config": {
    "quant_method": "compressed-tensors",
    "format": "pack-quantized"
  }
}
```

原生 GPTQ， AutoRound， and AWQ configurations use the 方法-specific 元数据 expected by the 目标 loader。

### model.safetensors.index.json

The 权重 shard index。 Every tensor referenced by the index 必须 exist in one of the referenced shard files。

### model-*.safetensors

标准 model 权重 分片 used by the 带索引的 compressed-tensors and 转换 paths when emitted with that naming convention。

### model.safetensors

A single-file safetensors 权重 file used instead of an index and shard set when the 输出 is not 分片的。

## 转换专用文件

### conversion_report.json

BF16 转换 输出 can 包含 `conversion_report.json`， which records 转换 statistics， 已识别的 源 格式， processing time， requested and actual backends， and 回退 events when reported by the 转换 路径。

## 发布要求

```{warning}
Copy the entire 输出 目录 rather than 仅 `.safetensors` files。 Preserve 配置， index or single-file 权重， 方法 元数据， 量化 元数据， and supporting tokenizer files when they are present。
```

For compressed-tensors 输出， preserve：

```text
config.json
model.safetensors.index.json or model.safetensors
model-*.safetensors when using indexed shards
quantization_manifest.json
quantization_report.json
tokenizer files
```

For 原生 GPTQ or AutoRound， preserve `config.json`， `quantize_config.json`， the 原生 index or single-file 权重， 原生 分片， and tokenizer files when present。 For 原生 AWQ， preserve `config.json`， `quant_config.json`， 原生 权重， and tokenizer files when present。 For BF16 转换， preserve `conversion_report.json` when emitted。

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
