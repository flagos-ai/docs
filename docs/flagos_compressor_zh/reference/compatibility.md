# 兼容性参考

兼容性取决于源检查点格式、已识别的模型结构、量化策略、输出 ABI、后端可用性以及运行时加载器支持。仅凭模型名称不能确定兼容性。

## 源检查点兼容性

加载器支持单文件或带索引分片形式的 safetensors 检查点。它不接受任意低精度布局或 PyTorch `.bin` 文件。BF16、FP16 和 FP32 权重可以直接选择。识别到的带 E8M0 缩放的 MXFP4 E2M1 和严格 128×128 块 FP8（带 E8M0 缩放）可以转换为 BF16 或通过识别路径处理。未知的低精度布局将被拒绝。文档中的验证工作流以带索引分片检查点为重点；在发布工作流中依赖单文件行为之前，请在目标代码和运行时环境中进行验证。

不要将生成的 compressed-tensors 产物作为另一次量化运行的推荐源。请从原始检查点开始并应用一个量化策略。保持输入和输出目录分离。

## 模型系列兼容性

| 系列 | 支持的结构 | 选择指南 |
|--------|----------------------|--------------------|
| 稠密 | 标准注意力、MLP 和线性层 | Start with `linear` |
| 标准 MoE | 二维路由专家库和共享专家 | 使用 `moe.routed`、`moe.shared` 或 `moe` |
| 融合 MoE | 识别到的三维专家布局，具有完整一致的形状对 | 使用内置 MoE 选择器并保持每个组完整 |
| Qwen3.5 MoE | `qwen3_5_moe` 和 `qwen3_5_moe_text` 定义，包括受支持的融合专家布局 | Confirm layout and counts with inspect and dry-运行 |
| DeepSeek 类 | MLA 风格注意力加上 MLP 或 MoE 变体，包括 DeepSeek-V2/V3/V4 校准结构 | 使用注意力和 MoE 选择器并验证投影闭包 |
| DSV4 融合注意力 | Fused 注意力 and shared-expert 运行时 aliases， including `attn.wo_a` handling in per-选择器 mode | Verify the resolved mixed-precision 计划 and 运行时 loader mapping |
| GLM-4 MoE | 架构感知的校准注意力和 MoE 执行 | 验证 Transformers 模型加载和校准覆盖 |
| 索引器变体 | 辅助 `self_attn.indexer` 权重，以及某些变体中的压缩器模块 | 排除 unintended indexer 权重 and inspect special modules |

融合的 Qwen3.5 风格专家组使用逻辑形状 `[num_experts, out_features, in_features]`。`gate_up_proj` 沿输出维度拆分。其他融合三维组不得仅因模型名称而被视为 Qwen3.5 布局。不完整或不一致的形状对将被拒绝。

## 量化兼容性

| 方案 | 约束 | 运行时要求 |
|--------|-------------|---------------------|
| BF16 | 目标 loader accepts BF16 or a supported 浮点数 回退 | Safetensors 和模型定义支持 |
| W4A16 | INT4 `in_features` divisible by 8 and by the 分组 大小 | INT4 权重-仅 kernel or verified 回退 |
| W8A16 分组 | 选中的 `in_features` divisible by the 分组 大小 | INT8 权重-仅 kernel or verified 回退 |
| W8A16 通道 | 通道策略仅支持 INT8；支持普通 Linear、注意力和共享专家，路由专家需要分组策略 | Channel-wise INT8 权重 support |
| W8A8 | `bits=8`， `activation_bits=8`， `strategy=channel`， no 分组 大小 | 动态 per-token INT8 激活 and 权重 support |
| GPTQ | Calibrated A16 分组 量化 and GPTQ ABI | GPTQ loader and 匹配的 打包 kernels |
| AWQ | 经校准的分组式 W4A16/W8A16；传统 AWQ GEMM 需要 W4 和零点 | 传统导出使用 AWQ GEMM；混合导出需要支持逐模块覆盖和匹配对称的 GPTQ 兼容加载 |
| AutoRound | Calibrated A16 分组 量化 with 对称 权重 and GPTQ ABI | GPTQ-兼容 loader plus AutoRound 来源 handling |

MSE 使用 `compressed-tensors`；GPTQ 和 AutoRound 使用带有算法溯源的 GPTQ ABI。AWQ 对传统同质量化使用原生 `awq`，对选择器局部 W4/W8 校准使用 GPTQ ABI。经校准的混合命令和融合约束请参见[按选择器量化](../how-to/per-selector-quantization.md)。

## 后端兼容性

The CLI accepts 后端 名称 exposed by the 本地 PyTorch 环境。

| 后端 | 典型用途 |
|---------|-------------|
| `cpu` | 默认执行和功能冒烟测试 |
| `cuda` | NVIDIA GPU 执行 |
| `npu` | PyTorch NPU 扩展环境 |
| `mlu` | PyTorch MLU 扩展环境 |
| `musa` | PyTorch MUSA 扩展环境 |

CUDA 通常将默认设备解析为 `cuda:0`。其他已注册后端名称通常解析为 `<backend>:0`，除非 `--device` 提供显式标识符。对于 PPU、DCU 或其他厂商扩展，请使用在 PyTorch 中注册的实际后端名称，而不是根据厂商名称猜测。

转换 and non-calibrated MSE 量化 may warn and perform operation-level CPU 回退 when the requested accelerator is unavailable。 Calibrated GPTQ， AWQ， and AutoRound execution 需要 an available 后端 and fails rather than silently falling back。 Any 回退 is 功能 证据 仅， not 证据 of 目标-设备 性能。

## 运行时兼容性

A 目标 运行时 必须 support all of the following：

1. 从 `config.json` 读取模型的 `quantization_config` 和方法特定元数据
1. 加载 the declared compressed-tensors， GPTQ， AWQ， or AutoRound ABI
1. 执行所需的 Linear 或 MoE 内核路径，或经过验证的回退
1. 映射确切的模型架构和层名称
1. 将张量并行、KV 缓存、工作区、通信缓冲区、图捕获和框架开销纳入可用内存

`compressed-tensors` 描述并存储量化权重。它不为每个框架、模型或加速器提供内核。vLLM 可以为特定组合支持 compressed-tensors，但必须测试确切的 vLLM 版本、模型、硬件和内核路径。

## 可移植性和证据边界

生成的产物可以在平台之间复制，但每个目标平台需要独立的加载、精度、内存和性能验证。`validate` 仅证明结构和元数据一致性。它不能证明推理加载、精度、内存容量、吞吐量、生产就绪性或内核可用性。CUDA 生成成功和 CPU 回退不能建立在 NVIDIA、PPU、DCU 或其他加速器上的部署支持。
