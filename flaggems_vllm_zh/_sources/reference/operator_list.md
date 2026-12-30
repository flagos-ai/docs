# 算子列表

FlagGems-vLLM 在 `conf/operators.yaml` 中注册 **254 个算子**。
启用 `flag_gems.enable()` 后,通过 `flaggems_vllm.<op>()` 直接调用。

## 成熟度阶段

每个算子在 `conf/operators.yaml` 中通过 `stages` 字段记录成熟度演进历史。
算子的**当前**成熟度为其 `stages` 列表的最后一项。
当前阶段分布(根据 `conf/operators.yaml` 机械计算):

- **stable**: 33 个
- **beta**: 100 个
- **alpha**: 120 个
- **removed**: 1 个

阶段含义:

- **alpha**: 实验性,API 可能变更
- **beta**: API 稳定,性能调优进行中
- **stable**: 生产就绪,经过性能验证
- **removed**: 已从当前版本移除

## MoE(混合专家)

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `dispatch_fused_moe_kernel` | Accelerates neural network training by combining token routing (dispatch/all-to-all communication), expert computation (GEMM), and result... | 融合, Activation, vLLM | beta=5.0, stable=5.3 |
| `grouped_topk` | A specialized routing mechanism used in Mixture-of-Experts (MoE) models (like DeepSeek-V3/R1) to select top-k experts by first grouping t... | 融合, NoCPU, vLLM | stable=5.0 |
| `megamoe_fp8_hygon` | BW1101 FP8 W8A8 expert-parallel MegaMoE with persistent CTA dispatch, fused expert projections and SwiGLU, HIP IPC, and ordered top-k com... | 融合, vLLM, MoE | alpha=5.5 |
| `megamoe_int8` | Fused multi-rank expert-parallel W8A8 MegaMoE for Hygon accelerators, combining routing, two expert GEMMs, DUSHMEM communication, and Top... | 融合, vLLM, MoE | alpha=5.5 |
| `moe_align_block_size` | Aligns token distribution across experts to the requested block size. | 融合, vLLM | beta=0.4 |
| `moe_align_block_size_triton` | Aligns the token distribution across experts to be compatible with block size for matrix multiplication. | 融合, Reduction, vLLM | beta=4.0, stable=4.2 |
| `moe_sum` | An implementation of Mixture of Experts (MoE) with sum-based aggregation instead of the more common weighted average. | 融合, Reduction, vLLM | stable=4.2 |
| `topk_sigmoid` | Selects MoE experts using sigmoid scores and optional correction bias. Returns uncorrected weights with optional normalization and scalin... | 融合, vLLM | alpha=5.5 |
| `topk_softmax` | Selects MoE experts using softmax scores and optional correction bias. Returns uncorrected weights with optional normalization and marks ... | 融合, vLLM | stable=4.0 |
| `topk_softplus_sqrt` | Fused softplus + sqrt + top-k selection and optional renormalization for MoE gating in models like DeepSeek-V3/V4. | 融合, KernelGen, vLLM | beta=5.3 |

## 注意力

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `chunk_gated_delta_rule_fwd` | The forward case for `ChunkGatedDeltaRuleFunction` with Flash Linear Attention (FLA). On Hygon DCU (gfx936), uses a pure-Triton register-... | 融合, FLA | alpha=5.0, beta=5.3 |
| `chunk_gated_delta_rule_fwd_intra_npu` | The intra-chunk stage of the gated delta rule for Ascend 950DT (A5 / arch35), triton-ascend only. Two interchangeable implementations of ... | FLA | alpha=5.4 |
| `chunk_kda` | Kimi Delta Attention (KDA) prefill for vLLM inference, with sequence-first Q/K/V, gate and beta inputs, optional initial state and variab... | 融合, FLA | beta=0.3 |
| `chunk_kda_fwd` | KDA prefill forward for vLLM inference. Chunked delta-rule attention over sequence-first Q/K/V with a log2 gate and a pre-sigmoided beta:... | 融合, FLA | alpha=5.4 |
| `chunk_kda_fwd_intra` | KDA pre-WY causal QK scores and triangular inverse from cumulative log2 gates. | 融合, FLA | beta=0.4.0 |
| `chunk_kda_fwd_intra_token_parallel` | Forward-only token-parallel diagonal sub-blocks for Kimi Delta Attention. Writes Aqk/Akk in place and preserves their unwritten regions. | 融合, FLA | alpha=5.4 |
| `chunk_kda_fwd_with_cumulative_g` | KDA prefill forward for an already gated, chunk-local cumulative log2 gate and a pre-sigmoided beta, matching the vLLM inference entry of... | 融合, FLA | beta=0.3 |
| `chunk_kda_scaled_dot_kkt_fwd` | Causal KDA KKT and QKT matrices from cumulative log2 gates. | 融合, FLA | alpha=5.4 |
| `chunk_kda_with_fused_gate` | KDA prefill with fused softplus gate and 64-token chunks; V-first final state and aliased value output. | 融合, FLA | beta=0.3 |
| `chunk_kda_with_fused_gate_fwd` | KDA prefill with the softplus gate, the beta sigmoid and the chunk cumsum fused into the intra-chunk kernels. Takes raw gate logits and r... | 融合, FLA | alpha=5.4 |
| `compute_slot_mappings` | Parallel slot-mapping computation for paged KV caches with Context Parallelism interleaving and trailing pad fill. Includes an Ascend 2D ... | 融合, TLE, vLLM | alpha=5.4 |
| `concat_and_cache_mla` | Writes the latent and RoPE value into KV cache for Multi-head Latent Attention forward case. | 融合, MLA | beta=3.0 |
| `fused_kda_gate_beta` | KDA gate and beta activation in one pass: softplus gate scaled by A_log plus the sigmoid of the raw beta logits, both written as FP32 ten... | 融合, FLA | alpha=5.4 |
| `fused_kv_compress_norm_rope_insert_sparse_attn_cutedsl` | Compress overlapping four-token groups in the DeepSeek V4 paged state cache, apply weighted RMSNorm and interleaved RoPE, and write packe... | 融合, vLLM, DeepSeekV4 | beta=0.3 |
| `fused_recurrent_gated_delta_rule` | Recurrent gated delta rule with [pool, HV, V, K] state, strided QKV, variable-length sequences and speculative-decoding state tables. Sup... | 融合, FLA | alpha=5.0, beta=5.3 |
| `fused_recurrent_kda` | Kimi Delta Attention (KDA) decode for vLLM inference with key-wise gate decay, optional QK L2 normalization, scalar/vector beta and an FP... | 融合, FLA | beta=0.3 |
| `fused_recurrent_kda_fwd` | Kimi-K3 / KimiLinear recurrent KDA forward with optional in-kernel bounded or softplus gate activation, beta sigmoid, QK L2 normalization... | 融合, FLA, vLLM | alpha=5.5 |
| `fused_recurrent_kda_packed_decode` | Kimi-K3 / KimiLinear single-token packed post-conv KDA decode with fused QK L2 normalization, bounded or softplus gate activation, beta s... | 融合, FLA, vLLM | alpha=5.5 |
| `fused_sigmoid_gating_delta_rule_update` | Fused sigmoid-gating recurrent delta-rule update (GDN and KDA) with [pool, HV, V, K] state, varlen continuous batching, and speculative-d... | 融合, FLA, vLLM | alpha=5.5 |
| `gather_conv_state` | Stages the rows used by a batch out of the block-strided Kimi Delta Attention (KDA) short-convolution state cache into a contiguous buffe... | 融合, FLA, TLE | alpha=5.4 |
| `gather_kda_state` | Gathers selected KDA/Mamba recurrent-state rows from a paged cache [N, *S] into a contiguous [B, *S] tensor matching vllm-ascend v0.32.0r... | 融合, FLA | alpha=5.4 |
| `gdn_950dt_triton_ascend` | Gated delta rule for Ascend 950DT (A5 / arch35), triton-ascend only. Two forward entries sharing the packed TND layout of the aclnn ops: ... | 融合, FLA | alpha=5.4 |
| `gdn_w8a16` | Gated DeltaNet recurrence with dynamically quantized FP8 E4M3 or INT8 state, per-value-channel FP32 scales, BF16/FP16 activations and FP3... | 融合, FLA, Attention, 量化, NoCPU | alpha=5.4 |
| `insert_context_kv` | Insert normalized DeepSeek V4 context KV into BF16, full FP8 or quantized paged caches through the existing fused query/KV operators. | 融合, vLLM | alpha=5.4 |
| `kda_gate_cumsum_triton` | Fused Triton replacement for the AscendC kda_gate_cumsum operator: computes the safe sigmoid gates of Kimi Delta Attention and their in-c... | 融合, FLA, TLE | alpha=5.4 |
| `kda_recoverssm_verify` | Verify one Kimi-K3 KDA speculative window per request against its checkpointed SSM state without modifying the checkpoint, and write per-... | 融合, vLLM | beta=0.4 |
| `kv_rmsnorm_rope_cache` | Fused KV RMSNorm + RoPE + paged-KV cache writeback: splits a fused KV projection, applies RMSNorm to the RMS half and rotary position emb... | 融合, TLE, vLLM, 归一化 | alpha=5.4 |
| `lightning_attention` | MiniMax causal linear attention prefill with FP32 KV snapshots every 256 tokens. | 融合, vLLM | alpha=5.5 |
| `lightning_attention_decode` | MiniMax single-token decode with in-place updates to the selected KV cache slots. | 融合, vLLM | alpha=5.5 |
| `lightning_indexer` | Triton/TLE TND Lightning Indexer for Ascend and Hygon, aligned with torch_npu.npu_lightning_indexer across PA_BSND and TND key layouts, F... | 融合, TLE, DSA, vLLM | alpha=5.4 |
| `mega_mla` | Single-kernel Ascend 910B FlagTree TLE implementation of the fused DeepSeek-V4.1 MLA and DSA decode step: Q and KV projections, RMSNorm, ... | 融合, TLE, MLA, DSA, DeepSeekV4 | alpha=5.5 |
| `megapreattention` | BF16 tensor-parallel AllGather and gated QKV projection with Gemma RMSNorm, interleaved MRoPE, and in-place paged KV insertion on PPU and... | 融合, vLLM | alpha=5.4 |
| `paged_kv_block_gather` | Gather paged KV blocks into contiguous sequence-major storage. | 融合, attention | beta=3.0 |
| `paged_kv_block_gather_packed` | Gather a packed token window of BF16 indexer keys directly from a paged KV cache on MetaX. | 融合, attention | alpha=5.4 |
| `qsa_prepare` | Horizontally-fused Qwen4Exp QSA prepare: Gemma RMSNorm and MRoPE for the indexer Q/K, the compressed-key pool, the state-ring commit, and... | 融合, vLLM | beta=5.3 |
| `qsa_select_paged_prefill` | Select compressed QSA key groups for packed prefill queries from a paged cache. Supports BF16 and FP8 E4M3FN on NVIDIA SM90, MThreads MUS... | 融合, vLLM | beta=0.4 |
| `quant_lightning_indexer` | Triton/TLE quantized INT8 TND Lightning Indexer for Ascend and Hygon, aligned with torch.ops._C_ascend.npu_vllm_quant_lightning_indexer a... | 融合, TLE, DSA, vLLM, NoCPU | alpha=5.4 |
| `recompute_w_u_fwd` | Recomputes chunked WY representation outputs (w, u) and chunk-end gated keys (kg) for Kimi Delta Attention (KDA) linear attention forward... | 融合, FLA, vLLM | beta=0.4 |
| `reshape_and_cache` | Store the key/value token states into the pre-allcated kv_cache buffers of paged attention. | 融合, vLLM | stable=3.0 |
| `reshape_and_cache_flash` | Store the key/value token states into the pre-allcated kv_cache buffers of paged attention. | 融合 | stable=3.0 |
| `reshape_and_cache_flash_strided` | Write unquantized keys and values into independently strided paged cache views on Sunrise PTPU. | 融合, vLLM | alpha=0.3 |
| `scatter_conv_state` | Restores the staged rows back into the block-strided KDA short-convolution state cache after the AscendC conv operator in one pass, skipp... | 融合, FLA, TLE | alpha=5.4 |
| `scatter_kda_state` | Scatters [B, *S] KDA/Mamba recurrent states in place into a paged [N, *S] cache matching vllm-ascend scatter_states (torch_npu.npu_scatte... | 融合, FLA | alpha=5.4 |
| `sparse_attn_sharedkv` | DeepSeekV4 shared-KV sparse attention in three modes: SWA (sliding window over the recent original KV), CFA (window plus the contiguous c... | 融合, TLE, vLLM, DeepSeekV4, Attention | alpha=5.4 |
| `triton_reshape_and_cache_flash` | In-place Flash 4D and head-major KV writes with ordinary or global E4M3 FP8 storage. | 融合, vLLM | alpha=0.1 |
| `triton_reshape_and_cache_flash_per_token_head_quant` | Quantize paged K and V per token and KV head, updating separate data and FP32 scale caches in place. | 融合, vLLM | beta=0.3 |

## 神经网络

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `add_rms_norm` | Add two inputs element-wise and apply Root Mean Square Layer Normalization. | aten, KernelGen, 归一化 | alpha=5.4 |
| `apply_bad_words` | Masks logits for tokens that would complete configured bad-word sequences. | 融合, vLLM | alpha=5.5 |
| `apply_grammar_bitmask` | Apply packed grammar bitmasks in place to the logits rows selected by a per-row request/position mapping, masking forbidden tokens with -... | 融合, vLLM | alpha=5.6 |
| `apply_logit_bias` | Apply allowed-token filtering, per-token logit biases, and minimum-length stop-token masking to vLLM sampling logits in place. | 融合, vLLM | alpha=5.4 |
| `apply_min_p` | Filter logits in place using per-request minimum probability ratios. | vLLM, Sampling | alpha=5.4 |
| `apply_repetition_penalties` | Modifies logit tensors in place to penalize tokens that have already appeared in the generated sequence. | 融合, vLLM | stable=5.0 |
| `apply_rotary_pos_emb` | A method to incorporate positional information into the Transformer architecture. Rotary Positional Embedding (RoPE) applies position-dep... | 融合 | stable=2.0 |
| `apply_thinking_budget` | Update reasoning-marker caches and force the budgeted end token. | 融合, vLLM | alpha=5.4 |
| `apply_trace_tokens` | Overwrite sampled tokens with request-specific trace tokens at the current decode step. | 融合, vLLM | alpha=5.4 |
| `bf16_paged_mqa_logits` | Compute multi-head weighted ReLU attention logits on paged BF16 KV cache. Uses shape-specialized Triton kernels for H=32 and H=64 with ze... | 融合, KernelGen | alpha=5.4 |
| `bf16_paged_mqa_prefill_logits` | Weighted BF16 paged MQA logits with per-query start and end bounds and whole-page skipping on MetaX C550. | 融合, Attention, vLLM | alpha=5.4 |
| `bucket_sort_topk` | A wrapper of the TLE version and the Triton version bucket-sort topk operation. | 融合, DSA | beta=5.3 |
| `build_flashinfer_mixed_sparse_indices` | Build decode-first mixed SWA and compressed sparse indices and per-token lengths for DeepSeek V4 FlashInfer attention. | 融合, Attention, vLLM, DeepSeekV4 | alpha=5.5 |
| `cast_sigmoid` | Element-wise sigmoid with explicit output and compute dtype, used for vLLM grouped-topk gating scores. Precisions: FP16, BF16 and FP32. | vLLM, pointwise | beta=0.3 |
| `causal_conv1d_fn` | Causal depthwise conv1d prefill for vLLM continuous batching with variable-length sequences across Ascend A5 and Hygon DCU. Reads a [chan... | 融合, vLLM, tle | beta=0.3 |
| `causal_conv1d_update` | Causal depthwise conv1d decode for vLLM batched or variable-length tokens across Ascend A5 and Hygon DCU, including optional bias, SiLU a... | 融合, vLLM, tle | beta=0.3 |
| `chunk_kda_fwd_h` | Ascend prepared KDA H stage with resident FP32 VK state and BF16 snapshots. | 融合, vLLM, FLA | beta=5.3 |
| `combine_topk_swa_indices` | Combines compressed top-k sparse attention indices with sliding-window attention indices for DeepSeekV4 attention. | 融合, Attention, vLLM, DeepSeekV4 | beta=5.3 |
| `compressor` | Compressor operator of the Ascend sparse-attention indexer: projects the input with the kv/gate weights, writes kv/score states into the ... | 融合, vLLM, Attention | alpha=5.4 |
| `compute_global_topk_indices_and_lens` | Converts local top-k sparse attention indices to global KV-cache indices and computes valid top-k lengths for DeepSeekV4 attention. | 融合, Attention, vLLM, DeepSeekV4 | beta=5.3 |
| `compute_topk_scores` | Collect sampled and top-k token scores and sampled-token ranks for vLLM. | 融合, vLLM | alpha=0.3 |
| `cooperative_topk` | Select exact top-k indices from FP32 logits through vLLM's in-place interface, with Ascend, Iluvatar, and MThreads fast paths. Supports u... | 融合, NoCPU, vLLM, DSA | alpha=5.4 |
| `cross_entropy_loss` | Computes the cross entropy loss between input logits and target. | 融合, Reduction | stable=2.0, removed=3.0 |
| `dequantize_and_gather_k_cache` | Dequantizes FP8 K-cache entries and gathers them into a BF16 tensor for DeepSeekV4 attention. | 融合, Attention, vLLM, DeepSeekV4 | beta=5.3 |
| `dgeglu` | Gaussian Error Gated Linear Unit with GELU activation instead of sigmoid function. This is for the backward case. | 融合, Transformer | alpha=4.2, beta=5.0, stable=5.0 |
| `draft_watermarking_mask` | Deduplicate committed and draft contexts before watermark sampling. | vLLM, Sampling | alpha=5.4 |
| `dreglu` | Rectified Gated Linear Unit is a variant of GLU that uses ReLU instead of the sigmoid function for gating. This is the backward case. | 融合, Transformer | alpha=4.2, beta=5.3 |
| `dsv41_o_proj` | DeepSeek-V4.1 attention output projection (wo_a stage): inverse GPT-J RoPE + per-128 FP8 quant + grouped block-scaled FP8 GEMM. Hopper re... | 融合, vLLM, DeepSeekV4 | alpha=5.4 |
| `dsv4_topk` | Selects and normalizes six dynamic experts for DeepSeek-V4 routing. | 融合, vLLM | beta=0.4.0 |
| `dswiglu` | Swish-Gated Linear Unit, a variant of GLU with the Swish activation function. This is for the backward case. | 融合, Transformer | alpha=5.0, beta=5.3 |
| `flash_attention_bsnd` | Ascend BSND FlashAttention with pure Triton/TLE and custom CANN TLE raw implementations (pure_tle, cann_fp32, cann_fp16_bm256). Supports ... | 融合, vLLM, Ascend, NoCPU | alpha=0.4.0 |
| `flash_attention_forward` | Forward pass of FlashAttention computing scaled dot-product attention. | aten, NoCPU | stable=3.0 |
| `flash_attn_varlen_func` | Compute attention for sequences of variable lengths within a single batch. Eliminating the need for padding. | aten, Attention, FlashAttention | stable=3.1 |
| `flash_attn_varlen_func_w8a8` | W8A8 variable-length FlashAttention-2 with FP16/BF16 output. Precisions: FP8 (block-wise FP8 Q/K/V with per-block descales; NVIDIA Hopper... | NoCPU, 融合, Attention, FlashAttention, 量化 | beta=5.3 |
| `flash_attn_varlen_opt_func` | A variant of `flash_attn_varlen_func` that has `lse` as an optional parameter. | aten, Attention, FlashAttention | beta=5.3 |
| `flash_mla` | A variant of Multi-head Latent Attention (MLA). | 融合, Attention, vLLM | stable=3.0 |
| `flash_mla_sparse_fwd` | Part of the FlashMLA. | 融合, Attention, vLLM | alpha=5.3 |
| `flash_mla_sparse_fwd_w8a8` | Sparse MLA decoding with per-token scales for 8-bit query and KV NoPE, floating-point RoPE, and a shared key/value cache. The precision c... | 融合, Attention, vLLM | alpha=5.4 |
| `flash_mla_sparse_spatial_prefill` | BF16 paged sparse MLA prefill with a token union across four queries and per-query TopK multiplicity on MetaX C550. | 融合, Attention, vLLM | alpha=5.4 |
| `flash_mla_with_kvcache` | Dense and sparse Multi-head Latent Attention decoding with a paged KV cache. | 融合, Attention, vLLM | alpha=5.4 |
| `flash_mla_with_kvcache_w8a8` | Dense MLA decode with a per-token-scaled 8-bit CKV cache and backend-specific implementations. | 融合, Attention | alpha=5.4 |
| `fp8_einsum` | Block-scaled bhr,hdr->bhd contraction. Precisions: FP8 (NVIDIA Hopper, vLLM DeepGEMM fp8_einsum) and INT8 with per-token-group activation... | 融合, vLLM, DeepSeekV4 | alpha=5.4 |
| `fp8_fp4_mqa_logits` | Compute weighted MQA logits with FP8 quantized Q and K tensors. Uses head-batched tiled dot products with K reuse for high throughput on ... | 融合, vLLM, KernelGen | alpha=5.1 |
| `fp8_fp4_paged_mqa_logits` | Compute paged multi-query attention logits from FP8 queries against FP8/FP4 paged KV cache with per-token scaling. Used in DeepSeek-V4 de... | 融合, vLLM, DeepSeekV4, KernelGen | beta=5.3 |
| `from_logits` | Capture the finite-logit support of active sampling rows: compact ascending token ids, full finite counts, and a packed one-bit-per-token... | 融合, vLLM, Sampling | alpha=5.6 |
| `fused_add_rms_norm` | Add two inputs element-wise and apply Root Mean Square Layer Normalization. | 融合, 归一化 | stable=2.0 |
| `fused_deepseek_v4_kv_rope_insert` | DeepSeekV4 KV-only GPT-J RoPE and paged cache insertion. Triton implementation matching the native vLLM CUDA semantics. Supports BF16, pe... | 融合, vLLM, DeepSeekV4 | alpha=5.5 |
| `fused_deepseek_v4_qnorm_rope_kv_rope_full_cache_bf16_insert` | Apply optional per-head RMSNorm and GPT-J RoPE to DeepSeek V4 queries and insert rotated KV rows into a paged BF16 full cache. | 融合, vLLM, DeepSeekV4 | beta=0.3 |
| `fused_deepseek_v4_qnorm_rope_kv_rope_full_cache_fp8_insert` | Horizontally-fused DeepseekV4-MLA full-cache path. Optional weight-free RMSNorm + GPT-J RoPE for Q, GPT-J RoPE + per-tensor FP8 (e4m3) qu... | 融合, vLLM, DeepSeekV4 | alpha=5.5 |
| `fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert` | Horizontally-fused DeepseekV4-MLA. per-head RMSNorm + GPT-J RoPE for Q, and GPT-J RoPE + UE8M0 FP8 quant + paged cache insert for KV, all... | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert_v2` | fused_deepseek_v4_qnorm_rope_kv_rope_quant_insert adapted for vllm 0.32.0 | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `fused_experts_impl` | An implementation of fused MoE. | 融合, vLLM, MoE | beta=5.3 |
| `fused_indexer_k_norm` | GLM5Next indexer FP32 LayerNorm with FP32 weight and bias, followed by a cast to the input dtype. Supports two-dimensional FP16/BF16/FP32... | 融合, Attention, vLLM | alpha=5.4 |
| `fused_indexer_q_rope_quant` | Applies RoPE to sparse indexer Q, quantizes it to FP8 or MXFP4, and folds indexer weights for DeepSeekV4 attention. | 融合, Attention, vLLM, DeepSeekV4 | beta=5.4 |
| `fused_kda_gate` | KDA gate activation with optional bias, softplus, and bounded sigmoid. | 融合, vLLM | beta=0.4 |
| `fused_kda_gate_chunk_cumsum` | KDA gate activation followed by chunk-local inclusive prefix sums in log2 space. | 融合, vLLM | beta=0.4 |
| `fused_marlin_moe_w4a16` | Fused mixture-of-experts computation with 4-bit weights and 16-bit activations. Precisions: GPTQ INT4 (uint4b8) and MXFP4. | 融合, vLLM, MoE | alpha=5.4 |
| `fused_marlin_moe_w8a16` | Fused mixture-of-experts computation with 8-bit weights and 16-bit activations. Precisions: FP8 (E4M3) and INT8 (uint8b128). | 融合, vLLM, MoE | alpha=5.4 |
| `fused_minimax_m3_qknorm_rope_kv_insert` | Fuse MiniMax M3 QK RMSNorm, NeoX RoPE and paged KV and index cache insertion. | 融合, vLLM | beta=0.4.0 |
| `fused_mla_kv_concat` | Fused MLA KV concat: rotate the q/k pe parts (NeoX or interleaved) and append [kv_c \| k_pe] to the paged MLA cache at slot_mapping, opti... | 融合, Attention, vLLM, MLA | beta=5.3 |
| `fused_moe` | The generic interface for fused MoE. | 融合, vLLM, MoE | beta=5.3 |
| `fused_moe_lora` | Apply expert- and adapter-specific LoRA updates to routed MoE outputs. | 融合, vLLM, MoE | alpha=5.4 |
| `fused_norm_rope` | DeepSeek-V3.2 (DSA) preprocessing in one launch: Q RMSNorm, KV RMSNorm plus interleaved RoPE with a fused concat-and-cache MLA insert (bf... | 融合, vLLM, DeepSeekV3.2 | alpha=5.4 |
| `fused_q` | Fuse MQA query RoPE and FP8 packing with indexer query RoPE, UE8M0 quantization, and index-weight scaling. Includes H20 scheduling. Inclu... | 融合, vLLM, KernelGen | alpha=5.4 |
| `fused_q_cutedsl` | DeepSeek-V3.2 fused query path: quantizes the MQA NoPE part, applies RoPE to the PE part and packs both into an FP8 MQA query; optionally... | 融合, Attention, vLLM, DSA, 量化 | beta=5.3 |
| `fused_q_kv_rmsnorm` | Applies RMSNorm to Q and KV tensors in a single fused kernel for DeepSeekV4 attention. | 融合, Attention, vLLM, DeepSeekV4 | beta=5.3 |
| `fused_qk_norm_rope` | Applies RMSNorm to Q and K followed by rotary position embedding in place on the packed QKV buffer, for DeepSeek MLA attention; supports ... | 融合, Attention, vLLM, MLA | beta=5.3 |
| `fused_qk_rmsnorm_rope_gate` | Fuses Q/K RMSNorm, NeoX partial rotary embedding and the Qwen-style attention output gate in one kernel over packed Q and K tensors. ``po... | 融合, Attention, vLLM, Qwen | beta=5.3 |
| `fused_save_compress_norm` | DeepSeek V4.1 compressed-KV state saving, learned softmax pooling and RMSNorm. CR2 maintains one ring state block per request so token gr... | 融合, vLLM, DeepSeekV4 | alpha=5.5 |
| `gate_sigmoid_mul` | Applies the sigmoid output gate to Kimi-K3 MLA attention output. | 融合, vLLM | beta=0.3 |
| `gather_block_tables` | Gathers per-request block-table rows selected by an index mapping into destination block tables for each KV-cache group, zeroing padded r... | 融合, vLLM | alpha=5.5 |
| `gather_draft_sampled` | Gather logits-aligned draft tokens and positions for speculative verification. | vLLM, Sampling | alpha=5.4 |
| `gather_sampler_output` | Pack and restore batch-sharded tokens, counts, and logprobs around vLLM all-gather. | vLLM, Sampling | alpha=5.4 |
| `geglu` | Gaussian Error Gated Linear Unit with GELU activation instead of sigmoid function. | 融合, Activation, Transformer | alpha=4.2, beta=5.3 |
| `gelu_and_mul` | An activation function for GeGLU. | 融合, pointwise, Activation | stable=2.0 |
| `gemma4_fused_routing_kernel_triton` | Gemma 4 MoE top-k softmax routing with learned per-expert scales and padding. | 融合, NoCPU, MoE | alpha=5.4 |
| `gemma_rms_norm` | RMSNorm variant used by the Gemma model family. Unlike standard RMSNorm, the learnable weight is offset by one: the output is `(1 + w) * ... | 融合, NoCPU, 归一化 | alpha=5.4 |
| `gptq_shuffle` | In-place GPTQ packed-weight column shuffle matching vLLM's torch.ops._C.gptq_shuffle for 2/3/4/8-bit weights (8-bit is the identity). | 融合, vLLM | alpha=5.6 |
| `grouped_gemma_rmsnorm` | Grouped Gemma RMS normalization with shared or per-group affine weights. | 融合, vLLM, 归一化 | beta=0.3 |
| `hc_collapse` | BF16 hyperconnection streams reduced with FP32 pre-mix weights. | 融合, vLLM | beta=0.4.0 |
| `hc_combine_norm` | Fuse optional HC sigmoid-gated residual combination with per-branch Gemma RMSNorm, preserving the residual-dtype materialization before F... | 融合, vLLM, 归一化 | beta=0.3 |
| `hc_down_silu` | BF16 HC down projection with FP32 accumulation and SiLU after BF16 rounding. | 融合, vLLM | beta=0.3 |
| `hc_expand` | Expand each mHC input row into hc_mult identical streams while loading the source row once. The output is contiguous [tokens, hc_mult, hi... | 融合, vLLM, DeepSeekV4, DSA | alpha=5.5 |
| `hc_gate_mix` | Average sigmoid-gated HC branches in FP32 and return the input dtype. | 融合, vLLM, Reduction | beta=0.3 |
| `hc_head_fused_kernel` | The head fusion kernel for MHC (Manifold-Constrained Hyper-Connections). This fused implementation computes RMS-normalized hidden states ... | 融合, vLLM, DSA | beta=5.2, stable=5.3 |
| `hc_silu` | Apply SiLU to the FP32 input divided by HC and return the input dtype. | 融合, vLLM, Pointwise | beta=0.3 |
| `hc_split_sinkhorn` | Splits the mHC mix coefficients into the pre/post gates and the comb matrix, then runs the Sinkhorn normalisation on the comb matrix. | 融合, vLLM, DSA | beta=0.3 |
| `hc_split_sinkhorn_forward` | Computes a differentiable approximation of the Wasserstein distance (Optimal Transport) between two probability distributions or point cl... | 融合 | beta=5.3 |
| `indexer_epilogue` | Fused post-topk epilogue for the GLM lightning indexer: expands the selected pool ids to token ids, appends the causal tail and writes th... | 融合, vLLM, TLE, DSA | alpha=5.4 |
| `instance_norm` | Apply Instance Normalization independently for each channel in every data sample within a batch. | 融合 | stable=2.2, removed=3.0, beta=5.3 |
| `kpool_state_compress` | Dual-platform (Ascend/Hygon) v0/v1/v2 fused fast path for the GLM5 Next A3 indexer pre-compress sequence: writes each active token's full... | 融合, vLLM | alpha=5.4 |
| `lora_expand` | Project grouped token rows through per-adapter LoRA B weights into output slices. | 融合, vLLM | beta=0.3 |
| `mamba_mixer` | Triton implementation of the Mamba mixer operator for vLLM inference. | 融合, vLLM | alpha=5.4 |
| `mamba_mixer2` | NVIDIA, MThreads, T-Head, MetaX, Hygon and Ascend 910B Mamba2 convolution and SSM forward with prefill, ordinary and speculative decode, ... | 融合, vLLM, NoCPU | alpha=5.4 |
| `matmul_persistent` | vLLM batch-invariant matmul for NVIDIA, Ascend, Hygon, Moore Threads and T-Head PPU accelerators. | vLLM, KernelGen | alpha=5.4 |
| `megagate` | Fuses BF16 router projection and model-specific DeepSeek/Qwen top-k routing in one kernel launch on NVIDIA Hopper (TLE) and Moore Threads... | 融合, TLE, vLLM, MoE, DeepSeek, Qwen | alpha=5.4 |
| `megamhc` | BF16 MegaMHC for the DeepSeek-V4-Flash Normal post-to-pre path on NVIDIA Hopper, Hygon gfx936, and T-Head PPU. Fuses mHC post, projection... | 融合, TLE, vLLM | alpha=5.4 |
| `mhc_bwd` | The backward case for MHC (Manifold-Constrained Hyper-Connections). This is the Triton implmentation for Sinkhorn implicit CG differentia... | 融合, vLLM, DSA | beta=5.3 |
| `mhc_post` | Triton implementation of mHC Post operator (optimized v3). | 融合, vLLM, DSA | beta=5.3 |
| `mhc_pre` | Triton implementation of mHC Pre operator (optimized v2). | 融合, vLLM, DSA | beta=5.3 |
| `mhc_pre_broadcast` | Triton implementation of mHC Pre Broadcast operator (hc_mult=4). | 融合, vLLM | beta=5.3 |
| `mhc_pre_norm_small` | Ascend small-row GLM5Next FP32-projection mHC Pre with BF16-premix RMSNorm. | 融合, vLLM | beta=5.3 |
| `mhc_shifted_post_pre` | DSV4.1 shifted mHC boundary: applies the previous sublayer's post/comb coefficients, then emits the next post/comb/pre coefficient set, t... | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `minimax_m3_sparse_attn` | MiniMax M3 block-sparse GQA prefill attention over packed paged KV (one 128-token page per sparse block). Dispatches to FlagAttention's f... | 融合, Attention, vLLM | alpha=5.4 |
| `minimax_m3_sparse_attn_decode` | MiniMax M3 block-sparse GQA decode attention; split-K over the selected blocks with an LSE merge. Dispatches to FlagAttention's flag_attn... | 融合, Attention, vLLM | alpha=5.4 |
| `minimax_qknorm_rope_cache` | MiniMax M3 Gemma RMSNorm, NeoX RoPE and separate paged cache insertion. | 融合 | beta=0.4.0 |
| `mla_prefill` | Multi-head Latent Attention prefill over ragged batches with distinct qk and v head dimensions. | 融合, Attention, MLA, vLLM | alpha=5.4 |
| `moe_permute` | Stable vLLM 0.32 grouped-MoE token permutation implemented with Triton. NVIDIA CUDA, MUSA, PPU, MetaX and Hygon FP16/BF16/FP32/FP8 E4M3/E... | 融合, vLLM, NoCPU | alpha=5.4 |
| `moe_unpermute` | vLLM 0.32 NVIDIA CUDA/MUSA/PPU/MetaX/Hygon/Ascend MoE expert-output gather and FP32 fused weighted top-k reduction. FP16/BF16/FP32, FP8 E... | 融合, vLLM, NoCPU | alpha=5.4 |
| `mrope` | Applies multi-modal rotary positional embeddings to query and key tensors, using temporal, height, and width sections. | 融合, vLLM | beta=5.3 |
| `muse_spark_mul_tanh_soft_cap` | Computes soft_cap_temp * tanh(input * multiplier / soft_cap_temp) in fp32 with a fused kernel, matching vLLM's torch.ops._C.muse_spark_mu... | 融合, vLLM | alpha=5.6 |
| `ngram_compute_n_gram_ids` | Compute concatenated (offset) n-gram embedding ids for ragged prefill batches, matching vLLM's torch.ops._C.ngram_compute_n_gram_ids. | 融合, vLLM | alpha=5.6 |
| `pack_seq_triton` | Pack variable-length token sequences into a padded batched tensor. | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `pad_trailing_draft_slots` | Pad trailing stale slot mappings in place for multi-module MTP. | vLLM, SpecDecode | alpha=5.4 |
| `paged_scatter_triton` | Scatters token rows into paged caches by slot index in a single kernel, skipping invalid slots inside the kernel. Replaces the torch wher... | 融合, vLLM, TLE | alpha=5.4 |
| `persistent_topk` | vLLM-compatible persistent topk decode. Triton implementation supporting three dispatch tiers (decode/medium/large) based on seq_len, wit... | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `ple_conv` | Upstream-compatible Qwen4Exp PLE dilated short convolution. Writes SiLU(conv) into residual (optionally fused with outer residual) and up... | 融合, vLLM, Qwen4Exp, NoCPU | beta=0.3 |
| `ple_gate` | Fuses grouped RMS normalization and PLE gating for Qwen4Exp inference. Returns the gated value and its grouped RMS-normalized result. | 融合, vLLM, Qwen4Exp, NoCPU | beta=0.4.0 |
| `qsa_compress_groups_with_ratio` | Pools QSA raw-key groups across the compressor-state ring and current token rows, returning compressed keys and their packed first positi... | 融合, vLLM | alpha=5.5 |
| `qsa_select_paged_decode` | QSA (Qwen4Exp / Qwen3.8-Flash-Next sparse attention) indexer decode-step block selection: scores the visible compressed blocks of each re... | 融合, Attention, vLLM | alpha=5.5 |
| `qsa_sparse_paged_attention` | Computes sparse grouped-query attention over paged BF16 or FP8 KV caches using packed token indices, with fused output gating. | 融合, Attention, vLLM | alpha=5.5 |
| `quantize_and_insert_k_cache` | vLLM 0.32 DeepSeek V4 paged K-cache insertion on NVIDIA/MUSA/PPU/MetaX/Hygon and Ascend 910B. The Ascend Triton kernel encodes E4M3 in so... | 融合, vLLM, NoCPU | alpha=5.4 |
| `reglu` | Rectified Gated Linear Unit is a variant of GLU that uses ReLU instead of the sigmoid function for gating. | 融合, Transformer | alpha=4.2, beta=5.3 |
| `rejection_sample` | Ordinary chain speculative decoding rejection verification with residual and bonus sampling. | 融合, vLLM, speculative-decoding | beta=5.5 |
| `select_candidate_blocks_cooperative` | DeepSeek-V4.1 decode candidate-block selection. Triton port of vLLM's select_candidate_blocks_cooperative: per-block NaN-propagating max ... | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `skip_layer_norm` | An optimized operation used in Transformer models to improve performance by combining residual connection (skip connection) addition and ... | 融合, Transformer | stable=2.0 |
| `sparse_attn_triton` | Sparse attention with attention-sink. | 融合, NoCPU | beta=5.3 |
| `split_kv_compress_norm_rope_insert_sparse_attn_cutedsl` | Compress 128 paged DeepSeek-V4 state rows into the caller's FP32 workspace, apply weighted RMSNorm and RoPE, and write packed or full KV ... | 融合, vLLM, DeepSeekV4 | beta=0.3 |
| `stage_deepseek_v4_mega_moe_inputs` | Stages DeepSeekV4 Mega-MoE inputs by quantizing hidden states to FP8 with UE8M0 scales and copying top-k indices and weights to output bu... | 融合, DeepSeekV4, MoE | alpha=5.4 |
| `swiglu` | Swish-Gated Linear Unit, a variant of GLU with the Swish activation function. | 融合, Transformer | stable=5.0 |
| `top_k_per_row_decode` | Triton top-K per row for DeepSeek V4 decode-phase token selection. Radix-select based approach with three dispatch tiers for different vo... | 融合, vLLM, DeepSeekV4, KernelGen | beta=5.3 |
| `top_k_per_row_prefill` | Triton top-K per row for DeepSeek V4 sparse attention prefill phase. Replaces vLLM persistent_topk CUDA kernel with in-place masking + ad... | 融合, KernelGen | beta=5.3 |
| `top_k_top_p` | Per-row top-k / top-p filtering of [batch, vocab] sampling logits: masked positions become -inf and kept positions keep their logit value... | 融合, vLLM | alpha=5.4 |
| `triton_ihc_post` | iHC gated residual scatter with unfused FP32 multiply and addition. | 融合, vLLM | beta=5.4 |
| `triton_ihc_pre` | iHC RMS-normalized FP32 gates and pre-gated channel reduction. | 融合, vLLM | beta=5.4 |
| `triton_lighting_indexer_k_tiled_interface` | Part of FP8 MQA framework. It is currently not exposed as an operator for use. | 融合, DSA | alpha=5.3 |
| `unpack_seq_triton` | Unpack a packed sequence tensor back to its original variable-length form. | 融合, vLLM, DeepSeekV4 | beta=5.3 |
| `v2_apply_grammar_bitmask` | Apply packed vLLM V2 structured-output masks to logits in place. | 融合, vLLM | alpha=5.4 |
| `v2_apply_penalties` | Apply vLLM V2 sampling penalties to logits in place. | 融合, vLLM | alpha=5.4 |
| `v2_apply_temperature` | Scale vLLM V2 Ascend logits by per-request temperature in place. | 融合, vLLM | alpha=5.4 |
| `v2_gumbel_rng` | Triton Murmur3 hash and uniform draws for vLLM V2 Gumbel sampling on Ascend. | vLLM | alpha=5.4 |
| `v2_penalty_bincount` | Rebuild packed prompt bits and output counts for vLLM V2. | vLLM | alpha=5.4 |
| `vocab_parallel_embedding` | Gather the embedding rows owned by the current tensor-parallel rank and write zero rows for tokens owned by other ranks, matching vLLM's ... | 融合, vLLM | alpha=5.6 |
| `weight_norm` | Reparameterizes a module's weight tensor by decoupling its magnitude (g) from its direction (v). It is a hook that compute the actual wei... | 融合 | stable=3.0 |
| `weight_norm_interface` | Apply weight normalization to neural network layers, decoupling the magnitued of a weight tensor from its direction. It is used to stabil... | aten, 融合 | stable=2.2 |
| `weight_norm_interface_backward` | Computes the gradients for weight normalization during the backward pass. It calculates the necessary derivatives for updating both the m... | aten, 融合 | stable=3.0 |

## 量化

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `act_quant_triton` | This is a fused operator. | 融合 | beta=5.3 |
| `convert_fp8` | Element-wise conversion between FP16/BF16/FP32 and FP8 E4M3 cache storage with a scalar scale factor, matching vLLM's _C_cache_ops.conver... | vLLM, 量化 | alpha=0.4 |
| `cp_gather_indexer_k_quant_cache` | This is a fused operator that gathers FP8 K cache values and scales. | 融合, vLLM | beta=5.3 |
| `deep_gemm_fp8_o_proj` | DeepSeek-V4 attention output projection: inverse RoPE, group-wise FP8 quantization, block-wise FP8 einsum over the o-LoRA weights, then w... | 融合, Attention, vLLM, DeepSeekV4 | beta=5.4 |
| `fused_inv_rope_fp8_quant` | Apply inverse RoPE and group-wise quantization to attention output. Precisions: FP8 and INT8 (Ascend NPU). | 融合, Attention, vLLM, DeepSeekV4 | beta=5.4 |
| `fused_kimi_k3_mla_decode_q_concat_ds_mla_insert` | Concatenate Kimi-K3 decode queries and store scaled E4M3FN latent groups, four FP32 scales and the positional key in a 656-byte paged cac... | 融合, vLLM | beta=0.3 |
| `fused_kimi_k3_mla_key_concat_ds_mla_insert` | Build Kimi-K3 prefill full keys, optionally apply RoPE to Q in place, and insert latent keys into paged 656-byte E4M3FN MLA cache records. | 融合, vLLM, Attention | beta=0.3 |
| `indexer_k_quant_and_cache` | This is a fused operator that quantizes K tensors and writes them into the FP8 KV cache. | 融合, vLLM | beta=5.3 |
| `per_token_group_quant_fp8` | Function to perform per-token-group quantization on an input tensor `x`. It converts the tensor values into signed float8 values and retu... | NoCPU, vLLM | alpha=4.2, beta=5.3 |
| `per_token_quant_int8` | Quantize each input token to signed INT8 with a per-token FP32 scale, matching vLLM symmetric quantization and halfway-away-from-zero rou... | NoCPU, vLLM | alpha=5.4 |
| `silu_and_mul_dynamic_int8_quant` | Fuse BF16 SwiGLU and symmetric per-token INT8 quantization on MetaX. | 融合, vLLM, 量化 | beta=0.4.0 |
| `silu_mul_per_token_group_quant_fp8_colmajor` | Fused SiLU times up projection and per-token group-128 FP8 quantization with column-major FP32 scales. Aligns with vLLM 0.23; supports co... | 融合, NoCPU, vLLM | alpha=5.4 |
| `swiglu_group_quant` | SwiGLU fused with block-wise FP8 quantization for Ascend 950DT (A5 / arch35). The implementation lives under `runtime/backend/_ascend/a5/... | 融合, vLLM, 量化, MoE | beta=0.3 |

## 数学

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `beam_search_score` | Computes beam search scores by adding cumulative log probabilities with new token scores. | KernelGen, 融合 | alpha=5.4 |
| `beam_search_score_` | In-place version of beam search score computation. | KernelGen, 融合 | alpha=5.4 |
| `fused_indexer_weight_scale` | Scale floating-point indexer weights by FP32 query scales and a scalar. Returns FP32 per-token, per-head weights. | 融合, vLLM | alpha=5.4 |
| `mul` | Multiplies `input` by `other`. | aten, pointwise | stable=1.0 |
| `mul_` | The in-place version of `mul()`. | aten, pointwise | stable=2.2 |

## 激活

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `silu_and_mul` | A custom operator in vLLM as activation function for SwiGLU. | 融合, pointwise, vLLM | stable=2.0 |
| `silu_and_mul_out` | A variant of `silu_and_mul` with an extra `out` argument. | 融合, pointwise, vLLM | stable=2.0 |
| `silu_and_mul_quant` | A fused operator that applies SiLU-and-multiply and quantizes the result to FP8 in one pass, or to INT8 on back ends without FP8 storage ... | 融合, pointwise, vLLM | beta=5.3 |
| `silu_and_mul_quant_out` | A variant of `silu_and_mul_quant` with an extra `out` argument; the output dtype picks FP8 storage, or INT8 where the back end has no FP8... | 融合, pointwise, vLLM | beta=5.3 |
| `silu_and_mul_with_clamp` | A custom operator in vLLM as activation function for SwiGLU. | 融合, pointwise, vLLM | stable=5.3 |
| `silu_and_mul_with_clamp_out` | A variant of `silu_and_mul_with_clamp` with an extra `out` argument. | 融合, pointwise, vLLM | stable=5.3 |

## 归约

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `bincount` | Count the frequency of each value in an array of non-negative integers. | aten, pointwise, KernelGen | stable=5.0 |
| `group_list_cumsum` | Computes expert token-count offsets (cumsum) for expert-parallel MoE routing. The aclnn cumsum dispatch has no AI_CORE path for integer d... | 融合, MoE, Reduction, TLE | alpha=5.4 |

## BLAS

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `bmm_w8a8` | Channel-wise scaled signed INT8 batched matrix multiplication on PPU. | 融合, vLLM | alpha=5.5 |
| `grouped_matmul` | Grouped matrix multiplication of consecutive row groups for Ascend and Hygon. X is [M, K] and holds the rows of G groups one after anothe... | TLE, MoE, vLLM | alpha=5.5 |
| `lora_shrink` | Project hidden states into each token's LoRA rank space and write the scaled results in place. | 融合, vLLM | beta=0.3 |
| `marlin_gemm` | Marlin quantized GEMM supporting W4A16 chunked quantization for efficient inference with quantized weights and FP16/BF16 activations. | 融合, vLLM, 量化 | alpha=5.5 |
| `mv` | Performs a matrix-vector product of the matrix `input` and the vector `vec`. | aten | stable=2.0 |
| `outer` | Computes outer product of self and the input vector. If the self tensor is a vector of size `n` and the input tensor is a vector of size ... | 融合 | stable=2.0 |
| `run_kda_projection_overlap` | Kimi-K3 TP8 decode input projections on NVIDIA SM90, T-Head PPU, MThreads MUSA, MetaX, Hygon and Ascend, vLLM 0.32.0. On Ascend 910B4-1 (... | 融合, vLLM, NoCPU | alpha=5.5 |
| `try_low_latency_gemm` | Shape-selected low-latency BF16 GEMM for Kimi-K3 decode projections (x[M, K] @ weight[N, K].T with M <= 16). Dispatch is by local (N, K) ... | 融合, vLLM, KimiK3 | alpha=5.5 |
| `w8a8_block_matmul` | Matrix multiplication with block-wise scaled INT8 or FP8 activations and weights. | 融合, vLLM | alpha=5.5 |

## LinearAlg

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `cutlass_scaled_mm` | Scaled matrix multiplication with per-tensor or per-token quantization scales. | 融合, vLLM | beta=5.0 |
| `indexer_gemm_score` | Dual-platform (Ascend/Hygon) v0/v1/v2 GEMM-form scorer for the GLM lightning indexer: computes FP32 head-weighted query scores against a ... | 融合, vLLM, DSA | alpha=5.4 |

## Indexing

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `expand_pools_and_append_tail` | Expand identity-mapped history pools and append an incomplete token tail. | 融合, vLLM | beta=0.3 |

## DataMovement

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `fused_kimi_k3_mla_decode_q_concat_kv_cache_insert` | Concatenate Kimi-K3 decode queries and insert each valid token's latent key into the paged cache, optionally applying interleaved RoPE. S... | 融合, vLLM | beta=0.3 |
| `fused_kimi_k3_mla_key_concat_kv_cache_insert` | Assemble per-head Kimi-K3 prefill keys and insert shared latent keys into the paged cache. Optionally rotate the query and key tails with... | 融合, Attention, vLLM | beta=0.3 |
| `fused_kimi_k3_mla_kv_concat` | Copy Kimi-K3 NoPE keys and broadcast the shared PE component into a caller-provided contiguous full-key output, preserving FP16/BF16 bits... | 融合, vLLM | beta=5.4 |
| `pad_indexer_heads` | Append zero heads to GLM5Next FP8 queries and per-head weights with bit-preserving copies. | vLLM | beta=0.3 |
| `zero_block_ids` | Clears the KV cache pages of the requested block IDs for every layer, head group and virtual block split in one launch. The host precompu... | vLLM, Attention | alpha=0.4 |

## Distributed

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `fused_matmul_reduce_scatter` | Persistent TLE GEMM overlapped with hierarchical FlagCX reduce-scatter. Matches the symm_mem argument signature; currently inference-only... | 融合, vLLM | alpha=5.4 |

## FLA

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `fused_recurrent_gated_delta_rule_packed_decode` | vLLM 0.24.0 packed single-token gated delta rule decode. | 融合 | alpha=5.4 |

## Sampling

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `get_num_sampled_and_rejected` | Update sampled and rejected token counts per request. | 融合 | beta=0.3 |
| `gumbel_sample` | Stateless Murmur3 Gumbel-max sampling from logits for vLLM Model Runner V2, with request temperatures, draft streams, bias and pre-temper... | 融合, vLLM | alpha=5.4 |

## Pointwise

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `hc_combine` | Pure hyperconnection combine with optional FP32 sigmoid injection gating. | 融合 | beta=0.3 |

## RWKV

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `rwkv_ka_fusion` | Merges, aligns, and enhances features from different data sources or spatial directions using the efficient, linear-time RWKV framework. | 融合 | stable=4.1 |
| `rwkv_mm_sparsity` | Optimized, lossless sparse matrix multiplication in RWKV-7 models. | 融合 | stable=4.1 |

## DSA

| 算子 | 描述 | 标签 | 阶段 |
|----------|-------------|--------|-------|
| `sparse_flash_attention` | Ascend shared-KV MLA with the vLLM-Ascend SFA interface and tuple outputs. FP16/BF16, BSND/TND and paged caches, block sparsity and right... | 融合, vLLM, Ascend | alpha=0.1.0 |
| `sparse_mla_fwd_interface` | A generic interface for sparse MLA (Multi-head Latent Attention) for DeepSeek v3/v3.2. It is currently not exposed as a standalone operat... | 融合 | beta=5.0, stable=5.3 |

## 用法

```python
import flag_gems
import flaggems_vllm

# 启用 FlagGems 通用算子
flag_gems.enable()

# 直接调用 FlagGems-vLLM 融合算子
topk_weights, topk_ids = flaggems_vllm.grouped_topk(
    scores, n_group=4, topk_group=2, topk=2, renormalize=True)
```

