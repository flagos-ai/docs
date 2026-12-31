# `amd-gfx1201` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/amd/gfx1201.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1201.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Radeon AI PRO R9700 |
| Execution model | `simt` |
| Compute units | `64` × `cu` (warp/lane `32`, max blocks/unit `16`) |
| Features | `bf16_mma, fp8_mma, dp4a` |
| Quant encodings | `q4_0, q6_k, iq4_xs, q8_0, q8_1, block_fp8` |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **Disabled graph rewrites**: `interleaved_projection`
- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
