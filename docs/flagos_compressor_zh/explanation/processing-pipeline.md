# 处理流水线

FlagOS-Compressor 通过明确的检查、规划、转换、导出和验证阶段处理本地 checkpoint 目录。

## 源 checkpoint 假设

输入是本地 [Hugging Face](https://huggingface.co/docs) `safetensors` 模型目录。典型输入包含：

```text
config.json
model.safetensors.index.json
model-00001-of-000xx.safetensors
...
```

该工具不会下载模型。源 checkpoint 必须已经存在于本地存储中。

## 检查阶段

检查会在权重转换或量化之前读取结构元数据，并识别：

- 模型配置。
- 分片索引条目。
- checkpoint 权重名称。
- 张量形状。
- 可识别的源格式。
- 可选择的 Linear、attention、MLP、路由专家和共享专家分组。

检查是确定选择器并检测陌生布局的最安全方式。

## 规划阶段

规划会将命令行选项与可选 recipe 值合并为一个处理计划。该计划会解析：

- 选中和排除的权重。
- 量化方法。
- 权重和激活位宽。
- 分组或通道策略。
- group size。
- 输出格式。
- 需要时使用的校准设置。

空运行模式会在计划验证后停止，因此适合在写入大型输出之前检查选择器和约束。

## 转换阶段

转换阶段作用于选中的权重：

- 转换会将可识别的 MXFP4 或块 FP8 张量转为 BF16。
- MSE 量化会创建 INT4 或 INT8 权重表示。
- 校准方法会使用校准数据生成 GPTQ、AWQ 或 AutoRound 输出。
- 当输出策略要求时，未选中的源量化权重会以 BF16 保留。

不支持或未知的低精度布局会被拒绝，而不是被猜测处理。

## 导出阶段

导出会写入完整的输出模型目录。根据操作不同，这可能包括：

- 更新后的 `config.json`。
- `model.safetensors.index.json`。
- 生成的 `model-*.safetensors` 分片。
- `quantization_manifest.json`。
- `quantization_report.json`。
- `conversion_report.json`。
- 从源目录复制的 tokenizer 和支持文件。

完整目录才是构件。单独的分片文件不足以进行运行时加载。

## 验证阶段

验证会在导出后检查一致性，用于在运行时测试之前捕获结构和元数据错误。

验证不能替代推理加载、精度评估、内存分析或吞吐量测量。
