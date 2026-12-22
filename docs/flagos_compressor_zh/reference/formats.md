# 格式参考

使用此页面识别检查点布局、量化方案、张量存储和形状约束。[兼容性参考](compatibility.md) 补充了模型系列和运行时要求。

## 输入格式

| 格式 | 处理 | 备注 |
|--------|------------|-------|
| BF16 / FP16 / FP32 | 直接 选择 and 量化 | 标准 浮点数 检查点 权重 |
| MXFP4 E2M1 + E8M0 | Convert to BF16 or quantize through the 已识别的 layout | 缩放 组 use the supported MXFP4 layout |
| 块 FP8 + E8M0 | Convert to BF16 or quantize through the 已识别的 layout | 仅 strict 128 × 128 块 layout is 已识别的 |
| 未知低精度布局 | 拒绝 | 转换器不会猜测 ABI |
| Existing compressed-tensors 产物 | Not recommended for re-量化 | Start from the 原始 源 检查点 |

The loader accepts a single `model.safetensors` file or an 带索引的 分片的 检查点 with `model.safetensors.index.json` and its referenced 分片。 PyTorch `.bin` 检查点 are not an 接受的 输入 format。 The documented 验证 工作流 primarily covers 带索引的 分片的 检查点； single-file 输入 is implemented but should still be checked in the 目标 代码 and 运行时 环境。

A 源 目录 normally 包含：

```text
model-directory/
├── config.json
├── model.safetensors.index.json
├── model-00001-of-000xx.safetensors
└── ...
```

For a single-file 检查点， use `model.safetensors` instead of the index and shard set。 Keep 输入 and 输出 目录 单独。 For a 正式 运行， use a new 空 输出 目录 so stale 分片， indexes， manifests， or 配置 files cannot be mixed with the new 结果。

### MXFP4 识别

An MXFP4 权重 必须 be a two-dimensional byte-sized tensor with a 匹配的 缩放 行 数量。 The layout 必须 满足：

```text
weight_cols * 2 = scale_cols * 32
```

The 逻辑 输入 dimension is twice the 打包 byte-列 数量。 A byte tensor with a 缩放 tensor that does not 满足 these relationships is not 接受的 as MXFP4 merely because its 数据类型 looks plausible。

### Block FP8 识别

For a two-dimensional 权重 with `rows` and `cols`， the E8M0 缩放 tensor 必须 contain exactly：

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
| W8A16 通道 | INT8 | 16-位 | 输出 channel | 普通 Linear， 注意力， and shared-expert 权重 |
| W8A8 | INT8 | 动态 per-token INT8 | 输出 channel | Not applicable |

量化 reduces 权重-related 存储 仅。 KV cache， 运行时 工作区， communication 缓冲区， graph capture， and 框架 开销 do not shrink proportionally with 权重 位 宽度。

## compressed-tensors 存储

MSE W4A16 and W8A16 use the `compressed-tensors` `pack-quantized` scheme。 打包 权重 use `torch.int32` 存储。 The 逻辑 权重 形状 is 记录 separately as an `int64[2]` `<weight>_shape` tensor。

For INT4， 有符号 值 are 编码 as 无符号 nibble codes by adding `8`。 Each `int32` 字 存储 连续 输入 值 from low to high 顺序。 The 打包 输入 dimension is：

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

The 输入 and 输出 维度 必须 满足 the corresponding pack-因子 divisibility constraints。 AutoGPTQ zero codes use：

```text
(zero_point - 1) mod 2**bits
```

原生 GPTQ and AutoRound 移除 the 原始 `.weight` tensor and 导出 the 原生 tensors。 AutoRound 使用 this GPTQ ABI and retains `algorithm： autoround` 来源 in 元数据。 It does not define a 单独 AutoRound 存储 ABI。

Selector-local AWQ also uses this GPTQ-compatible ABI for W4/W8 mixtures,
with `algorithm: awq` provenance and per-module `bits`, `group_size`, and
`sym` settings in `flagos_module_quantization`. Calibration still uses AWQ's
scale and clipping searches. AWQ W8 is symmetric; use
`--no-awq-zero-point` when the target runtime also requires symmetric W4.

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

This is not simple consecutive nibble order. AWQ GEMM exports use `quant_config.json`. GPTQ-compatible exports, including mixed AWQ and AutoRound, use `quantize_config.json`.

## 融合专家命名

Fused expert banks may be expanded into loader-facing per-expert 名称 such as：

```text
experts.<id>.<projection>.weight
experts.<id>.<projection>.weight_scale
```

Do not infer a fused layout from 名称 alone。 Use layout recognition， 形状 推理， and dry-运行 输出。 A fused `gate_up_proj` 必须 be 划分 along the model-defined 输出 dimension， and the 完整 gate， up， and down bank 必须 remain 选中的 as one 推理 unit。

## 约束

### INT4 打包

- `in_features` 必须 be divisible by `8` for 打包 INT4 存储。
- 分组 量化 also 需要 every 选中的 layer's `in_features` to be divisible by `group_size`。

### 策略约束

- Channel 策略 必须 omit `group_size`。
- Channel 策略 is 当前 valid for INT8 policies 仅。
- W8A16 通道 量化 is supported for 普通 Linear， 注意力， and shared-expert 权重， but cannot be used for routed experts。
- Routed experts can use 分组 策略 for W4A16 or W8A16。
- W8A8 channel routed-MoE 量化 is allowed when the full W8A8 parameter combination is used。

### W8A8 固定参数

W8A8 需要 exactly：

```bash
--bits 8 --activation-bits 8 --strategy channel
```

Do not pass `--group-size`。 W8A8 权重 are raw 有符号 INT8 and activations are 动态， 对称， per-token INT8。

```{warning}
A structurally valid 存储 format does not guarantee a 运行时 kernel。 Check the 目标 loader and 硬件 独立。
```
