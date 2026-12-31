# Memory & Weight Offloading

**Outcome and time.** In 15 minutes you will review how FlagMega streams and caches weights beyond device memory—covering the orthogonal `HostHal × DeviceHal` abstraction, read-only `rdata` `mmap` residency, MoE cold-expert staging, device expert LRU caching, host-staged lookup tables, Hexagon chunked `rdata` streaming, and the explicit direct SSD/NVMe gap.

**Prerequisites.** See [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md) and [System Layering](../design/00-architecture.md). For sampling and speculative decoding (previously co-located in the old chapter 08), see [Speculative Decoding & Sampling](speculative-and-sampling.md).

```{mermaid}
flowchart LR
  subgraph Compiler["Compile-Time Offload Planning (L1–L3)"]
    C0["Pure Imported IR\nnn.moe_route + nn.grouped_matmul"] --> C1["plan_offload Pass\n--offload / --weight-budget-mib"]
    C1 --> C2["TieredWeightBank +\nmem.bank_resolve / bank_stage_async / bank_wait"]
    C2 --> C3["Unchanged nn.grouped_matmul\n(BankSliceView)"]
  end
  subgraph HAL["Orthogonal HostHal x DeviceHal (L5)"]
    H1["HostHal (OS)\nmmap / madvise / mlock / pread"]
    H2["DeviceHal (Accelerator)\npin_host / stream / event / async DMA / VMM"]
  end
  subgraph Mem["Memory & Weight Streaming Slices (L5)"]
    M1["rdata mmap Residency"] --> M2["Host-Staged Tables"]
    M1 --> M3["MoE Cold-Expert Stager & LRU Cache"]
    M1 --> M4["Hexagon Chunked rdata + FastRPC"]
    M5["Direct SSD/NVMe Offload (Future Tier)"] -.-> M3
  end
  C3 --> M3
  H1 --> M1 & M2
  H2 --> M3
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Orthogonal `HostHal` × `DeviceHal` Memory & Transfer Abstraction**](#hal-host-device-split) (`runtime/hal/host/`, `DeviceHal` async DMA / pinning / optional VMM) | **High · Zero-effort** for OS `HostHal`; **Good · Config / Params** for new `DeviceHal` (~50 LOC DMA + pinning) | `HostHal` abstracts OS `mmap`/`madvise`/`mlock`/`pread`; `DeviceHal` abstracts async DMA, IOMMU host pinning, `is_unified_memory`, and optional VMM | Direct `libcuda`/`libc` calls inside `runtime/memory/**` are forbidden by `arch/no-direct-driver-in-memory`; Windows/macOS `HostHal` and Ascend/Iluvatar/Enflame async DMA hooks are optional stubs until wired. | `tests/features/memory_offloading/test_hal_host_device_memory.py` | ✓ (`LinuxHostHal` + `NvidiaDeviceHal` DMA/pinning/VMM) | ✓ (`LinuxHostHal` + `AmdDeviceHal` HIP DMA/pinning) | ✓ (`LinuxHostHal`; `AscendDeviceHal` DMA hook pending) | ✓ (`LinuxHostHal`; `IluvatarDeviceHal` DMA hook pending) | ✓ (`LinuxHostHal`; `EnflameDeviceHal` DMA hook pending) | ✓ (`LinuxHostHal` + FastRPC) | ✓ (`LinuxHostHal` + `CpuDeviceHal` unified zero-copy) | ✓ (`LinuxHostHal` + `SpacemitDeviceHal` unified zero-copy) | ✗ (Bare-metal MCU) |
| [**Zero-Copy Read-Only `rdata` `mmap` Residency**](#mmap-residency) (`readonly/residency.py`, `HostHal` `MADV_WILLNEED` / `MADV_HUGEPAGE`) | **High · Zero-effort** (shared `HostHal` `mmap` path) | OS capability via `HostHal` (`mmap` / `madvise` / `mlock`); hardware-agnostic | Mapped image is strictly read-only (no in-place permutation); cold disk reads stall synchronously on OS page faults with no explicit async IO queue. | `tests/features/memory_offloading/test_mmap_residency.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (Maps chunked `rdata` images) | ✓ | ✓ | ✗ (Contiguous static image loaded directly to MCU) |
| [**MoE Cold-Expert Host Offloading & Async Pinned Bank Staging**](#moe-cold-expert-offload) (`plan_offload` pass, `mem.bank_*` IR ops, `TieredWeightBank`, `ColdExpertPrefillStager`) | **Good · Config / Params** for IR/planning/runtime (`DeviceHal` async DMA); **Medium · Kernel / HAL** for peak indirect-bank `grouped_matmul` microkernels | Compiler-option driven (`--offload` / `--weight-budget-mib`); `mem.bank_resolve`/`bank_stage_async`/`bank_wait` IR ops + `TieredWeightBank` + `DeviceHal.supports_async_offload` | Bounded staging slots (`STAGE_SLOTS=8`, `MAX_STAGE_SLOTS=32`), prefill admission capped (`PREFILL_ADMIT_MAX_TOKENS=512`, `MAX_SPARSE_ADMIT_PER_LAYER=24`), lookahead threshold 8192 tokens; misses are PCIe H2D bound and need pinned host RAM; C++ backend expert bank not yet wired. | `tests/features/memory_offloading/test_moe_cold_expert_offload.py` | ✓ (`sm120` Triton NVFP4 + generic `mem.bank_*` / `DeviceHal` path; C++ backend ✗) | ✓ (IR/planning + `AmdDeviceHal` async DMA ready; indirect-bank microkernel pending) | ✗ (`AscendDeviceHal` async DMA hook pending) | ✗ (`IluvatarDeviceHal` async DMA hook pending) | ✗ (`EnflameDeviceHal` async DMA hook pending) | ✗ (DSP uses chunked `rdata`, not GPU expert bank) | ✗ (Weights already in host RAM; `is_unified_memory=True`) | ✗ (Weights in host RAM; `is_unified_memory=True`) | ✗ (No MoE offloading) |
| [**Device Expert LRU Cache**](#expert-lru-cache) (`expert_cache`, `mem.bank_resolve` CLOCK cache, optional VMM `TailBorrowController`) | **Medium · Kernel / HAL** (IR/runtime table & `DeviceHal` VMM are generic; CLOCK update kernel is target/format-specific) | `mem.bank_resolve` `effect("read_write", "bank_cache")` + `DeviceHal` pinning/DMA + optional `DeviceHal.supports_vmm` | Fixed compile-time `MAX_SLOTS=256` offset-table suffix; CLOCK update kernel currently implemented for `nvidia-sm120` Triton; no multi-GPU cache coherence yet. | `tests/features/memory_offloading/test_expert_lru_cache.py` | ✓ (`sm120` Triton + VMM tail borrow; `sm89`/`sm90` / C++ ✗) | ✗ (Indirect-bank CLOCK kernel not yet added) | ✗ (Not wired for Ascend) | ✗ (Not wired for Iluvatar) | ✗ (Not wired for Enflame) | ✗ (Not applicable) | ✗ (Not applicable) | ✗ (Not applicable) | ✗ (Not applicable) |
| [**Host-Staged Lookup Tables**](#host-staged-tables) (`runtime/host_staged/`, `memory/host_tables/` — `mmap`-backed giant embeddings / PLE / N-gram tables) | **High · Zero-effort** (generic host `mmap` reader + `device_namespace` H2D copy) | Hardware-agnostic host `mmap` table reader + device upload (`device_namespace`); supports GGUF/FP8/Q8_0 row decoding | Tailored for batch-one stateful decode entries (embeddings / PLE / N-gram); per-step row decode & H2D copy run on host CPU; not integrated with multi-request `ContinuousBatchEngine`. | `tests/features/memory_offloading/test_host_staged_tables.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (PLE GGUF staging in `hexagon_pipeline.py`) | ✓ | ✗ (Not wired into K3 host runner) | ✗ (No host table staging) |
| [**Chunked `rdata` Streaming & FastRPC Offload**](#hexagon-chunked-rdata) (`hexagon_chunks`, `flagmega_rdata_chunk_table`) | **Low · Hardware-Bound** (Hexagon FastRPC DSP memory model) | Requires Hexagon DSP FastRPC memory registration & chunk release callback | Hexagon-specific chunk table & FastRPC ABI; chunk boundaries and last-reader release hooks are fixed at compile time for sequential DSP execution. | `tests/features/memory_offloading/test_hexagon_chunked_rdata.py` | ✗ (Uses unified VRAM / pinned host bank) | ✗ (Uses VRAM) | ✗ (Uses HBM) | ✗ (Uses VRAM) | ✗ (Uses HBM) | ✓ (Splits `rdata` into FastRPC-sized chunks with last-reader release) | ✗ (Single host address space) | ✗ (Single host address space) | ✗ (Single contiguous image) |
| [**Direct SSD / NVMe Async Offloading**](#ssd-offloading) (`O_DIRECT` / `io_uring` / GPUDirect Storage / SSD KV-cache tier) | **N/A · Unimplemented** | **Not implemented** (Requires async block-storage IO engine & KV/weight tiering scheduler) | Entirely unimplemented: models exceeding host RAM cannot stream asynchronously from NVMe without OS `mmap` thrashing, and KV cache cannot spill to SSD. | — (Not implemented) | ✗ (Not implemented; disk paging relies on OS `mmap` page cache) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) | ✗ (Not implemented) |

---

<a id="hal-host-device-split"></a>
## 1. Orthogonal `HostHal` × `DeviceHal` Memory Abstraction

**Background & Motivation.** Offloading mixes two orthogonal platform axes: the **host OS**
(Linux / Windows / macOS virtual memory, page cache hints, and block IO) and the
**accelerator driver** (DMA copy streams, pinned host page-table registration, and optional
virtual memory management). Mixing OS `libc` calls and vendor `libcuda` calls directly
inside `runtime/memory/` prevents non-NVIDIA backends from reusing host staging and cold-bank
scheduling.

**Implementation Architecture.**
- **Host axis — `HostHal`** (`src/flagmega/runtime/hal/host/base.py`, `linux.py`):
  - Encapsulates OS-only memory and storage primitives: `map_readonly`, `unmap`,
    `advise_memory` (`WILLNEED`, `RANDOM`, `DONTNEED`, `HUGEPAGE`, `COLLAPSE`,
    `POPULATE_READ`), `lock_pages` (`mlock`), `advise_file` (`posix_fadvise`), `pread`, and
    anonymous huge-page allocation.
  - Shared zero-effort across all accelerator targets running on the same OS (NVIDIA, AMD,
    Ascend, Iluvatar, Enflame, Hexagon, CPU, SpacemiT).
- **Device axis — `DeviceHal`** (`src/flagmega/runtime/hal/base.py`,
  `src/flagmega/runtime/hal/<vendor>/`):
  - Encapsulates accelerator-only memory transfer and residency primitives:
    - **Unified-memory declaration:** `is_unified_memory` (`True` on CPU / SpacemiT / UMA
      targets, turning host registration and H2D DMA into zero-copy no-ops).
    - **Async transfer & sync (required for offloading, ~30 LOC/vendor):**
      `supports_async_offload`, `create_stream`, `create_event`, `record_event`,
      `wait_event`, `synchronize`, `mem_info`, `memcpy_h2d_async`, `memcpy_d2h_async`,
      `memcpy_d2d_async`.
    - **Device-DMA host pinning (required for offloading, ~20 LOC/vendor):** `alloc_pinned`,
      `free_pinned`, `register_host`, `unregister_host`, `host_device_pointer` (returns
      `None` when hardware lacks UVA zero-copy so callers automatically fall back to staged
      H2D copies). Note that OS `HostHal.lock_pages` (`mlock`) is distinct from
      `DeviceHal.register_host` (IOMMU/DMA page-table pinning).
    - **Elastic VMM (optional):** `supports_vmm`, `vmm_granularity`, `vmm_reserve_va`,
      `vmm_create_physical`, `vmm_map`, `vmm_unmap`, `vmm_set_access`, `vmm_release_physical`,
      `vmm_free_va`. Backends returning `supports_vmm = False` gracefully skip tail-borrowing
      and use fixed allocations.
- **Architectural enforcement:** Lint rule `arch/no-direct-driver-in-memory` forbids direct
  `ctypes.CDLL("libcuda...")` or `ctypes.CDLL("libc...")` inside `src/flagmega/runtime/memory/**`;
  all OS syscalls live under `src/flagmega/runtime/hal/host/` and all vendor driver calls
  live under `src/flagmega/runtime/hal/<vendor>/`.

<a id="mmap-residency"></a>
## 2. Zero-Copy Read-Only `rdata` `mmap` Residency

**Background & Motivation.** Packed `rdata` weight images span gigabytes; copying them
into private heap memory duplicates RSS across serving processes and slows cold starts.
Read-only `mmap` lets multiple processes share hot OS page-cache pages directly.

**Implementation Architecture.**
- **Module:** `src/flagmega/runtime/memory/readonly/residency.py` (`_map_readonly_rdata`,
  `_rdata_memory_actions`, `_apply_rdata_memory_policy`, `_copy_rdata_to_anonymous_huge_pages`,
  `_stream_readonly_image`), delegating OS `mmap`/`madvise`/`mlock`/`posix_fadvise` calls to
  `HostHal`.
- **Default path:** Maps verified `rdata` read-only via `HostHal` and wraps it with
  `torch.frombuffer` (zero copy); writes fault instead of corrupting immutable bytes.
- **Per-tensor policy:** Env filters (`FLAGMEGA_RDATA_WILLNEED_TENSORS`,
  `FLAGMEGA_RDATA_MLOCK_TENSORS`, `FLAGMEGA_RDATA_THP_TENSORS`,
  `FLAGMEGA_RDATA_EXCLUDE_TENSORS`, or `FLAGMEGA_RDATA_ANON_THP=1`) invoke `HostHal`
  `advise_memory`, `lock_pages`, or page-aligned anonymous huge-page remaps followed by
  read-only protection and `advise_file(DONTNEED)`. ROCm uses `_stream_readonly_image` with
  a 256 MiB pinned buffer via `DeviceHal` to avoid anonymous-pinning blowup.

**Generalization & Limitations.** Rated **High · Zero-effort**. Portable across all targets
sharing a `HostHal` implementation, forbids in-place weight permutation, and blocks
synchronously on OS page faults when pages are cold on disk.

<a id="moe-cold-expert-offload"></a>
## 3. MoE Cold-Expert Host Offloading & Async Pinned Bank Staging

**Background & Motivation.** Sparse MoE checkpoints can exceed single-GPU VRAM while
activating only a fraction of experts per token. Keeping hot experts resident and streaming
cold experts from pinned host RAM unlocks large MoE execution on constrained GPUs.

**Implementation Architecture.**
- **Compile-time, model-agnostic IR design:**
  - **Pure `imported` IR:** Model importers emit standard `nn.moe_route` →
    `nn.grouped_matmul(x, W[E, N, K], expert_ids)` → `nn.moe_combine` with zero offloading
    flags or backend-specific ops.
  - **Compiler-option trigger (`CompileOptions`):** `--offload {none,auto,host}`,
    `--weight-budget-mib <MiB>`, `--expert-profile <path>`, and `--dynamic-expert-slots <N>`.
  - **Generic `plan_offload` pass (inside `plan-layout`):** Compares total weight bytes
    against the effective per-chip budget. When weights fit, the pass is a no-op. When they
    exceed budget, it promotes indexed `[E, ...]` expert weights into a format-agnostic
    `TieredWeightBank` (`src/flagmega/ir/bufferization/memory_pool.py`, deriving aligned slot
    geometry via `BlockFormatTrait` for NVFP4, Q4_0, Q6_K, FP8, BF16, etc.) and rewrites the
    graph with three explicit, hardware-agnostic IR ops (`src/flagmega/ir/ops/mem/`):
    1. `mem.bank_resolve(bank_ref, ids, layer_id)` — resolves `<layer, expert>` hits into
       device slot addresses (optionally updating device CLOCK cache state via
       `effect("read_write", "bank_cache")`) and produces a cold `miss_plan`.
    2. `mem.bank_stage_async(bank_ref, miss_plan, stage_buf)` — launches asynchronous host
       (or future NVMe) staging into `stage_buf` and returns an async completion token,
       exposing explicit overlap windows so the scheduler places `shared_expert` or resident
       compute concurrently between launch and wait.
    3. `mem.bank_wait(token, resident_addrs, stage_buf)` — synchronizes staging completion
       and yields a `BankSliceView` consumed by the **unchanged** `nn.grouped_matmul` op.
  - **Unified bucket & single-stage kernel selection:** In `small_t` (CUDA Graph) buckets,
    `mem.bank_stage_async` lowers to host-sync-free device zero-copy / mapped-ring access; in
    `prefill` (dynamic eager) buckets, it lowers to `DeviceHal` async copy-stream staging
    with cross-layer lookahead. `nn.grouped_matmul` selects its indirect-bank variant via the
    standard single-stage `families/ + <arch>.toml` rules.
- **Runtime orchestration (`DeviceHal`-backed):**
  - **Modules:** `src/flagmega/runtime/offload/stager.py` (`ColdExpertPrefillStager`),
    `src/flagmega/runtime/offload/plan.py`, `lookahead.py`,
    and `admission.py`, backed by `DeviceHal` stream/event/async-DMA primitives
    and `source_bank_storage.py` pinned-host allocations via `DeviceHal`.
  - **Staged banks & overlap:** Allocates multi-bank device staging—preferring 4 banks ×
    `MAX_STAGE_SLOTS=32` and falling back to 2 banks × `STAGE_SLOTS=8` when VRAM is tight—and
    overlaps `DeviceHal.memcpy_h2d_async` on `copy_stream` with resident MMA via
    `cold_copied` / `cold_consumed` events.
  - **Prefill modes & admission:** Sparse staging snapshots cold routes per layer, supports
    copy-ahead (`COPY_AHEAD_MIN_TOKENS=256`, `COPY_AHEAD_EXPERTS=16`), and D2D-promotes hot
    experts when `active_tokens < PREFILL_ADMIT_MAX_TOKENS` (512, max
    `MAX_SPARSE_ADMIT_PER_LAYER=24`). At `LOOKAHEAD_TOKEN_THRESHOLD=8192`, `begin_prefill`
    reads residency once before layer 0 and prefetches chunks across layers without per-layer
    syncs.

**Generalization & Limitations.** **Good · Config / Params** for IR/planning/runtime
(any target whose `DeviceHal` implements `supports_async_offload` + pinned memory reuses the
entire `plan_offload` pass, `mem.bank_*` ops, and `ColdExpertPrefillStager`), and
**Medium · Kernel / HAL** for peak indirect-bank `grouped_matmul` microkernels. Misses remain
PCIe H2D bandwidth bound and require sufficient pinned host RAM; direct `C++ / FTT` expert
bank execution is not yet wired.

<a id="expert-lru-cache"></a>
## 4. Device Expert LRU Cache

**Background & Motivation.** Static hot/cold splits degrade when prompt topics shift. A
device-side cache inside the resident VRAM arena adapts to routing skew without host stalls.

**Implementation Architecture.**
- **Modules:** `src/flagmega/contracts/expert_cache.py` (`MAX_SLOTS=256`,
  `REFERENCE_WORDS=4`, `SLOT_COUNT`, `FIRST_SLOT`, `HAND`, `HITS`, `MISSES`, `COPY_MASK`,
  `REFERENCES`, `CACHE_HEADER=11`) and `src/flagmega/runtime/offload/expert_cache.py`
  (`cache_tables`, `cold_slot_sources`, `TailBorrowController`).
- **Offset-table suffix & CLOCK:** `cache_tables` appends `resident_address` and per-layer
  second-chance CLOCK metadata after the `<layer, expert>` offset prefix, plus host shadow
  copies of dynamic core slots (allocated via `DeviceHal.alloc_pinned`) so evicted victims
  remain recoverable. Exposed in IR via `mem.bank_resolve` with `effect("read_write", "bank_cache")`.
- **VRAM tail borrowing (optional `DeviceHal.supports_vmm`):** `TailBorrowController`
  temporarily lends tail resident slots to prefill scratch or elastic VMM KV pages
  (`borrow_kv_pages`, `return_kv_page`), evicting tail offsets on borrow and restoring
  weights plus CLOCK invariants (`_restore_clock_slots`) via `DeviceHal` async D2D/H2D
  copies. On targets where `DeviceHal.supports_vmm` is `False`, tail borrowing is cleanly
  skipped.

**Generalization & Limitations.** Rated **Medium · Kernel / HAL**. Bounded by compile-time
`MAX_SLOTS=256`; CLOCK update kernels and indirect-bank microkernels must exist for the
active target/quant format, with no multi-GPU cache coherence yet.

<a id="host-staged-tables"></a>
## 5. Host-Staged Lookup Tables

**Background & Motivation.** Giant token embeddings, Per-Layer Embedding (PLE) tables, and
N-gram hash tables span gigabytes yet touch only a few rows per token. Staging active rows
from host memory preserves device VRAM for compute weights and KV caches.

**Implementation Architecture.**
- **Modules:** `src/flagmega/runtime/host_staged/decode_entry.py` (`HostStagedDecodeEntry`),
  `src/flagmega/runtime/memory/host_tables/` (`store.py`, `embeddings.py`, `pages.py`),
  `HostTablePages`, `_HostRowFile`, `_populate_lookup_mapping`, and
  `src/flagmega/runtime/memory/host_tables/{gguf_tables,gguf_decoding,ngram_hash}.py`
  (`PleGgufHostTable`, `TokenEmbedGgufHostTable`, `ngram_rows`).
- **Page & decode flow:** Verifies `manifest["host_staging"]`, binds `ArtifactHostLookupTable`
  / `ArtifactHostTokenEmbedding` / `ExternalHostTokenEmbedding`, maps shards with
  `MADV_RANDOM` for decode or coalesced `MADV_WILLNEED` / `POSIX_FADV_WILLNEED` for batches
  (optionally locking RAM via `mlock` / `MADV_POPULATE_READ`), decodes FP8/Q8_0/GGUF rows
  on CPU, and uploads active rows via `device_namespace`.

**Generalization & Limitations.** Rated **High · Zero-effort**. Works across GPU, CPU, and
Hexagon PLE pipelines, but targets batch-one stateful decode (not integrated into
`ContinuousBatchEngine` or SpacemiT K3) with CPU-side row decode.

<a id="hexagon-chunked-rdata"></a>
## 6. Chunked `rdata` Streaming & FastRPC Offload

**Background & Motivation.** Hexagon DSPs have a ~2.75 GB 32-bit FastRPC mapping space—too
small for a full model part—while synchronous per-part map/unmap adds ~0.3 ms overhead.

**Implementation Architecture.**
- **Modules:** `src/flagmega/compiler/core/codegen/cpp/platforms/hexagon/chunks.py` (`chunks_of`,
  `chunk_table`, `TABLE_MAGIC`, `TABLE_SYMBOL="flagmega_rdata_chunk_table"`,
  `plan_finished_chunks`), `chunk_projection.py` (`attach_hexagon_rdata_chunks`), and
  `src/ftt/include/ftt/arch/hexagon/memory.h`.
- **Chunk table & projection:** `chunks_of` splits `rdata` at layer boundaries (or
  `max_chunk_bytes`) and standalone weights (`token_embd`, `output_norm`), rewriting refs
  to `ftt_rdata_chunk[k]` launch args. The checksummed `flagmega_rdata_chunk_table`
  (1–4096 chunks) is verified against the manifest by `fmr_manifest_check_library`.
- **Last-reader release:** `plan_finished_chunks` tags each chunk's last consumer with
  `ftt_hexagon_chunk_done(base)`. On DSP, QuRT thread `ftt_window_worker` caps active
  mappings at `window_bytes_max = 2500 MiB`, unmapping finished chunks and pre-mapping the
  next program's chunks via `__wrap_HAP_mmap`.

**Generalization & Limitations.** Rated **Low · Hardware-Bound**. Tied to Hexagon FastRPC
memory semantics with compile-time chunk boundaries for sequential DSP runs.

<a id="ssd-offloading"></a>
## 7. Direct SSD / NVMe Async Offloading (Current Gap & Roadmap)

**Background & Motivation.** When weights plus long-context KV caches exceed both VRAM and
host DRAM, inference needs direct async NVMe streaming and SSD KV spillover without OS
page-fault stalls.

**Implementation Architecture (Current Gap & Roadmap).**
- **Current status:** **Not implemented.** Disk-backed access in `readonly/residency.py`
  and `host_tables/pages.py` relies purely on Linux `mmap` page cache plus best-effort
  `MADV_WILLNEED` / `POSIX_FADV_WILLNEED` hints.
- **Why `mmap` is insufficient:** Cold reads stall synchronously on page faults, models
  exceeding host RAM trigger kernel double-buffering and eviction thrashing, there is no
  bounded-depth async completion queue or NVMe-to-GPU DMA bypass, and KV blocks cannot
  spill below VRAM.
- **Required layers:** (1) L0/L5 `O_DIRECT` + `io_uring` (optional GPUDirect Storage) async
  block engine with aligned pinned ring buffers; (2) explicit-fence weight streamer feeding
  `ColdExpertPrefillStager` and `HostTablePages`; (3) SSD KV tier extending
  `PagedKVBlockManager` with non-blocking request pause/swap-in.

**Generalization & Limitations.** **N/A · Unimplemented**. Models larger than host RAM risk
`mmap` thrashing and KV caches remain strictly VRAM-resident.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/memory_offloading/ -q
flagmega lint --json
flagmega query deps runtime.offload --json
```

- [Core Foundations: ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md)
- [Workflow Guide: Hexagon Deployment](../guides/hexagon.md)
- [Code Atlas: Runtime](../atlas/subsystems/runtime.md) · [Artifacts](../atlas/subsystems/artifacts.md)
