# Speculative Decoding & Sampling

**Outcome and time.** In 10 minutes you will review FlagMega's end-to-end sampling and speculative decoding slices—configurable device/host sampling, MTP speculative loops, the target-agnostic DFlash2 compiled drafter, and transactional multi-state verification and rollback.

**Prerequisites.** See [Shape, Batching & Serving](serving-and-batching.md) for hybrid KV/GDN/PLE state contracts and [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md) for execution package boundaries.

```{mermaid}
flowchart LR
  S1["L4/L6 · Configurable Sampling\nDevice Greedy / Host Top-k,p"]
  D1["L4 · DFlash2Importer\ncommit + draft IR Artifacts"] --> D2["L6 · CompiledDFlash2DrafterRuntime\nVocabShortlist + DeviceHal"]
  M1["L6 · MTP Speculative Loop\n1 <= k <= 5 Greedy Prefix"] --> V["L5 · VerifyTransaction\nMulti-State Atomic Commit / Rollback"]
  D2 --> V
  V --> G["L5 · DeviceHal Graph Replay\nor Eager Fallback"]
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Configurable Sampling**](#sampling) (`greedy`, temperature, top-k, top-p) | **High · Zero-effort** (host sampler + portable `greedy_sample` kernel) | Hardware-agnostic host sampler (`serving/core/sampling.py`) + device `greedy_sample` kernel | Non-greedy sampling runs on host after transferring logits (adds logits D2H overhead); no beam search, constrained JSON/grammar decoding, or repetition/presence penalty kernels on device. | `tests/features/speculative/test_sampling.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ (No LLM serving sampler) |
| [**MTP — Multi-Token Prediction Speculative Decoding**](#mtp-speculative) (`serving/speculative/step.py`) | **Good · Config / Params** (generic host loop; works once multi-token verify bucket compiles) | Host speculative driver is portable; requires multi-token verify bucket & matching artifact | Draft length restricted to `1 <= k <= 5`; **greedy prefix acceptance only** (no stochastic rejection sampling); batch-one flow only (not integrated into multi-request `ContinuousBatchEngine`); requires full transactional verify & state rollback on target. | `tests/features/speculative/test_mtp_speculative.py` | ✓ (Verified on `sm120` Qwen3.8 27B) | ✓ (Supported by portable speculative runtime & Triton verify kernels) | ✓ (Supported when verify bucket compiles) | ✓ (Supported when verify bucket compiles) | ✓ (Supported when verify bucket compiles) | ✓ (Hexagon `gdn_spec_verify` & speculative verify path) | ✓ (Supported when verify bucket compiles) | ✗ (No speculative runtime wired on K3) | ✗ (Not applicable) |
| [**DFlash2 Speculative Drafter**](#dflash2-drafter) (`compiler/models/dflash2/`, `compiled_drafter.py`, `vocab_map.py`, `dflash2_speculative.py`) | **Good · Config / Params** (target- & model-agnostic compiler + artifact pipeline; SM120 fast kernels selected by compiler scheduler) | `DFlash2Importer` compiles `commit` & `draft` graphs (`nn.dynamic_conv`, prefix `sdpa`, optional `q8_0` linear) to standard Triton artifacts; `CompiledDFlash2DrafterRuntime` + `VocabShortlist` + `candidate_selector_walk_torch` use `DeviceHal` and artifact metadata | Batch-one speculative sessions only; requires target artifact with a speculative verification bucket and tap metadata. | `tests/features/speculative/test_dflash2_compiled_pipeline.py`, `tests/features/speculative/test_dflash2_drafter.py` | ✓ (`sm120` auto-selects `dynamic_conv/sm120_fast` + `sdpa/sm120_flash` + `sm120_q8_mma`; `sm89`/`sm90` use portable Triton) | ✓ (Compiles `commit` & `draft` to verified `amd-gfx1201` Triton artifacts) | ✓ (Standard High-Level IR ops; compiles via portable Triton) | ✓ (Standard High-Level IR ops; compiles via portable Triton) | ✓ (Standard High-Level IR ops; compiles via portable Triton) | ✗ (No Hexagon DFlash2 runtime wired) | ✓ (Runs compiled IR via `CompiledDFlash2DrafterRuntime` on CPU) | ✗ (No K3 DFlash2 drafter) | ✗ (Not applicable) |
| [**Transactional Speculative Verify & Rollback**](#transactional-verify) (`verify_transaction.py`) | **Good · Config / Params** (eager rollback is zero-effort; graph replay uses `DeviceHal`) | State rollback contract, stream/event ordering, and graph replay (`graph_cls`/`graph_ctx`/`instantiate_graph`) all go through `DeviceHal` | Every stateful layer (KV + GDN/conv) must explicitly retain commit points (KV truncation alone is rejected); graph replay activates when the active `DeviceHal` provides `graph_cls`/`graph_ctx`, otherwise falls back to eager execution. | `tests/features/speculative/test_transactional_verify.py` | ✓ (Transactional verify + HAL graph fast path) | ✓ (HAL stream/event/graph support; eager fallback if graph disabled) | ✓ (Eager host-driven verify fallback via `DeviceHal`) | ✓ (Eager fallback via `DeviceHal`) | ✓ (Eager fallback via `DeviceHal`) | ✓ (Hexagon shadow-state verify) | ✓ (Eager fallback via `DeviceHal`) | ✗ (No speculative verify on K3) | ✗ (Not applicable) |

---

<a id="sampling"></a>
## 1. Configurable Sampling

**Background & Motivation.** Greedy decode avoids PCIe logits copies by staying on device,
while serving also requires seeded temperature, top-k, and top-p sampling.

**Implementation Architecture.**
- **Device greedy path:** `nn.greedy_sample` lowers via `GreedySampleCandidateProvider` to
  `distributed_argmax` (and `sm120` `two_pass`) device kernels, transferring only token IDs.
- **Host sampling path:** `src/flagmega/serving/core/sampling.py` defines validated
  `SamplingConfig(temperature, top_k, top_p, seed)` and `sample_logits(logits, config,
  generator=...)`—taking `argmax` at `temperature == 0`, otherwise applying temperature
  scaling, top-k cutoff, `top_p` nucleus masking, and seeded `torch.multinomial` across
  `ContinuousBatchEngine`, `hexagon_backend`, and `backend_requests`.

**Generalization & Limitations.** Rated **High · Zero-effort**. Non-greedy sampling incurs
logits D2H overhead; beam search, grammar constraints, and on-device repetition/presence
penalties are not yet implemented.

<a id="mtp-speculative"></a>
## 2. MTP — Multi-Token Prediction Speculative Decoding

**Background & Motivation.** Batch-one decode is memory-bandwidth bound; verifying `k + 1`
tokens in one pass amortizes weight reads across multiple accepted tokens.

**Implementation Architecture.**
- **Module:** `src/flagmega/serving/speculative/step.py` (`SpeculativeStep`,
  `longest_greedy_prefix`, `speculative_step`).
- **Protocol:** Enforces `1 <= k <= 5` and `target.supports_batched_prefix_commit`
  (rejecting decode-1 loops). Calls `draft.propose(pending_token, k)`, runs one batched
  `target.verify_many((pending_token, *candidates))` returning `k + 1` greedy outputs,
  accepts `longest_greedy_prefix(candidates, greedy)` plus 1 bonus/correction token, and
  commits in order: `proposal.prepare_commit` → `verification.commit_rows(accepted + 1)` →
  `proposal.commit()` with `finally` cleanup.

**Generalization & Limitations.** Rated **Good · Config / Params**. Portable to any backend
with a multi-token verify bucket, but restricted to `1 <= k <= 5`, greedy prefix acceptance
only, and batch-one flows outside `ContinuousBatchEngine`.

<a id="dflash2-drafter"></a>
## 3. DFlash2 Speculative Drafter

**Background & Motivation.** A lightweight neural block drafter conditioned on target
hidden taps achieves higher multi-token acceptance than simple heads at a fraction of target
decode latency.

**Implementation Architecture.**
- **Compiler & Artifact Pipeline (target- and model-agnostic):**
  - **Importer:** `src/flagmega/compiler/models/dflash2/` (`DFlash2Config`, `DFlash2Importer`,
    `blocks.py`, `quantize.py`) parses any `DFlash2DraftModel` checkpoint (dense BF16 or
    group-32 `q8_0` quantized) into two verified High-Level IR modules (`commit` and `draft`)
    using standard FlagMega ops (`nn.rms_norm`, `math.matmul`, `nn.dynamic_conv`,
    `nn.rotary_embedding`, `nn.scaled_dot_product_attention` with dynamic `prefix_tokens`,
    `math.silu`, `tensors.*`).
  - **Target-specialized microkernel selection:** On `nvidia-sm120`, the compiler scheduler
    automatically selects `dynamic_conv/sm120_fast`, `sdpa/sm120_flash` (small-block prefix
    attention), and `quantized_matmul/sm120_q8_mma`; on other targets (`nvidia-sm90`,
    `amd-gfx1201`, etc.), it selects portable Triton kernels (`dynamic_conv/portable`,
    `sdpa/portable`, `quantized_matmul/portable`) with zero code changes.
  - **Serving & Packaging:** `src/flagmega/serving/speculative/` (`drafter_protocol.py`,
    `vocab_map.py`, `compiled_drafter.py`, `dflash2_speculative.py`) provides parameterized
    `VocabShortlist`, portable `candidate_selector_walk_torch`, and `DeviceHal`-synchronized
    `CompiledDFlash2DrafterRuntime`. `src/flagmega/artifacts/speculative/dflash2.py` bundles compiled
    `commit/` + `draft/` sub-artifacts for any Triton target.

**Generalization & Limitations.** Rated **Good · Config / Params**. The entire DFlash2 path
compiles through FlagMega's standard IR/codegen pipeline with zero model or hardware
hardcoding; batch-one speculative sessions only.

<a id="transactional-verify"></a>
## 4. Transactional Speculative Verify & Rollback

**Background & Motivation.** Hybrid attention + GDN/convolution + PLE models mutate
recurrent state per token; truncating KV `seq_lens` alone corrupts state on rejected drafts.

**Implementation Architecture.**
- **Modules:** `src/flagmega/runtime/host_staged/verify_transaction.py` (`VerifyTransaction`)
  and `src/flagmega/runtime/host_staged/verify.py` (`HostStagedVerify`).
- **Atomic multi-state commit:** Holds reusable per-width buffers (`outputs`, `logits`,
  `packed_q8_staging`, `seeds`, `next_tokens_8`), `taps_ready`/`committed` events, and
  `commit_stream`. `verify_into` records per-row traces without advancing live pointers;
  `commit_verify(n_keep, ...)` runs `verify_commit_fused_960cta` on `commit_stream` to
  commit Paged KV, DSA index caches, PLE history, and GDN recurrent/conv state (with
  optional `lazy_gdn` flush). `_require_committed` blocks advancing with an uncommitted prefix.
- **Graph fast path vs fallback:** `VerifyTransaction` routes events, streams, graph capture
  (`graph_cls`/`graph_ctx`), and executable graph instantiation (`instantiate_graph`) through
  `DeviceHal`. Backends providing graph capture (e.g. NVIDIA via
  `cuda_async_submit().instantiate(graph)` when `FLAGMEGA_DISABLE_CUDA_GRAPH != "1"`) replay
  captured graphs guarded by stream, mode, and tensor `(data_ptr, shape, dtype, stride)`;
  backends without graph capture fall back to eager `launch()`.

**Generalization & Limitations.** Rated **Good · Config / Params**. The commit contract,
HAL stream/event plumbing, and eager path work across backends (including Hexagon
shadow-state verify), while graph-captured replay activates automatically on any `DeviceHal`
that implements `graph_cls`/`graph_ctx`/`instantiate_graph`.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/speculative/ -q
flagmega query deps serving.speculative --json
```

- [Feature Review: Shape, Batching & Serving](serving-and-batching.md#hybrid-recurrent-state)
- [Feature Review: Memory & Weight Offloading](memory-and-offloading.md#host-staged-tables)
- [Published Evidence: Qwen3.8 27B IQ4_XS MTP on RTX 5060 Ti](../models/qwen3.8-27b-nvidia-rtx5060ti-iq4.md)
