# `nvidia-sm90` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/nvidia/sm90.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm90.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | H800 SXM |
| 执行模型 | `simt` |
| 计算单元 | `132` × `sm` (warp/lane `32`, 每单元最大 block 数 `32`) |
| 特性 | `pdl, tma, dp4a, bf16_mma, fp8_mma, cuda_graph` |
| 量化编码 | `q8_0, block_fp8` |

## 调度规则（紧凑表格与决策树）

未声明针对该目标的 `[[schedule_rules]]`（使用通用启发式 + `ScheduleSolver`）。

## 融合策略

- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=6, max_region_ops=6, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`

| pattern | action | dtype | weight_enc | rationale |
| --- | --- | --- | --- | --- |
| `norm_quant` | `prefer` | - | `q8_0` | Decode RMSNorm+Q8_0 quantization saves launch and HBM round-trip on SM90 |
