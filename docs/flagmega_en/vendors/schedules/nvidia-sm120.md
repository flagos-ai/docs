# `nvidia-sm120` Schedule & Fusion Rules

Auto-generated from [src/flagmega/compiler/targets/nvidia/sm120.toml](https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/nvidia/sm120.toml) during MkDocs build. Edit the TOML source of truth rather than this page.

Back to [All Target Schedules](index.md).

## Hardware Profile & Policy Thresholds

| Field | Value |
| --- | --- |
| Reference device | RTX 5060 Ti 16 GB |
| Execution model | `simt` |
| Compute units | `36` × `sm` (warp/lane `32`, max blocks/unit `24`) |
| Features | `tma, dp4a, bf16_mma, fp8_mma, fp4_mma, cuda_graph` |
| Quant encodings | `q4_0, q6_k, iq4_xs, q8_0, q8_1, nvfp4, block_fp8` |
| `[policy_thresholds]` | `conv_bk_aligned=32, conv_bk_fallback=16, default_tensor_tile=1024, multi_cta_min_bytes=32768, reduce_long_extent_min=256, reduce_long_row_tile=8, reduce_short_row_tile=256, repack_avoid_min_bytes=1024, row_tile_min_rows=8, row_tile_single_max_rows=4096, row_tile_target_tasks=1024, scalar_vectorize_min_bytes=32768` |

## Schedule Rules (Compact Tables & Decision Trees)

### `attention` (12 rules)

| variant | dtype | fusion | M | K | tile | warps | stages | rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sm120_parallel` | `-` | `paged_sparse_index` | `1..16` | `-` | `1x8x128` | 4 | - | SM120 two-phase parallel paged sparse indexer for decode/verify (M<=16, TILE_P=8 0 spill, 36-CTA score + L2 top-K) |
| `sm120_gqa_decode` | `-` | `-` | `1..16` | `1..256` | `1x32x256` | 4 | - | SM120 batch-invariant Split-K GQA INT8/BF16 FlashDecode (M<=16, S=16, BK=32, 4 warps, 0 spill, BI=0.0) |
| `sm120_fused` | `-` | `-` | `1..16` | `32..256` | `1x16x256` | 4 | - | SM120 single-launch fused QK-RMSNorm + RoPE + paged KV update + GQA decode + sigmoid gate (+ optional Q8_1) |
| `sm120_flash` | `-` | `-` | `8..15` | `1..128` | `16x64x128` | 4 | 2 | SM120 BF16 FlashAttention-2 16x64 small-block prefix-KV schedule (8<=M<=15, D<=128, e.g. DFlash2 draft) |
| `sm120_flash` | `-` | `-` | `16..256` | `1..128` | `32x64x128` | 4 | 2 | SM120 BF16 FlashAttention-2 32x64 tiled QxKV MMA schedule for short prefill (D<=128) |
| `sm120_flash` | `-` | `sdpa` | `128..` | `1..128` | `64x64x128` | 4 | - | SM120 BF16 FlashAttention-2 64x64 double-buffered async cp.async SDPA (4x1 warps, 0 spill, D<=128) |
| `sm120_flash` | `-` | `-` | `257..` | `1..128` | `64x32x128` | 4 | 2 | SM120 BF16 FlashAttention-2 64x32 double-buffered TLE-pinned QxKV MMA (2 CTAs/SM, 0 spill, D<=128) |
| `sm120_flash` | `bfloat16` | `sdpa` | `64..` | `129..256` | `64x64x256` | 4 | - | SM120 BF16 FlashAttention-2 64x64 schedule for wide head_dim=256 SDPA (FP8 MMA + FP16 acc for non-causal, 0 spill) |
| `sm120_flash` | `-` | `-` | `16..` | `129..256` | `32x64x256` | 4 | - | SM120 BF16 FlashAttention-2 GQA-grouped 32x64 schedule for wide head_dim=256 prefill (4 warps, 0 spill, 7.5-8.1x faster) |
| `sm120_flash` | `-` | `-` | `1..` | `257..2048` | `64x32x128` | 4 | - | SM120 BF16 FlashAttention-2 chunked head-dim (bd_out=128) schedule for wide head_dim>256 (0 spill) |
| `portable` | `-` | `-` | `-` | `129..4096` | `1x16x256` | 4 | - | Portable paged attention uses tile_kv=16 when head_dim>128 to prevent register spills |
| `portable` | `-` | `-` | `-` | `1..128` | `1x32x128` | 4 | - | Portable paged attention uses tile_kv=32 when head_dim<=128 |

#### `attention` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · attention"]
    n1["op: attention"]
    n0 --> n1
    n2["any"]
    n1 --> n2
    n3["sm120_parallel (tile=1x8x128 w=4)"]
    n2 -->|"M=1..16, fusion=paged_sparse_index"| n3
    n4["sm120_gqa_decode (tile=1x32x256 w=4)"]
    n2 -->|"M=1..16, K=1..256"| n4
    n5["sm120_fused (tile=1x16x256 w=4)"]
    n2 -->|"M=1..16, K=32..256"| n5
    n6["sm120_flash (tile=16x64x128 w=4 s=2)"]
    n2 -->|"M=8..15, K=1..128"| n6
    n7["sm120_flash (tile=32x64x128 w=4 s=2)"]
    n2 -->|"M=16..256, K=1..128"| n7
    n8["sm120_flash (tile=64x64x128 w=4)"]
    n2 -->|"M=128.., K=1..128, fusion=sdpa"| n8
    n9["sm120_flash (tile=64x32x128 w=4 s=2)"]
    n2 -->|"M=257.., K=1..128"| n9
    n10["sm120_flash (tile=32x64x256 w=4)"]
    n2 -->|"M=16.., K=129..256"| n10
    n11["sm120_flash (tile=64x32x128 w=4)"]
    n2 -->|"M=1.., K=257..2048"| n11
    n12["portable (tile=1x16x256 w=4)"]
    n2 -->|"K=129..4096"| n12
    n13["portable (tile=1x32x128 w=4)"]
    n2 -->|"K=1..128"| n13
    n14["bfloat16"]
    n1 --> n14
    n15["sm120_flash (tile=64x64x256 w=4)"]
    n14 -->|"M=64.., K=129..256, fusion=sdpa"| n15
```

### `conv2d` (4 rules)

| variant | dtype | N | tile | warps | stages | rationale |
| --- | --- | --- | --- | --- | --- | --- |
| `sm120_implicit_gemm` | `bfloat16` | `1..16` | `64x16x16` | 4 | 2 | SM120 BF16 implicit-GEMM Conv2d narrow-channel output head (N<=16, 64x16x16, 2 stages, 0 spill) |
| `sm120_implicit_gemm` | `bfloat16` | `17..384` | `64x32x32` | 4 | 2 | SM120 BF16 implicit-GEMM Conv2d medium-channel schedule (17<=N<=384, 64x32x32, 2 stages, 0 spill) |
| `sm120_implicit_gemm` | `bfloat16` | `385..1023` | `64x64x32` | 4 | 2 | SM120 BF16 implicit-GEMM Conv2d wide-channel schedule (385<=N<=1023, 64x64x32, 2 stages, 0 spill) |
| `sm120_implicit_gemm` | `bfloat16` | `1024..` | `64x128x32` | 4 | 2 | SM120 BF16 implicit-GEMM Conv2d ultra-wide schedule (N>=1024, 64x128x32, 2 stages, 0 spill) |

#### `conv2d` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · conv2d"]
    n1["op: conv2d"]
    n0 --> n1
    n2["bfloat16"]
    n1 --> n2
    n3["sm120_implicit_gemm (tile=64x16x16 w=4 s=2)"]
    n2 -->|"N=1..16"| n3
    n4["sm120_implicit_gemm (tile=64x32x32 w=4 s=2)"]
    n2 -->|"N=17..384"| n4
    n5["sm120_implicit_gemm (tile=64x64x32 w=4 s=2)"]
    n2 -->|"N=385..1023"| n5
    n6["sm120_implicit_gemm (tile=64x128x32 w=4 s=2)"]
    n2 -->|"N=1024.."| n6
```

### `matmul` (66 rules)

| variant | dtype | w_enc | a_enc | fusion | M | N | K | tile | warps | stages | reg | extra | rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sm120_hc8_norm_dp4a_m8` | `-` | `q8_0` | `-` | `hc_norm_down` | `1..16` | `-` | `-` | `8x4x256` | 4 | - | - | `-` | SM120 fused [inject+]RMSNorm+Q8_prep + DP4A down for HC8 decode/verify (saves 121 launches & DRAM passes, BI=0.0, 0 spill) |
| `sm120_hc8_norm_int8_mma` | `-` | `q8_0` | `-` | `hc_norm_down` | `17..` | `-` | `-` | `64x64x128` | 4 | 2 | - | `-` | SM120 fused [inject+]RMSNorm+INT8_pack + INT8-TC GEMM for HC8 prefill (elides streams/norm re-reads, 0 spill) |
| `sm120_contiguous` | `bfloat16` | `-` | `-` | `-` | `1` | `256..` | `-` | `16x64x32` | 4 | - | - | `-` | SM120 contiguous BF16 MMA projection for single-row wide matmuls (M=1, N>=256) |
| `sm120_contiguous` | `bfloat16` | `-` | `-` | `-` | `2..16` | `-` | `-` | `16x64x32` | 4 | - | - | `-` | SM120 contiguous BF16 MMA projection for small prefill batches (2 <= M <= 16) |
| `sm120_contiguous` | `bfloat16` | `-` | `-` | `-` | `17..` | `-` | `-` | `32x64x32` | 4 | - | - | `-` | SM120 contiguous BF16 MMA projection for larger prefill batches (M > 16) |
| `sm120_router_warp_fma` | `float32` | `-` | `-` | `-` | `1..16` | `1..8192` | `256..16384` | `8x4x128` | 4 | - | - | `-` | SM120 batch-invariant FP32 warp-FMA for small-M projections (router, ba, shared_gate, index_qk, ple; BI=0.0, 0 spill) |
| `sm120_router_warp_fma` | `bfloat16` | `-` | `-` | `-` | `1..16` | `1..8192` | `256..16384` | `8x4x128` | 4 | - | - | `-` | SM120 multi-CTA warp-FMA for small-M BF16->FP32 projections (DFlash2 conv_proj; 15x faster than 1-CTA fallback, 0 spill) |
| `sm120_mma` | `float32` | `-` | `-` | `-` | `17..` | `1..15` | `64..16384` | `32x1x128` | 4 | - | - | `-` | SM120 vectorized FP32-FMA for narrow-N (N<16, e.g. shared_gate) prefill projections |
| `sm120_mma` | `float32` | `-` | `-` | `-` | `17..` | `16..128` | `64..16384` | `32x32x64` | 4 | 3 | - | `-` | SM120 BF16 Tensor Core MMA for medium-N (16..128, e.g. GDN a/b) prefill FP32 projections |
| `sm120_mma` | `float32` | `-` | `-` | `-` | `17..` | `129..` | `64..16384` | `64x64x64` | 4 | 3 | - | `-` | SM120 BF16 Tensor Core MMA for wide-N (router, index_qk, PLE) prefill FP32 projections (6-10x faster than IEEE tiled_gemm) |
| `sm120_mma` | `bfloat16` | `-` | `-` | `-` | `17..` | `16..` | `64..16384` | `64x64x64` | 4 | 3 | - | `-` | SM120 BF16 Tensor Core MMA for fixed-M unaligned-K BF16 projections (e.g. patch embedding with K%16!=0) |
| `sm120_mma` | `float16` | `-` | `-` | `-` | `17..` | `16..` | `64..16384` | `64x64x64` | 4 | 3 | - | `-` | SM120 FP16 Tensor Core MMA for fixed-M unaligned-K FP16 projections |
| `nvidia_dp4a_q8_glu` | `-` | `iq4_xs` | `q8_1` | `gate_up_glu` | `1` | `-` | `-` | `1x4x256` | 4 | - | 96 | `simt_k128_order=False` | Paired IQ4_XS Gate+Up SwiGLU over hoisted Q8_1 (M=1, 0 SMEM, 4 warps, 1 row/warp, 94.5% GDDR7 BW) |
| `nvidia_dp4a_q8_glu` | `-` | `iq4_xs` | `q8_1` | `gate_up_glu` | `2..16` | `-` | `-` | `1x4x256` | 4 | - | 128 | `simt_k128_order=False` | Multi-row weight-sharing IQ4_XS Gate+Up SwiGLU over hoisted Q8_1 (2<=M<=16, 4 warps, 128 regs, 0 spill) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `1` | `65536..` | `-` | `1x8x256` | 4 | - | 64 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | Wide vocab IQ4_XS DP4A (M=1, N>=65536) over hoisted Q8_1 uses 2 rows/warp (0 SMEM, halves CTA count to 31k) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `2..16` | `65536..` | `-` | `1x8x256` | 4 | - | 64 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | Multi-row weight-sharing wide vocab IQ4_XS DP4A (2<=M<=16, N>=65536, 4 warps, 64 regs, 0 spill) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `1` | `1..65535` | `256..6144` | `1x4x256` | 4 | - | 56 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | IQ4_XS DP4A decode (M=1, K<=6144) over hoisted Q8_1 (0 SMEM, 0 bar.sync, warp-shuffle reduction, 56 regs) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `2..16` | `1..65535` | `256..6144` | `1x4x256` | 4 | - | 64 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | Multi-row weight-sharing IQ4_XS DP4A (2<=M<=16, K<=6144) over hoisted Q8_1 (0 SMEM, 64 regs, 0 spill) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `1` | `1..65535` | `6145..` | `1x8x256` | 8 | - | 56 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | Long-K IQ4_XS DP4A decode (M=1, K>6144) over hoisted Q8_1 (0 SMEM, eliminates 18 barriers/CTA in mlp_down) |
| `nvidia_dp4a_q8` | `-` | `iq4_xs` | `q8_1` | `-` | `2..16` | `1..65535` | `6145..` | `1x4x256` | 4 | - | 64 | `exact_div=False, quant_num_warps=4, simt_k128_order=False` | Multi-row weight-sharing long-K IQ4_XS DP4A (2<=M<=16, K>6144) over hoisted Q8_1 (4 warps, 64 regs, 8 CTAs/SM, 0 spill) |
| `nvidia_dp4a` | `-` | `iq4_xs` | `-` | `-` | `1..16` | `-` | `256..6144` | `1x4x256` | 4 | - | 96 | `dp4a_schedule=pipelined_cs, exact_div=False, simt_k128_order=True` | IQ4_XS DP4A decode (K<=6144) uses pipelined_cs with 4-row tiles, 4 warps, 96 regs (0 spill, 90.8-95.2% DRAM BW on SM120) |
| `nvidia_dp4a` | `-` | `iq4_xs` | `-` | `-` | `1..16` | `-` | `6145..` | `1x4x256` | 4 | - | 96 | `dp4a_schedule=chunked_cs, exact_div=False, simt_k128_order=False` | IQ4_XS DP4A long-K decode (K>6144) uses 2.3KB chunked_cs SMEM window with 4-row tiles, 4 warps, 96 regs (0 spill, 89.4% DRAM BW on SM120) |
| `sm120_nvfp4_gemv` | `bfloat16` | `nvfp4` | `-` | `-` | `1..15` | `-` | `-` | `1x4x256` | 4 | - | - | `-` | SM120 NVFP4 small-M GEMV for decode / single-token projections (M < 16) |
| `sm120_nvfp4_mma_w4a4` | `bfloat16` | `nvfp4` | `nvfp4` | `-` | `16..128` | `-` | `1..6144` | `64x64x128` | 4 | - | - | `group_m=1, quant_groups_per_tile=64, quant_num_warps=4, quant_per_tensor_scale=True` | SM120 2-step W4A4 block-16 NVFP4 GEMM for small-M projections (16<=M<=128, 64x64x128, 1 stage, rematerialized scale broadcasts, 0 spill) |
| `sm120_nvfp4_mma_w4a4` | `bfloat16` | `nvfp4` | `nvfp4` | `-` | `129..255` | `-` | `1..6144` | `64x128x128` | 4 | 2 | - | `group_m=1, quant_groups_per_tile=64, quant_num_warps=4, quant_per_tensor_scale=True` | SM120 2-step W4A4 block-16 NVFP4 GEMM for medium-M projections (129<=M<=255, K<=6144) with multi-CTA per-tensor amax/2688 scale |
| `sm120_nvfp4_mma_w4a4` | `bfloat16` | `nvfp4` | `nvfp4` | `-` | `256..` | `4097..` | `-` | `128x256x128` | 8 | 3 | - | `group_m=8, quant_groups_per_tile=64, quant_num_warps=4` | SM120 2-step W4A4 block-16 NVFP4 wide-N Tensor Core GEMM (M>=256, N>4096, 128x256x128, 8 warps, 3 stages, GROUP_M=8, 0 spill) |
| `sm120_nvfp4_mma_w4a4` | `bfloat16` | `nvfp4` | `nvfp4` | `-` | `256..` | `1..4096` | `-` | `128x128x128` | 4 | 3 | - | `group_m=8, quant_groups_per_tile=64, quant_num_warps=4` | SM120 2-step W4A4 block-16 NVFP4 Tensor Core GEMM (M>=256, N<=4096, 128x128x128, 4 warps, 3 stages, GROUP_M=8, 0 spill) |
| `sm120_nvfp4_mma` | `bfloat16` | `nvfp4` | `-` | `-` | `16..` | `-` | `-` | `64x64x128` | 4 | 2 | - | `-` | SM120 W4A16 BF16 Tensor Core MMA for weight-bandwidth-bound small-M NVFP4 projections (16<=M<256, 64x64x128, 0 spill, zero activation quant error) |
| `sm120_q8_dp4a3_head` | `-` | `q8_0` | `-` | `-` | `-` | `-` | `-` | `1x8x1024` | 8 | - | - | `-` | SM120 exact FP32 dot over dp4a_3_3_2 bit-plane LM head (8 rows/CTA, 8 warps, 0 spill) |
| `sm120_q8_dp4a_m8` | `-` | `q8_0` | `-` | `-` | `1..16` | `1..65536` | `1024..` | `8x4x256` | 4 | - | - | `-` | SM120 batch-invariant single-launch q8_0 DP4A for small-M projections (4 rows/CTA, 4 warps, 4.2x faster, BI=0.0, 0 spill) |
| `sm120_q8_int8_mma` | `-` | `q8_0` | `-` | `-` | `17..` | `1..512` | `2048..` | `64x64x128` | 4 | 2 | - | `-` | SM120 4x2048 INT8-TC GEMM for narrow long-K q8_0 prefill projections (hc_down; 2x BF16 MMA throughput, 0 spill) |
| `sm120_q8_mma` | `-` | `q8_0` | `-` | `-` | `1..16` | `1..512` | `1024..2047` | `1x1x1024` | 4 | - | - | `-` | SM120 group-32 INT8 (q8_0) small-N medium-K GEMV schedule (1024<=K<2048) |
| `sm120_q8_mma` | `-` | `q8_0` | `-` | `-` | `2..8` | `-` | `256..` | `8x32x256` | 4 | 2 | - | `-` | SM120 3D-batched group-32 INT8 (q8_0) TC GEMM for M=2..8 blocks (post-dot scale FMA, evict_first, 3.5-4.7x faster, 0 spill) |
| `sm120_q8_mma` | `-` | `q8_0` | `-` | `-` | `1..16` | `-` | `-` | `16x64x64` | 4 | 2 | - | `-` | SM120 group-32 INT8 (q8_0) BF16-MMA small-block projection schedule (M<=16) |
| `sm120_q8_mma` | `-` | `q8_0` | `-` | `-` | `17..` | `-` | `-` | `32x64x64` | 4 | 2 | - | `-` | SM120 group-32 INT8 (q8_0) BF16-MMA batched projection schedule (M>=17) |
| `sm120_q6_k_dp4a` | `-` | `q6_k` | `-` | `q6_k_swiglu` | `1..16` | `-` | `-` | `8x4x512` | 4 | - | - | `-` | SM120 fused Q6_K Gate+Up SwiGLU DP4A for small-M decode/verify (shares Q8_1 activations, BI=0.0, 0 spill) |
| `sm120_q6_k_int8_mma` | `-` | `q6_k` | `-` | `q6_k_swiglu` | `17..` | `-` | `-` | `64x64x256` | 4 | - | - | `-` | SM120 fused Q6_K Gate+Up SwiGLU INT8-TC GEMM for prefill (64x64x128 dual accumulators, 0 spill) |
| `sm120_q6_k_dp4a` | `-` | `q6_k` | `-` | `q6_k_split` | `1..16` | `-` | `-` | `8x8x512` | 4 | - | - | `-` | SM120 fused Q6_K multi-output column split DP4A for small-M decode/verify (zero slice copies, BI=0.0, 0 spill) |
| `sm120_q6_k_int8_mma` | `bfloat16` | `q6_k` | `-` | `q6_k_split` | `17..` | `-` | `-` | `128x128x256` | 4 | - | - | `-` | SM120 fused Q6_K multi-output column split INT8-TC GEMM for BF16 prefill inputs (128x128x64 W=4 S=3, 155 TFLOPs, 0 spill) |
| `sm120_q6_k_int8_mma` | `-` | `q6_k` | `-` | `q6_k_split` | `17..` | `-` | `-` | `64x128x256` | 4 | - | - | `-` | SM120 fused Q6_K multi-output column split INT8-TC GEMM for FP32 prefill inputs (64x128x64 W=4 S=3, 134 TFLOPs, 0 spill) |
| `sm120_q6_k_dp4a` | `-` | `q6_k` | `-` | `-` | `1..16` | `1024..` | `512..` | `8x8x512` | 4 | - | - | `-` | SM120 batch-invariant Q6_K DP4A projection over 1..16 tokens (N>=1024, 8 rows/CTA, 54-66 us, 0 spill) |
| `sm120_q6_k_dp4a` | `-` | `q6_k` | `-` | `-` | `1..16` | `1..1023` | `512..` | `8x4x512` | 4 | - | - | `-` | SM120 batch-invariant Q6_K DP4A projection over 1..16 tokens (N<1024, 4 rows/CTA, 0 spill) |
| `sm120_q6_k_int8_mma` | `bfloat16` | `q6_k` | `-` | `-` | `17..` | `-` | `256..` | `128x128x256` | 4 | - | - | `-` | SM120 Q6_K unpack + per-row INT8 Tensor Core GEMM for BF16 prefill inputs (128x128x64 W=4 S=3, 168 TFLOPs, 0 spill) |
| `sm120_q6_k_int8_mma` | `-` | `q6_k` | `-` | `-` | `17..` | `-` | `256..` | `64x128x256` | 4 | - | - | `-` | SM120 Q6_K unpack + per-row INT8 Tensor Core GEMM for FP32 prefill inputs (64x128x64 W=4 S=3, 146 TFLOPs, 0 spill) |
| `nvfp4_gemv` | `-` | `nvfp4` | `-` | `-` | `1` | `-` | `1..512` | `1x4x512` | 1 | - | - | `packed_bytes_per_thread=16` | SM120 NVFP4 GEMV short-K schedule |
| `nvfp4_gemv` | `-` | `nvfp4` | `-` | `-` | `1` | `-` | `513..2048` | `1x1x512` | 1 | - | - | `packed_bytes_per_thread=4` | SM120 NVFP4 GEMV medium-K (<=2048) single-row warp schedule |
| `nvfp4_gemv` | `-` | `nvfp4` | `-` | `-` | `1` | `-` | `2049..4096` | `1x1x1024` | 1 | - | - | `packed_bytes_per_thread=4` | SM120 NVFP4 GEMV medium-K (<=4096) single-row warp schedule |
| `nvfp4_gemv` | `-` | `nvfp4` | `-` | `-` | `1` | `1..256` | `8192` | `1x2x256` | 1 | - | - | `packed_bytes_per_thread=16` | Split narrow K=8192 NVFP4 rows across more CTAs without changing K folds |
| `nvfp4_gemv` | `-` | `nvfp4` | `-` | `-` | `1` | `-` | `4097..` | `1x4x256` | 1 | - | - | `packed_bytes_per_thread=16` | SM120 NVFP4 GEMV long-K default 4-row schedule |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `12352` | `2048` | `1x4x128` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=12352, K=2048) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `9856` | `2048` | `1x8x128` | 2 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=9856, K=2048) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `2048` | `4096` | `1x4x128` | 2 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=2048, K=4096) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `1024` | `2048` | `1x4x128` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=1024, K=2048) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `512` | `2048` | `1x4x128` | 2 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=512, K=2048) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `2048` | `512` | `1x4x128` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=2048, K=512) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `260` | `8192` | `1x4x128` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=260, K=8192, block_k=128) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `256` | `8192` | `1x4x128` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=256, K=8192, block_k=128) |
| `int8_gemv_reuse_bk32` | `-` | `q8_0` | `-` | `-` | `1` | `256..260` | `8192` | `1x1x32` | 4 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for narrow HC down with block_k=32 |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `8192` | `256` | `1x16x128` | 2 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for (N=8192, K=256) |
| `int8_gemv_reuse` | `-` | `q8_0` | `-` | `-` | `1` | `248320` | `2048` | `1x8x128` | 2 | - | - | `-` | SM120 INT8 reuse-rows GEMV tuned for vocabulary projection (N=248320, K=2048) |
| `tiled_gemm` | `-` | `-` | `-` | `-` | `1..16` | `1..64` | `256..` | `1x2x256` | 4 | - | - | `-` | Generic coalesced GEMV for narrow small-M dense projections (N<=64, K>=256, 2.8 us, 0 spill) |
| `tiled_gemm` | `-` | `-` | `-` | `-` | `1..16` | `65..1024` | `256..` | `1x4x256` | 4 | - | - | `-` | Generic coalesced GEMV for medium-N small-M dense projections (65<=N<=1024, K>=256, 3.4-4.4 us, 0 spill) |
| `tiled_gemm` | `-` | `-` | `-` | `-` | `1..16` | `1025..` | `256..` | `16x64x32` | 4 | 2 | - | `-` | Generic batch-invariant tiled MMA for wide small-M dense projections (N>1024, K>=256, 16x64x32, 223 us@M=1 / 241 us@M=8, 0 spill) |
| `tiled_gemm` | `-` | `-` | `-` | `-` | `17..` | `-` | `256..` | `64x64x32` | 4 | 2 | - | `-` | Generic multi-CTA tiled dense GEMM for prefill projections (K>=256, 64x64x32, 2 stages, 126 regs, 0 spill on FP32/BF16) |
| `q6_k_mma` | `-` | `q6_k` | `-` | `-` | `1..16` | `-` | `-` | `16x32x256` | 4 | - | - | `-` | Generic batch-invariant BF16 Tensor Core MMA for Q6_K small-M projections (16x32x256, 370 GB/s, 69 regs, 0 spill) |
| `q6_k_mma` | `-` | `q6_k` | `-` | `-` | `17..` | `-` | `-` | `64x64x256` | 4 | - | - | `-` | Generic BF16 Tensor Core MMA for Q6_K prefill projections (64x64x256, 134 regs, 0 spill) |

#### `matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · matmul"]
    n1["op: matmul"]
    n0 --> n1
    n2["w=q8_0"]
    n1 --> n2
    n3["sm120_hc8_norm_dp4a_m8 (tile=8x4x256 w=4)"]
    n2 -->|"M=1..16, fusion=hc_norm_down"| n3
    n4["sm120_hc8_norm_int8_mma (tile=64x64x128 w=4 s=2)"]
    n2 -->|"M=17.., fusion=hc_norm_down"| n4
    n5["sm120_q8_dp4a3_head (tile=1x8x1024 w=8)"]
    n2 -->|"default (*)"| n5
    n6["sm120_q8_dp4a_m8 (tile=8x4x256 w=4)"]
    n2 -->|"M=1..16, N=1..65536, K=1024.."| n6
    n7["sm120_q8_int8_mma (tile=64x64x128 w=4 s=2)"]
    n2 -->|"M=17.., N=1..512, K=2048.."| n7
    n8["sm120_q8_mma (tile=1x1x1024 w=4)"]
    n2 -->|"M=1..16, N=1..512, K=1024..2047"| n8
    n9["sm120_q8_mma (tile=8x32x256 w=4 s=2)"]
    n2 -->|"M=2..8, K=256.."| n9
    n10["sm120_q8_mma (tile=16x64x64 w=4 s=2)"]
    n2 -->|"M=1..16"| n10
    n11["sm120_q8_mma (tile=32x64x64 w=4 s=2)"]
    n2 -->|"M=17.."| n11
    n12["int8_gemv_reuse (tile=1x4x128 w=4)"]
    n2 -->|"M=1, N=12352, K=2048"| n12
    n13["int8_gemv_reuse (tile=1x8x128 w=2)"]
    n2 -->|"M=1, N=9856, K=2048"| n13
    n14["int8_gemv_reuse (tile=1x4x128 w=2)"]
    n2 -->|"M=1, N=2048, K=4096"| n14
    n15["int8_gemv_reuse (tile=1x4x128 w=4)"]
    n2 -->|"M=1, N=1024, K=2048"| n15
    n16["int8_gemv_reuse (tile=1x4x128 w=2)"]
    n2 -->|"M=1, N=512, K=2048"| n16
    n17["int8_gemv_reuse (tile=1x4x128 w=4)"]
    n2 -->|"M=1, N=2048, K=512"| n17
    n18["int8_gemv_reuse (tile=1x4x128 w=4)"]
    n2 -->|"M=1, N=260, K=8192"| n18
    n19["int8_gemv_reuse (tile=1x4x128 w=4)"]
    n2 -->|"M=1, N=256, K=8192"| n19
    n20["int8_gemv_reuse_bk32 (tile=1x1x32 w=4)"]
    n2 -->|"M=1, N=256..260, K=8192"| n20
    n21["int8_gemv_reuse (tile=1x16x128 w=2)"]
    n2 -->|"M=1, N=8192, K=256"| n21
    n22["int8_gemv_reuse (tile=1x8x128 w=2)"]
    n2 -->|"M=1, N=248320, K=2048"| n22
    n23["bfloat16"]
    n1 --> n23
    n24["sm120_contiguous (tile=16x64x32 w=4)"]
    n23 -->|"M=1, N=256.."| n24
    n25["sm120_contiguous (tile=16x64x32 w=4)"]
    n23 -->|"M=2..16"| n25
    n26["sm120_contiguous (tile=32x64x32 w=4)"]
    n23 -->|"M=17.."| n26
    n27["sm120_router_warp_fma (tile=8x4x128 w=4)"]
    n23 -->|"M=1..16, N=1..8192, K=256..16384"| n27
    n28["sm120_mma (tile=64x64x64 w=4 s=3)"]
    n23 -->|"M=17.., N=16.., K=64..16384"| n28
    n29["float32"]
    n1 --> n29
    n30["sm120_router_warp_fma (tile=8x4x128 w=4)"]
    n29 -->|"M=1..16, N=1..8192, K=256..16384"| n30
    n31["sm120_mma (tile=32x1x128 w=4)"]
    n29 -->|"M=17.., N=1..15, K=64..16384"| n31
    n32["sm120_mma (tile=32x32x64 w=4 s=3)"]
    n29 -->|"M=17.., N=16..128, K=64..16384"| n32
    n33["sm120_mma (tile=64x64x64 w=4 s=3)"]
    n29 -->|"M=17.., N=129.., K=64..16384"| n33
    n34["float16"]
    n1 --> n34
    n35["sm120_mma (tile=64x64x64 w=4 s=3)"]
    n34 -->|"M=17.., N=16.., K=64..16384"| n35
    n36["w=iq4_xs / a=q8_1"]
    n1 --> n36
    n37["nvidia_dp4a_q8_glu (tile=1x4x256 w=4 reg=96 simt_k128_order=False)"]
    n36 -->|"M=1, fusion=gate_up_glu"| n37
    n38["nvidia_dp4a_q8_glu (tile=1x4x256 w=4 reg=128 simt_k128_order=False)"]
    n36 -->|"M=2..16, fusion=gate_up_glu"| n38
    n39["nvidia_dp4a_q8 (tile=1x8x256 w=4 reg=64 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=1, N=65536.."| n39
    n40["nvidia_dp4a_q8 (tile=1x8x256 w=4 reg=64 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=2..16, N=65536.."| n40
    n41["nvidia_dp4a_q8 (tile=1x4x256 w=4 reg=56 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=1, N=1..65535, K=256..6144"| n41
    n42["nvidia_dp4a_q8 (tile=1x4x256 w=4 reg=64 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=2..16, N=1..65535, K=256..6144"| n42
    n43["nvidia_dp4a_q8 (tile=1x8x256 w=8 reg=56 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=1, N=1..65535, K=6145.."| n43
    n44["nvidia_dp4a_q8 (tile=1x4x256 w=4 reg=64 exact_div=False, quant_num_warps=4, simt_k128_order=False)"]
    n36 -->|"M=2..16, N=1..65535, K=6145.."| n44
    n45["w=iq4_xs"]
    n1 --> n45
    n46["nvidia_dp4a (tile=1x4x256 w=4 reg=96 dp4a_schedule=pipelined_cs, exact_div=False, simt_k128_order=True)"]
    n45 -->|"M=1..16, K=256..6144"| n46
    n47["nvidia_dp4a (tile=1x4x256 w=4 reg=96 dp4a_schedule=chunked_cs, exact_div=False, simt_k128_order=False)"]
    n45 -->|"M=1..16, K=6145.."| n47
    n48["w=nvfp4 / bfloat16"]
    n1 --> n48
    n49["sm120_nvfp4_gemv (tile=1x4x256 w=4)"]
    n48 -->|"M=1..15"| n49
    n50["sm120_nvfp4_mma (tile=64x64x128 w=4 s=2)"]
    n48 -->|"M=16.."| n50
    n51["w=nvfp4 / a=nvfp4 / bfloat16"]
    n1 --> n51
    n52["sm120_nvfp4_mma_w4a4 (tile=64x64x128 w=4 group_m=1, quant_groups_per_tile=64, quant_num_warps=4, quant_per_tensor_scale=True)"]
    n51 -->|"M=16..128, K=1..6144"| n52
    n53["sm120_nvfp4_mma_w4a4 (tile=64x128x128 w=4 s=2 group_m=1, quant_groups_per_tile=64, quant_num_warps=4, quant_per_tensor_scale=True)"]
    n51 -->|"M=129..255, K=1..6144"| n53
    n54["sm120_nvfp4_mma_w4a4 (tile=128x256x128 w=8 s=3 group_m=8, quant_groups_per_tile=64, quant_num_warps=4)"]
    n51 -->|"M=256.., N=4097.."| n54
    n55["sm120_nvfp4_mma_w4a4 (tile=128x128x128 w=4 s=3 group_m=8, quant_groups_per_tile=64, quant_num_warps=4)"]
    n51 -->|"M=256.., N=1..4096"| n55
    n56["w=q6_k"]
    n1 --> n56
    n57["sm120_q6_k_dp4a (tile=8x4x512 w=4)"]
    n56 -->|"M=1..16, fusion=q6_k_swiglu"| n57
    n58["sm120_q6_k_int8_mma (tile=64x64x256 w=4)"]
    n56 -->|"M=17.., fusion=q6_k_swiglu"| n58
    n59["sm120_q6_k_dp4a (tile=8x8x512 w=4)"]
    n56 -->|"M=1..16, fusion=q6_k_split"| n59
    n60["sm120_q6_k_int8_mma (tile=64x128x256 w=4)"]
    n56 -->|"M=17.., fusion=q6_k_split"| n60
    n61["sm120_q6_k_dp4a (tile=8x8x512 w=4)"]
    n56 -->|"M=1..16, N=1024.., K=512.."| n61
    n62["sm120_q6_k_dp4a (tile=8x4x512 w=4)"]
    n56 -->|"M=1..16, N=1..1023, K=512.."| n62
    n63["sm120_q6_k_int8_mma (tile=64x128x256 w=4)"]
    n56 -->|"M=17.., K=256.."| n63
    n64["q6_k_mma (tile=16x32x256 w=4)"]
    n56 -->|"M=1..16"| n64
    n65["q6_k_mma (tile=64x64x256 w=4)"]
    n56 -->|"M=17.."| n65
    n66["w=q6_k / bfloat16"]
    n1 --> n66
    n67["sm120_q6_k_int8_mma (tile=128x128x256 w=4)"]
    n66 -->|"M=17.., fusion=q6_k_split"| n67
    n68["sm120_q6_k_int8_mma (tile=128x128x256 w=4)"]
    n66 -->|"M=17.., K=256.."| n68
    n69["w=nvfp4"]
    n1 --> n69
    n70["nvfp4_gemv (tile=1x4x512 w=1 packed_bytes_per_thread=16)"]
    n69 -->|"M=1, K=1..512"| n70
    n71["nvfp4_gemv (tile=1x1x512 w=1 packed_bytes_per_thread=4)"]
    n69 -->|"M=1, K=513..2048"| n71
    n72["nvfp4_gemv (tile=1x1x1024 w=1 packed_bytes_per_thread=4)"]
    n69 -->|"M=1, K=2049..4096"| n72
    n73["nvfp4_gemv (tile=1x2x256 w=1 packed_bytes_per_thread=16)"]
    n69 -->|"M=1, N=1..256, K=8192"| n73
    n74["nvfp4_gemv (tile=1x4x256 w=1 packed_bytes_per_thread=16)"]
    n69 -->|"M=1, K=4097.."| n74
    n75["any"]
    n1 --> n75
    n76["tiled_gemm (tile=1x2x256 w=4)"]
    n75 -->|"M=1..16, N=1..64, K=256.."| n76
    n77["tiled_gemm (tile=1x4x256 w=4)"]
    n75 -->|"M=1..16, N=65..1024, K=256.."| n77
    n78["tiled_gemm (tile=16x64x32 w=4 s=2)"]
    n75 -->|"M=1..16, N=1025.., K=256.."| n78
    n79["tiled_gemm (tile=64x64x32 w=4 s=2)"]
    n75 -->|"M=17.., K=256.."| n79
```

### `residual_stream_mix` (2 rules)

| variant | w_enc | M | tile | warps | stages | rationale |
| --- | --- | --- | --- | --- | --- | --- |
| `sm120_hc8_up_tc_m8` | `q8_0` | `1..16` | `8x32x256` | 8 | - | SM120 batch-invariant INT8-TC 4-stream HC8 up-collapse for decode/verify (M<=16, TILE_N=32 w=8, 2.26ms/81L, BI=0.0, 0 spill) |
| `sm120_hc8_up_prefill` | `q8_0` | `17..` | `64x32x64` | 4 | 2 | SM120 BF16-TC 4-stream HC8 up-collapse for prefill (M>=17, 64x32x64 S=2, 1.82x faster at 14.7ms/81L, 0 spill) |

#### `residual_stream_mix` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · residual_stream_mix"]
    n1["op: residual_stream_mix"]
    n0 --> n1
    n2["w=q8_0"]
    n1 --> n2
    n3["sm120_hc8_up_tc_m8 (tile=8x32x256 w=8)"]
    n2 -->|"M=1..16"| n3
    n4["sm120_hc8_up_prefill (tile=64x32x64 w=4 s=2)"]
    n2 -->|"M=17.."| n4
```

### `grouped_matmul` (6 rules)

| variant | w_enc | a_enc | M | N | K | tile | warps | stages | extra | rationale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sm120_compact_m8` | `nvfp4` | `nvfp4` | `1..16` | `-` | `-` | `16x32x256` | 4 | 3 | `-` | SM120 compact batch-invariant W4A4 FP4 routed MoE MLP (BN=32 S=3 gate_up 2.4x faster at T=1, 0 spill) |
| `sm120_prefill_w4a4` | `nvfp4` | `nvfp4` | `17..` | `-` | `-` | `64x64x256` | 4 | 2 | `-` | SM120 flat-worklist W4A4 FP4 routed MoE MLP for prefill (64x64x256 halves weight reloads vs BM=32, 0 spill) |
| `nvfp4_gemv` | `nvfp4` | `-` | `1..16` | `-` | `512..` | `1x8x512` | 4 | - | `-` | SM120 wide coalesced NVFP4 grouped GEMV (TILE_K=512, 1 scale load/16 elems, 1.55x faster, 40 regs, 0 spill) |
| `nvfp4_gemv` | `nvfp4` | `-` | `1..16` | `-` | `-` | `1x8x256` | 4 | - | `-` | SM120 wide coalesced NVFP4 grouped GEMV fallback for K<512 routed MoE (M<=16) |
| `nvfp4_mma` | `nvfp4` | `-` | `17..` | `1..1024` | `-` | `32x64x64` | 4 | 2 | `n_tiles_per_cta=1` | SM120 expert-batched NVFP4 BF16-MMA for narrow-N prefill routed MoE (32x64x64, 1 N-tile/CTA eliminates hot-expert stragglers, 3.9x faster) |
| `nvfp4_mma` | `nvfp4` | `-` | `17..` | `1025..` | `-` | `32x64x64` | 4 | 2 | `n_tiles_per_cta=2` | SM120 expert-batched NVFP4 BF16-MMA for wide-N prefill routed MoE (32x64x64, 2 N-tiles/CTA, 1.54x faster on down) |

#### `grouped_matmul` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · grouped_matmul"]
    n1["op: grouped_matmul"]
    n0 --> n1
    n2["w=nvfp4 / a=nvfp4"]
    n1 --> n2
    n3["sm120_compact_m8 (tile=16x32x256 w=4 s=3)"]
    n2 -->|"M=1..16"| n3
    n4["sm120_prefill_w4a4 (tile=64x64x256 w=4 s=2)"]
    n2 -->|"M=17.."| n4
    n5["w=nvfp4"]
    n1 --> n5
    n6["nvfp4_gemv (tile=1x8x512 w=4)"]
    n5 -->|"M=1..16, K=512.."| n6
    n7["nvfp4_gemv (tile=1x8x256 w=4)"]
    n5 -->|"M=1..16"| n7
    n8["nvfp4_mma (tile=32x64x64 w=4 s=2 n_tiles_per_cta=1)"]
    n5 -->|"M=17.., N=1..1024"| n8
    n9["nvfp4_mma (tile=32x64x64 w=4 s=2 n_tiles_per_cta=2)"]
    n5 -->|"M=17.., N=1025.."| n9
```

### `recurrent` (6 rules)

| variant | M | tile | warps | stages | reg | rationale |
| --- | --- | --- | --- | --- | --- | --- |
| `sm120_2launch_q8` | `1` | `1x8x128` | 4 | - | 64 | SM120 2-launch fused GDN conv+gates+state+RMSNorm-SiLU+Q8_1 for single-token decode (TILE_V=8, 4 warps, 64 regs) |
| `sm120_2launch_q8` | `2..16` | `1x8x128` | 4 | - | 64 | SM120 2-launch fused GDN conv+gates+state+RMSNorm-SiLU+Q8_1 for multi-row speculative verify (2<=M<=16, TILE_V=8, 4 warps, 64 regs) |
| `sm120_conv_l2` | `-` | `1x128x1` | 4 | - | 64 | SM120 L2-prefetched GDN convolution uses 128-channel tiles, 4 warps, 64 regs |
| `sm120_chunked_wy` | `17..` | `32x32x128` | 4 | 2 | - | SM120 3-phase FP16-TC chunked-WY GDN prefill keeping 128x32 state resident in registers (2.6x faster, 0 spill) |
| `sm120_verify_scan` | `1..16` | `1x128x128` | 8 | - | - | SM120 single-pass 8-warp register-resident GDN transactional verify scan (BI=0.0, 0 spill) |
| `chunked_wy` | `17..` | `16x128x128` | 8 | - | - | Generic chunked-WY Tensor Core recurrence for GDN prefill (M>=17, BT=16, 8 warps, 180 regs, 0 spill) |

#### `recurrent` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · recurrent"]
    n1["op: recurrent"]
    n0 --> n1
    n2["sm120_2launch_q8 (tile=1x8x128 w=4 reg=64)"]
    n1 -->|"M=1"| n2
    n3["sm120_2launch_q8 (tile=1x8x128 w=4 reg=64)"]
    n1 -->|"M=2..16"| n3
    n4["sm120_conv_l2 (tile=1x128x1 w=4 reg=64)"]
    n1 -->|"default (*)"| n4
    n5["sm120_chunked_wy (tile=32x32x128 w=4 s=2)"]
    n1 -->|"M=17.."| n5
    n6["sm120_verify_scan (tile=1x128x128 w=8)"]
    n1 -->|"M=1..16"| n6
    n7["chunked_wy (tile=16x128x128 w=8)"]
    n1 -->|"M=17.."| n7
```

### `sampling` (1 rules)

| variant | tile | warps | rationale |
| --- | --- | --- | --- |
| `sm120_two_pass` | `1x1024x1` | 4 | SM120 two-pass greedy argmax uses 1024-token vocab tiles and 4 warps |

#### `sampling` Decision Tree

```{mermaid}
flowchart TD
    n0["nvidia-sm120 · sampling"]
    n1["op: sampling"]
    n0 --> n1
    n2["sm120_two_pass (tile=1x1024x1 w=4)"]
    n1 -->|"default (*)"| n2
```

## Fusion Policy

- **`[fusion]` parameters**: `enabled_patterns=['matmul_epilogue', 'conv_epilogue', 'norm_quant', 'norm_epilogue', 'norm_rope', 'elementwise_chain', 'routed_moe_mlp', 'residual_stream_mix', 'attention_epilogue'], max_live_intermediates=10, max_region_ops=20, max_sram_fraction=0.75, minimum_benefit_us=0.5, minimum_savings_bytes=1`

| pattern | action | dtype | weight_enc | rationale |
| --- | --- | --- | --- | --- |
| `residual_stream_mix` | `prefer` | - | - | Fuse Hyper-Connections norm+q8_down+q8_0 up-projection+collapse into SM120 DP4A/INT8-TC kernels |
| `routed_moe_mlp` | `prefer` | - | - | Fuse indirect-bank NVFP4 routed gate+up+SwiGLU+down+combine (+ optional gated shared expert) into SM120 W4A4 FP4 Tensor Core region |
| `residual_norm` | `prefer` | - | - | Gated residual add + LayerNorm (3-4 ops) fuses into single-pass gated_residual_norm on SM120 |
| `norm_quant` | `prefer` | - | `q8_0` | Decode RMSNorm+Q8_0 quantization elides intermediate FP32/BF16 round-trip on SM120 |
| `matmul_epilogue` | `prefer` | - | - | SM120 tiled matmul+epilogue/split kernels (q6_k_split, q6_k_swiglu, paired_glu) stream per tile, not full-row SRAM |
| `attention_epilogue` | `prefer` | - | - | Fused decode GQA regions absorb Q/K/V reshapes, QK-norm casts, RoPE, KV updates, paged attention, and output gating into one launch |
