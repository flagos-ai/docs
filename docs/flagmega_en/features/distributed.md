# Multi-Chip Distributed Execution

**Outcome and time.** In 10 minutes you will review how FlagMega treats multi-chip distribution as an explicit compiler decision—spanning SBP/placement proposal, `distributed.*` boxing, multi-chip `rdata` v4 chunk tables, and FlagCX collective/peer-access completion contracts.

**Prerequisites.** See [Staged Pipeline & Selection](../design/02-pipeline-and-selection.md), [ABI, Artifacts & Runtime](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion), and the [Multi-GPU distributed workflow](../guides/distributed.md).

```{mermaid}
flowchart LR
  PL["L4 · Target with_placement / Policy"] --> PROP["L3 · propose-distribution\nSBP + Placement Candidates"]
  PROP --> BOX["L1/L3 · distributed.* Dialect & Boxing\nauto-distributed"]
  BOX --> BUF["L3/L4 · Per-Chip Bufferize & rdata v4\nChunk Tables per Chip"]
  BUF --> SYNC["L2/L5 · Program Partitions & Completion\nCooperative Residency + Rendezvous"]
  SYNC --> FCX["L5 · FlagCX Collectives\nNCCL / RCCL Communicators"]
```

## Backend Support & Generalization Matrix

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Mesh Tensor Parallelism & Distributed Boxing**](#mesh-tp-boxing) (`--placement`, `distributed.*` ops) | **Good · Config / Params** (generic distributed IR & boxing; needs target `with_placement`) | L1/L3 distributed dialect & placement planner are hardware-agnostic; requires target `with_placement` & boxing kernels | Static compile-time sharding only (cannot resize TP world size at load time); no pipeline-parallel microbatch scheduler or expert-parallel (EP) all-to-all across nodes in `ContinuousBatchEngine`. | `tests/features/distributed/test_mesh_tp_boxing.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ (Single-DSP target) | ✗ (Single-host multi-thread workers, not multi-chip TP) | ✗ (Single-chip SoC) | ✗ (Single-core MCU) |
| [**Inter-Chip Collectives via FlagCX**](#flagcx-collectives) (`FlagCX` communicators & peer-access rendezvous) | **Medium · Kernel / HAL** (shared runtime interface; needs vendor FlagCX collective plugin + HAL rendezvous) | Requires `FlagCX` runtime installed on target accelerator + multi-chip HAL/collectives | Cross-chip device rendezvous requires cooperative grid residency + explicit completion contract; unordered peer-access rendezvous is rejected; validated only on single-node NVIDIA/AMD multi-GPU (no multi-node RDMA/IB validation, no Ascend/Iluvatar/Enflame collective verification). | `tests/features/distributed/test_flagcx_collectives.py` | ✓ (FlagCX + NCCL backend; requires multi-GPU hardware) | ✓ (FlagCX + RCCL backend; requires multi-GPU hardware) | ✗ (FlagCX Ascend collective path not validated in CI/runtime) | ✗ (FlagCX COREX collective path not wired/validated) | ✗ (FlagCX GCU collective path not wired/validated) | ✗ (Single DSP; no inter-chip collective fabric) | ✗ (Uses host thread barrier, not FlagCX) | ✗ (Single SoC) | ✗ (Single MCU) |

---

<a id="mesh-tp-boxing"></a>
## 1. Mesh Tensor Parallelism & Distributed Boxing

### Background & Motivation
Wrapping a single-chip graph in a post-hoc runtime communication layer hides sharding costs from fusion, memory planning, and buffer reuse. FlagMega makes distribution a first-class compiler stage so SBP annotations, placement geometry, and collective boxing are proposed, costed, verified, and editable at stage boundaries.

### Implementation Architecture
- **Compiler pipeline (`propose-distribution` → `auto-distributed`):** Proposes candidate `(SBP, placement)` assignments with deterministic candidate identities; `--placement` pins the mesh geometry before proposal on any target implementing `with_placement`.
- **Distributed dialect & op providers (`compiler/ops/<domain>/distribute.py`, `@register_distributed_provider`):** Propagates layout and function-boundary contracts, inserts explicit `distributed.*` boxing/collective ops, and lowers transfer pipeline regions before emitting `bufferized_tir`.
- **Multi-chip `rdata` index v4:** Hashes bounded per-chip weight chunks with domain-separated ordered chunk tables, requiring gap-free and overlap-free coverage for every chip segment so audits verify the full image while each rank verifies the segment it maps.

### Generalization & Limitations
Rated **Good · Config / Params** — the distributed dialect, SBP propagation, and placement planner are target-independent once a target implements `with_placement` and provides boxing kernels. Sharding is static at compile time (resizing TP world size requires recompiling), and `ContinuousBatchEngine` does not yet implement pipeline-parallel microbatching or cross-node EP all-to-all.

---

<a id="flagcx-collectives"></a>
## 2. Inter-Chip Collectives via FlagCX

### Background & Motivation
Device-initiated inter-chip synchronization and collectives must guarantee memory visibility across chips before reusable scratch buffers are overwritten—local kernel retirement alone does not prove a peer chip finished reading shared or peer-mapped storage.

### Implementation Architecture
- **FlagCX runtime & HAL contract:** Multi-chip artifacts declare explicit collective and peer-access completion contracts in `abi.package/v1` and `abi.programs/v1`, bound at runtime through FlagCX communicators (NCCL on NVIDIA, RCCL on AMD).
- **Explicit completion & rendezvous admission:** Cross-chip device rendezvous requires cooperative grid residency and distinct synchronization channels; unordered peer-access rendezvous is rejected at verify/prepare time instead of guessing.
- **Explicit failure without FlagCX:** A FlagTree build without FlagCX can still compile single-chip artifacts but fails explicitly when loading a multi-chip executable rather than silently falling back.

### Generalization & Limitations
Rated **Medium · Kernel / HAL** — the runtime completion contract is shared, but each multi-chip accelerator family requires a validated FlagCX collective plugin and HAL rendezvous path. Validated today on single-node NVIDIA and AMD multi-GPU setups; multi-node RDMA/IB and Ascend/Iluvatar/Enflame collective paths remain unverified.

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/distributed/ -q
# On multi-GPU FlagCX hardware:
python -m pytest -m 'multi_gpu or requires_flagcx' -q
```

- [Core Foundations: Program Partitions & Completion](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)
- [Core Foundations: Packing and Distribution](../design/02-pipeline-and-selection.md#packing-and-distribution)
- [Workflow Guide: Multi-GPU Distributed Execution](../guides/distributed.md)
