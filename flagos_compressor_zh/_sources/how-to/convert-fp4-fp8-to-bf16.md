# 将 FP4 和 FP8 检查点转换为 BF16

当你需要浮点基线，或运行时无法使用原始 FP4 或 FP8 布局时，请将源量化的检查点权重转换为 BF16。

## 前提条件

转换前，请准备：

- 本地 HuggingFace `safetensors` 检查点目录
- 输入目录中的 `config.json` 和 `model.safetensors.index.json`
- 采用可识别的 MXFP4 或严格 128×128 块 FP8 布局的源权重
- 新的空输出目录

```{warning}
不要将输入目录用作输出目录。转换会写入新的检查点目录，不得与源分片混合。
```

## 检查输入

先运行检查：

```bash
flagos-compressor inspect --input "$INPUT_MODEL"
```

确认源包含可识别的 MXFP4 或块 FP8 张量。如果输入已经是 BF16、FP16 或 FP32，转换可能无事可做。

## 运行 dry-run

在不写入权重的情况下预览转换计划：

```bash
flagos-compressor convert \
  --input "$INPUT_MODEL" \
  --output "$OUTPUT_BF16_MODEL" \
  --to bf16 \
  --backend cuda \
  --dry-run
```

检查以下事项：

- 支持的低精度张量已被识别
- 输出指向新的目录
- 所选后端可用，或已使用有意选择的备用方案

## 生成 BF16 输出

移除 `--dry-run` 以写入转换后的检查点：

```bash
flagos-compressor convert \
  --input "$INPUT_MODEL" \
  --output "$OUTPUT_BF16_MODEL" \
  --to bf16 \
  --backend cuda
```

`--to` 目前接受 `bf16`。

## 验证转换后的产物

转换后运行验证：

```bash
flagos-compressor validate --input "$OUTPUT_BF16_MODEL"
```

预期结果：

```text
Valid
```

## 结果

输出目录包含兼容 BF16 的检查点分片、分片索引、模型配置、分词器文件和转换元数据。

## 备用方案

如果转换报告未找到支持的 FP4 或 FP8 张量：

- 确认输入是预期的低精度源检查点
- 使用 `inspect` 输出确认检测到的格式
- 将已经是浮点格式的输入视为浮点基线，而不是强制转换
- 不要猜测未知的低精度布局。
