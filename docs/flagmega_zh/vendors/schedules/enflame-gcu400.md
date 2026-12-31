# `enflame-gcu400` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/enflame/gcu400.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/enflame/gcu400.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Four-cluster GCU400 |
| 执行模型 | `npu_tile` |
| 计算单元 | `24` × `sip` (warp/lane `1`, 每单元最大 block 数 `1`) |
| 特性 | `async_dma, fp8` |
| 量化编码 | `q4_0, q8_0, block_fp8` |

## 调度规则（紧凑表格与决策树）

### `matmul` (1 条规则)

| variant | dtype | tile | warps | extra | rationale |
| --- | --- | --- | --- | --- | --- |
| `gcu_mma` | `bfloat16` | `256x256x256` | 4 | `dsm_budget_bytes=262144` | Enflame GCU400 CAPS 9.13 256 KiB DSM-bounded matrix_t.dot default tile |

#### `matmul` 决策树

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

## 融合策略

- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`
