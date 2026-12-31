# `amd-gfx1151` 调度与融合规则

在 MkDocs 构建时由 [src/flagmega/compiler/targets/amd/gfx1151.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/amd/gfx1151.toml) 自动生成。请修改作为唯一真实来源的 TOML，而非本页。

返回[全部目标调度](index.md)。

## 硬件档案与策略阈值

| 字段 | 取值 |
| --- | --- |
| 参考设备 | Ryzen AI Max+ 395 Radeon 8060S |
| 执行模型 | `simt` |
| 计算单元 | `40` × `cu` (warp/lane `32`, 每单元最大 block 数 `16`) |
| 特性 | `bf16_mma, dp4a` |
| 量化编码 | `q4_0, q6_k, iq4_xs, q8_0, q8_1, block_fp8` |

## 调度规则（紧凑表格与决策树）

### `matmul` (1 条规则)

| variant | M | tile | warps | rationale |
| --- | --- | --- | --- | --- |
| `scalar_gemv` | `1` | `1x16x64` | 4 | gfx1151 scalar/split-K GEMV baseline tile |

#### `matmul` 决策树

```{mermaid}
flowchart TD
    n0["amd-gfx1151 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["scalar_gemv (tile=1x16x64 w=4)"]
    n1 -->|"M=1"| n2
```

### `grouped_matmul` (2 条规则)

| variant | w_enc | M | tile | warps | rationale |
| --- | --- | --- | --- | --- | --- |
| `amd_dp4a_q4_0x8_gate_up` | `q4_0` | `1` | `1x16x256` | 4 | gfx1151 Q4_0X8 DP4A routed gate/up tile |
| `amd_dp4a_q4_0x8_down` | `q4_0` | `1` | `1x8x256` | 4 | gfx1151 Q4_0X8 DP4A routed down tile |

#### `grouped_matmul` 决策树

```{mermaid}
flowchart TD
    n0["amd-gfx1151 · grouped_matmul"]
    n1["op: grouped_matmul"]
    n0 --> n1
    n2["w=q4_0"]
    n1 --> n2
    n3["amd_dp4a_q4_0x8_gate_up (tile=1x16x256 w=4)"]
    n2 -->|"M=1"| n3
    n4["amd_dp4a_q4_0x8_down (tile=1x8x256 w=4)"]
    n2 -->|"M=1"| n4
```

## 融合策略

- **已禁用的图重写**: `interleaved_projection, rms_norm_rope`
- **`[fusion]` 参数**: `enabled_patterns=['matmul_epilogue', 'norm_quant', 'elementwise_chain'], max_live_intermediates=4, max_region_ops=5, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`

| pattern | action | dtype | weight_enc | rationale |
| --- | --- | --- | --- | --- |
| `norm_rope` | `forbid` | - | - | gfx1151 disables fused rms_norm_rope due to LDS/VGPR pressure on RDNA 3.5 |
