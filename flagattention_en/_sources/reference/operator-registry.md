# Operator Registry

The complete registry, including stages, tests and benchmark entry points, is maintained at [FlagAttention conf/operators.yaml](https://github.com/flagos-ai/FlagAttention/blob/main/conf/operators.yaml).

> [!IMPORTANT]
> Only FlashAttention and Piecewise Attention are currently marked `stable`; all other operator families are `alpha`, and their arguments and backend constraints may still change.

| Operator family | Public import | Main layout / use | Gradient support | Stage |
| --- | --- | --- | --- | --- |
| FlashAttention | `flag_attn.flash_attention` | Dense attention; `q: [B,Hq,M,D]`, `k/v: [B,Hkv,N,D]`; MQA/GQA, dropout, auxiliary outputs | Forward + backward | Stable |
| Piecewise Attention | `flag_attn.piecewise_attention` | Dense attention with two Q/K pairs selected by token distance | Forward + backward | Stable |
| Split-KV FlashAttention | `flag_attn.flash_attention_split_kv` | Long-KV decoding and low-query-parallelism workloads | Forward | Alpha |
| Paged Attention | `flag_attn.paged_attention` | Single-token queries over a paged KV cache | Forward | Alpha |
| MiniMax M3 sparse attention | Six `flag_attn.minimax_m3_*` functions | 128-token page scoring, top-k selection, sparse prefill and decode | Inference | Alpha |
| Parallel NSA | `flag_attn.parallel_nsa`, `flag_attn.parallel_nsa_compression` | Native sparse attention and compression; fixed or packed variable lengths | Forward + backward | Alpha |
| InfLLM-V2 | `flag_attn.infllmv2_attention`, `infllmv2_decode` | Continuous-packed causal prefill with block selection, plus variable-length decode | Forward + backward (prefill) | Alpha |
| Parallel MoBA | `flag_attn.parallel_moba` | Variable-length Mixture-of-Block-Attention with causal chunk routing | Forward + backward | Alpha |
| Hy3 attention | `flag_attn.hy3_attention` | FP8 paged block-sparse prefill and six BF16/FP8 decode variants; prepare inputs through `flag_attn.hy3_attention_prepare()` using the `Hy3*Inputs` contracts | Inference | Alpha |
| Inkling FA4 relative attention | `flag_attn.inkling_fa4_rel_attention` | Paged varlen attention with relative-position logits; Triton and Hopper TLE | Inference | Alpha |
| Chunk GLA | `flag_attn.chunk_gla` | Recurrent gated linear attention; `[B,T,H,D]`, fixed or packed variable lengths | Forward + backward | Alpha |
| Chunk Gated Delta Rule | `flag_attn.chunk_gated_delta_rule` | Chunked delta-rule recurrence; head-first or sequence-first | Forward | Alpha |
| GDN2 | `flag_attn.chunk_gdn2` | Chunked GDN2 prefill with native Triton/TLE and vendor paths | Forward / inference | Alpha |
| Kimi Delta Attention | `flag_attn.chunk_kda` | Specialized chunked KDA inference; constraints depend on the active backend | Inference | Alpha |
| Log-Linear Attention | `flag_attn.log_linear_attn`, `chunk_log_linear_attn` | Dense log-linear attention with multi-level gate scales; TLE kernels, plus a native Triton kernel on Ascend | Forward | Alpha |
| Parallax | `flag_attn.parallel_parallax` | Parameterized local linear attention; prefill, decode and KV-cache decode stages | Forward + backward (prefill) | Alpha |
| Wall Attention | `flag_attn.parallel_wall_attn` | Gated windowed attention with optional sink bias and packed variable lengths | Forward + backward | Alpha |
| SageAttention | `flag_attn.sage_attention`, `from flag_attn.sageattention import per_block_int8` | Per-block INT8 Q/K quantization and attention; HND or NHD layout | Forward | Alpha |
| DiffKV attention | `flag_attn.diffkv_attention` | Paged decode with asymmetric K/V head dimensions; Triton and TLE paths | Inference | Alpha |
| Forgetting Attention | `flag_attn.parallel_forgetting_attn` | Attention with per-token log forget gates; Ascend, Hopper TLE, or portable Triton | Forward | Alpha |
| Fused AttnRes | `flag_attn.fused_attnres` | Softmax mixing of RMS-normalized residual sources, with optional fused output RMSNorm | Inference | Alpha |

**Inkling FA4 backend selection.** `backend=` accepts `"auto"` (default), `"triton"` or `"tle"`; `INKLING_FA4_BACKEND` sets the same choice. Auto prefers TLE and falls back to Triton when TLE is unavailable or the layout is unsupported.

## Vendor backend overrides

Backend routing is operator-specific and name-based. Each vendor package declares an `_OPERATOR_EXPORTS` table; a public API resolves to the vendor implementation when that table names it, and otherwise keeps the generic Triton implementation. A declared override that fails to import or run is an error rather than a silent fallback. The generic implementations target NVIDIA, so `_nvidia` declares no overrides and supplies only tuning configuration.

The two `stable` dense families (FlashAttention and Piecewise Attention) have no vendor overrides and run their generic Triton kernels on every backend.

| Backend package | Device | Operator families with vendor implementations |
| --- | --- | --- |
| `_nvidia` | `cuda` | None; generic Triton paths plus `tune_configs.yaml` |
| `_metax` | `cuda` | MiniMax M3, SageAttention, NSA, GLA, KDA, GDN2, AttnRes |
| `_hygon` | `cuda` | MiniMax M3, SageAttention, NSA, GLA, KDA, AttnRes, and a private `mla` family |
| `_mthreads` | `musa` | MiniMax M3, SageAttention, NSA, GLA, KDA, GDN2, MoBA |
| `_enflame` | `gcu` | MiniMax M3, SageAttention, NSA, GLA, KDA, GDN2, AttnRes, Parallax |
| `_ascend` | `npu` | Gated Delta Rule, Parallax, GDN2, SageAttention, Log-Linear Attention, Forgetting Attention, InfLLM-V2 |
| `_thead` | `cuda` | MiniMax M3, Wall Attention |
| `_iluvatar` | `cuda` | None declared yet |

Vendor-specific development interfaces under `flag_attn.runtime.backend._*` are not treated as stable public APIs.
