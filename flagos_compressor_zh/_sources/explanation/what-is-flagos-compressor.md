# 什么是 FlagOS-Compressor？

FlagOS-Compressor 是一个与模型无关的 checkpoint 转换和量化工具，用于本地 [Hugging Face](https://huggingface.co/docs) `safetensors` 模型目录。

它位于源 checkpoint 准备与运行时推理测试之间。它不会下载模型、训练模型、部署服务，也不会判断模型精度是否足以满足业务任务。

## 解决的问题

大型模型 checkpoint 通常需要先做准备，才能开始推理实验。源权重可能是 BF16、FP16、FP32、MXFP4、块 FP8，或浮点张量与源量化张量的混合。运行时测试可能需要 BF16 基线、compressed-tensors 构件，或原生 GPTQ/AWQ 布局。

FlagOS-Compressor 让操作者可以显式控制该准备步骤：

- 检查源 checkpoint。
- 将可识别的低精度格式转换为 BF16。
- 量化选中的 Linear 权重。
- 将未选中的源量化权重以 BF16 保留。
- 写入面向运行时的输出目录。
- 验证生成的结构和元数据。

## 支持范围

FlagOS-Compressor 主要关注：

- MXFP4 和块 FP8 到 BF16 的转换。
- MSE INT4 和 INT8 量化。
- W4A16、W8A16 和动态逐 token W8A8 导出。
- GPTQ、AWQ 和 AutoRound 工作流。
- 在一次执行中按选择器应用 MSE W4A16、W8A16 和 W8A8 策略。
- Dense、标准 MoE、受支持的融合 MoE 布局、GLM-4 MoE，以及 DeepSeek-V2/V3/V4 校准结构。
- compressed-tensors 和原生 GPTQ/AWQ 输出验证。

## 范围之外

该工具不处理：

- 模型下载。
- 模型训练或微调。
- 自动精度评估。
- 自动推理内核选择。
- 在线服务部署。

## 所处位置

```text
Local source model
  -> inspect / dry-run
  -> convert or quantize
  -> validate
  -> inference framework loading
  -> accuracy, memory, and performance testing
```

FlagOS-Compressor 的输出是运行时测试的起点，而不是部署资格验证的终点。
