# 使用按选择器量化

按选择器模式为同一检查点的每个选定部分分配完整的权重和激活方案。例如，当 DSV4 注意力在同一次执行中应使用 W8A8，而 MoE 权重应使用 W4A16 时，这种模式非常有用。

## 运行混合量化命令

```bash
flagos-compressor quantize \
  --input /path/to/DSV4-Flash \
  --output /path/to/DSV4-Flash-per-selector \
  --select moe=int4 activation-bits=16 strategy=group group-size=32 \
  --select attention=int8 activation-bits=8 strategy=channel scale-dtype=fp32 \
  --backend cuda
```

每个选择器局部子句都以 `SELECTOR=WEIGHT_FORMAT` 开头。支持的权重格式为 `int4` 和 `int8`；`fp4` 和 `fp8` 是预留的扩展点。

选择器局部设置复用现有 CLI 选项名称，但不带前导 `--`：

- `activation-bits`
- `strategy`
- `group-size`
- `scale-dtype`
- `chunk-size`

每个局部子句都必须包含 `activation-bits` 和 `strategy`。如果省略 `group-size`，分组式 INT4 和 INT8 的默认组大小分别为 32 和 128。通道策略不接受 `group-size`。

## 选择选择器

选择器可以是内置组：

- `attention`
- `moe`
- `moe.routed`
- `moe.shared`
- `mlp`
- `linear`

名称规则仍使用 `--select-name`：

```bash
flagos-compressor quantize \
  --input /path/to/model \
  --output /path/to/output \
  --select-name 'model\.layers\.0\..*=int8' activation-bits=16 strategy=group group-size=128 \
  --backend cuda
```

名称规则会在内置目标规则之后应用。最后一个匹配规则生效。全局 `--exclude` 和 `--exclude-name` 规则会在局部选择器规则之后应用。

## 遵守模式边界

传统的同质形式仍然有效：

```bash
flagos-compressor quantize \
  --input /path/to/model \
  --output /path/to/model-int4 \
  --select moe \
  --bits 4
```

不要在同一条命令中混用选择器局部子句和传统同质选择器。这可以防止选择器无意中继承错误的格式。

按选择器模式支持 MSE W4A16、W8A16 和 W8A8。GPTQ、AWQ 和 AutoRound 支持经校准的分组式 W4A16 和 W8A16。不要在同一命令中将选择器局部设置与全局 `--bits`、`--activation-bits`、`--strategy`、`--group-size`、`--scale-dtype` 或 `--chunk-size` 设置组合使用。全局 `--n-candidates`、`--exclude`、`--exclude-name`、未选权重策略以及后端/设备选项仍然可用。

该映射是产物契约，而非运行时兼容性保证。例如，匹配 `attention=int8` 的 DSV4 源 FP8 注意力权重会导出为 INT8 W8A8 存储，包括 `attn.wo_a`；不会为了 DeepGEMM 实现而静默保留为 FP8。

(calibrate-mixed-int4-and-int8-weights)=
## 校准混合 INT4 和 INT8 权重

三种校准方法使用相同的选择器。例如，以下命令为注意力分配 W8A16、为 MoE 分配 W4A16：

```bash
flagos-compressor quantize \
  --input /path/to/DeepSeek-V4-Flash \
  --output /path/to/DeepSeek-V4-Flash-awq-mixed \
  --method awq \
  --select attention=int8 activation-bits=16 strategy=group group-size=128 \
  --select moe=int4 activation-bits=16 strategy=group group-size=128 \
  --calibration-data /data/calibration/prompts.jsonl \
  --calibration-samples 256 --calibration-seq-length 2048 \
  --calibration-seed 42 --calibration-unobserved-policy error \
  --no-desc-act --symmetric --no-awq-zero-point \
  --backend cuda --device cuda:0
```

将 `--method awq` 替换为 `gptq` 或 `autoround` 以对两种位宽使用该方法。追加 `--select moe.shared=int8 activation-bits=16 strategy=group group-size=128` 可使共享专家为 W8A16，而路由专家保持 W4A16。后写的规则覆盖先写的规则。

相同的配置在 [`calibrated-mixed-attention8-moe4.yaml`](https://github.com/flagos-ai/FlagOS-Compressor/blob/main/examples/recipes/calibrated-mixed-attention8-moe4.yaml) 和 [`calibrated-mixed-attention8-routed4-shared8.yaml`](https://github.com/flagos-ai/FlagOS-Compressor/blob/main/examples/recipes/calibrated-mixed-attention8-routed4-shared8.yaml) 中提供。使用任一配方时设置 `--method gptq`、`--method awq` 或 `--method autoround`，并将其校准数据路径替换为你准备的语料。

GPTQ 使用每个矩阵解析后的位宽进行基于 Hessian 的量化。AWQ 缩放和裁剪搜索使用每个参与矩阵解析后的方案，包括处于同一缩放关系中的混合 W4/W8 矩阵。AutoRound 通过独立配置的 W4/W8 包装器优化解码器输出。

这些经校准的混合检查点使用 GPTQ 兼容的打包张量和 `quant_method: gptq` 进行加载。`algorithm` 字段记录 AWQ 和 AutoRound 的校准方法；GPTQ 使用其规范的 `quant_method`。AWQ 不运行 GPTQ 校准。传统同质 AWQ 保留其 AutoAWQ GEMM 格式。在 AWQ 的 GPTQ 兼容混合格式中，W8 是对称的；W4 使用请求的 AWQ 零点设置（默认为非对称）。逐模块的 `sym` 元数据记录这一区别。`--symmetric` 配置 GPTQ 和 AutoRound；它不覆盖 AWQ 的 `--awq-zero-point` 设置。

当目标加载器要求 W4 和 W8 均为对称时，请如上例所示使用 `--no-awq-zero-point`。运行时必须支持导出的逐模块覆盖、融合模块名称和打包内核。校准成功和结构验证通过并不代表运行时兼容性。

融合注意力投影的所有成员以及路由专家组中的所有投影必须在位宽和组大小上保持一致。这包括加载到同一个融合 QKV 运行时参数中的兄弟 `q_proj`、`k_proj` 和 `v_proj` 权重：三者必须使用相同方案量化，或全部保持浮点。不支持的组合会在校准前失败，并在 GPTQ 兼容导出时再次检查。共享专家可以使用与路由组不同的方案。经校准的工作流会将源 FP4/FP8 物化为 BF16；未选模块保持浮点，这些方法不支持 `unselected: preserve`。

使用 `--calibration-unobserved-policy error` 要求激活覆盖。使用 `rtn` 时，未观测到的专家按其请求的位宽使用 RTN；校准报告和检查点配置会记录每一次回退，`algorithm` 会加上 `+rtn` 后缀。

混合校准会写入 `calibration_plan.json`，其中包含解析后的逐模块方案和保留的模块。`calibration_report.json` 记录激活覆盖和显式回退（包括失败）。AWQ 还会保留单独的 `awq_scaling_report.json`，用于在舍入前检查浮点缩放。

## 理解输出

MSE 写入一个 compressed-tensors 检查点，为每个请求的方案包含一个配置组。混合 W4A16/W8A8 结果使用 `mixed-precision` 顶层格式，并在每个组上声明 `pack-quantized` 或 `int-quantized`。经校准的方法写入原生 GPTQ 兼容张量、动态位宽覆盖和精确的 `flagos_module_quantization` 映射。

生成的映射包含 DSV4 融合注意力和共享专家运行时别名。未匹配任何规则的源量化权重遵循现有的 `unselected` 策略，默认转换为 BF16。

使用 `--dry-run` 可在不写入输出检查点的情况下检查解析后的计划。

## 融合 MoE 布局推断

当融合 MoE 模型没有已注册的布局适配器时，CLI 可以根据一致的 `gate_up_proj` 和 `down_proj` 对推断三维权重组的轴顺序：

```text
[E, 2I, H] plus [E, H, I] -> [E, out, in]
[E, H, 2I] plus [E, I, H] -> [E, in, out]
```

每个发现的权重对都必须完整且有效，并且轴顺序必须一致。如果权重对不一致或不完整，量化会停止，而不是进行猜测。

## 验证结果

完成 dry-run 检查后，生成检查点并运行：

```bash
flagos-compressor validate --input /path/to/DSV4-Flash-per-selector
```

然后在目标运行时中测试完全相同的产物。产物映射并不能证明运行时拥有兼容的内核。
