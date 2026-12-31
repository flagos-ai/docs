# `spacemit-k3` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/spacemit/k3.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/spacemit/k3.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Key Stone K3 A100 cluster |
| 执行模型 | `simd` |
| 计算单元 | `8` × `rvv_core` (warp/lane `32`, 每单元最大 block 数 `1`) |
| 特性 | `rvv, matrix_int8` |
| 量化编码 | `q4_0, q8_0, int4_gs32` |

## 调度规则（紧凑表格与决策树）

### `matmul` (1 条规则)

| variant | w_enc | M | tile | warps | rationale |
| --- | --- | --- | --- | --- | --- |
| `q8_0_gemv` | `q8_0` | `1` | `1x16x32` | 1 | SpacemiT K3 RVV Q8_0 native GEMV tile |

#### `matmul` 决策树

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

## 融合策略

- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=3, max_region_ops=4, max_sram_fraction=0.6, minimum_benefit_us=0.2, minimum_savings_bytes=1`
