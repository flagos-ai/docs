# Compiler Core, IR & Governance

**Outcome and time.** In 10 minutes you will review the hardware-agnostic compiler foundation—12-stage editable Python IR, e-graph rewriting, explicit numerical contracts, analytical candidate selection, static bufferization, and repository governance (`lint`, `query`, `opt`)—and see how every backend inherits these guarantees automatically.

**Prerequisites.** For the horizontal L0–L6 dependency contracts behind these features, see [System Layering](../design/00-architecture.md) and [Core IR & Dialects](../design/01-ir-and-dialects.md).

```{mermaid}
flowchart LR
  IR["L1 · Editable Python IR\nstage / resume / replay / diff"] --> EG["L2/L3 · E-Graph Rewrite & Fusion"]
  EG --> SEL["L3 · Candidate Selection\nHardwareModel + CostCalibration"]
  SEL --> BUF["L3 · Static Memory Pool & Bufferize"]
  BUF --> NUM["L2/L4 · Explicit Numerical Contracts\nverify & artifact verify"]
  GOV["L6 · Governance & Agent Tooling\nlint · query · opt"] -.-> IR & SEL & NUM
```

## Backend Support & Generalization Matrix

All six capabilities live in L0–L3 or L6 tooling and are **100% hardware-agnostic** (legend and backend definitions in [Feature Overview](index.md#legend)).

| Feature | Generalization Rating | Hardware-Agnostic / Capability Dependency | Implementation Limitations | Regression Test | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**12-stage editable Python IR**](#editable-ir) (`stage`, `resume`, `replay`, `diff`) | **High · Zero-effort** (no backend code needed) | Hardware-agnostic (L1/L3 core IR) | Loading executes Python IR builders (trusted checkpoints only); no binary/MLIR interchange serialization; manual edits must satisfy stage/dialect verifier contracts. | `tests/features/compiler_core/test_editable_ir.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**E-graph algebraic rewrite & fusion**](#egraph-rewrites) (`egraph`) | **High · Zero-effort** (optional target rules only) | Hardware-agnostic (L2/L3; targets may add rules) | Equality saturation is bounded by rule/iteration budgets; cost extraction is heuristic and does not perform full inter-procedural or runtime-profiled scheduling. | `tests/features/compiler_core/test_egraph_rewrites.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**Explicit numerical contracts & verification**](#numerical-contracts) (`verify`, `artifact verify`) | **High · Zero-effort** (no backend code needed) | Hardware-agnostic (`abi.package/v1`, SHA-256) | `artifact verify` checks structure, ABI, and digests only—it does not run numerical equivalence on device; floating-point agreement requires separate reference evaluation. | `tests/features/compiler_core/test_numerical_contracts.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**Candidate enumeration, cost model & selection**](#candidate-selection) (`candidates`, `select`) | **Good · Config / Params** (provide `HardwareModel` + `CostCalibration`) | Hardware-agnostic engine; consumes target `HardwareModel` & `CostCalibration` | Static analytical cost model can misrank close candidates without empirical hardware calibration; unsupported selection points fail fast (exit code 20) instead of auto-synthesizing new kernels. | `tests/features/compiler_core/test_candidate_selection.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**Static memory pool & liveness buffer planning**](#static-buffer-planning) (`bufferize`) | **High · Zero-effort** (provide SRAM/pool alignment params only) | Hardware-agnostic (L3 bufferizer) | Requires statically known or bounded-interval shapes; no dynamic device heap allocation inside kernels; worst-case interval sizing can over-allocate scratch memory for small inputs. | `tests/features/compiler_core/test_static_buffer_planning.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [**Governance & agent tooling**](#governance-tooling) (`lint`, `query`, `opt` dual-loop) | **High · Zero-effort** (register target in taxonomy for `lint`/`query`) | Hardware-agnostic (`opt` GPU dispatch requires a visible accelerator) | `flagmega opt` hardware benchmarking requires a locally accessible accelerator and matching reference baseline; static `lint`/`query` inspect source trees only and cannot verify runtime kernel performance. | `tests/features/compiler_core/test_governance_tooling.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

<a id="editable-ir"></a>
## 1. 12-Stage Editable Python IR

- **Vertical path:** `src/flagmega/ir/` (L1 typed SSA IR & canonical hashing) → `src/flagmega/compiler/core/stages.py` (L3 named stage contracts) → `src/flagmega/compiler/core/driver.py` & `cli.py` (L6 `stage`, `resume`, `replay`, `diff`).
- **Key invariant:** Every stage boundary emits a self-contained, human-editable Python checkpoint with deterministic SHA-256 identity and strict stage/dialect verification (`flagmega verify --expect-stage ... --expect-dialect ...`).
- **Deep dive:** [Core IR, Fusion & Dialects — Module identity and serialization](../design/01-ir-and-dialects.md#module-identity-and-serialization) and [Edit and resume guide](../guides/edit-and-resume.md).

<a id="egraph-rewrites"></a>
## 2. E-Graph Algebraic Rewrite & Fusion

- **Vertical path:** `src/flagmega/compiler/core/rewrite/` (L2 equality saturation, pattern matchers, cost extraction) → `src/flagmega/compiler/ops/fused/` (L2/L3 `@register_fusion_matcher` and region fusion policies).
- **Key invariant:** Algebraic rewrites preserve numerical contracts unless an explicit relaxed transform is enabled; fusion is materialized as typed IR values rather than opaque backend strings.
- **Deep dive:** [Staged Pipeline, Rewrites & Selection — Equivalence and extraction](../design/02-pipeline-and-selection.md#equivalence-and-extraction).

<a id="numerical-contracts"></a>
## 3. Explicit Numerical Contracts & Verification

- **Vertical path:** `src/flagmega/ir/` (import profiles & rounding attrs) → `src/flagmega/abi/package/` (`abi.package/v1`) → `src/flagmega/artifacts/core/` (SHA-256 manifest verification) → `flagmega verify` / `flagmega artifact verify`.
- **Key invariant:** Rounding modes, activation quantization contracts, and import profiles stay visible on IR ops across passes, and every executable artifact is structurally and cryptographically verified before loading.
- **Deep dive:** [Numerical Contracts, Lint Gates & Agent Query — Keep numerics visible at the boundary](../design/05-numerics-and-gates.md#keep-numerics-visible-at-the-boundary).

<a id="candidate-selection"></a>
## 4. Candidate Enumeration, Cost Model & Selection

- **Vertical path:** `src/flagmega/compiler/core/selection/` (L3 propose-review-commit engine) → `src/flagmega/compiler/targets/<vendor>/` (`HardwareModel` & `CostCalibration` TOML/profiles) → `flagmega candidates` / `flagmega select`.
- **Key invariant:** Every candidate carries a deterministic identity and analytical cost rationale; unsupported points fail fast with exit code `20` (`UnsupportedSelection`) and ambiguous/review-gated decisions stop with exit code `30` (`ReviewRequired`).
- **Deep dive:** [Staged Pipeline, Rewrites & Selection — Propose, review, commit](../design/02-pipeline-and-selection.md#propose-review-commit).

<a id="static-buffer-planning"></a>
## 5. Static Memory Pool & Liveness Buffer Planning

- **Vertical path:** `src/flagmega/ir/bufferization/` (memory pool schemas) → `src/flagmega/compiler/core/passes/tir/bufferize/` (liveness analysis, static & affine pool allocators) → `src/flagmega/abi/package/` (pool descriptors consumed by L5 runtimes).
- **Key invariant:** All scratch and readonly buffers are statically planned with explicit alignment and lifetime non-overlap proofs—no dynamic device heap allocation inside kernels.
- **Deep dive:** [ABI, Artifacts & Runtime — Physical storage and bufferization](../design/04-abi-artifacts-and-runtime.md#physical-storage-and-bufferization).

<a id="governance-tooling"></a>
## 6. Governance & Agent Tooling

- **Vertical path:** `src/flagmega/lint/` (32 architecture, taxonomy, static, style, budget, and ratchet rules) · `src/flagmega/query/` (live codebase graph, `where`, `deps`, `symbols`, `radar`, Code Atlas) · `src/flagmega/optimize/` (`flagmega opt` dual-loop harness).
- **Key invariant:** Architecture boundaries (`arch/layer-dag`, `arch/module-slice-boundaries`, `arch/runtime-isolation`, `arch/abi-and-core-purity`) are enforced mechanically in CI rather than only by prose review.
- **Deep dive:** [Numerical Contracts, Lint Gates & Agent Query — Progressive disclosure for agents](../design/05-numerics-and-gates.md#progressive-disclosure-for-agents).

---

## Review Checkpoints & Verification

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/compiler_core/ -q
flagmega lint --json
flagmega query deps compiler.core --json
```

- [Core Foundations: System Layering](../design/00-architecture.md) · [Core IR](../design/01-ir-and-dialects.md) · [Pipeline & Selection](../design/02-pipeline-and-selection.md) · [Numerics & Gates](../design/05-numerics-and-gates.md)
- [Code Atlas: IR](../atlas/subsystems/ir.md) · [Passes](../atlas/subsystems/passes.md) · [Engines](../atlas/subsystems/engines.md) · [Tooling](../atlas/subsystems/tooling.md)
