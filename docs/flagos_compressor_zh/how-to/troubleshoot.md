# 排查常见故障

通过搜索完整错误消息来使用本页。修复匹配条目中描述的输入或选择范围，然后在写入新的输出目录之前重新运行 `inspect` 和 `--dry-run`。

## `Missing model.safetensors.index.json`

输入路径不正确，或者该 checkpoint 不是带索引的分片 `safetensors` 导出。

检查输入目录是否为导出的模型根目录，并确认索引和所有引用的分片同时存在。受支持的单文件 checkpoint 可以使用 `model.safetensors`，而不是索引和分片集合。修正目录后重新运行 `inspect`。

## `No supported FP8/FP4 tensors were found`

`convert` 未找到可识别的 MXFP4 或严格 128 x 128 块 FP8 张量。如果输入已经是 BF16 或 FP16，这是预期结果；请将其作为浮点基线，而不是运行 `convert`。

对于低精度输入，请用 `inspect` 验证布局，并确认 scale 张量满足受支持的格式规则。不要绕过无法识别的布局检查。

## `No weights selected`

未提供 `--select` 或 `--select-name` 选项，并且 recipe 中也不包含 `select` 条目。

至少添加一个内置选择器或名称规则。Recipe 和 CLI 选择器可以组合使用；可用的内置分组请参见 [selector reference](../reference/selectors.md)。

## `selectors did not match any supported tensors`

解析后的选择器集合没有匹配任何受支持的可量化权重。CLI 可能会将其报告为 `The INT4 selectors did not match any supported tensors` 或 `The INT8 selectors did not match any supported tensors`。

先运行 `inspect`，检查模型的实际权重名称和已识别分组，然后使用 `--dry-run` 重新运行同一命令。不要仅根据模型名称推断选择器名称。

## `unmatched quantized` is not `0`

该 checkpoint 包含带 scale 的字节权重，但其布局不是可识别的 MXFP4 或块 FP8 格式。工具会拒绝猜测格式。

不要发布该输出，也不要绕过此检查。请先添加并验证对源格式的支持，或使用低精度布局已被识别的 checkpoint。

## `in_features must be divisible by group_size`

至少有一个被选中层的输入维度不能被请求的 group size 整除。

使用 `inspect` 查看所选层的形状，然后缩小选择范围，或选择每个所选层和目标运行时都支持的 group size。不要只为让命令通过而更改 group size，而不检查运行时支持。

## `INT4 pack-quantized storage requires in_features divisible by 8`

至少有一个被选中层不满足 packed INT4 存储的输入维度要求。

更改选择范围，或使用存储约束适合所选层的量化方案。

## `channel strategy cannot be used for routed MoE`

W8A16 channel 量化不适用于路由专家权重。

对路由专家使用 W8A16 group，或使用完整的 W8A8 策略：

```bash
--bits 8 --activation-bits 8 --strategy channel
```

不要对路由专家使用 W8A16 channel。

## `group_size must be omitted for channel strategy`

Channel 策略不接受 `--group-size`。对于 W8A16 channel 和 W8A8 channel 命令都应移除此选项。

## `The selection splits fused inference units`

某个选择器或排除规则只匹配了推理融合单元的一部分。

请使用该模型家族的内置选择器，或选择完整的融合对或专家权重组。融合专家模块中的 gate、up 和 down 投影必须保持在一起，路由专家权重组不得被部分选择。生成前重新运行 `--dry-run` 并确认选中数量。

## 带有 `self_attn.indexer` 的模型在注意力或 MoE 量化期间失败

宽泛的 `--select attention` 或 `--select moe` 规则可能包含通用注意力量化路径不支持的辅助 indexer 权重。

排除 indexer 权重并重新运行空运行：

```text
--exclude-name '.*\.self_attn\.indexer\..*\.weight$'
```

该排除规则只改变量化选择范围。未选中的浮点权重保持不变；未选中的源低精度权重遵循配置的未选中权重策略。

## `Fused routed-expert quantization is not supported for this model`

模型配置没有注册的融合 3D 专家布局，并且完整的 `gate_up_proj` / `down_proj` 形状没有为自动推断提供一致的轴顺序。

先检查专家权重组是否完整并查看其形状。如果布局仍未知，请在量化前添加并验证模型专用的 `MoeLayout`。不要凭假设套用另一个模型的布局。

## `backend 'cuda' is unavailable`

本地 PyTorch 环境无法发现 CUDA。

检查 NVIDIA 驱动、CUDA 运行时和 PyTorch 安装。在 PPU 或海光环境中，请使用已安装 PyTorch 扩展实际注册的后端名称；不要根据厂商名称推断参数。你可以将 `--backend cpu` 用于转换或非校准功能冒烟测试，但 CPU 执行不能证明加速器支持或性能。

## `validate` 返回 `Valid`，但运行时加载失败

`validate` 检查工件结构和元数据。它不会验证目标运行时、设备内核、图编译、内存容量或张量并行配置。

在目标环境中检查以下所有事项：

- 推理框架版本支持声明的 `compressed-tensors`、GPTQ、AWQ 或 AutoRound 格式；
- 加载器支持该模型架构和确切的张量名称；
- 硬件具备所选 W4A16、W8A16、W8A8、GPTQ、AWQ 或 AutoRound 路径的内核；
- 张量并行、KV cache、工作区、通信缓冲区和框架开销能够放入内存；
- 日志未显示意外回退、反量化或图编译失败。

对于 compressed-tensors 输出，如存在 `quantization_manifest.json` 和 `quantization_report.json`，请进行检查。对于原生 GPTQ 或 AutoRound，请检查 `quantize_config.json` 和原生张量。对于原生 AWQ，请检查 `quant_config.json` 和原生张量。

## 生成开始后校准失败

检查校准文件形状、文本列、样本数量、序列长度、模型和 tokenizer 加载要求以及后端可用性。优先使用小型本地文本、JSON 或 JSONL 文件，以区分数据解析问题和数据集访问问题。

只有使用 Hugging Face 数据集名称时才需要 `datasets` extra。`--trust-remote-code` 适用于 Transformers 模型和 tokenizer 加载，不适用于 Hugging Face 数据集加载。校准式 GPTQ、AWQ 和 AutoRound 执行需要可用后端，不会静默回退到 CPU。

## 需要记录的内容

报告故障时，请保留：

- 确切的命令行；
- recipe 文件（如果使用了）；
- 源模型名称和修订版本；
- FlagOS-Compressor 版本或源提交；
- 后端和设备；
- 可用时的 `inspect`、空运行和 `validate --json` 输出；
- 相关清单/报告或原生方法配置。

正常发布路径为：

```text
inspect source
  -> dry-run plan
  -> generate output
  -> validate output structure
  -> load in runtime framework
  -> run accuracy, memory, and performance tests
```

FlagOS-Compressor 负责前四个步骤。运行时和质量检查必须在部署环境中完成。
