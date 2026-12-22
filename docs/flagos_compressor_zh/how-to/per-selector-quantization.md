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

Per-selector mode supports MSE W4A16, W8A16, and W8A8. GPTQ, AWQ, and AutoRound support calibrated groupwise W4A16 and W8A16. Do not combine selector-local settings with global `--bits`, `--activation-bits`, `--strategy`, `--group-size`, `--scale-dtype`, or `--chunk-size` settings for the same command. Global `--n-candidates`, `--exclude`, `--exclude-name`, the unselected-weight policy, and backend/device options remain available.

该映射是产物契约，而非运行时兼容性保证。例如，匹配 `attention=int8` 的 DSV4 源 FP8 注意力权重会导出为 INT8 W8A8 存储，包括 `attn.wo_a`；不会为了 DeepGEMM 实现而静默保留为 FP8。

## Calibrate mixed INT4 and INT8 weights

Use the same selectors for all three calibration methods. For example, this
command assigns attention W8A16 and MoE W4A16:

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

Replace `--method awq` with `gptq` or `autoround` to use that method for both
bit widths. Append `--select moe.shared=int8 activation-bits=16 strategy=group
group-size=128` to make shared experts W8A16 while routed experts remain W4A16.
Later rules override earlier ones.

The same configurations are available as
[`calibrated-mixed-attention8-moe4.yaml`](../../../examples/recipes/calibrated-mixed-attention8-moe4.yaml)
and [`calibrated-mixed-attention8-routed4-shared8.yaml`](../../../examples/recipes/calibrated-mixed-attention8-routed4-shared8.yaml).
Set `--method gptq`, `--method awq`, or `--method autoround` when using either
recipe, and replace its calibration-data path with your prepared corpus.

GPTQ uses the resolved bit width for each matrix's Hessian-based quantization.
AWQ scale and clipping searches use each participating matrix's resolved
scheme, including mixed W4/W8 matrices in one scaling relationship. AutoRound
optimizes the decoder output with independently configured W4/W8 wrappers.

These calibrated mixed checkpoints use GPTQ-compatible packed tensors and
`quant_method: gptq` for loading. The `algorithm` field records the calibration
method for AWQ and AutoRound; GPTQ uses its canonical `quant_method`. AWQ does
not run GPTQ calibration. Legacy homogeneous AWQ retains its AutoAWQ GEMM
format. In AWQ's GPTQ-compatible mixed format, W8 is symmetric;
W4 uses the requested AWQ zero-point setting
(asymmetric by default). Per-module `sym` metadata records this distinction.
`--symmetric` configures GPTQ and AutoRound; it does not override AWQ's
`--awq-zero-point` setting.

Use `--no-awq-zero-point`, as in the command above, when the target loader
requires symmetric W4 as well as W8. The runtime must support the exported
per-module overrides, fused module names, and packed kernels. Successful
calibration and structural validation do not establish runtime compatibility.

All members of a fused attention projection and all projections in a routed
expert bank must agree on bit width and group size. This includes sibling
`q_proj`, `k_proj`, and `v_proj` weights loaded into one fused QKV runtime
parameter: quantize all three with the same scheme or leave all three floating
point. Unsupported combinations fail before calibration and are checked again
during GPTQ-compatible export. Shared experts may use a different scheme from the
routed bank. Calibrated workflows materialize source FP4/FP8 as BF16;
unselected modules remain floating point, and `unselected: preserve` is not
supported for these methods.

Use `--calibration-unobserved-policy error` to require activation coverage.
With `rtn`, unobserved experts use RTN at their requested bit width; the
calibration report and checkpoint configuration record each fallback, and
`algorithm` gains a `+rtn` suffix.

Mixed calibration writes `calibration_plan.json` with resolved per-module
schemes and retained modules. `calibration_report.json` records activation
coverage and explicit fallbacks, including failures. AWQ also retains its
separate `awq_scaling_report.json` for checking floating-point scaling before
rounding.

## 理解输出

MSE writes one compressed-tensors checkpoint with a configuration group for every requested scheme. A mixed W4A16/W8A8 result uses the `mixed-precision` top-level format and declares `pack-quantized` or `int-quantized` on each group. Calibrated methods write native GPTQ-compatible tensors, dynamic bit-width overrides, and the exact `flagos_module_quantization` mapping.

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
