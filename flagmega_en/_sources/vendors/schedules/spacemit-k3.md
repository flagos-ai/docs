# `spacemit-k3` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/spacemit/k3.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/spacemit/k3.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Key Stone K3 A100 cluster |
| Execution model | `simd` |
| Compute units | `8` × `rvv_core` (warp/lane `32`, max blocks/unit `1`) |
| Features | `rvv, matrix_int8` |
| Quant encodings | `q4_0, q8_0, int4_gs32` |

## Schedule Rules (Compact Tables & Decision Trees)

### `matmul` (1 rules)

| variant | w_enc | M | tile | warps | rationale |
| --- | --- | --- | --- | --- | --- |
| `q8_0_gemv` | `q8_0` | `1` | `1x16x32` | 1 | SpacemiT K3 RVV Q8_0 native GEMV tile |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["spacemit-k3 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["w=q8_0"]
    n1 --> n2
    n3["q8_0_gemv (tile=1x16x32 w=1)"]
    n2 -->|"M=1"| n3
```

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=3, max_region_ops=4, max_sram_fraction=0.6, minimum_benefit_us=0.2, minimum_savings_bytes=1`
