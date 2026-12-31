# `espressif-esp32p4` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/espressif/esp32p4.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/espressif/esp32p4.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | ESP32-P4 rev. v3.2 with 32 MiB PSRAM |
| Execution model | `mcu` |
| Compute units | `2` × `rv32_core` (warp/lane `4`, max blocks/unit `1`) |
| Features | `xespv, async_dma` |
| Quant encodings | `q4_0, q8_0` |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=3, max_region_ops=4, max_sram_fraction=0.6, minimum_benefit_us=0.2, minimum_savings_bytes=1`
