# 完成第一次量化运行

本教程将完整演示 FlagOS-Compressor 的一条流程：检查本地检查点，使用试运行验证量化计划，生成 W8A16 产物，并验证输出目录。

## 前置条件

开始前，请确保具备以下条件：

- Python 3.10 或更高版本
- 已针对计划使用的后端安装 PyTorch
- 已安装 FlagOS-Compressor。请参阅[安装指南](../how-to/install.md)
- 本地 HuggingFace `safetensors` 检查点目录
- 具有足够空间用于生成分片的空输出位置

输入检查点至少应包含：

```text
config.json
model.safetensors.index.json
model-00001-of-000xx.safetensors
...
```

```{warning}
不要将输出写入源模型目录。每次测试都使用新的空目录，以免旧分片和旧配置与新输出混合。
```

## 设置路径

为源模型和输出根目录设置环境变量：

```bash
MODEL_QWEN_DENSE=/data/models/qwen3.5-dense
MODEL_OUTPUT_ROOT=/data/models/flagos-compressor-tests
```

将这些路径替换为环境中实际存在的目录。

## 检查源检查点

在转换或量化前运行 `inspect`：

```bash
flagos-compressor inspect --input "$MODEL_QWEN_DENSE"
```

继续前检查结果：

- 识别出的线性层数量与模型结构匹配
- 源权重格式被识别为 BF16、FP16、FP32、MXFP4 或受支持的块 FP8
- 稠密模型不显示路由专家数量
- MoE 模型显示预期的路由专家组或共享专家组

如需结构化记录，请保存 JSON 输出：

```bash
flagos-compressor inspect \
  --input "$MODEL_QWEN_DENSE" \
  --json > qwen3.5-dense-inspect.json
```

## 运行试运行

首先为相同的量化命令添加 `--dry-run` 运行：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

写入权重前检查计划：

- 选定的权重数量符合预期
- W/A 位数、策略和组大小正确
- 没有选择器被报告为未匹配
- 没有融合单元或路由专家权重库被拆分
- 对于受支持的源量化输入，`unmatched quantized` 为 `0`

如果 CUDA 不可用，请使用 `--backend cpu` 进行功能检查。

## 生成产物

移除 `--dry-run` 后再次运行命令：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda
```

生成期间，请关注：

- 意外的后端回退
- 形状或组大小错误
- 输出文件创建失败

## 验证输出

对输出目录运行验证：

```bash
flagos-compressor validate \
  --input "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128"
```

预期结果：

```text
Valid
```

需要审计记录时，请保存结构化验证报告：

```bash
flagos-compressor validate \
  --input "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --json > qwen3.5-dense-w8a16-g128-validate.json
```

## 结果

现在你已有一个通过验证的 W8A16 输出目录，其中包含模型配置、分片索引、权重分片、量化元数据、报告文件，以及从源模型复制的分词器文件。

## 下一步

使用[输出验证指南](../how-to/validate-outputs.md)继续进行运行时加载检查和特定平台的验证。
