# `hexagon-v81` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/hexagon/v81.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/hexagon/v81.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Hexagon V81 on Snapdragon 8 Elite |
| 执行模型 | `vliw_dsp` |
| 计算单元 | `1` × `hvx` (warp/lane `1`, 每单元最大 block 数 `1`) |
| 特性 | `hvx, hmx_w8a8, udma_2d` |
| 量化编码 | `int4_gs32, q4_0, q8_0` |

## 调度规则（紧凑表格与决策树）

### `matmul` (1 条规则)

| variant | M | tile | warps | rationale |
| --- | --- | --- | --- | --- |
| `gemv_tn32` | `1` | `1x32x128` | 1 | Hexagon HVX output-axis vectorized GEMV tile |

#### `matmul` 决策树

```{mermaid}
flowchart TD
    n0["hexagon-v81 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["gemv_tn32 (tile=1x32x128 w=1)"]
    n1 -->|"M=1"| n2
```

## 融合策略

- **已禁用的图重写**: `parallel_ple`
- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=4, max_sram_fraction=0.7, minimum_benefit_us=0.5, minimum_savings_bytes=1`
