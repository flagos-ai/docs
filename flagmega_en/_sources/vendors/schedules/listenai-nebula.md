# `listenai-nebula` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/listenai/nebula.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/listenai/nebula.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | ListenAI Nebula single-core NPU |
| Execution model | `npu_tile` |
| Compute units | `1` × `core` (warp/lane `1`, max blocks/unit `1`) |
| Features | - |
| Quant encodings | - |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=[], max_live_intermediates=2, max_region_ops=4, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
