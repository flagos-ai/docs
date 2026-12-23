# 说明

请使用这些页面了解 FlagOS-Compressor 的概念、边界和处理模型。这些页面说明该工具行为背后的原因。需要任务步骤时，请使用 [how-to guides](../how-to/index.md)。

## 概念图

| 页面 | 概念 |
|------|---------|
| [项目范围](what-is-flagos-compressor.md) | 项目范围和非目标 |
| [架构](architecture.md) | 工具的主要职责和数据流 |
| [处理流水线](processing-pipeline.md) | 本地 checkpoint 目录如何被检查、转换、量化和写入 |
| [量化类别](quantization-families.md) | MSE、GPTQ、AWQ、AutoRound 与输出方案之间的区别 |
| [选择语义](selection-semantics.md) | 选择器如何形成安全的权重集合 |
| [验证边界](validation-boundaries.md) | 构件验证能够证明和不能证明的内容 |
