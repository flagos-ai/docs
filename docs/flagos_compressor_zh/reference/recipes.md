# 配方参考

配方是用于可重复量化设置的 YAML 文件。它们将方法、位宽、策略、选择器、校准输入和输出行为集中在一起，便于审查和重新运行。

版本 1 配方还支持逐选择器 MSE 策略。当同一检查点的不同部分需要不同权重格式或激活策略时，请使用逐选择器条目。

## 配方版本

`version: 1` 是原始的仅检查点 MSE 模式。`version: 2` 是扩展模式，用于校准方法、嵌套校准设置、方法特定映射和输出格式设置。如果省略 `version`，加载器使用版本 1。版本 1 拒绝仅版本 2 的键，如 `format`、`calibration`、`gptq`、`awq` 和 `autoround`。

对于仅检查点 MSE 配方使用版本 1。对于 GPTQ、AWQ、AutoRound、嵌套校准或显式输出 ABI 设置使用版本 2。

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
| `format` | 字符串 | 推断值 | `compressed-tensors`、`gptq` 或 `awq`，省略时根据方法推断 |
| `group_size` | 整数 | 方法 and 位 dependent | 必需 for 分组 量化 and omitted for channel 策略 |
| `n_candidates` | 正整数 | `200` | MSE 候选数量 |
| `chunk_size` | 正整数 | `4096` for INT4, `1024` for INT8 | 处理分块大小 |
| `select` | list | 无 | 要包含的内置选择器或精确名称映射 |
| `exclude` | list | 无 | 要排除的内置选择器或精确名称映射 |
| `unselected.strategy` | 字符串 | `convert` | Handling for 源-quantized 权重 outside the 选中的 set |
| `unselected.format` | 字符串 | `bf16` | 与 `unselected.strategy: convert` 一起使用的格式 |

策略层推导的组大小为：MSE INT4 为 `32`，MSE INT8 为 `128`，使用分组策略时 GPTQ、AWQ 或 AutoRound 为 `128`。它推导的块大小为：INT4 为 `4096`，INT8 为 `1024`。W8A8 需要 `bits: 8`、`activation_bits: 8` 和 `strategy: channel`，不设 `group_size`。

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

不要使用正则表达式拆分融合推理单元。融合注意力对或融合专家组必须作为完整单元选中。路由专家组必须包含每个选中的专家及其完整的 gate、up 和 down 投影集。

## 逐选择器字段

按选择器条目使用恰好一个 `target` 内置选择器或 `name` 正则表达式，加上显式的 `weight_format`、`activation_bits` 和 `strategy`：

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

按选择器条目可以使用 `group_size`、`chunk_size` 和 W8A8 `scale_dtype`。支持的 `weight_format` 值为 `int4` 和 `int8`。规则按顺序评估，最后匹配的规则生效。CLI 规则遵循配方规则，CLI `--select-name` 规则遵循 CLI `--select` 规则。全局排除项在局部规则之后应用。

按选择器模式支持 MSE W4A16、W8A16 和 W8A8。不要在同一策略中将按选择器条目与顶层全局 `bits`、`activation_bits`、`scale_dtype`、`strategy`、`group_size` 或 `chunk_size` 设置组合使用。旧版同质配方形式仍然可用。

## 校准映射

版本 2 将这些字段嵌套在 `calibration` 下：

| 字段 | 描述 |
|-------|-------------|
| `calibration.data` | 本地 `.txt`、`.text`、JSON 或 JSONL 路径，或 Hugging Face 数据集名称 |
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

`official_config` 以较低优先级导入官方 AutoRound JSON 配置。桥接层识别 `scheme`、`bits`、`group_size`、`iters`、`nsamples`、`seqlen`，以及 `enable_quantized_input` 和历史拼写 `enable_quanted_input`。显式 CLI 值覆盖配方值。配方值覆盖导入值。内置策略默认值填充其余字段。输出保留 AutoRound 算法溯源，即使其张量 ABI 是 GPTQ 兼容的，并标识 `flagos-compressor` 为提供者。现成的配方在 `examples/recipes/` 下提供。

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

策略解析器接受 `preserve` 作为策略形式，但规划器拒绝它，因为保留源低精度格式需要兼容的运行时配置和推理内核。因此在当前实现中 `preserve` 不是可执行的输出策略。`convert` 需要 `format: bf16`。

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
