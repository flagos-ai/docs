# `iluvatar-mr100` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/iluvatar/mr100.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/mr100.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | MR100 TI-MR100-01 |
| Execution model | `simt` |
| Compute units | `-` × `sm` (warp/lane `64`, max blocks/unit `16`) |
| Features | `tma, bf16_mma` |
| Quant encodings | `q4_0, q4_k, q5_k, q6_k, q8_0` |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
