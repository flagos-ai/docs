# `iluvatar-bi-v150` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/iluvatar/bi_v150.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/bi_v150.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Tiangai 150 |
| 执行模型 | `simt` |
| 计算单元 | `-` × `sm` (warp/lane `64`, 每单元最大 block 数 `16`) |
| 特性 | `tma, bf16_mma` |
| 量化编码 | `q4_0, q4_k, q5_k, q6_k, q8_0, block_fp8` |

## 调度规则（紧凑表格与决策树）

### `matmul` (1 条规则)

| variant | dtype | M | tile | warps | rationale |
| --- | --- | --- | --- | --- | --- |
| `packed_k_major_gemv` | `bfloat16` | `1` | `1x8x256` | 4 | Iluvatar BI-V150 packed K-major GEMV tile |

#### `matmul` 决策树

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

## 融合策略

- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
