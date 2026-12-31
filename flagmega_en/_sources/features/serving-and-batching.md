# Shape, Batching & Serving

**Outcome and time.** In 15 minutes you will review how FlagMega unifies ahead-of-time static compilation with variable-shape online LLM serving—covering shape bucketing, unified ABI v3 dynamic dimensions, continuous batching, paged KV and prefix caching, hybrid recurrent states, and multi-protocol HTTP serving.

**Prerequisites.** For the horizontal package ABI and runtime isolation contracts, see [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md) and the [Serving workflow guide](../guides/serving.md).

```{mermaid}
flowchart LR
  H["L6 · HTTP Server · OpenAI / Anthropic / Ollama"] --> M["ModelManager"]
  M --> E["ContinuousBatchEngine + Scheduler"]
  M --> G["GGML Sessions · arm-ggml / hexagon-ggml"]
  E --> B["PagedKVBlockManager + RecurrentStateSlotManager"]
  E --> X["RaggedExecutor · Stable Staging Buffers"]
  X --> R["L5 · MultiBucketCallGraphRuntime"]
  R --> K["L1–L4 · Static / Dynamic Buckets · Triton or C++ ABI"]
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Shape Bucketing & Multi-Bucket Runtime**](#shape-bucketing) (`--bucket`, `MultiBucketCallGraphRuntime`) | **High · Zero-effort** (fully generic for any backend emitting `abi.package/v1`) | Hardware-agnostic IR/ABI/runtime container; executes per-bucket compiled artifacts | All buckets must share one canonical `rdata` image and ordinary device scratch pools (no packet lookup tables or persistent zeroed workspaces); dynamic buckets are bounded by `MAX_CUDA_GRAPH_TOKENS`; inputs outside compiled intervals fail at runtime with no dynamic recompilation fallback. | `tests/features/serving/test_shape_bucketing.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (C++ multi-bucket prefill/decode) | ✓ | ✓ (K3 multi-bucket package) | ✗ (Fixed static shape MCU image) |
| [**Runtime Dynamic Dimensions**](#dynamic-dimensions) (`native_runtime_dimensions` / unified `flagmega_launch` ABI v3 `flagmega_dim_t`) | **High · Zero-effort** (architecture-agnostic `flagmega_launch(args, dims, dim_count, ctx)` + `ftt::dim_t`) | Hardware-agnostic ABI (`dim_bounds`) + unified `ftt::dim_t` entry & `ftt::runtime::validate_launch`/`bind_dim` | Strictly constrained to compile-time `[min, max]` bounds (validated on every launch); managed step-graph capture on both Triton and C++ caches per `(stream, ptrs, runtime_dims)` when bound to a fixed graph stream (zero-padding single-graph persistent + device-side `runtime_dims` slot is planned TODO); kernel tile geometry stays static; ESP32-P4 bare-metal runner currently builds static tensors only. | `tests/features/serving/test_dynamic_dimensions.py` | ✓ | ✓ | ✓ (Triton dynamic dims) | ✓ | ✓ (Triton dynamic dims) | ✓ (C++ ABI v3 + Hexagon `valid_rows`) | ✓ (C++ ABI v3 `ftt::dim_t`) | ✓ (C++ ABI v3 `ftt::dim_t`) | ✗ (Bare-metal runner uses static compile-time shapes) |
| [**Continuous Batching & Ragged Execution**](#continuous-batching) (`ContinuousBatchEngine`, `RaggedExecutor`, `ragged_paged_attention`) | **Good · Config / Params** on Triton (shared portable ragged kernel); **Medium · Kernel / HAL** on C++ (needs ragged attention kernel) | Scheduler & block manager are hardware-agnostic; requires `ragged_paged_attention` + `ragged_kv_update` kernels | Synchronous single-host-loop decode-first scheduler (`max_batched_tokens`/`max_num_seqs` bounded at compile time); no request preemption or CPU KV swap-out (waiting requests queue until pages free); no disaggregated prefill/decode; no pipeline parallelism or re-entrant callback stepping. | `tests/features/serving/test_continuous_batching.py` | ✓ (Triton ragged kernels) | ✓ (Portable Triton ragged kernels) | ✓ (Portable Triton ragged kernels) | ✓ (Portable Triton + BI-V150 DSA phases) | ✓ (Portable Triton ragged kernels) | ✗ (No Hexagon ragged attention/KV-update kernel) | ✓ (`cpu_native` ragged paged attention) | ✗ (No K3 ragged attention kernel) | ✗ (No KV-cache serving runtime) |
| [**Paged KV Cache & Prefix Cache Reuse**](#paged-kv-prefix-cache) (`PagedKVBlockManager`, LRU eviction) | **High · Zero-effort** (100% host-side page table & LRU manager) | Hardware-agnostic host page table + `paged_attention` state contract | Prefix cache shares only **full immutable pages** (partial trailing blocks are recomputed); fixed total block pool allocated upfront; no cross-process/distributed prefix sharing or host/SSD KV spillover. | `tests/features/serving/test_paged_kv_prefix_cache.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (Single-request paged KV; no multi-request `ContinuousBatchEngine`) | ✓ | ✓ (Single-request paged KV) | ✗ (No paged KV cache) |
| [**Hybrid Attention + Recurrent State**](#hybrid-recurrent-state) (`PagedAttention` + `GDN` + `KDA` + `DSA Indexer` + `CompositeState`) | **Good · Config / Params** on Triton (portable kernels); **Medium · Kernel / HAL** for peak tuning / C++ targets | State schema & host lifecycle are hardware-agnostic; requires matching GDN/KDA/DSA kernels | Recurrent state slots (`RecurrentStateSlotManager`) have a fixed compile-time maximum and do not support prefix-cache sharing across requests (unlike immutable KV pages); performance-tuned kernels exist primarily on NVIDIA/AMD/Ascend/Hexagon while other targets rely on portable fallbacks. | `tests/features/serving/test_hybrid_recurrent_state.py` | ✓ (Paged + GDN + KDA + DSA) | ✓ (Paged + GDN; KDA/DSA portable Triton) | ✓ (Paged + GDN C220) | ✓ (Paged + GDN + BI-V150 DSA) | ✓ (Portable Triton kernels) | ✓ (Paged + Hexagon GDN conv) | ✓ (Paged + C++ GDN/KDA) | ✗ (No GDN/KDA/DSA kernels on K3) | ✗ (Embedded feedforward/small models only) |
| [**Multi-Protocol HTTP Serving**](#http-serving) (OpenAI / Anthropic / Ollama API, SSE streaming, `artifact export-serve`) | **High · Zero-effort** (register target in `serving/registry/hardware/catalog.py`) | Hardware-agnostic L6 serving server; requires a loaded runtime or `ggml` session | Single-node server without built-in multi-node routing, auth/rate-limiting, or dynamic LoRA hot-swapping; Hexagon/ARM `ggml` sessions use single-request paths rather than `ContinuousBatchEngine`. | `tests/features/serving/test_http_serving.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (Via `hexagon_backend` / `hexagon_ggml` session) | ✓ (Native C++ + `arm_ggml` session) | ✗ (Not wired into HTTP `serving/registry/hardware` hardware catalog) | ✗ (Bare-metal MCU, no HTTP server) |

## Owns and Non-Goals

| Slice | Owns | Does Not Own |
| --- | --- | --- |
| Shape Bucketing & Dynamic Dims (L1–L5) | Verified interval specialization, affine scratch layout, bounded runtime dimension passing | Unbounded runtime JIT compilation or dynamic kernel tile search |
| Batching, Paged KV & Hybrid States (L2/L5/L6) | Decode-first ragged scheduling, immutable prefix-page sharing, isolated recurrent state slots | Distributed cluster scheduling, preemption/CPU swap, or cross-node KV sharing |
| HTTP Serving & Export (L4/L6) | Multi-protocol wire adapters (OpenAI/Anthropic/Ollama), lifecycle management, minimal serve bundles | Multi-node load balancing, authentication/rate limiting, or dynamic LoRA hot-swapping |

---

<a id="shape-bucketing"></a>
## 1. Shape Bucketing & Multi-Bucket Runtime

### Background & Motivation

LLM inference spans incompatible regimes: single-token decode (memory-bound, launch-latency sensitive) versus multi-token prefill and speculative verification (compute-bound, variable token counts). Compiling one static shape wastes FLOPs on padding, while unrestricted runtime JIT breaks AOT verification and deterministic memory planning. Shape bucketing partitions symbolic extents into a small set of verified specializations that share weights and scratch memory.

### Implementation Architecture

| Layer | Key Module & Symbols | Responsibility |
| --- | --- | --- |
| L1 Schema | `src/flagmega/ir/schemas/shape_bucket.py` (`ShapeBucketSpec`, `compute_segment_list`) | Validates `flagmega.shape-bucket/v1` uniform segments and `v2` explicit inclusive intervals (`ranges`, `fix_var_map`, `execution_mode`, `role`, `cost_point_policy` in `geomean`/`upper`/`midpoint`). |
| L3 Pass | `src/flagmega/compiler/core/passes/core/shape_bucket.py` (`bind_shape_buckets`, `refine_shape_bucket`) | Narrows `DimVar` to `DimConst` or tighter `DimVar(low, high)`, folds tensor views, restores singleton expert stages at `tokens == 1`, and writes `shape_bucket_binding` (`flagmega.shape-bucket-refinement/v2`). |
| L4 ABI | `src/flagmega/artifacts/package/multi_bucket.py` (`bucket_abi_facts`, `workspace_layout`) | Verifies `abi.multi-bucket-package/v1` (`abi.multi_bucket`), `external_shape_contract`, and `verify_shared_staging_requests`; places fixed pools before affine pools so pool base pointers stay invariant across token counts. |
| L5 Runtime | `src/flagmega/runtime/programs/multi_bucket_runtime.py` (`MultiBucketCallGraphRuntime`) | Shares one `SharedReadonlyPool` (`rdata`) and aligned scratch arena across child runtimes; routes calls via `resolve_runtime_dims` and `select_bucket` / `bucket_index_for` under `RLock`, with optional prefill workspace borrowing from small-token tail pools. |

### Generalization & Limitations

- **Portability**: IR schemas, interval refinement, multi-bucket ABI checks, and `MultiBucketCallGraphRuntime` are hardware-agnostic and work for any backend emitting `abi.package/v1`; only per-bucket CUDA Graph stream/pool capture is CUDA-specific.
- **Limitations**: All buckets must share one canonical `rdata` image and ordinary device scratch pools (no `global_lut` packet tables or `PERSISTENT_ZEROED` scratch pools); dynamic `cuda_graph` buckets require a single `tokens` axis bounded by `MAX_CUDA_GRAPH_TOKENS = 64`; inputs outside compiled intervals raise `RuntimeContractError` with no JIT fallback.

<a id="dynamic-dimensions"></a>
## 2. Runtime Dynamic Dimensions

### Background & Motivation

Static-point buckets force callers either to pad ragged batches up to the next ceiling or to compile an excessive number of buckets. Bounded runtime dimensions let a single compiled bucket execute any exact extent inside `[min, max]` without wasting compute or moving pool base addresses.

### Implementation Architecture

| Stage | Key Module & Symbols | Mechanism |
| --- | --- | --- |
| Symbolic IR | `src/flagmega/ir/types/dim_expr.py` (`DimVar`, `DimConst`, `DimExpr`) | Represents bounded axes with cached SymPy-backed simplification (`dim_expr`, `evaluate_dim`, `substitute_dim`, `dim_variable_bounds`). |
| Affine Allocation | `src/flagmega/compiler/core/passes/tir/bufferize/allocators/affine.py` (`allocate_affine_pool`) | Packs fixed and dynamic lifetimes under 2-component dominance `[o_i + k_i*T, (o_i+c_i) + (k_i+a_i)*T)`, proving non-overlap for every `T` in `[low, high]`. |
| Package ABI | `src/flagmega/abi/package/runtime_binding.py` (`describe_function_runtime_binding`) | Emits `runtime_dim_symbols`, `dim_bounds`, and `external_dim_bindings`, mapping each symbol to physical scalar parameter `dim_<symbol>`. |
| Backend Launch | `src/flagmega/abi/native/include/flagmega/runtime.h`, `src/flagmega/compiler/core/codegen/cpp/renderer.py`, `src/flagmega/runtime/backends/cpp/library.py` | All C++ targets (GPU / CPU / Hexagon / K3 / MCU) and both static and dynamic shapes share one unified ABI v3 entry `flagmega_launch(void **arguments, const flagmega_dim_t *dims, uint32_t dim_count, const FlagmegaLaunchContext *ctx)` plus `flagmega_dim_count()`, binding 64-bit `ftt::dim_t` formals; Triton appends runtime dim scalars to dynamic launch descriptors. |
| Runtime Check | `src/flagmega/runtime/core/shape_unification.py` (`resolve_runtime_dims`) | Unifies direct `DimVar` axes across external tensors, enforces `dim_bounds` and `<= 2^31 - 1`, validates strides, and evaluates output shapes via `evaluate_external_shape`. |

### Generalization & Limitations

- **Portability**: `DimVar`, affine pool planning, `dim_bounds`, `resolve_runtime_dims`, and the C++ ABI v3 `flagmega_dim_t` / `ftt::runtime::validate_launch` / `bind_dim` contract are completely hardware-agnostic and inherited automatically by new backends.
- **Limitations**: Extents are strictly bounded by compile-time `[min, max]` (validated on every launch); managed step-graph capture for dynamic dims (shared by both Triton and C++/FTT via `CallGraphCapture` when bound to a fixed graph stream) caches one device graph per distinct `(stream, tensor addresses, runtime_dims)` tuple, while raw unmanaged capture around dynamic dims is rejected; kernel tile geometry stays static with masked tails. **TODO (Planned)**: zero-padding single-graph dynamic execution via persistent kernels (`program_kind = "persistent"`) reading `runtime_dims` from a fixed device-side scalar slot buffer.

<a id="continuous-batching"></a>
## 3. Continuous Batching & Ragged Execution

### Background & Motivation

Static batching stalls fast sequences behind slow ones and wastes compute padding unequal prompts into rectangular `[B, S]` grids. Continuous batching packs active decode tokens and chunked prefill tokens from mixed requests into a single compact 1D stream `[T]` each step.

### Implementation Architecture

| Component | Key Module & Symbols | Role in Step Data Flow |
| --- | --- | --- |
| Scheduler | `src/flagmega/serving/engine/scheduler.py` (`ContinuousBatchScheduler`, `BatchStepPlan`) | Decode-first scheduling with chunked prefill; independently enforces `max_batched_tokens`, `max_num_seqs`, `max_blocks_per_seq`, and `max_logits_rows`; reserves worst-case KV pages on `_admit` to prevent deadlock and packs flat metadata (`query_start_loc`, `seq_lens`, `slot_mapping`, `block_table`, `state_slots`). |
| Executor | `src/flagmega/serving/engine/ragged.py` (`RaggedExecutor`) | Validates ragged `RefType` entry contracts (`input_ids`, `positions`, `logits_indices`, states); pre-allocates fixed-address device buffers and CUDA pinned staging (`_staging` + `_staging_event`) for stable graph addresses; zeroes newly admitted recurrent slots and submits compact slices to `MultiBucketCallGraphRuntime` or a single ragged runtime. |
| Host Engine | `src/flagmega/serving/engine/continuous.py` (`ContinuousBatchEngine`) | Drives the synchronous host loop (`step`, `generate_batch`, `run_until_complete`), samples selected logit rows (greedy fast path or `sample_logits`), tracks TTFT/ITL/prefill metrics, and invokes token callbacks. |
| Kernels | `src/flagmega/compiler/ops/attention/codegen/triton/bindings/ragged.py` (`ragged_paged_attention_call`, `ragged_kv_update_call`) | Lowers ragged KV writes and paged attention over 1D token streams (supporting online softmax, `int8_g64` quantized KV, and sparse DSA indices); CPU C++ provides `cpu_native` ragged paged attention. |

### Generalization & Limitations

- **Portability**: `ContinuousBatchScheduler`, `RaggedExecutor`, and `ContinuousBatchEngine` are hardware-agnostic; Triton targets share portable ragged kernels, whereas C++ targets require a platform ragged attention kernel.
- **Limitations**: Synchronous single-host-loop decode-first scheduler with compile-time ceilings; no request preemption or CPU KV swap-out; no disaggregated prefill/decode, pipeline parallelism, or re-entrant callback stepping; Hexagon and SpacemiT K3 lack ragged attention/KV-update kernels.

<a id="paged-kv-prefix-cache"></a>
## 4. Paged KV Cache & Prefix Cache Reuse

### Background & Motivation

Contiguous per-request KV buffers fragment device memory and repeatedly recompute shared system prompts across chats. Paged KV storage partitions the pool into fixed-size physical blocks and enables zero-copy sharing of immutable full prefix pages across concurrent and sequential requests.

### Implementation Architecture

- **Host Block & Prefix Manager (`src/flagmega/serving/engine/block_manager.py`)**: `PagedKVBlockManager` tracks `num_blocks` physical pages of `block_size` tokens via five structures: free stack (`_free`), per-request page tables (`_tables`), per-page refcounts (`_references`), content-addressed prefix map (`_cache`: `(parent_sha256, token_block) -> (page, hash)`), and an `OrderedDict` LRU queue (`_idle`) of unreferenced cached pages.
- **Lifecycle & Eviction**:
  1. **Admission (`reuse_prefix`)**: Walks full prompt pages while keeping at least one trailing token uncached so prompt logits are still produced; removes hit pages from `_idle` and increments `_references`.
  2. **Allocation (`allocate_pages`)**: Consumes `_free` first and evicts the oldest `_idle` page only when `_free` is empty.
  3. **Publication (`cache_prefix`) & Release (`free_pages`)**: After forward completion finishes a full page, publishes it with a chained SHA-256 hash; on release, pages dropping to zero refs enter `_idle` (if cached) or return to `_free`.
- **Physical State ABI (`src/flagmega/abi/states/paged_attention.py`, `src/flagmega/ir/schemas/states/paged_attention.py`)**: `PagedAttentionState` and `PagedAttentionStateConfig` cover legacy single-sequence and ragged multi-sequence contracts over the packed physical KV pool (`bfloat16`, `float16`, or `uint8` with `kv_quant="int8_g64"`, plus optional `pooled_ratio`).

### Generalization & Limitations

- **Portability**: Page allocation, refcounting, SHA-256 prefix indexing, and LRU eviction are 100% host-side and hardware-agnostic, coupled only to the `paged_attention` state contract.
- **Limitations**: Prefix reuse applies only to full immutable pages (partial trailing blocks are recomputed); total block count is statically allocated upfront; no cross-process/distributed prefix sharing or host/SSD spillover; bypassed automatically when `RecurrentStateSlotManager` is active.

<a id="hybrid-recurrent-state"></a>
## 5. Hybrid Attention & Recurrent State Management

### Background & Motivation

Hybrid LLMs interleave paged attention with linear/recurrent layers (Gated DeltaNet, KDA) and sparse attention indexers (DSA). Recurrent layers hold fixed-size per-sequence convolution and hidden states that must stay isolated per active request while obeying one typed compiler-to-runtime ABI.

### Implementation Architecture

| State Object | Source Module | Physical Contract & Runtime Role |
| --- | --- | --- |
| `GatedDeltaNetState` | `src/flagmega/abi/states/gdn.py` (re-exported via `runtime/states/`) | Packed `convolution` (`BF16`/`FP16`/`FP32`) and `recurrent` (`FP32`) pools with explicit vector lanes; pairs with `GatedDeltaNetUpdates` for transactional speculative verification commit/rollback. |
| `KdaState` | `src/flagmega/abi/states/kda.py` (re-exported via `runtime/states/`) | Stacked `convolution` and `recurrent` pools keyed by non-contiguous `layer_ids` (interleaved KDA/MLA) with optional distributed `logical_types` and `chip_index`. |
| `DsaIndexerState` | `src/flagmega/abi/states/dsa_indexer.py` (re-exported via `runtime/states/`) | Packed `BF16` indexer cache (`2*index_head_dim+1`) supporting both legacy contiguous and paged (`indexer_cache_pool` + `block_table`/`slot_mapping`) layouts. |
| `CompositeModelState` | `src/flagmega/runtime/states/composite.py` | Composes `kda`, `paged`, `next_kda`, and optional `dsa` into one persistent decode state container. |
| `RecurrentStateSlotManager` | `src/flagmega/serving/engine/block_manager.py` | Allocates one exclusive slot in `[0, max_state_slots)` per active request; `RaggedExecutor` binds `state_slots` + `query_start_loc` and zeroes `convolution[:, slot]` / `recurrent[:, slot]` on first admission (`new_state_slots`). |

### Generalization & Limitations

- **Portability**: State schemas, slot management, and host lifecycle are hardware-agnostic; Triton targets share portable templates while tuned kernels target NVIDIA, AMD, Ascend, Iluvatar, Hexagon, and CPU.
- **Limitations**: `max_state_slots` is compile-time fixed; recurrent slots cannot share prefixes across requests (causing `ContinuousBatchScheduler` to disable KV prefix caching when `state_slots` is active); SpacemiT K3 and Espressif lack GDN/KDA/DSA kernels.

<a id="http-serving"></a>
## 6. Multi-Protocol HTTP Serving & Export

### Background & Motivation

Applications and local tooling expect OpenAI, Anthropic, or Ollama wire protocols, while production and edge deployments need minimal, integrity-verified serve-only bundles stripped of compiler IR and build toolchains.

### Implementation Architecture

| Surface | Modules | Routes / Contract |
| --- | --- | --- |
| Ollama API | `src/flagmega/serving/transport/server.py`, `serving/transport/routes_ollama.py` | `OllamaServer` (`ThreadingHTTPServer`) serves `/api/generate`, `/api/chat`, `/api/pull`, `/api/show`, `/api/tags`, `/api/ps`, `/api/delete`, `/api/hardware`, `/api/version` with NDJSON streaming. |
| OpenAI API | `src/flagmega/serving/transport/routes_openai.py` | Serves `/v1/models`, `/v1/chat/completions`, `/v1/completions` with SSE streaming (`reasoning_content`, `tool_calls`). |
| Anthropic API | `src/flagmega/serving/transport/routes_anthropic.py`, `anthropic_stream.py` | Serves `/v1/messages` and `/v1/messages/count_tokens` with Anthropic SSE event framing. |
| Model Manager | `src/flagmega/serving/lifecycle/manager.py` (`ModelManager`) | Coordinates `ModelStore`, tokenizer loading, `keep_alive` TTL eviction, serialized inference (`_infer_lock`), and backend dispatch (`ArtifactBackend`, `ArmGgmlSession`, `HexagonGgmlServerSession`). |
| Serve Export | `src/flagmega/serving/registry/serve_export.py` (`export_serve_artifact`) | Emits minimal `ServeArtifact` directories with pre-resolved launch options, `external_writes`, `zeroed_views`, optional `bank_graph_split_plan`, extra C++ `--prefill-artifact` programs, or DFlash2 assets. |
| Edge GGML | `src/flagmega/serving/providers/arm_ggml/`, `src/flagmega/serving/providers/hexagon/` | `arm_ggml` (`flagmega.arm-ggml/v1`, `armv9-cix-p1` / `cpu-aarch64`) verifies SHA-256-pinned `arm-ggml.json` + 9 files (`rows=[1, 512, 128, 32, 8]`), renders private `0700` `share.map`/`ggml-cpu.manifest`, and launches managed `llama-server` (`ArmGgmlSession`); `hexagon_ggml` (`flagmega.hexagon-ggml-serve/v1`) packs/verifies unpacked Hexagon `release.json` bundles (subpart manifests, DSP `libhexagon_buffer_runner_skel.so`, host DLLs, `derived.bin`/`init.bin`) for `HexagonGgmlServerSession`. |

### Generalization & Limitations

- **Portability**: L6 HTTP routing, streaming encoders, and `ModelManager` are hardware-agnostic (new targets register in `serving/registry/hardware/catalog.py`); `arm_ggml` and `hexagon_ggml` isolate platform-specific GGML verification and subprocess/DSP sessions.
- **Limitations**: Single-node server without built-in multi-node routing, authentication, rate limiting, or dynamic LoRA hot-swapping; `arm_ggml` and `hexagon_ggml` sessions use single-request (`-np 1`) execution rather than `ContinuousBatchEngine`; SpacemiT K3 is not wired into the HTTP hardware catalog.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/serving/ -q
flagmega artifact verify "$ARTIFACT" --json
flagmega artifact export-serve "$ARTIFACT" --output "$SERVE_BUNDLE"
```

- [Core Foundations: ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md)
- [Workflow Guide: Serving Text](../guides/serving.md) · [Artifact Format Reference](../reference/artifact-format.md) · [CLI Reference](../reference/cli.md)
- [Code Atlas: ABI](../atlas/subsystems/abi.md) · [Runtime](../atlas/subsystems/runtime.md) · [Tooling](../atlas/subsystems/tooling.md)
