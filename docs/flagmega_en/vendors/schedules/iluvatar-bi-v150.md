# `iluvatar-bi-v150` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/iluvatar/bi_v150.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/bi_v150.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Tiangai 150 |
| Execution model | `simt` |
| Compute units | `-` × `sm` (warp/lane `64`, max blocks/unit `16`) |
| Features | `tma, bf16_mma` |
| Quant encodings | `q4_0, q4_k, q5_k, q6_k, q8_0, block_fp8` |

## Schedule Rules (Compact Tables & Decision Trees)

### `matmul` (1 rules)

| variant | dtype | M | tile | warps | rationale |
| --- | --- | --- | --- | --- | --- |
| `packed_k_major_gemv` | `bfloat16` | `1` | `1x8x256` | 4 | Iluvatar BI-V150 packed K-major GEMV tile |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["iluvatar-bi-v150 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["bfloat16"]
    n1 --> n2
    n3["packed_k_major_gemv (tile=1x8x256 w=4)"]
    n2 -->|"M=1"| n3
```

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
