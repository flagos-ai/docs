# 操作指南

当你已经明确想要的结果，并需要命令、检查项和备用指导来完成某项任务时，请使用这些指南。

## 指南地图

| 任务 | 当你需要执行以下操作时，从这里开始 |
|------|-----------------------------|
| [安装指南](install.md) | 从本地仓库检出安装 CLI |
| [FP4 和 FP8 转换](convert-fp4-fp8-to-bf16.md) | 将源量化的 FP4 或 FP8 检查点权重转换为 BF16 |
| [权重量化](quantize-weights.md) | 生成 W4A16、W8A16、W8A8、GPTQ、AWQ 或 AutoRound 产物 |
| [按选择器量化](per-selector-quantization.md) | 在一条命令中分配不同的 MSE W4A16、W8A16 和 W8A8 方案 |
| [层选择](select-layers.md) | 控制要量化或排除哪些权重 |
| [模型校准](calibrate-models.md) | 为需要校准的方法提供校准数据 |
| [模型家族处理](handle-model-families.md) | 为 Dense、MoE、DeepSeek 和特殊布局选择检查项 |
| [推荐测试矩阵](recommended-test-matrix.md) | 运行完整的 B00、D、M、S 和索引器用例集 |
| [输出验证](validate-outputs.md) | 验证生成的文件并准备运行时加载测试 |
| [故障排除](troubleshoot.md) | 从输入、选择、量化、后端和运行时故障中恢复 |

## 工作规则

在写入大型输出目录之前，先运行 `inspect` 和量化 `--dry-run`。大多数可避免的故障在分片写入之前更容易诊断。

如果任务失败，请转到[故障排除指南](troubleshoot.md)，而不是猜测下一步操作。
