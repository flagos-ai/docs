# `nvidia-sm90` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/nvidia/sm90.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm90.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | H800 SXM |
| Execution model | `simt` |
| Compute units | `132` × `sm` (warp/lane `32`, max blocks/unit `32`) |
| Features | `pdl, tma, dp4a, bf16_mma, fp8_mma, cuda_graph` |
| Quant encodings | `q8_0, block_fp8` |

## Schedule Rules (Compact Tables & Decision Trees)

No target-specific `[[schedule_rules]]` declared (uses portable heuristics + `ScheduleSolver`).

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=6, max_region_ops=6, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`

| pattern | action | dtype | weight_enc | rationale |
| --- | --- | --- | --- | --- |
| `norm_quant` | `prefer` | - | `q8_0` | Decode RMSNorm+Q8_0 quantization saves launch and HBM round-trip on SM90 |
