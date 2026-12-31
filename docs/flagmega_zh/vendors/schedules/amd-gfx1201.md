# `amd-gfx1201` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/amd/gfx1201.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1201.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Radeon AI PRO R9700 |
| 执行模型 | `simt` |
| 计算单元 | `64` × `cu` (warp/lane `32`, 每单元最大 block 数 `16`) |
| 特性 | `bf16_mma, fp8_mma, dp4a` |
| 量化编码 | `q4_0, q6_k, iq4_xs, q8_0, q8_1, block_fp8` |

## 调度规则（紧凑表格与决策树）

未声明针对该目标的 `[[schedule_rules]]`（使用通用启发式 + `ScheduleSolver`）。

## 融合策略

- **已禁用的图重写**: `interleaved_projection`
- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
