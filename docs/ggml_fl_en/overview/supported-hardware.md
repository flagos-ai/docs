# Supported hardware, models and operators

## Hardware providers

| Provider | Device name | Execution stack | `MUL_MAT` weight types | Model classes tested across revisions |
| --- | --- | --- | --- | --- |
| **SpacemiT K3** (A100 AI cores) | `FlagOS:SpacemiT:0` | `spine-runtime` (`libspert`) + RVV 1.0 / IME2 (INT8/INT4/INT5 + FP16 dense `Q4_0`/`Q4_1`/`Q4_K` + lossless `BF16` and 3-D `q4_k_native_32x256` + compact `Q6_K` LM-head, ABI v4) | `Q4_0`, `Q4_1`, `Q4_K`, `Q5_0`, `Q5_K`, `Q8_0`, `Q6_K`, `BF16`, `F32` (plus 3-D expert `MUL_MAT_ID` for MoE) | Dense `Q4_0` / `Q4_K_M` (Llama / Qwen3), Hybrid GDN (Qwen3.5), MoE (`Qwen3.6-35B-A3B`), QSA + Hybrid GDN + MoE (`Qwen4-35B-A3B` `Q4_0` / `Q4_K_M`; MTP replay functional at `splits = 1`) |
| **Iluvatar BI-V150** (`ivcore11`, WIP) | `FlagOS:Iluvatar:0` | CoreX Driver API (`libcuda.so` only) + FlagGems (`_iluvatar`), `FlagGems-vllm` and `tools/kernels/` AOT `.cubin` (`triton.compile` + CoreX SME + autotune) + CoreX graph capture | `F32`, `F16`, `BF16` (`linear_kernel` with CoreX SME, `mv_ws` small-M GEMV, `mv_kernel`, `bmm_kernel`), plus `Q4_0` (W4A16 decode and 2-step dequant+linear prefill) and `Q8_0` (W8A16) via load-time lossless repacking (and 3-D expert `MUL_MAT_ID` for MoE) | Dense FP16 (`Qwen3-0.6B/4B-F16`), Dense `Q4_0`/`Q8_0` (`Qwen3-0.6B/4B-Q4_0`, `Qwen3-0.6B-Q8_0`), MoE `Q4_0` (`OLMoE-1B-7B-Q4_0`), Hybrid GDN (`Qwen3.5-0.8B-Q8_0`) |

:::{note}
**ggml-fl v0.1.0 hardware acceptance covered cloud SpacemiT K3 only.** The release includes the Iluvatar CoreX provider for BI-V150 as a work in progress (WIP). CoreX integration was checked with a mock driver on the host; BI-V150 hardware was outside this round. All BI-V150 measurements come from earlier hardware tests.
:::

## Supported models

ggml-fl loads standard GGUF files through `llama.cpp`; which architectures run on a provider follows from its operator coverage — anything the provider does not implement falls back to `ggml-cpu`. The table lists the model families exercised in hardware testing.

| Model | Architecture | Quantization | Providers covered | Status |
| --- | --- | --- | --- | --- |
| Qwen3-0.6B / 4B | Dense (Llama / Qwen3) | `Q4_0`, `Q4_K_M`, `Q8_0`, `F16` | SpacemiT K3, Iluvatar BI-V150 | Measured on both providers |
| Qwen3.5 | Hybrid GDN | `Q4_0`, `Q4_K_M` | SpacemiT K3 | Measured |
| Qwen3.5-0.8B | Hybrid GDN | `Q8_0` | Iluvatar BI-V150 | Measured |
| Qwen3.6-35B-A3B | MoE | `Q4_0`, `UD-Q4_K_M` | SpacemiT K3 | Measured with 2 short requests per quant (`d0`) |
| Qwen4-35B-A3B | QSA + hybrid GDN + MoE | `Q4_0`, `Q4_K_M` | SpacemiT K3 | Measured; MTP replay functional at `splits = 1` |
| OLMoE-1B-7B | MoE | `Q4_0` | Iluvatar BI-V150 | Measured |

Dense, hybrid GDN and MoE graphs are all covered; models outside this list run wherever the operators they need are implemented, with the remaining operators executing on `ggml-cpu`.

## Weight conversion on SpacemiT K3

**SpacemiT K3 load-time weight conversion behavior:** `Q4_0`, `Q5_0`, `Q8_0` and `BF16` (`bf16_32x8` with static-scale panel trailer) repack losslessly. `Q4_1` is lossless in `q4_1_min_32x256` for 3-D experts with `K % 256 == 0` (falling back to `plain` otherwise) and for 2-D weights with `K % 256 == 0` (unless `FLAGOS_SPACEMIT_DENSE_Q4_1=q8`); 2-D `Q4_1` weights with `N % 32 == 0, K % 32 == 0` otherwise use lossy `Q8_0` requantization (`q4_1_q8_0_32x32`). `Q4_K` defaults to lossless `q4_k_native_32x256` (`4736 B` per `32x256` tile) for 3-D `MUL_MAT_ID` experts (`FLAGOS_SPACEMIT_Q4_K_LAYOUT=native`, opt-out `=q41`), and uses lossy `Q41Block<32, 32, 2>` for 2-D dense `Q4_K`; `Q5_K` uses lossy integer zero-point conversion (`nrow_block_q5_1<32>`). `Q6_K` uses lossless `q6_k_compact_32x256` for `output.weight` / `token_embd.weight` or `N >= 32768` weights under default `FLAGOS_SPACEMIT_Q6_COMPACT=auto` (or all 2-D `Q6_K` under `=all`), and lossy `Q8_0` requantization otherwise. 2-D `F32` MoE router weights (`*ffn_gate_inp*.weight`, excluding `shexp`, with `N % 32 == 0, K % 32 == 0`) are quantized to `Q8_0` by default (lossy; set `FLAGOS_SPACEMIT_ROUTER=f32` to keep plain `F32`).

## Operator coverage

| Category | SpacemiT K3 (`FlagOS:SpacemiT:0`, 40 ops) | Iluvatar BI-V150 (`FlagOS:Iluvatar:0`, 31 ops, FlagGems `_iluvatar`) |
| --- | --- | --- |
| **Elementwise and activations** | `ADD`, `MUL`, `SCALE`, `FILL` (`F32`/`F16`), `CLAMP`, `DIV`, `ABS`, `SQRT`, `SGN`, `SWIGLU`, `SILU`, `SIGMOID`, `SOFTPLUS` | `ADD`, `MUL`, `SCALE`, `FILL`, `CLAMP`, `DIV`, `SWIGLU`, `SILU`, `SIGMOID`, `SOFTPLUS`, `GELU`, `GELU_ERF`, `RELU` |
| **Normalization and softmax** | `RMS_NORM` (+ fused `RMS_NORM+MUL`), `L2_NORM`, `SOFT_MAX`, `SUM_ROWS`, `DSV4_HC_PRE`, `DSV4_HC_POST` | `RMS_NORM`, `NORM` (LayerNorm), `L2_NORM`, `SOFT_MAX`, `SUM_ROWS` |
| **Positional and attention** | `ROPE`, `FLASH_ATTN_EXT` (`F16` K/V, head dim up to 256, IME2 `vfwmadot` tiled prefill, shared KV prepacking for eligible `D=128` and `D=256` prefill, `D=256` pipelined decode, QSA `kv_rows`), `LIGHTNING_INDEXER` (head-folded IME2), `TOP_K`, `TOP_K_MASK`, `ggml_internal_top_k_rows` | `ROPE` (`NORMAL`, `NEOX`, `MROPE`, `IMROPE`), `FLASH_ATTN_EXT` (`F16` K/V `d=64, 128, 256`; `BF16` K/V `d=64, 128`; `F32` K/V `d=64, 128` (`g=1, 2, 4`); mask-scheduled CoreX-SME prefill v2 for `F16`/`BF16` `d=64, 128` + GQA-grouped masked Split-KV decode for `F16`/`BF16`) |
| **Recurrent / state-space** | `SSM_CONV`, `CONV_2D_DW`, `GATED_DELTA_NET` (chunk-32 IME2 `c_qk` prefill, delayed-update RVV, 10-input replay for MTP/rollback) | `SSM_CONV`, `GATED_DELTA_NET` (via FlagGems `_iluvatar` + `FlagGems-vllm`) |
| **Projections and MoE** | `MUL_MAT`, `MUL_MAT_ID`, `MUL_MAT_HADAMARD`, `ARGSORT` | `MUL_MAT` (`F32`/`F16`/`BF16` + W4A16 `Q4_0` / W8A16 `Q8_0`), `MUL_MAT_ID` (dense + W4A16/W8A16 MoE), `ARGSORT` |
| **Tensor and indexing** | `GET_ROWS` (`F32`/`F16`/`BF16`/quantized incl. `IQ4_NL`), `SET_ROWS`, `CPY`, `CONT` (`F32`/`F16`/`BF16`/`I32`/`I16`), `DUP`, `CONCAT` (dim `0`/`1`), `REPEAT`, `PAD` | `GET_ROWS`, `SET_ROWS`, `CPY`, `CONT`, `DUP`, `CONCAT` (native or `_copy_kernel` fallback) |

Operator names above follow `test-backend-ops` case naming. Unsupported ops automatically fall back to `ggml-cpu` via `ggml_backend_sched`.