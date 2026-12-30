# 格式参考

使用此页面识别检查点布局、量化方案、张量存储和形状约束。[兼容性参考](compatibility.md) 补充了模型系列和运行时要求。

## 输入格式

| 格式 | 处理 | 备注 |
|--------|------------|-------|
| BF16 / FP16 / FP32 | 直接 选择 and 量化 | 标准 浮点数 检查点 权重 |
| MXFP4 E2M1 + E8M0 | 转换为 BF16 或通过识别的布局量化 | 缩放组使用受支持的 MXFP4 布局 |
| 块 FP8 + E8M0 | 转换为 BF16 或通过识别的布局量化 | 仅 strict 128 × 128 块 layout is 已识别的 |
| 未知低精度布局 | 拒绝 | 转换器不会猜测 ABI |
| Existing compressed-tensors 产物 | 不推荐用于再次量化 | 从原始源检查点开始 |

加载器接受单个 `model.safetensors` 文件或带有 `model.safetensors.index.json` 及其引用分片的带索引分片检查点。PyTorch `.bin` 检查点不是可接受的输入格式。文档中的验证工作流主要涵盖带索引分片检查点；单文件输入已实现，但仍应在目标代码和运行时环境中进行检查。

A 源 目录 normally 包含：

```text
model-directory/
├── config.json
├── model.safetensors.index.json
├── model-00001-of-000xx.safetensors
└── ...
```

对于单文件检查点，使用 `model.safetensors` 而不是索引和分片集。保持输入和输出目录分离。对于正式运行，使用新的空输出目录，以避免过期的分片、索引、清单或配置文件与新结果混合。

### MXFP4 识别

MXFP4 权重必须是二维字节大小的张量，具有匹配的缩放行数。布局必须满足：

```text
weight_cols * 2 = scale_cols * 32
```

The 逻辑 输入 dimension is twice the 打包 byte-列 数量。 A byte tensor with a 缩放 tensor that does not 满足 these relationships is not 接受的 as MXFP4 merely because its 数据类型 looks plausible。

### Block FP8 识别

对于具有 `rows` 和 `cols` 的二维权重，E8M0 缩放张量必须恰好包含：

```text
ceil(rows / 128) * ceil(cols / 128)
```

This 数量 includes 填充 tiles。 数据类型 alone is not sufficient to classify a tensor as 块 FP8。

## 输出方案

| 方案 | 权重 | 激活值 | 策略 | 默认分组大小 |
|--------|---------|-------------|----------|--------------------|
| BF16 | BF16 | BF16 | None | Not applicable |
| W4A16 | INT4 | 16-位 | 分组 | 32 for MSE |
| W8A16 分组 | INT8 | 16-位 | 分组 | MSE 和校准方法使用 128 |
| W8A16 通道 | INT8 | 16-位 | 输出 channel | 普通 Linear、注意力和共享专家权重 |
| W8A8 | INT8 | 动态 per-token INT8 | 输出 channel | Not applicable |

量化仅减少与权重相关的存储。KV 缓存、运行时工作区、通信缓冲区、图捕获和框架开销不会随权重位宽成比例缩小。

## compressed-tensors 存储

MSE W4A16 和 W8A16 使用 `compressed-tensors` `pack-quantized` 方案。打包权重使用 `torch.int32` 存储。逻辑权重形状单独记录为 `int64[2]` `<weight>_shape` 张量。

对于 INT4，有符号值通过加 `8` 编码为无符号半字节码。每个 `int32` 字从低到高存储连续的输入值。打包输入维度为：

```text
ceil(in_features * bits / 32)
```

The INT4 打包-输入 约束 also 需要 `in_features` to be divisible by `8`。

W8A16 使用 `int32` uint8b128 packing。 Each 字 包含 four byte codes。 The 物理 打包 存储 may contain more columns than the 逻辑 输入 dimension when 填充 is 必需。 填充 使用 zero 代码 `128`。 The `<weight>_shape` tensor preserves the 逻辑 two-dimensional 形状 so the 运行时 can distinguish 物理 存储 from 逻辑 维度。 MSE W8A16 scales are stored as BF16。

For 分组 量化， the 缩放 形状 is：

```text
[out_features, ceil(in_features / group_size)]
```

For channel 量化， the 缩放 形状 is：

```text
[out_features, 1]
```

MSE W8A8 使用 the `compressed-tensors` `int-quantized` scheme。 The 权重 tensor keeps its 逻辑 name and 使用 raw 有符号 `torch.int8` 存储。 Its 缩放 is per 输出 channel with 形状 `[out_features， 1]` and 使用 the 选中的 FP32 or BF16 缩放 数据类型。 The 激活 配置 is 动态， 对称， per-token INT8。

The compressed-tensors 配置 in `config.json` identifies the scheme。 A generated compressed-tensors 产物 also 包含 the 量化 manifest and execution report 描述 in [output files](output-files.md)。 Per-选择器 mixed W4A16/W8A8 输出 使用 the `mixed-precision` top-level format with `pack-quantized` and `int-quantized` 组。

## 原生 GPTQ 存储

原生 GPTQ 使用 the following tensor ABI：

| 张量 | 形状或数据类型 |
|--------|---------------|
| `qweight` | `[in_features / pack_factor, out_features]` |
| `qzeros` | `[groups, out_features / pack_factor]` |
| `scales` | `[groups, out_features]` |
| `g_idx` | `int32[in_features]` |

The pack 因子 is：

```text
pack_factor = 32 // bits
```

输入和输出维度必须满足相应的打包因子可整除性约束。AutoGPTQ 零代码使用：

```text
(zero_point - 1) mod 2**bits
```

原生 GPTQ 和 AutoRound 移除原始的 `.weight` 张量并导出生理张量。AutoRound 使用此 GPTQ ABI 并在元数据中保留 `algorithm: autoround` 溯源。它不定义单独的 AutoRound 存储 ABI。

选择器局部 AWQ 也对 W4/W8 混合使用此 GPTQ 兼容 ABI，在 `flagos_module_quantization` 中带有 `algorithm: awq` 溯源和逐模块的 `bits`、`group_size` 和 `sym` 设置。校准仍使用 AWQ 的缩放和裁剪搜索。AWQ W8 是对称的；当目标运行时也要求对称 W4 时使用 `--no-awq-zero-point`。

## 原生 AWQ GEMM 存储

原生 AWQ GEMM 使用：

| 张量 | 形状或数据类型 |
|--------|---------------|
| `qweight` | `[in_features, out_features / 8]` |
| `qzeros` | `[groups, out_features / 8]` |
| `scales` | `[groups, out_features]`, normally float16 |

The 选中的 layer's `in_features` 必须 be divisible by the 分组 大小， and `out_features` 必须 be divisible by `8`。 AWQ GEMM nibble 顺序 is：

```text
0, 2, 4, 6, 1, 3, 5, 7
```

这不是简单的连续半字节顺序。AWQ GEMM 导出使用 `quant_config.json`。GPTQ 兼容导出（包括混合 AWQ 和 AutoRound）使用 `quantize_config.json`。

## 融合专家命名

融合专家组可以扩展为面向加载器的逐专家名称，例如：

```text
experts.<id>.<projection>.weight
experts.<id>.<projection>.weight_scale
```

不要仅从名称推断融合布局。请使用布局识别、形状推断和试运行输出。融合的 `gate_up_proj` 必须沿模型定义的输出维度拆分，且完整的 gate、up 和 down 组必须作为一个推理单元保持选中。

## 约束

### INT4 打包

- `in_features` 必须 be divisible by `8` for 打包 INT4 存储。
- 分组 量化 also 需要 every 选中的 layer's `in_features` to be divisible by `group_size`。

### 策略约束

- Channel 策略 必须 omit `group_size`。
- Channel 策略 is 当前 valid for INT8 policies 仅。
- W8A16 通道量化支持普通 Linear、注意力和共享专家权重，但不能用于路由专家。
- 路由专家可以对 W4A16 或 W8A16 使用分组策略。
- 当使用完整 W8A8 参数组合时，允许 W8A8 通道路由 MoE 量化。

### W8A8 固定参数

W8A8 需要 exactly：

```bash
--bits 8 --activation-bits 8 --strategy channel
```

不要传递 `--group-size`。W8A8 权重是原始有符号 INT8，激活是动态、对称、逐 token INT8。

```{warning}
结构有效的存储格式不能保证运行时内核的存在。请独立检查目标加载器和硬件。
```
