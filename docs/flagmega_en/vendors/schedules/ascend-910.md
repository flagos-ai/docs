# `ascend-910` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/ascend/c220.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/ascend/c220.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Ascend 910B 24 AIC |
| Execution model | `npu_tile` |
| Compute units | `24` × `aic` (warp/lane `1`, max blocks/unit `1`) |
| Features | `async_dma, bf16_mma` |
| Quant encodings | `q4_0, q8_0, block_fp8` |

## Schedule Rules (Compact Tables & Decision Trees)

### `matmul` (3 rules)

| variant | dtype | w_enc | M | N | K | tile | warps | stages | extra | rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `split_n_gemv` | `float32` | `-` | `1` | `-` | `-` | `1x8x512` | 1 | - | `-` | Ascend c220 FP32 split-N GEMV sweep winner |
| `planar_q4_matrix` | `-` | `q4_0` | `1` | `2..48` | `2048..` | `1x2x2048` | 1 | 2 | `planar_q4_loop_stages=2` | Ascend c220 narrow planar Q4_0 matrix tile (width <= vector_cores) |
| `planar_q4_matrix` | `-` | `q4_0` | `1` | `192..383` | `4096..` | `1x8x1024` | 1 | - | `planar_q4_loop_stages=1` | Ascend c220 medium-width planar Q4_0 matrix tile (4cores <= width < 8cores) |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["ascend-910 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["float32"]
    n1 --> n2
    n3["split_n_gemv (tile=1x8x512 w=1)"]
    n2 -->|"M=1"| n3
    n4["w=q4_0"]
    n1 --> n4
    n5["planar_q4_matrix (tile=1x2x2048 w=1 s=2 planar_q4_loop_stages=2)"]
    n4 -->|"M=1, N=2..48, K=2048.."| n5
    n6["planar_q4_matrix (tile=1x8x1024 w=1 planar_q4_loop_stages=1)"]
    n4 -->|"M=1, N=192..383, K=4096.."| n6
```

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=4, max_sram_fraction=0.65, minimum_benefit_us=0.5, minimum_savings_bytes=1`
