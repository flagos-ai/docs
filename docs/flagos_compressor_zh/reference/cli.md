# CLI 参考

使用此页面查阅命令、选项名称、默认值和适用规则。在已安装的检出中运行 `flagos-compressor <command> --help`，查看解析器的实时帮助文本。

## 命令

| 命令 | 用途 |
|---------|---------|
| `convert` | 将已识别的 FP4 或 FP8 检查点权重转换为 BF16 |
| `quantize` | 将选中的权重量化为 INT4 或 INT8 |
| `inspect` | 检查检查点格式和可选择的权重组 |
| `validate` | 验证生成的转换或量化产物 |

所有路径都是本地模型目录。请保持输入和输出目录分离。每次生成运行都使用新的空输出目录。

## `convert`

```bash
flagos-compressor convert [OPTIONS]
```

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--input` | 路径 | 必需 | 源检查点目录 |
| `--output` | 路径 | 必需 | 目标目录 |
| `--to` | `bf16` | `bf16` | 输出数据类型。BF16 是当前唯一接受的值 |
| `--dry-run` | 标志 | false | 打印转换计划但不写入权重 |
| `--backend` | 字符串 | `cpu` | PyTorch 后端，例如 `cpu`、`cuda`、`npu`、`mlu` 或 `musa` |
| `--device` | 字符串 | 后端默认值 | 可选的设备标识符，例如 `cuda:0` |

示例：

```bash
flagos-compressor convert \
  --input /data/source-low-precision \
  --output /data/output-bf16 \
  --to bf16 \
  --backend cuda \
  --device cuda:0
```

For backward compatibility， a command line beginning with 旧版 `--input` or another non-command option is treated as `convert`。 The 显式 `convert` 形式 is 优先。

## `quantize`

```bash
flagos-compressor quantize [OPTIONS]
```

### 输入、输出和选择选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--input` | 路径 | 必需 | 源检查点目录 |
| `--output` | 路径 | 必需 | 目标目录 |
| `--recipe` | 路径 | 无 | YAML 配方 |
| `--select` | repeatable 选择器 | 无 | 包含 a built-in 选择器 |
| `--exclude` | repeatable 选择器 | 无 | 排除 a built-in 选择器 from the 选中的 set |
| `--select-name` | repeatable 正则表达式 | 无 | 包含 权重 whose 检查点 名称 match |
| `--exclude-name` | repeatable 正则表达式 | 无 | 排除 匹配的 检查点 权重 名称 |
| `--dry-run` | 标志 | false | Build and print the 计划 without writing 输出 |

至少需要一个选择来源。内置选择器和名称模式会合并为并集，然后应用排除项。请参阅[选择器参考](selectors.md)。

Per-选择器 mode is an 替代 选择 形式。 It 使用 子句 such as：

```text
--select moe=int4 activation-bits=16 strategy=group group-size=32
--select attention=int8 activation-bits=8 strategy=channel scale-dtype=fp32
```

Each clause starts with `SELECTOR=WEIGHT_FORMAT`， where the 权重 format is `int4` or `int8`。 选择器-本地 选项 reuse CLI 名称 without `--`： `activation-bits`， `strategy`， `group-size`， `scale-dtype`， and `chunk-size`。 本地 `activation-bits` and `strategy` are 必需。 Built-in and name rules are ordered， with the last 匹配的 rule winning； global 排除项 are 应用 afterward。 Do not mix 选择器-本地 子句 with the 旧版 homogeneous 选择 形式。

GPTQ, AWQ, and AutoRound accept selector-local groupwise W4A16/W8A16
clauses and export GPTQ-compatible tensors with calibration provenance.
See [per-selector quantization](../how-to/per-selector-quantization.md#calibrate-mixed-int4-and-int8-weights)
for mixed calibration examples.

### 量化选项

| 选项 | 类型 | 策略解析后的默认值 | 描述 |
|--------|------|-------------------------------|-------------|
| `--bits` | `4` or `8` | `4` | 权重位宽 |
| `--activation-bits` | `8` or `16` | `16` | 激活位宽。`8` 是动态 W8A8 路径 |
| `--strategy` | `group` or `channel` | `group` | 分组量化或输出通道量化 |
| `--group-size` | 正整数 | MSE INT4 使用 `32`，MSE INT8 和校准方法使用 `128` | 分组大小。通道策略应省略此项 |
| `--method` | `mse`, `gptq`, `awq`, `autoround` | `mse` | 量化算法 |
| `--format` | `compressed-tensors`, `gptq`, `awq` | 根据方法推断 | 输出检查点 ABI |
| `--scale-dtype` | `fp32` or `bf16` | `fp32` | W8A8 缩放数据类型 |
| `--n-candidates` | 正整数 | `200` | MSE 候选数量 |
| `--chunk-size` | 正整数 | `4096` for INT4, `1024` for INT8 | 处理分块大小 |

方法决定默认格式，并限制兼容格式：

| 方法 | 格式 |
|--------|--------|
| `mse` | `compressed-tensors` |
| `gptq` | `gptq` |
| `awq` | `awq` |
| `autoround` | `gptq` |

`--activation-bits 8` 需要配合 `--bits 8 --strategy channel` 使用。Channel 策略当前仅支持 INT8，且必须省略 `--group-size`。W8A16 通道策略适用于普通 Linear、注意力和共享专家权重，但路由专家权重需要 W8A16 分组策略或完整 W8A8 策略。GPTQ、AWQ 和 AutoRound 当前仅支持权重-only A16，且需要分组策略。原生 AutoAWQ GEMM 当前仅支持 4 位权重，且需要 zero points。

### 校准选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--calibration-data` | 路径 or 数据集 name | 无 | 本地 文本， JSON， JSONL， or Hugging Face 数据集 |
| `--calibration-samples` | 正整数 | `128` | 最大校准样本数 |
| `--calibration-seq-length` | 正整数 | `512` | 校准序列长度 |
| `--calibration-seed` | 整数 | `42` | 采样种子 |
| `--calibration-split` | 字符串 | `train` | 数据集划分 |
| `--calibration-text-column` | 字符串 | `text` | 文本字段或数据集列 |
| `--calibration-unobserved-policy` | `error` or `rtn` | `error` | Fail on uncovered routed experts, or explicitly record RTN fallback weights |
| `--trust-remote-code` / `--no-trust-remote-code` | 标志 | false | 允许 远程 Transformers model or tokenizer 代码 when 必需； this is not passed to 数据集 加载 |

The `datasets` 可选 依赖项 is 需要 for Hugging Face 数据集 名称。 本地 files do not require it。 See [calibrate models](../how-to/calibrate-models.md)。

### GPTQ 选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--gptq-block-size` | 正整数 | `128` | GPTQ 块 大小 |
| `--damp-percent` | 0 到 1 之间的浮点数 | `0.01` | Hessian 阻尼百分比 |
| `--desc-act` / `--no-desc-act` | 标志 | true | 激活排序 |
| `--static-groups` / `--no-static-groups` | 标志 | false | 使用静态分组 |
| `--true-sequential` / `--no-true-sequential` | 标志 | true | 按顺序量化投影组 |
| `--symmetric` / `--no-symmetric` | 标志 | true | 使用对称权重 |

### AWQ 选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--awq-version` | `gemm` | `gemm` | 原生 AutoAWQ 检查点变体 |
| `--awq-zero-point` / `--no-awq-zero-point` | 标志 | true | 使用零点。原生 GEMM 要求为 true |
| `--awq-duo-scaling` / `--no-awq-duo-scaling` | 标志 | true | 启用双重缩放 |
| `--awq-apply-clip` / `--no-awq-apply-clip` | 标志 | true | 启用输出 MSE 裁剪 |
| `--awq-n-grid` | 正整数 | `20` | 缩放搜索网格大小 |
| `--awq-max-chunk-memory` | 正整数 | `1073741824` | AWQ 分块最大内存（字节） |

AWQ requires group strategy and A16 activations. Legacy GEMM exports require
4-bit weights and zero points. Selector-local GPTQ-compatible exports support
W4/W8; W8 is symmetric. Set `--no-awq-zero-point` when the target loader also
requires symmetric W4. Check support for per-module overrides in that runtime.

### AutoRound 选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--autoround-iters` | 正整数 | `200` | 优化迭代次数 |
| `--autoround-config` | 路径 | 无 | 要导入的官方 AutoRound JSON 配置 |
| `--autoround-lr` | 正浮点数 | 方法默认值 | 舍入学习率 |
| `--autoround-minmax-lr` | 正浮点数 | 方法默认值 | 最小值/最大值调优学习率 |
| `--autoround-batch-size` | 正整数 | `8` | 优化批大小 |
| `--autoround-gradient-accumulate-steps` | 正整数 | `1` | 梯度累积步数 |
| `--autoround-momentum` | 非负浮点数 | `0.0` | 优化器动量 |
| `--autoround-minmax-tuning` / `--no-autoround-minmax-tuning` | 标志 | true | 启用最小值/最大值调优 |
| `--autoround-quantized-input` / `--no-autoround-quantized-input` | 标志 | true | 启用量化输入级联 |

AutoRound 使用 the GPTQ tensor ABI while retaining `autoround` 算法 来源。 The 可选 `official-autoround` extra provides the 官方 包 集成。 When importing an 官方 AutoRound JSON 配置， the bridge 识别 `scheme`， `bits`， `group_size`， `iters`， `nsamples`， `seqlen`， and both `enable_quantized_input` and the 官方 historical spelling `enable_quanted_input`。 显式 CLI and 配方 值 take precedence over imported 值。

### 后端选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--backend` | 字符串 | `cpu` | 本地 PyTorch 环境公开的后端名称 |
| `--device` | 字符串 | 后端默认值 | 设备标识符 |

The built-in 示例 are `cpu`， `cuda`， `npu`， `mlu`， and `musa`。 Other 注册的 PyTorch 设备 扩展 may be used with their actual 后端 name。 An unavailable accelerator can trigger CPU 回退 in the non-calibrated execution 路径。 Treat 回退 as 功能 证据， not 目标-设备 性能 证据。

### 量化示例

```bash
flagos-compressor quantize \
  --input /data/model \
  --output /data/output \
  --select linear \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --device cuda:0 \
  --dry-run
```

```bash
flagos-compressor quantize \
  --input /data/model \
  --output /data/output \
  --select linear \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --scale-dtype bf16 \
  --backend cuda
```

## `inspect`

```bash
flagos-compressor inspect --input /data/model
flagos-compressor inspect --input /data/model --json > inspect-result.json
```

`inspect` 报告 已识别的 源 格式， tensor 组， 形状， and 选择 信息。 Use its JSON 输出 when archiving an audit or investigating an unfamiliar model。

## `validate`

```bash
flagos-compressor validate --input /data/output
flagos-compressor validate --input /data/output --json > validate-result.json
```

`validate` checks 产物 结构 and 元数据。 It does not prove 推理 加载， 精度， 内存， 吞吐量， or production readiness。 See [output validation](../how-to/validate-outputs.md)。
