# 兼容性参考

兼容性取决于源检查点格式、已识别的模型结构、量化策略、输出 ABI、后端可用性以及运行时加载器支持。仅凭模型名称不能确定兼容性。

## 源检查点兼容性

The loader 支持 safetensors 检查点 in either single-file or 带索引的-分片的 形式。 It does not accept arbitrary low-precision 布局 or PyTorch `.bin` files。 BF16， FP16， and FP32 权重 can be 选中的 directly。 已识别的 MXFP4 E2M1 with E8M0 scales and strict 128 × 128 块 FP8 with E8M0 scales can be converted to BF16 or processed through the 已识别的 路径。 Unknown low-precision 布局 are 拒绝。 The documented 验证 工作流 emphasizes 带索引的 分片的 检查点； verify single-file behavior in the 目标 代码 and 运行时 环境 before relying on it for a release 工作流。

Do not use a generated compressed-tensors 产物 as the recommended 源 for another 量化 运行。 Start from the 原始 检查点 and apply one 量化 策略。 Keep 输入 and 输出 目录 单独。

## 模型系列兼容性

| 系列 | 支持的结构 | 选择指南 |
|--------|----------------------|--------------------|
| 稠密 | 标准 注意力， MLP， and linear 层 | Start with `linear` |
| 标准 MoE | 二维路由专家库和共享专家 | 使用 `moe.routed`、`moe.shared` 或 `moe` |
| 融合 MoE | 已识别的 three-dimensional expert 布局 with 完整， consistent 形状 pairs | Use built-in MoE selectors and keep each bank 完整 |
| Qwen3.5 MoE | `qwen3_5_moe` 和 `qwen3_5_moe_text` 定义，包括受支持的融合专家布局 | Confirm layout and counts with inspect and dry-运行 |
| DeepSeek 类 | MLA-style 注意力 plus MLP or MoE variants， including DeepSeek-V2/V3/V4 校准 structures | Use 注意力 and MoE selectors and verify projection closure |
| DSV4 融合注意力 | Fused 注意力 and shared-expert 运行时 aliases， including `attn.wo_a` handling in per-选择器 mode | Verify the resolved mixed-precision 计划 and 运行时 loader mapping |
| GLM-4 MoE | Architecture-aware calibrated 注意力 and MoE execution | Verify Transformers model 加载 and 校准 coverage |
| 索引器变体 | Auxiliary `self_attn.indexer` 权重 and， for some variants， compressor modules | 排除 unintended indexer 权重 and inspect special modules |

Fused Qwen3.5-style expert banks use the 逻辑 形状 `[num_experts， out_features， in_features]`。 `gate_up_proj` is 划分 along the 输出 dimension。 Other fused three-dimensional banks 必须 not be treated as Qwen3.5 布局 solely because of a model name。 Incomplete or inconsistent 形状 pairs are rejected。

## 量化兼容性

| 方案 | 约束 | 运行时要求 |
|--------|-------------|---------------------|
| BF16 | 目标 loader accepts BF16 or a supported 浮点数 回退 | Safetensors 和模型定义支持 |
| W4A16 | INT4 `in_features` divisible by 8 and by the 分组 大小 | INT4 权重-仅 kernel or verified 回退 |
| W8A16 分组 | 选中的 `in_features` divisible by the 分组 大小 | INT8 权重-仅 kernel or verified 回退 |
| W8A16 通道 | Channel 策略 is INT8 仅； 普通 Linear， 注意力， and shared experts are supported， routed experts require 分组 策略 | Channel-wise INT8 权重 support |
| W8A8 | `bits=8`， `activation_bits=8`， `strategy=channel`， no 分组 大小 | 动态 per-token INT8 激活 and 权重 support |
| GPTQ | Calibrated A16 分组 量化 and GPTQ ABI | GPTQ loader and 匹配的 打包 kernels |
| AWQ | Calibrated groupwise W4A16/W8A16; legacy AWQ GEMM requires W4 and zero points | AWQ GEMM for legacy exports; mixed exports require GPTQ-compatible loading with per-module overrides and matching symmetry support |
| AutoRound | Calibrated A16 分组 量化 with 对称 权重 and GPTQ ABI | GPTQ-兼容 loader plus AutoRound 来源 handling |

MSE uses `compressed-tensors`; GPTQ and AutoRound use the GPTQ ABI with their
algorithm provenance. AWQ uses native `awq` for legacy homogeneous
quantization and the GPTQ ABI for selector-local W4/W8 calibration. See
[per-selector quantization](../how-to/per-selector-quantization.md) for
calibrated mixed commands and fusion constraints.

## 后端兼容性

The CLI accepts 后端 名称 exposed by the 本地 PyTorch 环境。

| 后端 | 典型用途 |
|---------|-------------|
| `cpu` | 默认执行和功能冒烟测试 |
| `cuda` | NVIDIA GPU 执行 |
| `npu` | PyTorch NPU 扩展环境 |
| `mlu` | PyTorch MLU 扩展环境 |
| `musa` | PyTorch MUSA 扩展环境 |

CUDA normally resolves the 默认 设备 to `cuda：0`。 Other 注册的 后端 名称 normally resolve to `<backend>：0` unless `--device` supplies an 显式 标识符。 For PPU， DCU， or another vendor extension， use the actual 后端 name 注册的 with PyTorch rather than guessing from the vendor name。

转换 and non-calibrated MSE 量化 may warn and perform operation-level CPU 回退 when the requested accelerator is unavailable。 Calibrated GPTQ， AWQ， and AutoRound execution 需要 an available 后端 and fails rather than silently falling back。 Any 回退 is 功能 证据 仅， not 证据 of 目标-设备 性能。

## 运行时兼容性

A 目标 运行时 必须 support all of the following：

1. reading the model's `quantization_config` and 方法-specific 元数据 from `config.json`
1. 加载 the declared compressed-tensors， GPTQ， AWQ， or AutoRound ABI
1. executing the 必需 Linear or MoE kernel 路径， or a verified 回退
1. mapping the exact model architecture and layer 名称
1. fitting tensor parallelism， KV cache， 工作区， communication 缓冲区， graph capture， and 框架 开销 into available 内存

`compressed-tensors` describes and 存储 quantized 权重。 It does not provide a kernel for every 框架， model， or accelerator。 vLLM can support compressed-tensors for particular combinations， but the exact vLLM version， model， 硬件， and kernel 路径 必须 be tested。

## 可移植性和证据边界

Generated artifacts can be copied between platforms， but each 目标 platform needs independent 加载， 精度， 内存， and 性能 验证。 `validate` proves structural and 元数据 consistency 仅。 It does not prove 推理 加载， 精度， 内存 capacity， 吞吐量， production readiness， or kernel availability。 CUDA generation success and CPU 回退 do not establish deployment support on NVIDIA， PPU， DCU， or another accelerator。
