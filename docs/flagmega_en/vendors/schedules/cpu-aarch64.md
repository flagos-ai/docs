# `cpu-aarch64` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/cpu/aarch64.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/cpu/aarch64.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Raspberry Pi 5 Cortex-A76 |
| Execution model | `simd` |
| Compute units | `4` × `neon_core` (warp/lane `4`, max blocks/unit `1`) |
| Features | `neon, dotprod` |
| Quant encodings | `q4_0, q4_k, q5_k, q6_k, iq4_xs, q8_0` |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=3, max_region_ops=4, max_sram_fraction=0.6, minimum_benefit_us=0.2, minimum_savings_bytes=1`
