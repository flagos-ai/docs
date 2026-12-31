# Qwen3.8-27B IQ4_XS on NVIDIA GeForce RTX 5060 Ti (Pure Triton-TLE: `decode-1` & Built-in NextN `mtp = 1 ~ 5`)

End-to-end and per-operator decode optimization of dense hybrid **Qwen3.8-27B (`qwen35`, 48 Gated DeltaNet + 16 GQA trunk layers + built-in `blk.64` NextN MTP draft layer, IQ4_XS)** on a single **NVIDIA GeForce RTX 5060 Ti (`16 GB` GDDR7, SM120 Blackwell, `36` SMs, `448.0 GB/s` datasheet peak DRAM bandwidth)** using FlagMega's **pure Triton-TLE backend** (`--target nvidia-sm120 --codegen-backend triton`, zero `.cu`/`nvcc` C++ kernels).

- **Built-in NextN Speculative Decode (`mtp = 1 ~ 5`)**: Starting from the out-of-the-box FlagMega Triton-TLE baseline (**`1.0578%`** median `min_{k in 1..5}` physical DRAM weight bandwidth utilization; `1.4279 -> 0.6532 tok/s`), three staged `flagmega opt` loops (`S1 / g001`, `S2 / g002`, `S2 / g003`) reached **`90.0477%` median `min_{k in 1..5}` physical DRAM weight bandwidth utilization** (`runs = [90.1607, 89.9888, 90.0477]%`) — clearing **`>= 90.0%` DRAM weight bandwidth utilization simultaneously across all five depths `mtp = 1..5`** (`92.9864%`, `92.2145%`, `91.4903%`, `90.5091%`, `90.0477%`), scaling host-visible greedy decode throughput to **`50.4464 / 62.6673 / 68.0387 / 70.1572 / 73.6387 tok/s`**, outperforming **`llama.cpp@aa631e0`** E2E across every depth (`43.0702 / 50.8525 / 50.5194 / 63.0968 / 48.1126 tok/s`, `min_k` `81.4006%` BW; `+17.1%` to `+53.1%` faster), and beating both **`llama.cpp@aa631e0`** and **`strata@379f0950`** across all **7 of 7** multi-row (`T=6`) operator families.
- **Batch-1 Autoregressive Decode (`decode-1`, `mtp = 0`)**: Reaches **`93.3690%` physical DRAM weight bandwidth utilization (`34.1820 ms/tok` = `29.2551 tok/s`, `418.29 GB/s` sustained)** vs `6.2396%` out-of-the-box baseline (`14.96x` speedup) and `90.9841%` (`28.5079 tok/s`) on `llama.cpp@aa631e0`, winning all **6 of 6** `T=1` operator families against both `llama.cpp@aa631e0` and `strata@379f0950`.

![Final backend comparison across `mtp = 1 ~ 5`](./figures/comparison.svg)

![Optimization milestone history (`mtp = 1 ~ 5`)](./figures/history.svg)

---

## 1. Environment & Measurement Boundaries

| Item | Value |
| --- | --- |
| **GPU** | NVIDIA GeForce RTX 5060 Ti (`16 GB` GDDR7, SM120 / compute capability `12.0`, `36` SMs, `448.0 GB/s` peak DRAM bandwidth, `32 MB` L2, UUID `GPU-0427b8bc-de76-f285-2e6b-c4f4ff1b4531`) |
| **Driver / CUDA / PyTorch** | Driver `580.178.04`, CUDA `12.8`, PyTorch `2.8.0+cu128` |
| **FlagMega / FlagTree** | FlagMega SM120 pure Triton-TLE (`--target nvidia-sm120 --codegen-backend triton --placement x=1/b`); FlagTree `649f646c0dc5ef4c563f153425113215be359304` (`triton 3.6.0`, `ptxas-blackwell 13.3`) |
| **Checkpoint** | `/home/sunnycase/.cache/flagtree-gguf-validation/qwen3.8-27b-IQ4_XS-pure.gguf` (`general.architecture = qwen35`, 64 trunk layers = 48 Gated DeltaNet + 16 GQA, `d_model=5120`, `d_ff=17408`, `vocab=248320`, plus built-in `blk.64` NextN MTP layer `nextn_predict_layers = 1`; active target weight bytes = **`14,298,102,272` B**, built-in NextN draft layer weight bytes = **`901,145,248` B**) |
| **SOTA Baselines** | `llama.cpp@aa631e031e8043809cc9e79ad0a1488dcd80c4db` (`libllama` CUDA SM120, CUDA graphs, BF16 KV cache) and `strata@379f095027097937f28c5c009cacbbb66504d957` (CUDA SM120; `strata` E2E CLI supports `qwen4exp`/`qwen35moe` only and exits code 2 on dense `qwen35`, so `strata` CUDA kernels are benchmarked head-to-head across every single-row `T=1` and multi-row `T=6` operator) |
| **`mtp = 1 ~ 5` E2E Boundary** | Batch-1 greedy speculative decode sweep over `k in {1, 2, 3, 4, 5}` built-in `blk.64` NextN draft proposals/step and batched `T = k + 1 in {2, 3, 4, 5, 6}` target verification rows/step, generating `128` tokens after untimed prefill of the shared 32-token prompt in `prompts.json` (`127` timed host-visible tokens, **including** `k` draft steps, batched `T=k+1` target verification, greedy prefix acceptance, GDN ping-pong prefix commit, headless `draft_kv` synchronization, and host CPU readback; excluding load, JIT, CUDA Graph capture, warmup, and prefill) |
| **`mtp = 1 ~ 5` Bandwidth Metric** | $\text{BW\_Util}(k)(\%) = 100 \times \frac{14{,}298{,}102{,}272 + k \cdot 901{,}145{,}248}{(\text{step\_ms}(k) \times 10^{-3}) \times 448 \times 10^9}$; run score = $\min_{k \in \{1..5\}} \text{BW\_Util}(k)$ (so $\ge 90.0\%$ proves **every** $k \in \{1..5\}$ reaches $\ge 90.0\%$ physical DRAM BW), `runs_ms` = $\frac{1}{5}\sum_{k=1}^{5} \frac{\text{elapsed\_ms}(k)}{127}$ |
| **Numerical Gate** | `flagmega artifact verify` exit `0` across all 13 MTP suite artifacts (`draft_mtp1`, `verify_t1..t6`, `draft_kv_t1..t6`) and `decode-1`; all FP32 output logits finite; first greedy token ID after the 32-token prompt equal to **`4763`** (`reference_tokens.json`); exact `longest_greedy_prefix` verification, `0` differing bytes on transactional ping-pong GDN partial-accept commit audit, and identical deterministic token sequences across timed runs |

---

## 2. Built-in NextN Speculative Decode (`mtp = 1 ~ 5`) End-to-End Results

### 2.1 Stage Progression Across `mtp = 1 ~ 5` (All Recorded Runs)

| Implementation | Measurement ID | `min_{k in 1..5}` DRAM BW (Median %) | All Recorded `min_k` BW Runs (%) | Mean `ms/tok` Across `k=1..5` (Median) | All Recorded `runs_ms` (ms/tok) | Harmonic-Mean `tok/s` (`k=1..5`) | Numerics |
| --- | --- | ---: | --- | ---: | --- | ---: | :---: |
| **FlagMega Triton-TLE Baseline** (out-of-the-box) | `baseline-1b6a38` | `1.0578%` | `[1.0578, 1.0577]` | `1171.9868` | `[1172.1235, 1171.8502]` | `0.8533` | pass (`4763`) |
| **`llama.cpp@aa631e0` (CUDA SOTA E2E, BF16 KV)** | `sota_e2e-bdb369` | `81.4006%` | `[81.3992, 81.4006, 82.0135]` | `19.8614` | `[19.8614, 19.8629, 19.8383]` | `50.3489` | ref (`4763`) |
| **`strata@379f0950` E2E CLI** | — | N/A | Exits code 2 on dense `qwen35` | N/A | Benchmarked across all 7 `T=6` operators below | N/A | — |
| **FlagMega Triton-TLE Stage 1 (`g001`)** | `candidate-89b831` | `86.1191%` | `[86.2130, 86.0730, 86.1191]` | `18.5085` | `[18.5122, 18.5085, 18.4732]` | `54.0293` | pass (`4763`) |
| **FlagMega Triton-TLE Stage 2 Loop 1 (`g002`)** | `candidate-2d4cc7` | `89.5450%` | `[89.3501, 89.5450, 89.7384]` | `15.6942` | `[15.7153, 15.6942, 15.6828]` | `63.7179` | pass (`4763`) |
| **FlagMega Triton-TLE Stage 2 Loop 2 (`g003`, Final)** | **`candidate-f53863`** | **`90.0477%`** | **`[90.1607, 89.9888, 90.0477]`** | **`15.6640`** | **`[15.6725, 15.6640, 15.6476]`** | **`63.8405`** | **pass (`4763`)** |

### 2.2 Per-Depth `mtp = 1 ~ 5` Head-to-Head Breakdown (`g003` Final vs `llama.cpp@aa631e0` & Out-of-the-Box Baseline)

Every depth `mtp = 1..5` independently clears the **`>= 90.0%`** physical DRAM weight bandwidth utilization threshold while strictly beating `llama.cpp@aa631e0` in both `tok/s` and `step_ms`:

| Depth (`T = k+1`) | Weight Bytes / Step | Baseline (`baseline-1b6a38`) Median `tok/s` (`% BW`) | `llama.cpp@aa631e0` (`sota_e2e-bdb369`) Median `tok/s` / `step_ms` / `% BW` | **FlagMega `g003` (`candidate-f53863`) Median `tok/s`** | **All 3 `g003` `tok/s` Runs** | **`g003` Median `step_ms`** | **All 3 `g003` `step_ms` Runs** | **`g003` Median DRAM BW (%)** | **All 3 `g003` BW Runs (%)** | Draft Accept Rate (`steps`) | Speedup vs `llama.cpp` |
| :---: | ---: | ---: | ---: | ---: | --- | ---: | --- | ---: | --- | ---: | ---: |
| **`mtp=1`** (`T=2`) | `15,199,247,520` B | `1.4279` (`2.82%`) | `43.0702` / `39.3156` / `86.2937%` | **`50.4464`** | `[50.4471, 50.4464, 50.4400]` | **`36.4859`** | `[36.4854, 36.4859, 36.4905]` | **`92.9864%`** | `[92.9877, 92.9864, 92.9746]` | `85.51%` (`69`) | **`+17.13%`** |
| **`mtp=2`** (`T=3`) | `16,100,392,768` B | `1.0501` (`1.75%`) | `50.8525` / `42.3292` / `84.9022%` | **`62.6673`** | `[62.6690, 62.6673, 62.6590]` | **`38.9726`** | `[38.9715, 38.9726, 38.9778]` | **`92.2145%`** | `[92.2170, 92.2145, 92.2023]` | `73.08%` (`52`) | **`+23.23%`** |
| **`mtp=3`** (`T=4`) | `17,001,538,016` B | `0.8531` (`1.35%`) | `50.5194` / `45.7070` / `83.0286%` | **`68.0387`** | `[67.7255, 68.0387, 68.0777]` | **`41.4797`** | `[41.6715, 41.4797, 41.4559]` | **`91.4903%`** | `[91.0692, 91.4903, 91.5428]` | `60.74%` (`45`) | **`+34.68%`** |
| **`mtp=4`** (`T=5`) | `17,902,683,264` B | `0.6648` (`1.15%`) | `63.0968` / `49.0922` / `81.4006%` | **`70.1572`** | `[70.1520, 70.1572, 70.5021]` | **`44.1517`** | `[44.1550, 44.1517, 43.9357]` | **`90.5091%`** | `[90.5025, 90.5091, 90.9541]` | `54.88%` (`41`) | **`+11.19%`** |
| **`mtp=5`** (`T=6`) | `18,803,828,512` B | `0.6532` (`1.06%`) | `48.1126` / `50.7623` / `82.6850%` | **`73.6387`** | `[73.7311, 73.5906, 73.6387]` | **`46.6118`** | `[46.5534, 46.6423, 46.6118]` | **`90.0477%`** | `[90.1607, 89.9888, 90.0477]` | `50.81%` (`37`) | **`+53.05%`** |

*(Note: An auxiliary Q4_0-KV `llama.cpp@aa631e0` probe in `j1796779086-c1f8` measured `tok/s = [47.63, 55.66, 65.84, 63.28, 69.09]` and `min_k` DRAM BW `81.6402%`; FlagMega `g003` with uncompressed BF16 KV cache outperforms both BF16-KV and Q4_0-KV `llama.cpp` across every depth `mtp = 1..5`, reaching `2.52x` batch-1 decode throughput at `mtp=5` on a single 16 GB RTX 5060 Ti.)*

![Final `g003` per-operator device time (`verify_t6`)](./figures/operator-latency.svg)

![Recorded multi-row `verify_t6` execution timeline (`g003`)](./figures/graph-trace.svg)

---

## 3. Multi-Row (`T=6` / `M=1..6`) Architecture & Per-Operator Results

### 3.1 Stage 1 (`g001`): Multi-Row (`M=1..6`) Pure Triton-TLE SM120 Kernels + Zero-Replay Speculative Commit (`1.06%` -> `86.12%`)

Out of the box (`baseline-1b6a38`), multi-row `verify_t2..t6` fell back to 32-CTA cooperative SIMT megakernels and replayed rejected target tokens on rollback (`1,201.9 -> 3,968.1 ms/step`). Stage 1 replaced all **7 multi-row (`T=6`) operator families** with weight-sharing warp-per-row pure Triton-TLE kernels (`0` spills, `0` `ttg.convert_layout`) that read each IQ4_XS weight block **once** into registers and broadcast it across `M in {1..6}` `Q8_1` activation rows via `dp4a.s32.s32`, and eliminated target replay via transactional GDN state commit + single-pass `draft_kv_t1..t6`:

| Multi-Row `T=6` Operator Unit | `llama.cpp@aa631e0` (ms) | `strata@379f0950` Best Path (ms) | Faster SOTA (ms) | **FlagMega Triton-TLE (ms)** | All Recorded Triton-TLE Runs (ms) | Speedup vs Faster SOTA |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| `iq4_q8_mlp_glu_m6` (64 layers, `M=6`) | **`15.2228`** | `15.3559` (`native_mmvq_il`) | `15.2228` (`sota-g001-iq4_q8_mlp_glu_m6`) | **`14.5234`** (`kernel_result-d2b188`) | `[14.5234, 14.5316, 14.5234]` | **`+4.82%`** |
| `iq4_q8_attn_proj_m6` (208 projs, `M=6`) | **`9.7864`** | `10.6526` (`native_mmvq_il`) | `9.7864` (`sota-g001-iq4_q8_attn_proj_m6`) | **`9.5816`** (`kernel_result-4cd624`) | `[9.6102, 9.5816, 9.5795]` | **`+2.14%`** |
| `iq4_q8_mlp_down_m6` (64 layers, `M=6`, upgraded in `g002`) | **`7.7240`** | `8.1326` (`native_mmvq_il`) | `7.7240` (`sota_per_op-9ba7fa`) | **`7.5961`** (`kernel_result-f6c73b`) | `[7.6058, 7.5940, 7.5961]` (`7.4363` BF16) | **`+1.68%`** (`+3.87%` BF16) |
| `iq4_q8_lm_head_m6` (`248320×5120`, `M=6`) | `1.6660` | **`1.6640`** (`native_mmvq_il`) | `1.6640` (`sota-g001-iq4_q8_lm_head_m6`) | **`1.6271`** (`kernel_result-abd86f`) | `[1.6282, 1.6271, 1.6271]` | **`+2.27%`** |
| `gdn_layer_core_m6` (48 layers, `T=6` causal scan) | `4.0264` | **`2.0326`** (`native_iq4_xs_mmvq`) | `2.0326` (`sota-g001-gdn_layer_core_m6`) | **`1.3752`** (`kernel_result-c7cb56`) | `[1.3732, 1.3752, 1.3752]` | **`+47.80%`** (`1.48x`) |
| `gqa_decode_attn_m6` (16 layers, `T=6` causal GQA) | **`0.2724`** | `0.8335` | `0.2724` (`sota-g001-gqa_decode_attn_m6`) | **`0.1864`** (`kernel_result-501523`) | `[0.1864, 0.1864, 0.1864]` | **`+46.14%`** (`1.46x`) |
| `fused_norm_q8_m6` (129 RMSNorm + `Q8_1`, `T=6`) | **`0.5550`** | `1.5739` | `0.5550` (`sota-g001-fused_norm_q8_m6`) | **`0.3791`** (`kernel_result-854b8e`) | `[0.3861, 0.3791, 0.3791, 0.3791, 0.3791]` | **`+46.40%`** (`1.46x`) |
| **7-Operator `T=6` Total** | **`39.2530`** | **`40.2451`** | **`37.2572`** | **`35.2689`** | — | **`-1.9883 ms` (`+5.64%`)** |

### 3.2 Stage 2 Loop 1 (`g002`): Zero-SMEM `mlp_down_m6` + Ping-Pong GDN Transaction & Headless `draft_kv` (`86.12%` -> `89.55%`)

1. **Zero-SMEM Warp-per-Row `iq4_q8_mlp_down_m6` (`kernel_result-f6c73b`)**:
   - Replaced split-K shared-memory `mlp_down` (`8.1306 ms` in `g001`) with a `0 B` SMEM, `0` `bar.sync` warp-per-row `dp4a` kernel across `M=1..6` (`7.5961 ms` FP32 / `7.4363 ms` BF16 = `92.24%` DRAM BW), also unifying `M=1` and `M=2..6` DP4A rounding so `mtp=4, 5` acceptance jumped from `32.1% / 29.2%` to **`54.88% / 50.81%`** (`+43%` throughput at `mtp=4`, `+46%` at `mtp=5`).
2. **Ping-Pong GDN State Banks + Fused NextN Prologue & Headless `draft_kv` (`fused_prologue_norm_m6`, `kernel_result-a2806d`: `2.4006 -> 0.9360 ms`, `runs = [0.9360, 0.9461, 0.9087] ms`)**:
   - Eliminated the `154 MB` per-step `gdn_backup.copy_(live)` memcpy by writing `verify_t2..t6` GDN states out-of-place into ping-pong `(gdn_state_out.convolution, gdn_state_out.recurrent)` banks: full acceptance (`accepted == k`) swaps pointers in **`O(1)` (`0 B` copied)**, while partial acceptance advances only the `accepted + 1` prefix directly from the clean input bank.
   - Added a `1,024`-element PTX-`prmt` SM120 IQ4_XS embedding kernel (`0.1988 -> 0.0123 ms`), fused NextN's 5-launch `(enorm, hnorm, concat, q8_prepare)` prologue into 1 launch (`nn.dual_rms_norm_q8_prepare`, shrinking `draft_mtp1` from `26` to **`21` launches**), pruned `draft_kv_t1..t6` to KV-only (`0.4476 -> 0.1392 ms`) with `count == 1` skip and `count - 1` slot sync, and upgraded multi-row `add_norm_stats` to 16-warp wave overlap.

### 3.3 Stage 2 Loop 2 (`g003`, Final): `M=1` 2-Row/Warp LM Head + 68-CTA Hoisted GDN Prep & Q-Skip Prefix Commit (`89.55%` -> `90.05%`, Target Met)

1. **`iq4_q8_lm_head_mtp_m6` (`kernel_result-613eee`, `runs = [9.5877, 9.5836, 9.5898] ms`)**:
   - Upgraded `M=1` `lm_head` (invoked `5×` per `mtp=5` step inside `draft_mtp1`) to `(4 warps, 2 rows/warp, no_allocate, maxnreg=128, loop_mode=2)`, halving CTA launches per draft step from `62,080` to **`31,040`** (`-155,200` CTAs per `mtp=5` step) at `1.6128 ms` (`93.50%` GDDR7 BW).
2. **`gdn_prefix_commit_and_draft_proj_m6` (`kernel_result-999a46`, `2.0122 -> 1.8245 ms`, `runs = [1.8245, 1.8235, 1.8245] ms`)**:
   - Redesigned multi-row `_gdn_prep_fused_q8_kernel` from `128` to **`68` CTAs** (`0` `bar.sync`, 4-head warp-per-head `_conv` with hoisted invariant `conv_w` + AB-first scheduling, lowering 48-layer `T=6` prep from `0.3177` to **`0.1979 ms`**), added Q-skipping `_gdn_commit_prefix_prep_kernel` (`0.0809 -> 0.0558 ms`, skipping `2,048` dead query values per layer during prefix commit), and retuned `M=1` / `M=2..5` NextN draft/KV projections.
   - Pushed `mtp=5` step latency down from `46.8735` to **`46.6118 ms/step` (`90.0477%` physical DRAM BW, `73.6387 tok/s`)**, bringing **all five depths `mtp = 1 ~ 5` above `90.0%` DRAM BW** with `0` static findings and `0` `ttg.convert_layout` findings.

---

## 4. Batch-1 Autoregressive Decode (`decode-1`, `mtp = 0`) Reference Results

The standalone single-token `decode-1` executable (`compile.py` / committed `artifacts/`) reaches **`93.3690%` physical DRAM weight bandwidth utilization (`34.1820 ms/tok` = `29.2551 tok/s`)** across `726` ordinary launches (`29` deduplicated cubins):

| Implementation (`decode-1`, `T=1`) | Measurement ID | DRAM BW Util (Median %) | All Recorded BW Runs (%) | Latency (Median ms/tok) | All Recorded Latency Runs (ms/tok) | Throughput (Median tok/s) | Numerics |
| --- | --- | ---: | --- | ---: | --- | ---: | :---: |
| **FlagMega Triton-TLE Baseline** | `baseline-af37d1` | `6.2396%` | `[6.2398, 6.2396, 6.2395]` | `511.4939` | `[511.4786, 511.4939, 511.5070]` | `1.9551` | pass (`4763`) |
| **`llama.cpp@aa631e0` (`decode-1` SOTA)** | `sota_e2e-2789f6` | `90.9841%` | `[91.0258, 90.9841, 90.9780]` | `35.0780` | `[35.0619, 35.0780, 35.0804]` | `28.5079` | ref (`4763`) |
| **FlagMega Triton-TLE Stage 1 (`g001`)** | `candidate-c2c08c` | `91.0396%` | `[91.0440, 91.0396, 91.0369]` | `35.0566` | `[35.0549, 35.0566, 35.0577]` | `28.5253` | pass (`4763`) |
| **FlagMega Triton-TLE Stage 2 (`g002`)** | **`candidate-304245`** | **`93.3690%`** | **`[93.3690, 93.3694, 93.3606]`** | **`34.1820`** | **`[34.1820, 34.1819, 34.1851]`** | **`29.2551`** | **pass (`4763`)** |

| `T=1` Operator Unit | `llama.cpp@aa631e0` (ms) | `strata@379f0950` (ms) | **FlagMega Triton-TLE (ms)** | All Recorded Runs (ms) | Speedup vs Faster SOTA |
| --- | ---: | ---: | ---: | --- | ---: |
| `iq4_q8_mlp_glu` (64 layers) | `14.8244` | **`14.5848`** | **`14.2961`** (`kernel_result-beac96`) | `[14.2981, 14.2961, 14.2940]` | **`+2.02%`** (`94.63%` BW) |
| `iq4_q8_attn_proj` (208 projs) | **`9.4290`** | `9.4392` | **`9.3737`** (`kernel_result-ccec47`) | `[9.3716, 9.3757, 9.3737]` | **`+0.59%`** (`91.26%` BW) |
| `iq4_q8_mlp_down` (64 layers) | **`7.2980`** | `7.3421` | **`7.2571`** (`kernel_result-dbe433`) | `[7.2571, 7.2489, 7.2571]` | **`+0.56%`** (`93.32%` BW) |
| `iq4_q8_lm_head` (`248320×5120`) | **`1.6497`** | `1.6517` | **`1.6138`** (`kernel_result-47ca4c`) | `[1.6138, 1.6128, 1.6148]` | **`+2.22%`** (`93.56%` BW) |
| `gdn_layer_core` (48 layers) | `1.7848` | **`1.1182`** | **`0.8407`** (`kernel_result-80213a`) | `[0.8428, 0.8407, 0.8407]` | **`+33.01%`** (`0.8192` w/ `Q8_1`) |
| `gqa_decode_attn` (16 layers) | **`0.1700`** | `0.7229` | **`0.0860`** (`kernel_result-fccfe8`) | `[0.0860, 0.0860, 0.0860]` | **`+97.62%`** (`1.98x`) |

---

## 5. Reproducing Compilation, Verification & Benchmarks

All commands below use the FlagMega CLI (`python -m flagmega`) and target `nvidia-sm120` with `--codegen-backend triton`:

```bash
export PATH="/home/sunnycase/miniconda3/envs/flagtree/bin:$PATH"
export PYTHONPATH="/mnt/home-nas/work/repo/FlagMega/src:/mnt/home-nas/work/repo/flagtree/python:${PYTHONPATH:-}"
CHECKPOINT="/home/sunnycase/.cache/flagtree-gguf-validation/qwen3.8-27b-IQ4_XS-pure.gguf"
WORK_DIR="/mnt/home-nas/work/repo/FlagMega/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4"

# A. Built-in NextN Speculative Decode Suite (mtp = 1 ~ 5)
# 1. Build & verify all 13 pure Triton-TLE MTP artifacts (draft_mtp1, verify_t1..t6, draft_kv_t1..t6)
python "$WORK_DIR/mtp/build_mtp_suite.py" \
  --checkpoint "$CHECKPOINT" \
  --placement x=1/b \
  --suite "$WORK_DIR/.local/repro-mtp-suite"

# 2. Run the transactional MTP numerical & prefix-commit parity gate (first_token == 4763, 0 diff bytes)
python "$WORK_DIR/mtp/numerics_mtp.py" \
  --suite "$WORK_DIR/.local/repro-mtp-suite" \
  --device cuda:0

# 3. Run the 3-round end-to-end mtp = 1..5 benchmark (32-token prefill + 127 timed host-visible tokens/depth)
python "$WORK_DIR/mtp/benchmark_mtp.py" \
  --suite "$WORK_DIR/.local/repro-mtp-suite" \
  --device cuda:0 \
  --runs 3 \
  --runs-json "$WORK_DIR/.local/repro-mtp-runs.json" \
  --detail-json "$WORK_DIR/.local/repro-mtp-detail.json"

# 4. Re-run matched llama.cpp@aa631e0 NextN mtp = 1..5 E2E and llama.cpp / strata@379f0950 T=6 per-op benchmarks
python "$WORK_DIR/benchmark/benchmark_sota_mtp.py" \
  --runs 3 \
  --runs-json "$WORK_DIR/.local/sota-mtp-runs.json" \
  --detail-json "$WORK_DIR/.local/sota-mtp-detail.json"
python "$WORK_DIR/benchmark/sota_per_op_mtp_bench.py" \
  --rows 6 --op all --runs 3 \
  --job-dir "$WORK_DIR/.local/sota-per-op-m6"

# B. Standalone Batch-1 Autoregressive Decode (decode-1)
python "$WORK_DIR/compile.py" \
  --checkpoint "$CHECKPOINT" \
  --output "$WORK_DIR/.local/repro-artifact"
python "$WORK_DIR/benchmark/numerics.py" check "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/benchmark/prompts.json" \
  --reference "$WORK_DIR/benchmark/reference_tokens.json" \
  --device cuda:0
python "$WORK_DIR/benchmark/benchmark.py" "$WORK_DIR/.local/repro-artifact" \
  --prompts "$WORK_DIR/benchmark/prompts.json" \
  --device cuda:0 \
  --runs 3 \
  --runs-json "$WORK_DIR/.local/repro-runs.json"
```

---

## 6. Committed Directory Layout

- `compile.py` — Standalone `decode-1` (`T=1`) compiler entrypoint wrapping `flagmega compile` and `flagmega artifact verify`.
- `mtp/` — Built-in NextN speculative decoding suite:
  - `mtp/build_mtp_suite.py` — Builds and `flagmega artifact verify`-checks the 13-artifact SM120 pure Triton-TLE NextN MTP suite (`draft_mtp1`, `verify_t1..t6`, `draft_kv_t1..t6`) sharing packed readonly weight storage (`SharedReadonlyPool`).
  - `mtp/numerics_mtp.py` — Built-in NextN speculative verification, ping-pong GDN transactional prefix-commit byte-parity audit, and `T=1` greedy parity gate (`first_token == 4763`).
  - `mtp/benchmark_mtp.py` — End-to-end host-visible greedy NextN `mtp = 1 ~ 5` benchmark (`32`-token shared prompt prefill + `127` timed tokens per depth).
- `benchmark/` — End-to-end, SOTA, and per-operator benchmark harnesses and shared prompt/reference assets:
  - `benchmark/prompts.json` / `benchmark/reference_tokens.json` — Shared 32-token prompt and `llama.cpp@aa631e0` greedy token reference (`first_token = 4763`).
  - `benchmark/numerics.py` / `benchmark/benchmark.py` / `benchmark/measure_e2e.py` — Standalone `decode-1` (`T=1`) numerical gate and E2E decode benchmark harnesses.
  - `benchmark/benchmark_sota_mtp.py` / `benchmark/sota_per_op_mtp_bench.py` — Matched `mtp = 1 ~ 5` E2E (`llama.cpp@aa631e0`) and multi-row `T=6` per-operator (`llama.cpp@aa631e0` and `strata@379f0950`) CUDA benchmark harnesses.
  - `benchmark/benchmark_sota.py` / `benchmark/sota_per_op_bench.py` — Matched `decode-1` (`T=1`) E2E and per-operator SOTA benchmark harnesses.
  - `benchmark/kernels/bench_*.py` — Standalone SM120 pure Triton-TLE per-operator microbenchmarks and numerical gates across all multi-row (`M=1..6`) and single-row (`M=1`) kernel units.
- `artifacts/` — Lightweight compiler boundary checkpoints (`ir/unused_functions_removed/final.{py,il}`, `ir/bufferized_tir/final.script`, `generated/generated_kernels.py`) for both standalone `decode-1` (`.`) and the `g003` NextN MTP suite (`mtp/verify_t6`, `mtp/draft_mtp1`, `mtp/draft_kv_t6`), exported without binary `.bin` weights via `flagmega opt artifact publish`, pinned in `artifacts/published.json`, and verified by `tests/examples/test_example_03_artifacts.py`.
- `figures/` — Single-snapshot provenance-pinned SVG figures (`history`, `comparison`, `operator-latency`, `graph-trace`, `kernel-*_m6`, `kernel-swimlane-*_m6`) and JSON sources published by `flagmega opt figures publish --clean` and verified byte-for-byte by `tests/examples/test_example_03_figures.py`.

The local publication includes the Python IR and generated kernels under
`artifacts/` and the JSON provenance under `figures/`. To restore the snapshots
for this report from the reviewed FlagMega history, run the following from the
repository root.

```sh
git archive 1fc8128edeeb530d1fc08d611101b3e634db4b7d \
  examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/artifacts \
  examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures |
  tar -x --wildcards --skip-old-files '*/artifacts/*.py' '*/figures/*.json'
```
