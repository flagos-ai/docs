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

为了向后兼容，以旧版 `--input` 或其他非命令选项开头的命令行被视为 `convert`。推荐使用显式的 `convert` 形式。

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
| `--dry-run` | 标志 | false | 构建并打印计划而不写入输出 |

至少需要一个选择源。内置选择器和名称模式取并集，然后应用排除。参见[选择器参考](selectors.md)。

按选择器模式是一种替代选择形式。它使用如下子句：

```text
--select moe=int4 activation-bits=16 strategy=group group-size=32
--select attention=int8 activation-bits=8 strategy=channel scale-dtype=fp32
```

每个子句以 `SELECTOR=WEIGHT_FORMAT` 开头，其中权重格式为 `int4` 或 `int8`。选择器局部选项复用不带 `--` 的 CLI 名称：`activation-bits`、`strategy`、`group-size`、`scale-dtype` 和 `chunk-size`。必须指定局部 `activation-bits` 和 `strategy`。内置规则和名称规则按顺序评估，最后匹配的规则生效；全局排除项在之后应用。不要将选择器局部子句与旧版同质选择形式混用。

GPTQ、AWQ 和 AutoRound 接受选择器局部分组式 W4A16/W8A16 子句，并导出带有校准溯源的 GPTQ 兼容张量。混合校准示例请参见[按选择器量化](../how-to/per-selector-quantization.md#calibrate-mixed-int4-and-int8-weights)。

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

`--activation-bits 8` 需要 `--bits 8 --strategy channel`。通道策略目前仅支持 INT8，且必须省略 `--group-size`。W8A16 通道适用于普通 Linear、注意力和共享专家权重，但路由专家权重需要 W8A16 分组或完整 W8A8 策略。GPTQ、AWQ 和 AutoRound 目前支持仅权重 A16 并需要分组策略。原生 AutoAWQ GEMM 目前仅支持 4-bit 权重且需要零点。

### 校准选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--calibration-data` | 路径 or 数据集 name | 无 | 本地 文本， JSON， JSONL， or Hugging Face 数据集 |
| `--calibration-samples` | 正整数 | `128` | 最大校准样本数 |
| `--calibration-seq-length` | 正整数 | `512` | 校准序列长度 |
| `--calibration-seed` | 整数 | `42` | 采样种子 |
| `--calibration-split` | 字符串 | `train` | 数据集划分 |
| `--calibration-text-column` | 字符串 | `text` | 文本字段或数据集列 |
| `--calibration-unobserved-policy` | `error` or `rtn` | `error` | 在未覆盖的路由专家上失败，或显式记录 RTN 回退权重 |
| `--trust-remote-code` / `--no-trust-remote-code` | 标志 | false | 需要时允许远程 Transformers 模型或分词器代码；此设置不会传递给数据集加载 |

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

AWQ 需要分组策略和 A16 激活。传统 GEMM 导出需要 4-bit 权重和零点。选择器局部 GPTQ 兼容导出支持 W4/W8；W8 是对称的。当目标加载器也要求对称 W4 时设置 `--no-awq-zero-point`。请在该运行时中检查对逐模块覆盖的支持。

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

AutoRound 在保留 `autoround` 算法溯源的同时使用 GPTQ 张量 ABI。可选的 `official-autoround` 额外依赖提供官方包集成。导入官方 AutoRound JSON 配置时，桥接层识别 `scheme`、`bits`、`group_size`、`iters`、`nsamples`、`seqlen`，以及 `enable_quantized_input` 和官方历史拼写 `enable_quanted_input`。显式 CLI 和配方值优先于导入值。

### 后端选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `--backend` | 字符串 | `cpu` | 本地 PyTorch 环境公开的后端名称 |
| `--device` | 字符串 | 后端默认值 | 设备标识符 |

内置示例为 `cpu`、`cuda`、`npu`、`mlu` 和 `musa`。其他已注册的 PyTorch 设备扩展可以使用其实际后端名称。不可用的加速器会在非校准执行路径中触发 CPU 回退。请将回退视为功能性证据，而非目标设备性能证据。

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

`inspect` 报告识别到的源格式、张量组、形状和选择信息。在归档审计或调查不熟悉的模型时，请使用其 JSON 输出。

## `validate`

```bash
flagos-compressor validate --input /data/output
flagos-compressor validate --input /data/output --json > validate-result.json
```

`validate` 检查产物结构和元数据。它不能证明推理加载、精度、内存、吞吐量或生产就绪性。参见[输出验证](../how-to/validate-outputs.md)。
