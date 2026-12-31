# `enflame-gcu400` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/enflame/gcu400.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/enflame/gcu400.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | Four-cluster GCU400 |
| Execution model | `npu_tile` |
| Compute units | `24` × `sip` (warp/lane `1`, max blocks/unit `1`) |
| Features | `async_dma, fp8` |
| Quant encodings | `q4_0, q8_0, block_fp8` |

## Schedule Rules (Compact Tables & Decision Trees)

### `matmul` (1 rules)

| variant | dtype | tile | warps | extra | rationale |
| --- | --- | --- | --- | --- | --- |
| `gcu_mma` | `bfloat16` | `256x256x256` | 4 | `dsm_budget_bytes=262144` | Enflame GCU400 CAPS 9.13 256 KiB DSM-bounded matrix_t.dot default tile |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["enflame-gcu400 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["bfloat16"]
    n1 --> n2
    n3["gcu_mma (tile=256x256x256 w=4 dsm_budget_bytes=262144)"]
    n2 -->|"default (*)"| n3
```

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
