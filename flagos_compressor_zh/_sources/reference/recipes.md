# 配方参考

配方是用于可重复量化设置的 YAML 文件。它们将方法、位宽、策略、选择器、校准输入和输出行为集中在一起，便于审查和重新运行。

版本 1 配方还支持逐选择器 MSE 策略。当同一检查点的不同部分需要不同权重格式或激活策略时，请使用逐选择器条目。

## 配方版本

`version： 1` is the 原始 检查点-仅 MSE schema。 `version： 2` is the extended schema for calibrated methods， nested 校准 settings， 方法-specific mappings， and 输出-format settings。 If `version` is omitted， the loader 使用 version 1。 Version 1 rejects version-2-仅 keys such as `format`， `calibration`， `gptq`， `awq`， and `autoround`。

Use version 1 for 检查点-仅 MSE recipes。 Use version 2 for GPTQ， AWQ， AutoRound， nested 校准， or 显式 输出 ABI settings。

```yaml
version: 2
bits: 4
activation_bits: 16
scale_dtype: fp32
strategy: group
method: gptq
format: gptq
group_size: 128
n_candidates: 200
chunk_size: 4096
calibration:
  data: /data/calibration/prompts.jsonl
  samples: 128
  sequence_length: 512
  seed: 42
  split: train
  text_column: text
  trust_remote_code: false
gptq:
  block_size: 128
  damp_percent: 0.01
  desc_act: true
  static_groups: false
  true_sequential: true
  symmetric: true
select:
  - linear
exclude:
  - moe.shared
unselected:
  strategy: convert
  format: bf16
```

## 通用字段

| 字段 | 类型 | 默认值 | 描述 |
|-------|------|---------|-------------|
| `version` | 整数 | 必需 by schema | 配方 schema version |
| `bits` | 整数 | `4` | 权重位宽， either `4` or `8` |
| `activation_bits` | 整数 | `16` | 激活 位 宽度， either `8` or `16` |
| `scale_dtype` | 字符串 | `fp32` | W8A8 缩放数据类型， `fp32` or `bf16` |
| `strategy` | 字符串 | `group` | `group` or `channel` |
| `method` | 字符串 | `mse` | `mse`, `gptq`, `awq`, or `autoround` |
| `format` | 字符串 | 推断值 | `compressed-tensors`， `gptq`， or `awq`， inferred from 方法 when omitted |
| `group_size` | 整数 | 方法 and 位 dependent | 必需 for 分组 量化 and omitted for channel 策略 |
| `n_candidates` | 正整数 | `200` | MSE 候选数量 |
| `chunk_size` | 正整数 | `4096` for INT4, `1024` for INT8 | 处理分块大小 |
| `select` | list | 无 | Built-in selectors or exact name mappings to 包含 |
| `exclude` | list | 无 | Built-in selectors or exact name mappings to 排除 |
| `unselected.strategy` | 字符串 | `convert` | Handling for 源-quantized 权重 outside the 选中的 set |
| `unselected.format` | 字符串 | `bf16` | 与 `unselected.strategy: convert` 一起使用的格式 |

The 策略 layer derives 分组 大小 as `32` for MSE INT4， `128` for MSE INT8， and `128` for GPTQ， AWQ， or AutoRound when 分组 策略 is used。 It derives chunk 大小 as `4096` for INT4 and `1024` for INT8。 W8A8 需要 `bits： 8`， `activation_bits： 8`， and `strategy： channel`， with no `group_size`。

The 方法 and format 必须 agree：

| 方法 | 所需格式 |
|--------|-----------------|
| `mse` | `compressed-tensors` |
| `gptq` | `gptq` |
| `awq` | `awq` |
| `autoround` | `gptq` |

## 选择器字段

配方 selectors accept either a built-in 选择器 string or an exact mapping with one `name` key：

```yaml
select:
  - linear
  - name: .*\.self_attn\.o_proj\.weight$
exclude:
  - name: .*\.self_attn\.indexer\..*\.weight$
```

The mapping 形式 is the 配方 equivalent of the CLI `--select-name` and `--exclude-name` 选项。 The CLI `--select` and `--exclude` 选项 accept 仅 built-in 选择器 名称。 配方 and CLI selectors are merged as a 并集 before 排除项 are 应用。 正则表达式 patterns match 检查点 权重 名称。

Do not use a 正则表达式 to 划分 a fused 推理 unit。 A fused 注意力 pair or fused expert bank 必须 be 选中的 as a 完整 unit。 A routed expert bank 必须 包含 every 选中的 expert and its 完整 gate， up， and down projection set。

## 逐选择器字段

Per-选择器 entries use exactly one `target` built-in 选择器 or `name` 正则表达式， plus an 显式 `weight_format`， `activation_bits`， and `strategy`：

```yaml
version: 1
select:
  - target: moe
    weight_format: int4
    activation_bits: 16
    strategy: group
    group_size: 32
  - target: attention
    weight_format: int8
    activation_bits: 8
    strategy: channel
    scale_dtype: fp32
  - name: '^model\.layers\.0\.'
    weight_format: int8
    activation_bits: 16
    strategy: group
    group_size: 64
```

Per-选择器 entries may use `group_size`， `chunk_size`， and W8A8 `scale_dtype`。 The supported `weight_format` 值 are `int4` and `int8`。 Rules are evaluated in 顺序 and the last 匹配的 rule wins。 CLI rules follow 配方 rules， and CLI `--select-name` rules follow CLI `--select` rules。 Global 排除项 are 应用 after 本地 rules。

Per-选择器 mode 支持 MSE W4A16， W8A16， and W8A8。 Do not combine per-选择器 entries with the top-level global `bits`， `activation_bits`， `scale_dtype`， `strategy`， `group_size`， or `chunk_size` settings for the same 策略。 The 旧版 homogeneous 配方 形式 remains available。

## 校准映射

版本 2 将这些字段嵌套在 `calibration` 下：

| 字段 | 描述 |
|-------|-------------|
| `calibration.data` | 本地 `.txt`， `.text`， JSON， or JSONL 路径， or a Hugging Face 数据集 name |
| `calibration.samples` | 最大 number of valid 样本， 默认 `128` |
| `calibration.sequence_length` | 序列 长度， 默认 `512` |
| `calibration.seed` | 采样种子， 默认 `42` |
| `calibration.split` | 数据集划分， 默认 `train` |
| `calibration.text_column` | 文本字段或数据集列， 默认 `text` |
| `calibration.trust_remote_code` | Whether 远程 代码 may be loaded for Transformers model and tokenizer 加载， 默认 `false` |

The corresponding CLI 选项 are `--calibration-data`， `--calibration-samples`， `--calibration-seq-length`， `--calibration-seed`， `--calibration-split`， `--calibration-text-column`， and `--trust-remote-code`。 See [calibration](../how-to/calibrate-models.md) for 接受的 file 形状 and routing coverage requirements。

## 方法映射

版本 2 可以包含以下映射：

```yaml
gptq:
  block_size: 128
  damp_percent: 0.01
  desc_act: true
  static_groups: false
  true_sequential: true
  symmetric: true
awq:
  version: gemm
  zero_point: true
  duo_scaling: true
  apply_clip: true
  n_grid: 20
  max_chunk_memory: 1073741824
autoround:
  iters: 200
  lr: null
  minmax_lr: null
  batch_size: 8
  gradient_accumulate_steps: 1
  momentum: 0.0
  enable_minmax_tuning: true
  enable_quantized_input: true
  official_config: /data/autoround/config.json
```

`official_config` imports an 官方 AutoRound JSON 配置 at lower priority。 The bridge 识别 `scheme`， `bits`， `group_size`， `iters`， `nsamples`， `seqlen`， and both `enable_quantized_input` and the historical `enable_quanted_input` spelling。 显式 CLI 值 override 配方 值。 配方 值 override imported 值。 Built-in 策略 defaults fill remaining fields。 The 输出 retains AutoRound 算法 来源 even though its tensor ABI is GPTQ-兼容 and identifies `flagos-compressor` as the provider。 Ready-made recipes are available under `examples/recipes/`。

## 未选中权重

The 当前 executable unselected-权重 策略 is：

```yaml
unselected:
  strategy: convert
  format: bf16
```

This 策略 converts unselected 源 MXFP4 or 块 FP8 权重 to BF16。 Unselected 普通 floating-point 权重 remain unchanged。

Do not use this as a current 工作流：

```yaml
unselected:
  strategy: preserve
```

The 策略 parser accepts `preserve` as a 策略 形状， but the planner rejects it because preserving a 源 low-precision format 需要 a 兼容 运行时 配置 and 推理 kernel。 `preserve` is therefore not an executable 输出 策略 in the current implementation。 `convert` 需要 `format： bf16`。

## MSE 配方

### W4A16 linear 配方

```yaml
version: 1
bits: 4
activation_bits: 16
strategy: group
method: mse
group_size: 32
n_candidates: 200
chunk_size: 4096
select:
  - linear
unselected:
  strategy: convert
  format: bf16
```

### W8A16 routed-expert and 注意力 配方

```yaml
version: 1
bits: 8
activation_bits: 16
strategy: group
method: mse
group_size: 128
n_candidates: 200
chunk_size: 1024
select:
  - moe.routed
  - attention
unselected:
  strategy: convert
  format: bf16
```

### W8A8 linear 配方

Do not 包含 `group_size` for this channel 策略 配方。

```yaml
version: 1
bits: 8
activation_bits: 8
strategy: channel
method: mse
n_candidates: 200
chunk_size: 1024
select:
  - linear
unselected:
  strategy: convert
  format: bf16
```

## 优先级和选择

When a 配方 is used with CLI 选项：

1. 显式 CLI scalar 值 override 配方 scalar 值。
1. 配方 scalar 值 override imported 官方 AutoRound 配置 值。
1. Remaining fields use 策略 defaults。
1. CLI and 配方 selectors are merged as a 并集。
1. Built-in and name 排除项 subtract from the 选中的 set。

Use [dry-run](../how-to/quantize-weights.md) to inspect the resolved 策略 and 选中的 tensor counts before writing 输出。

## 可复现性

Archive the 配方， 完整 command line， 源 model revision， FlagOS-Compressor version or commit， 后端 and 设备， inspection JSON， dry-运行 输出， and 验证 JSON together。
