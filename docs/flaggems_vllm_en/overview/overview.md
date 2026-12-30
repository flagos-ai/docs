# FlagGems-vLLM Overview

```{raw} html
<iframe class="flagos-arch" src="../../atlas_en/embed/flaggems-vllm.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```

**FlagGems-vLLM** is a high-performance operator library designed for vLLM inference scenarios, part of [FlagOS](https://flagos.io/Home). It provides optimized implementations of vLLM-specific fused kernels written in the [Triton](https://github.com/openai/triton) programming language (and [FlagTree](https://github.com/flagos-ai/flagtree/) for non-NVIDIA/AMD backends).

FlagGems-vLLM focuses on operators that accelerate large language model (LLM) inference in vLLM, including:

- **MoE (Mixture of Experts) operators**: `moe_align_block_size`, `grouped_topk`, `fused_experts_impl`, `topk_softmax`, `dispatch_fused_moe_kernel`
- **Fused attention kernels**: `flash_attention_forward`, `flash_attn_varlen_func`, `triton_unified_attention`, `flash_mla`, `sparse_attn_triton`, `parallel_nsa`
- **Quantization operators**: `per_token_group_quant_fp8`, `scaled_int8_quant`, `fp8_fp4_mqa_logits`, `act_quant_triton`, `triton_scaled_mm`
- **RoPE and normalization fusions**: `fused_add_rms_norm`, `fused_inv_rope_fp8_quant`, `apply_rotary_pos_emb`, `fused_q_kv_rmsnorm`, `mrope`
- **Activation fusions**: `gelu_and_mul`, `silu_and_mul`, `geglu`, `swiglu`
- **Model-specific kernels**: Qwen4 (`qwen4_*`), DeepSeek-v4 (`stage_deepseek_v4_*`, `fused_deepseek_v4_*`), RWKV (`rwkv_*`), MiniMax M3 (`fp32_router_gemm`, `topk_sigmoid`, `fused_minimax_m3_*`)
- **Flash Linear Attention (FLA)**: `chunk_kda`, `chunk_gated_delta_rule`, `fused_recurrent_gated_delta_rule`, `parallel_nsa_compression`
- **DSA / sparse attention**: `bucket_sort_topk`, `cp_gather_indexer_k_quant_cache`, `indexer_k_quant_and_cache`, `flash_mla_sparse_fwd`

The current release registers **254 operators** in `conf/operators.yaml`, exported through the `flaggems_vllm` Python package.

## Relationship with FlagGems and vllm-plugin-fl

The three repositories work together in the FlagOS ecosystem:

- **[FlagGems](https://github.com/flagos-ai/FlagGems)**: General-purpose operator library providing PyTorch operator replacements via `flag_gems.enable()` / `flag_gems.use_gems()`. **FlagGems-vLLM depends on FlagGems**, and several FlagGems-vLLM operators invoke FlagGems operators internally (e.g. `flag_gems.bmm_out`, `flag_gems.mm_w8a8_int8`, `reshape_and_cache_flash`).
- **FlagGems-vLLM** (this project): Specialized and fused operator library optimized for vLLM inference scenarios, exposed through the `flaggems_vllm` package. It supports **direct invocation only** (`flaggems_vllm.<op>()`); it does **not** register into PyTorch dispatch and does **not** expose `flaggems_vllm.use_gems`.
- **[vllm-plugin-fl](https://github.com/flagos-ai/vllm-plugin-fl)**: vLLM plugin layer that calls `flag_gems.enable()` for general ops and imports `flaggems_vllm.<op>()` for vLLM fused kernels.

**Call flow**:

```text
vLLM
    -> vllm-plugin-fl
            -> flag_gems.enable()            # general PyTorch op replacements
            -> flaggems_vllm.<op>()          # vLLM-specific fused kernels
                                                   (some ops call flag_gems internally)
```

## Supported Backends

FlagGems-vLLM supports **17 hardware backends** (16 non-NVIDIA plus NVIDIA):

- **NVIDIA**: Ampere/Hopper, pre-tuned autotune configs, TLE fast paths via FlagTree (maturity ★★★★★)
- **AMD**: ROCm GPUs, OpenAI Triton (maturity ★★★☆☆)
- **Ascend** (Huawei): Ascend 910B/950DT, requires FlagTree (maturity ★★☆☆☆)
- **Hygon** (DCU), **MetaX** (C-series), **Moore Threads** (MTT), **Iluvatar** (CoreX), **Cambricon** (MLU), **Enflame** (GCU), **Kunlunxin** (XPU)
- **T-Head** (PPU), **Tsingmicro**, **Biren**, **SpacemiT**, **Sunrise** (vendor images, `--no-venv` install)
- **AIPU**, **ARM**

Backend selection is automatic based on detected hardware, or can be forced via `DNN_VENDOR` / `FLAGGEMS_VENDOR`. See [Non-NVIDIA Backends](../user_guide/usage.md#non-nvidia-backends) for per-vendor setup.

EVAS/EPOCH100 backend support is **planned (FEP-0218, Provisional)** and is not yet available in this release.

## Compiler: Triton vs FlagTree

- **OpenAI Triton**: Works on NVIDIA and AMD (ROCm).
- **[FlagTree](https://github.com/flagos-ai/flagtree/)**: Supports all 17 backends via vendor-specific codegen and provides TLE (warp-specialization) fast paths used by several operators (e.g. sparse FlashMLA prefill). Without FlagTree these operators fall back to portable kernels that are correct but noticeably slower.

## Quick Example

```python
import torch
import flag_gems
import flaggems_vllm

# Enable FlagGems general operators (prerequisite)
flag_gems.enable()

# MoE token alignment
num_tokens = 128
topk = 2
num_experts = 16
block_size = 32

topk_ids = torch.randint(
    low=0, high=num_experts,
    size=(num_tokens, topk),
    device='cuda', dtype=torch.int32
)

sorted_ids, expert_ids, num_tokens_post_pad = flaggems_vllm.moe_align_block_size(
    topk_ids=topk_ids,
    block_size=block_size,
    num_experts=num_experts,
)
print(f"Aligned: {sorted_ids.shape}, experts: {expert_ids.shape}, padded tokens: {num_tokens_post_pad}")
```

## Next Steps

- [Features](features.md) — key features and design rules
- [Install FlagGems-vLLM](../getting_started/install.md)
- [Basic Usage](../user_guide/usage.md)
- [Operator List](../reference/operator_list.md) — 254 registered operators

```{toctree}
:hidden:

features.md
```
