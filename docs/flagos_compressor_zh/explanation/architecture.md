# 架构

FlagOS-Compressor 围绕本地 checkpoint 检查、规划、转换、导出和验证组织。其架构有意保持边界清晰。它负责准备构件目录，然后将运行时资格验证交给推理框架和硬件特定测试。

## 主要组件

| 组件 | 职责 |
|-----------|----------------|
| CLI | 解析 `convert`、`quantize`、`inspect` 和 `validate` 命令 |
| 检查 | 读取模型配置、分片索引、张量名称、形状和源格式 |
| 规划 | 解析选择器、排除项、方法、策略和输出方案 |
| 转换 | 将可识别的 MXFP4 和块 FP8 权重转换为 BF16 |
| 量化 | 将 MSE、GPTQ、AWQ 或 AutoRound 工作流应用到选中的权重 |
| 导出 | 写入分片、索引、量化配置、清单、报告和 tokenizer 文件 |
| 验证 | 检查生成的目录结构和元数据一致性 |

## 数据流

```text
source checkpoint directory
  -> inspect config, index, tensor metadata
  -> build conversion or quantization plan
  -> transform selected weights
  -> write output checkpoint directory
  -> validate output structure and metadata
```

正常运行期间源目录按只读处理。输出会写入单独的目录。

## 命令职责

`inspect`
: 报告受支持的源格式与可选择的权重组。

`convert`
: 将已识别的 FP4 或 FP8 检查点权重转换为 BF16。

`quantize`
: 量化所选权重并导出请求的 ABI。

`validate`
: 验证转换或量化后的输出目录。

## 与运行时框架的边界

该架构不包括推理服务。FlagOS-Compressor 完成后，诸如 [vLLM](https://docs.vllm.ai/) 之类的运行时框架会读取生成的构件。

这条边界很重要，因为结构有效的构件在以下情况下仍可能无法在运行时加载：

- 框架不支持声明的量化方案。
- 加速器缺少匹配的内核。
- 张量并行设置无效。
- 运行时内存开销超过可用容量。
