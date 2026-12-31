# `espressif-esp32p4` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/espressif/esp32p4.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/espressif/esp32p4.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | ESP32-P4 rev. v3.2 with 32 MiB PSRAM |
| 执行模型 | `mcu` |
| 计算单元 | `2` × `rv32_core` (warp/lane `4`, 每单元最大 block 数 `1`) |
| 特性 | `xespv, async_dma` |
| 量化编码 | `q4_0, q8_0` |

## 调度规则（紧凑表格与决策树）

未声明针对该目标的 `[[schedule_rules]]`（使用通用启发式 + `ScheduleSolver`）。

## 融合策略

- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=3, max_region_ops=4, max_sram_fraction=0.6, minimum_benefit_us=0.2, minimum_savings_bytes=1`
