# Execution & Hardware Acceleration

**Outcome and time.** In 15 minutes you will review how FlagMega lowers, admits, launches, captures, accelerates, and profiles compiled artifacts across GPUs, NPUs, GCUs, DSPs, CPUs, and bare-metal RISC-V MCUs.

**Prerequisites.** See [Targets & Codegen](../design/03-targets-and-codegen.md) and [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md). For embedded `bFLT`/SPERT ELF64 packaging, see [Codegen Backends & Packaging](backends-and-packaging.md#embedded-packaging).

```{mermaid}
flowchart LR
  IR["L3/L4 · Lowered TIR & Program Plan"] --> OPT["Compile-Time Contracts\ncooperative_grid · PDL · TMA · Prefetch · Profiling"]
  OPT --> ABI["L2/L4 · Typed Package ABI & Artifacts\nTriton/TLE · C++/FTT"]
  ABI --> HAL["L5 · DeviceHal Admission\nResidency · ProgramDAG · Carveout · Tensor Maps"]
  HAL --> EXEC["L5 · Device Execution & Capture\nCooperative / DAG Launch · Graph Replay · Traces"]
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Persistent Megakernel & Cooperative Grid Launch**](#cooperative-grid) (`cooperative_grid`, `grid_sync`, software grid barrier) | **Good · Config / Params** (declare `cooperative_grid`/`grid_sync` + HAL residency admission) | Requires `cooperative_grid` + `grid_sync` capabilities & HAL residency admission | Grid CTA count must fit within concurrent device residency (SM/WGP/SIP occupancy); exceeding residency fails hard at load/prepare with no automatic split-kernel fallback; Iluvatar COREX caps grid to `<= multiProcessorCount` (1 CTA/SM) due to missing cooperative launch API. | `tests/features/execution/test_cooperative_grid.py` | ✓ (CUDA cooperative launch) | ✓ (HIP cooperative + RDNA resident launch admission) | ✗ (`ascend-910` has no `cooperative_grid`/`grid_sync`; uses multi-program launches) | ✓ (Software grid barrier, 1 CTA/SM; COREX lacks cooperative launch API) | ✓ (GCU cooperative CTA admission up to SIP count) | ✓ (Logical 1-participant DSP + HVX worker pool sync) | ✓ (Host worker barrier emulation) | ✗ (Sequential K3 operator runtime) | ✗ (Single-core sequential execution) |
| [**Multi-Program DAG & Concurrent Kernel Partitioning**](#program-dag) (`program_dag`, joint residency) | **Good · Config / Params** (sequential DAG is zero-effort; concurrent DAG needs HAL `verify_joint_dag_device`) | IR/ABI DAG is portable; concurrent joint DAG requires `HAL.verify_joint_dag_device` | Concurrent joint residency requires 4-warp-group granularity on NVIDIA (or Enflame SIP admission) and static compile-time partitioning; non-admitted targets fall back to sequential execution or fail validation. | `tests/features/execution/test_program_dag.py` | ✓ (Full concurrent joint DAG + shared carveout) | ✗ (`BaseDeviceHal.verify_joint_dag_device` rejects non-NVIDIA/Enflame targets) | ✗ (Sequential multi-program execution only; no concurrent joint DAG) | ✗ (No concurrent joint DAG admission in HAL) | ✓ (`EnflameDeviceHal.verify_joint_dag_device`) | ✓ (Hexagon pipeline part dispatch) | ✗ (Single sequential call graph) | ✗ (Sequential operator dispatch) | ✗ (Single sequential runner) |
| [**PDL — Programmatic Dependent Launch**](#pdl) (`launch_pdl`) | **Low · Hardware-Bound** (NVIDIA Hopper/Blackwell hardware feature) | Requires `pdl` capability (`sm90`/`sm120`) + FlagTree CUDA `launch_pdl` option; mutually exclusive with grid-wide sync | Cannot be combined with grid-wide barriers (`requires_grid_wide_sync`); automatically skipped for `pipeline_schedule`, `native_phase`, and `cold_stage_phase` programs; silently disabled if the installed FlagTree `CUDAOptions` lacks `launch_pdl`. | `tests/features/execution/test_pdl.py` | ✓ (`sm90` / `sm120` Triton; ✗ on `sm89` — hardware lacks Hopper+ PDL) | ✗ (Hardware has no CUDA PDL instruction) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) | ✗ (Hardware has no PDL) |
| [**Device Graph Capture & Replay**](#device-graph-capture) (CUDA Graph / HIP Graph / NPU Graph / GCU Graph) | **Good · Config / Params** (`CallGraphCapture` runs over unified `DeviceHal` graph primitives; flip `supports_device_graph` after hardware validation) | Capture engine delegates to `DeviceHal` (`graph_cls`/`graph_ctx`/`is_capturing`/`supports_device_graph`) shared by both Triton and C++/FTT; each HAL declares `graph_class_name` (`CUDAGraph`/`NPUGraph`/`GCUGraph`) | Requires stable tensor addresses across replays (pointer changes trigger re-capture; LRU cache capacity bounded to `max(8, 2 * dim_span)`); C++ shares managed `CallGraphCapture` for single-kernel, normal `cpp_programs`, and fixed-stream dynamic dims (disabled only for `operator_profile`, `counter_epoch_plan`, or non-GPU launchers); `supports_device_graph` is currently enabled only on `NvidiaDeviceHal` pending validation on other accelerators. | `tests/features/execution/test_device_graph_capture.py` | ✓ (`Triton` & `C++` unified step graph + `cpp_programs` + expert-bank graph) | ✗ (`AmdDeviceHal` inherits `supports_device_graph=False` pending hardware validation) | ✗ (`AscendDeviceHal` declares `NPUGraph`; `supports_device_graph=False` pending hardware validation) | ✗ (`IluvatarDeviceHal` inherits `supports_device_graph=False`) | ✗ (`EnflameDeviceHal` declares `GCUGraph`; `supports_device_graph=False` pending hardware validation) | ✗ (Synchronous DSP FastRPC; no stream/graph API) | ✗ (Synchronous CPU calls; no device graph) | ✗ (`SpacemitDeviceHal.supports_device_graph=False`) | ✗ (Bare-metal MCU) |
| [**Hardware Tensor Map / TMA Async Copy**](#tma-tensor-map) (`tma`, `encode_tma_descriptor`) | **Low · Hardware-Bound** (Hopper/Blackwell TMA engine + CUDA driver encoder) | Requires `tma` capability + CUDA driver `cuTensorMapEncodeTiled` (`runtime/hal/nvidia/tensor_map.py`) | Requires 128-byte aligned descriptor tables and CUDA driver `cuTensorMapEncodeTiled`; tile shapes and stride alignments must satisfy hardware TMA constraints; capability flag is declared on Iluvatar/CPU base models without a matching driver encoder. | `tests/features/execution/test_tma_tensor_map.py` | ✓ (`sm90` / `sm120`; ✗ on `sm89` — no hardware TMA) | ✗ (RDNA lacks TMA hardware) | ✗ (No TMA hardware) | ✗ (Target lists `tma` feature flag, but no driver tensor-map encoder in `IluvatarDeviceHal`) | ✗ (No TMA hardware) | ✗ (No TMA hardware) | ✗ (Target lists `tma` in base capability, unused on CPU) | ✗ (No TMA hardware) | ✗ (No TMA hardware) |
| [**Warp-Specialized & Hardware MMA / Matrix Engines**](#matrix-engines) (`warp_specialize`, `wmma`, `mma_v3`, `gcu_gemm`, `hmx`, `ime2`) | **Medium · Kernel / HAL** (declare matrix capability + supply vendor microkernel) | Requires target matrix ISA capability & platform microkernels | Microkernel tile sizes and K/N divisibility constraints are platform-specific; unseen odd shapes may fall back to lower-throughput portable kernels. | `tests/features/execution/test_matrix_engines.py` | ✓ (`wmma` on `sm89`/`sm90`/`sm120`; `mma_v3` on `sm90`) | ✓ (`wmma` on `gfx1100`/`gfx1151`/`gfx1201`; `fp8_mma` on `gfx1201`) | ✓ (Ascend C220 Cube/Vector via Triton) | ✓ (`warp_specialize` + BI-V150 SME GEMV) | ✓ (`gcu_gemm` + `warp_specialize`) | ✓ (`hvx` + `hmx_fp16` + `hmx_u8i8`) | ✓ (NEON / SVE dot-product kernels) | ✓ (`rvv` + `ime2` matrix engine) | ✗ (Scalar C++ only; no matrix ISA) |
| [**L2 Weight Prefetch**](#l2-prefetch) (`prefetch_weights`, `s_prefetch_data`) | **Medium · Kernel / HAL** (needs 1 small platform prefetch instruction partial) | Requires platform prefetch instruction partial (`platforms/<vendor>/`) | Static prefetch distances and slab byte counts are planned at compile time (primarily QKV/split-K weight slabs); no runtime cache-miss feedback adaptation. | `tests/features/execution/test_l2_prefetch.py` | ✓ (PTX `prefetch.global.L2` helper) | ✓ (RDNA `s_prefetch_data` scalar prefetch) | ✗ (No Ascend prefetch partial) | ✗ (No Iluvatar prefetch partial) | ✗ (No Enflame prefetch partial) | ✗ (Uses HVX/L2 fetch inside FTT kernels, not generic prefetch event) | ✗ (Hardware prefetcher) | ✗ (No prefetch event) | ✗ (No prefetch event) |
| [**Operator Profiling & Typed Graph Trace**](#operator-profiling) (`operator_profile`, `triton_trace`) | **Good · Config / Params** (generic ABI + `ftt::arch::global_timer64()`; needs `backend_options.py` allowlist) | ABI schema is generic; `backend_options.py` gates execution to validated targets | Explicitly restricted by `backend_options.py` to `nvidia-sm90` Triton (`triton_trace`) and `nvidia-sm120` C++ (`cpp_operator_profile`); profiling disables C++ graph capture and adds device-timer instrumentation overhead. | `tests/features/execution/test_operator_profiling.py` | ✓ (`triton_trace` on `sm90` Triton; `cpp_operator_profile` on `sm120` C++; `cpp_max_registers` on `sm89`/`sm90`/`sm120`) | ✗ (Rejected by `backend_options.py` validation) | ✗ (Rejected by `backend_options.py`) | ✗ (Rejected by `backend_options.py`) | ✗ (Rejected by `backend_options.py`) | ✓ (Hexagon kernel profile via `FLAGMEGA_HEXAGON_KERNEL_PROFILE=1`; ✗ for generic `cpp_operator_profile`) | ✗ (Rejected by `backend_options.py`) | ✗ (Rejected by `backend_options.py`) | ✗ (Rejected by `backend_options.py`) |

---

<a id="cooperative-grid"></a>
## 1. Persistent Megakernel & Cooperative Grid Launch

### Background & Motivation
Autoregressive decode is latency-bound and dominated by kernel-launch overhead and off-chip activation traffic between layers. Fusing an entire transformer block or model into a persistent megakernel eliminates inter-op launch latency and keeps hot activations on-chip, provided every CTA in the grid is concurrently resident so grid-wide barriers cannot deadlock.

### Implementation Architecture
- **Compile-time contract.** `compiler/core/codegen/triton/lowering.py` sets `cooperative_grid` whenever a distributed grid or any kernel requiring `cooperative_grid` / `grid_sync` is present, and `abi/package/package_descriptor.py` persists the strict boolean in `PackageDescriptor`. `compiler/core/codegen/triton/program_emitter.py` verifies `hardware.supports("cooperative_grid")` for `persistent_megakernel` programs and emits `launch_cooperative_grid=True`; `compiler/core/codegen/cpp/programs.py` tracks `internal_grid_barriers` and `grid_sync` to require cooperative admission or `grid-barrier-counters/v1` scratch.
- **Runtime admission & launch.** `runtime/backends/triton/prepared_resources.py` and `runtime/backends/triton/prepared.py` enforce occupancy before execution and propagate `launch_cooperative_grid` (or `not admission.ordinary_launch` on RDNA) to `runtime/backends/triton/triton_submission.py` and `runtime/backends/cpp/runtime.py` (`cuda-occupancy-cooperative/v1`).
- **Platform residency paths:**
  - **NVIDIA:** Uses CUDA cooperative launch with `--minnctapersm` occupancy bounds (`runtime/hal/nvidia/hal.py`) and pre-launch resource validation on C++ artifacts.
  - **AMD RDNA3/RDNA4 (`gfx11`/`gfx12`):** `runtime/hal/amd/hal.py` (`rdna_resident_launch`) keeps HIP cooperative launch whenever `blocks <= hip_blocks * wgps`. Because HIP budgets 64 KiB LDS per "multiprocessor" while counting WGPs that physically hold `RDNA_LDS_BYTES_PER_WGP` (128 KiB), setting `FLAGMEGA_RDNA_RESIDENT_LAUNCH=1` declares device exclusivity so the runtime proves co-residency via `min(register_blocks, 128 KiB // shared)` per WGP and launches an ordinary resident grid with pre-zeroed barrier scratch.
  - **Iluvatar COREX (`bi-v150`/`mr100`):** `runtime/hal/iluvatar/hal.py` sets `cooperative_launch_admission=False`, defaults `CUDA_MODULE_LOADING=0` to avoid lazy-load barrier faults, and caps grid-sync launches to `available_sm_count` (1 CTA/SM) using a software grid barrier.
  - **Enflame GCU400:** `runtime/hal/enflame/hal.py` queries `_enflame_sip_count` (24 full / 12 cut-down SIPs) and rejects cooperative grids whose total CTA count exceeds usable SIPs.
  - **Hexagon / CPU:** Emulated via logical 1-participant DSP + HVX worker-pool sync and host worker barriers.

### Generalization & Limitations
- **Generalization:** Rated **Good · Config / Params** — any backend declaring `cooperative_grid`/`grid_sync` and implementing HAL residency admission can reuse the IR and ABI flow.
- **Limitations:** Exceeding concurrent SM/WGP/SIP residency fails hard at prepare time with no automatic split-kernel fallback; `ascend-910`, `spacemit-k3`, and `espressif-esp32p4` do not support cooperative grids.

---

<a id="program-dag"></a>
## 2. Multi-Program DAG & Concurrent Kernel Partitioning

### Background & Motivation
Not every workload fits cleanly into a single homogeneous megakernel. Multi-program partitioning splits a model step into a typed dependency DAG of specialized programs—allowing distinct register budgets, shared-memory footprints, or concurrent stream execution across independent branches while preserving deterministic ordering.

### Implementation Architecture
- **Compile-time DAG & C++ manifests.** `ir/schemas/program_order.py` (`program_ancestors`) encodes explicit inter-program dependencies and `stream_index` lanes. On C++ targets, `compiler/core/codegen/cpp/programs.py` (`describe_cpp_programs`) emits `cpp_programs` manifests under `cuda-program-resources/v3` with per-program scratch and counter-epoch plans verified by `runtime/backends/cpp/cpp_programs.py`.
- **Runtime admission & dispatch.** `runtime/backends/triton/triton_preparation.py` instantiates `ProgramDAG` (`runtime/programs/program_dag.py`), which calls `active_hal.verify_joint_dag_device(device, target)` and `verify_joint_resources(...)`. Using `maximum_antichain_weight` (`runtime/programs/program_resources.py`), it bounds peak simultaneous registers, shared memory (rounded to 256 B plus 1 KiB CTA overhead), threads, and blocks across all dependency/stream antichains. At launch, `_verify_external_aliases` rejects undeclared overlapping writable tensor spans before dispatching serially on the caller stream or across dedicated streams synchronized via lightweight device events.
- **Shared carveout & platform specialization:**
  - **NVIDIA:** `NvidiaDeviceHal.configure_joint_shared_carveout` (`runtime/hal/nvidia/function_config.py`) computes the ceiling percentage of physical shared capacity required by the joint frontier and applies `_PREFERRED_SHARED_MEMORY_CARVEOUT` via `cuFuncSetAttribute` to every DAG kernel so mixed cache preferences cannot insert hidden device synchronizations.
  - **Enflame:** `EnflameDeviceHal.verify_joint_dag_device` admits GCU400 concurrent DAGs with `max_threads_per_sm=8`, `max_blocks_per_sm=2`, and `joint_warpgroup_warps=1`.
  - **Hexagon:** Uses `HexagonPart` (`runtime/pipelines/hexagon/part.py`) and `sessions.py` to dispatch partitioned DSP pipeline parts across FastRPC buffers.

### Generalization & Limitations
- **Generalization:** Sequential multi-program DAGs are portable across targets; concurrent joint residency is rated **Good · Config / Params**, requiring `verify_joint_dag_device` and optional carveout hooks on `DeviceHal`.
- **Limitations:** `BaseDeviceHal.verify_joint_dag_device` rejects AMD, Ascend, and Iluvatar for concurrent joint DAGs; NVIDIA joint residency with grid-wide sync requires 4-warp-group granularity; partitioning is static at compile time and binds a `ProgramDAG` instance to its first caller stream.

---

<a id="pdl"></a>
## 3. PDL — Programmatic Dependent Launch

### Background & Motivation
When consecutive kernels run sequentially on a single stream, launching the consumer only after the producer fully exits leaves tail SMs idle during producer drain. Hopper and Blackwell expose Programmatic Dependent Launch (PDL), letting the driver start dependent CTAs early while kernel code explicitly gates memory consumption with `griddepcontrol.wait` and releases dependents via `griddepcontrol.launch_dependents`.

### Implementation Architecture
- **Compile-time pass.** After stream routing and program rewrites settle, `enable_bounded_pdl` in `compiler/core/codegen/triton/programs/structured/pdl.py` computes eligible sequential entries via `pdl_ordered_entries` (`abi/programs/contracts.py`). It excludes programs carrying `pipeline_schedule`, `native_phase`, or `cold_stage_phase`, marks eligible programs and launches with `launch_pdl=True`, and sets `handles_pdl=True` on single-call programs (including selected verification, compact projection, router-logit, and shared-stream `stream_index == 2` entries) that emit explicit PTX wait/release barriers (`compiler/core/codegen/triton/entrypoints/platforms/nvidia/launch_helpers.py.jinja`).
- **ABI & runtime validation.** `abi/programs/launch.py`, `abi/programs/validation.py`, and `NvidiaDeviceHal.compilation_options` (`runtime/hal/nvidia/hal.py`) enforce that `launch_pdl` is a strict `bool`, the target exposes `supports_pdl`, and `launch_pdl` is never combined with `requires_grid_wide_sync`. `compiler/core/codegen/triton/program_emitter.py` and `runtime/hal/nvidia/direct_cubin.py` forward the flag into FlagTree/CUDA compilation and launch attributes.

### Generalization & Limitations
- **Generalization:** Rated **Low · Hardware-Bound**. Only NVIDIA `sm90` and `sm120` Triton artifacts support PDL.
- **Limitations:** Strictly mutually exclusive with grid-wide synchronization; unavailable on `nvidia-sm89` and all non-NVIDIA backends; silently inactive if the installed FlagTree `CUDAOptions` lacks `launch_pdl`.

---

<a id="device-graph-capture"></a>
## 4. Device Graph Capture & Replay

### Background & Motivation
Even with fused kernels or multi-program DAGs, Python host dispatch, dynamic descriptor packing, and per-step launch API calls add tens of microseconds per decode token. Capturing a prepared step into a device graph turns host submission into a single low-overhead replay call.

### Implementation Architecture
- **Capture engine & caching.** `CallGraphCapture` (`runtime/programs/execution/call_graph_capture_impl.py`) manages graph keys (`_bank_graph_key` combining stream, tensor pointers, and active `_runtime_dim_names`), warmup-then-capture lifecycle, and LRU eviction (capacity `max(8, 2 * (hi - lo + 1))`). The first call for a key runs eagerly and records the key; the second captures via the unified `DeviceHal` (`runtime/hal/`) graph primitives (optionally split into `pre_graph`/`post_graph` via `_bank_graph_split_plan` for expert-bank steps) and replays thereafter. `FLAGMEGA_DISABLE_DEVICE_GRAPH=1` (or legacy `FLAGMEGA_DISABLE_CUDA_GRAPH=1`) disables capture globally. For transactional speculative verification, single-graph captures pass `keep_graph=True` and borrow an instantiated native executable via `_prebound_native_verify_graph`.
- **Unified HAL abstraction.** `DeviceHal` (`runtime/hal/base.py` and `runtime/hal/__init__.py`) is the single source of truth for PyTorch device extension setup, streams/events/synchronization, and graph capture primitives, declaring `device_type`, `stream_attr`, and `graph_class_name` (`AscendDeviceHal -> NPUGraph`, `EnflameDeviceHal -> GCUGraph`, default `CUDAGraph`) alongside `graph_cls`, `graph_ctx`, `is_capturing`, and `supports_device_graph(device)` (currently `True` only in `NvidiaDeviceHal`), shared directly by `CallGraphCapture`, `runtime/host_staged/staged_graphs.py`, `staged_launch.py`, and `serving/backends/setup.py`.
- **C++ fixed-stream capture.** `CppCallGraphRuntime._can_capture_backend` (`runtime/backends/cpp/runtime.py`) permits step-graph capture for single-kernel, normal `cpp_programs`, and fixed-stream dynamic dims via `CallGraphCapture` (disabled only for `operator_profile`, `counter_epoch_plan`, or non-GPU launchers); multi-program C++ counter-epoch plans use explicit `capture_cpp_programs` (`runtime/backends/cpp/cpp_counter_epoch.py`).

### Generalization & Limitations
- **Generalization:** Rated **Good · Config / Params** — `CallGraphCapture` runs fully over the unified `DeviceHal` graph abstraction (`CUDAGraph`, `NPUGraph`, `GCUGraph`); enabling a backend only requires validating driver capture compatibility and flipping `supports_device_graph` on its HAL.
- **Limitations:** Replay requires stable tensor data pointers (address shifts trigger re-capture); synchronous CPU/Hexagon/MCU targets have no device graph API; non-NVIDIA HALs remain gated on `supports_device_graph=False` pending hardware validation.

---

<a id="tma-tensor-map"></a>
## 5. Hardware Tensor Map / TMA Async Copy

### Background & Motivation
Hopper and Blackwell Tensor Memory Accelerator (TMA) engines move multidimensional weight tiles asynchronously from global memory to shared memory with hardware bounds checking, swizzling, and L2 promotion, freeing warp threads from address arithmetic and scalar load issuance.

### Implementation Architecture
- **Compile-time layout & kernel emission.** `compiler/core/codegen/triton/layout/tensor_map.py` (`packed_distributed_tensor_map_table_request`, `packed_affine_tensor_map_table_request`, `packed_owner_prefix_tensor_map_table_request`) and `compiler/ops/matmul/codegen/triton/bindings/dense_descriptors.py` emit typed tensor-map table requests. Kernel templates issue `tle.gpu.tensor_map_fenceproxy_acquire` and `tle.gpu.reinterpret_tensor_map` to consume device-resident descriptor tables.
- **Runtime 128-byte descriptor encoding.** `runtime/core/tensor_descriptor.py` enforces 128-byte entry sizing and 128-byte device buffer alignment (`tensor_map_alignment_bytes = 128`) and delegates encoding via `DeviceHal.encode_tensor_map_descriptor` (`NvidiaDeviceHal` → `runtime/hal/nvidia/tensor_map.py`). `encode_tma_descriptor_for_driver` uses FlagTree's byte-returning `encode_tma_descriptor` when exposed, or falls back to `encode_tma_descriptor`, calling `libcuda.so.1`'s `cuTensorMapEncodeTiled` directly via `ctypes`. It validates 1D–5D ranks, reverses Python's slowest-to-fastest extents and box shapes into CUDA's fastest-to-slowest order, derives byte strides, sets `_L2_PROMOTION_128B` and `_INTERLEAVE_NONE`, and returns an aligned 128-byte payload.

### Generalization & Limitations
- **Generalization:** Rated **Low · Hardware-Bound**. Only NVIDIA `sm90` and `sm120` materialize hardware TMA descriptors.
- **Limitations:** Tile dimensions, base addresses, and strides must satisfy hardware TMA alignment constraints; `sm89` and non-NVIDIA targets lack TMA hardware (note that Iluvatar and CPU base capability models declare a `tma` feature flag without a corresponding driver encoder).

---

<a id="matrix-engines"></a>
## 6. Warp-Specialized & Hardware MMA / Matrix Engines

### Background & Motivation
Peak GEMM/GEMV and attention throughput depends on targeting each architecture's dedicated matrix instructions and warp/wave scheduling idioms rather than relying solely on generic scalar or vector FMA loops.

### Implementation Architecture
- **Capability-gated catalog selection.** Each target plugin declares hardware matrix capabilities in `src/flagmega/compiler/targets/<vendor>/`, and L3/L4 implementation selection matches IR ops against platform catalogs while rejecting incompatible recipes (for example, `without_untemplated_fp8_mma` in `compiler/core/codegen/triton/families/selection/loader.py` guards `fp8_mma` microkernels):
  - **NVIDIA:** `wmma` (`sm89`/`sm90`/`sm120`), Hopper `mma_v3` (`sm90`), `fp8_mma` (`sm89`/`sm90`/`sm120`), `fp4_mma` (`sm120`), and `warp_specialize`.
  - **AMD RDNA:** `wmma` (`gfx1100`/`gfx1151`/`gfx1201`), `fp8_mma` (`gfx1201`), and software wave-ID `warp_specialize`.
  - **Ascend / Iluvatar / Enflame:** Ascend C220 Cube/Vector via Triton; Iluvatar `warp_specialize` + BI-V150 SME GEMV; Enflame `gcu_gemm` + `warp_specialize` (kept distinct from NVIDIA `mma_v3`/WGMMA).
  - **Hexagon / CPU / SpacemiT:** Hexagon `hvx` + `hmx_fp16` + `hmx_u8i8`; AArch64 CPU `neon`/`dotprod` and SVE dot-product kernels; SpacemiT K3 `rvv` + `ime2` (`bf16_ime2` panels in `compiler/core/codegen/cpp/platforms/spacemit/k3/package.py`).

### Generalization & Limitations
- **Generalization:** Rated **Medium · Kernel / HAL** — adding a new matrix engine requires declaring capability flags and contributing platform microkernels/catalog entries.
- **Limitations:** Tile shapes and K/N divisibility constraints are architecture-specific, so unaligned shapes fall back to lower-throughput portable kernels; `espressif-esp32p4` executes scalar C++ (or optional `xesppie`) with no matrix ISA.

---

<a id="l2-prefetch"></a>
## 7. L2 Weight Prefetch

### Background & Motivation
Decode GEMV is memory-bandwidth bound, and short latency-bound epilogues (norms, collectives, activations) leave memory channels underutilized. Issuing non-blocking software prefetches overlaps upcoming weight-slab fetches with ongoing compute or idle HBM windows without altering numerical semantics.

### Implementation Architecture
- **NVIDIA PTX prefetch.** `compiler/core/codegen/triton/entrypoints/platforms/nvidia/launch_helpers.py.jinja` (`prefetch_helpers`) expands any render call carrying `prefetch_weights` into a `<symbol>__prefetch` helper that issues predicated `prefetch.global.L2` PTX instructions at 128-byte cache-line offsets.
- **AMD RDNA4 (`gfx1201`) scalar prefetch.** `compiler/core/codegen/triton/layout/platforms/amd/prefetch.py` (`add_next_invocation_qkv_prefetch`) inserts prefetch events in two regimes: (1) after the final GEMV of a reused decode layer function, reading the next invocation's `CALL_RECORD` displacement from `OFFSET_TABLE` to prefetch the upcoming QKV weight slab (capped at `MAX_PREFETCH_BYTES = 128 KiB`), and (2) lookahead prefetching for split-K GEMV tiles up to `MAX_TILE_PREFETCH_DISTANCE = 4`. `compiler/core/codegen/triton/entrypoints/platforms/amd/scalar_parameters.py.jinja` lowers each 4 KiB chunk (`PREFETCH_CHUNK_BYTES = 4096`) to `s_prefetch_data $1, 0x0, null, 31` (32 × 128 B). AMD C++ packages also invoke `_prefetch_weights` in `compiler/core/codegen/cpp/platforms/amd/package.py`.

### Generalization & Limitations
- **Generalization:** Rated **Medium · Kernel / HAL** — adding another vendor requires one small instruction partial under `platforms/<vendor>/` plus schedule hooks.
- **Limitations:** Prefetch distances and byte budgets are statically planned at compile time (focused on QKV and split-K weight slabs) with no runtime cache-miss feedback; Ascend, Iluvatar, Enflame, SpacemiT, and Espressif currently omit generic prefetch events.

---

<a id="operator-profiling"></a>
## 8. Device-Side Operator Profiling & Typed Graph Trace

### Background & Motivation
Optimization loops require ground-truth per-operator device timings and step-level timelines, even on hosts where CUPTI is unavailable or restricted (`CUPTI_ERROR_INVALID_DEVICE`). FlagMega provides both compile-time device-timer instrumentation and zero-privilege event-based graph tracing.

### Implementation Architecture
- **Option gating.** `compiler/core/codegen/backend_options.py` enforces strict target/backend allowlists before codegen: `validate_triton_trace_option` admits `triton_trace` only on executable `nvidia-sm90` Triton builds, `validate_cpp_operator_profile_option` admits `cpp_operator_profile` only on executable `nvidia-sm120` C++ builds, and `validate_cpp_max_registers` applies to executable NVIDIA C++ targets (`sm89`/`sm90`/`sm120`).
- **C++ operator profile & Triton trace.** `compiler/core/codegen/cpp/operator_profile.py` and `runtime/profiling/operator_profile.py` (`ProfileSession`, `loaded_identity`) enforce schema `flagmega.cpp-operator-profile/v2` (`flagmega_launch_profile/v1`), allocating a `[events, ctas, 4]` `uint64` device trace buffer timed via device global timers and validating artifact SHA-256 identity. `compiler/core/codegen/triton/backend.py` and `runtime/profiling/diagnostic_resources.py` validate `triton_trace` configs against `abi/diagnostics/trace_schema.py`, query per-target diagnostic resource specs via `DeviceHal.diagnostic_resource_target_spec`, and reserve private trace workspace (`DeviceHal.minimum_workspace_bytes`).
- **Typed graph trace.** `runtime/profiling/graph_trace.py` (`GraphTrace`, `GRAPH_TRACE_SCHEMA = "flagmega.graph-trace/v1"`, `graph-trace.json`) temporarily wraps `PreparedKernel.launch`, `CppProgramLibrary`, and `_CppPackageLibrary` during one traced step, bracketing each launch with an injected device event clock (e.g., `TorchEventClock`, which delegates event clock labels and resolution probing to `DeviceHal.event_clock_source` / `event_clock_resolution_ns`) so `runtime/profiling/` stays device-agnostic and testable on CPU hosts without CUPTI.

### Generalization & Limitations
- **Generalization:** Rated **Good · Config / Params** — the trace schemas and `GraphTrace` recorder are portable, with target rollout governed by `backend_options.py`.
- **Limitations:** `triton_trace` and `cpp_operator_profile` are currently allowlisted only to `nvidia-sm90` Triton and `nvidia-sm120` C++ respectively (Hexagon uses a separate `FLAGMEGA_HEXAGON_KERNEL_PROFILE=1` toggle); enabling `cpp_operator_profile` disables C++ graph capture and adds device-timer overhead.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/execution/ -q
flagmega query deps runtime --json
```

- [Core Foundations: Targets & Codegen](../design/03-targets-and-codegen.md) · [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md)
- [Code Atlas: Targets](../atlas/subsystems/targets.md) · [Runtime](../atlas/subsystems/runtime.md)
