# `hexagon-v81` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/hexagon/v81.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/hexagon/v81.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Hexagon V81 on Snapdragon 8 Elite |
| Execution model | `vliw_dsp` |
| Compute units | `1` × `hvx` (warp/lane `1`, max blocks/unit `1`) |
| Features | `hvx, hmx_w8a8, udma_2d` |
| Quant encodings | `int4_gs32, q4_0, q8_0` |

## Schedule Rules (Compact Tables & Decision Trees)

### `matmul` (1 rules)

| variant | M | tile | warps | rationale |
| --- | --- | --- | --- | --- |
| `gemv_tn32` | `1` | `1x32x128` | 1 | Hexagon HVX output-axis vectorized GEMV tile |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["hexagon-v81 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["gemv_tn32 (tile=1x32x128 w=1)"]
    n1 -->|"M=1"| n2
```

## Fusion Policy

- **Disabled graph rewrites**: `parallel_ple`
- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=4, max_sram_fraction=0.7, minimum_benefit_us=0.5, minimum_savings_bytes=1`
