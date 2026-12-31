# Core IR, Fusion & Dialects

**Outcome and time.** In 12 minutes you will be able to follow an operator declaration
into a typed checkpoint and review a fusion or dialect change at its ownership boundary.

**Prerequisites.** Read [System layering](00-architecture.md). Use the [quickstart](../start/quickstart.md) to obtain
a small trusted checkpoint for the verification command below.

```{mermaid}
flowchart LR
  Core["L1 · Neutral operator declarations"]
  Dialect["L4 · Dialect operator declarations"]
  Registry["Typed operator registry"]
  Stub["Generated constructor and matcher stubs"]
  Build["IRBuilder and typed SSA"]
  Fusion["Closed typed Fusion bodies"]
  Check["Verified Python checkpoint"]
  Eval["L2 · Reference evaluator providers"]

  Core --> Registry
  Dialect --> Registry
  Registry --> Stub & Build
  Fusion --> Build
  Build --> Check
  Eval -->|"implements reference behavior"| Registry
```

Operators describe typed semantics. A verifier can inspect an imported graph before the
compiler selects a target, and a backend can consume a later checkpoint with explicit
placement and launch decisions.

## Owns and non-goals

| Owner | Owns | Does not own |
| --- | --- | --- |
| L1 `ir/` | Typed SSA, builders, verification, neutral ops, and checkpoint source | Chip backends, kernel scheduling policy, and reference evaluator dispatch implementations |
| `pattern_match/` | Typed matching against the operator vocabulary | Selection cost and rewrite scheduling |
| L4 `dialects/` | Extension registration for external operator plugins | Edges from L1 into plugin packages |
| L2 evaluator providers | Reference behavior for registered operations | Which hardware candidate will implement a call |

## Key trade-offs and invariants

### Module identity and serialization

An `IRModule` contains typed SSA functions, an entry function, constant recipes, compiler
metadata, and stage and dialect declarations. Tensor types carry dimensions and element
types. Vector types include lane geometry and distributed types carry placement and SBP.
A checkpoint records its semantic hash and parent hash so an edit can be traced through
later stages.

```python
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
```

`emit_module` writes executable Python builders. Loading executes those builders, so use
trusted checkpoints. The CLI verifies the result against the boundary and can render a
readable `.script` or `.il` companion. Its local SSA names retain original node IDs in
trailing comments. The `weights { ... }` group uses a separate `%w0` display sequence for
proven constant expressions and frozen recipes. Proof of constant parameters uses every
call site. With incomplete caller context, those expressions stay in the compute body.
Splats remain compressed and printing requires no weight payload. These display choices
leave the Python source, semantic identity, and selection IDs unchanged.

### One operator declaration

`@op_definition` ties the typed operator to its registry name and arguments. The stubs
generated from those definitions expose constructors and patterns to editors and type
tools. Review an operator change against the declaration, its reference behavior, and its
call sites. The stub check catches a declaration whose generated surface was left behind.

A dialect can add a typed extension when the operation represents semantics specific to
its vector or hardware vocabulary. Dialect operator modules can use the neutral IR and
compose operators within their own dialect. L1 stays independent of the extension by
exposing registration contracts. Concrete dialect installation happens at composition. Built-in targets use the shared
operators in `ir/ops/`. Backend implementation choices live in the target catalogs.

Partitioning the vocabulary this way makes a neutral operator reusable across importers,
evaluator paths, and backends. A dialect operator still has a precise type and verifier
contract, so a downstream consumer can reject a form it cannot implement.

### Fusion is a typed value

A `Fusion` is a closed unary SSA body. PreOps attach to a specific input and PostOps to a
specific result field. That binding carries the placement of casts or activations through
the checkpoint, so a reviewer can follow an observable rounding boundary to the producer
or consumer that implements it.

```{mermaid}
flowchart LR
  X["Typed input"] --> Pre["PreOp · typed conversion"]
  Pre --> Op["Registered operator"]
  Op --> Post["PostOp · typed activation"]
  Post --> Y["Typed result"]
```

| Review focus | Invariant |
| --- | --- |
| Region scope | Every value used by a fusion body resolves inside that body's closed scope. |
| Rewrite eligibility | Rules that operate across fusion boundaries declare `supports_fusion=True`. |
| Identity | The body participates in inference caching, e-graph identity, and cost accounting. |
| Serialization | `@fm.fusion` definitions and `F.with_ops` calls preserve the body in Python checkpoints. |

If an op gains a new fusion, review both the semantic behavior and the supported lowering
path. A type-correct body can still require explicit support from the boundary emitter.

### Fusion admission and concrete boundaries

`F.with_ops` binds PreOps through typed input descriptors such as `Softmax.value` and
PostOps through result fields. Visitors can enter these bodies. `body.rewrite(rules)` runs
dataflow rewrites in the fusion's own SSA scope. The PyFTT path forms unary casts and
activations around elementwise and scalar-axis softmax. Coordinate-preserving casts on
`BroadcastTo` and `ReduceSum` retain the reduction tree and base rounding. Materialized
Boxing copies can cast at the destination store, preserving source ownership and peer
reads. Identity copies, exclusive or partial values, and effects require separate support.

Private casts can commute through shard views and lane-preserving bitcasts when type and
ownership are unchanged. Every conversion still rounds in order. Shared or exported
producers retain their original behavior. Backend admission rejects unsupported bodies.

Built-in operators and fused regions live in the core `ir/ops/` vocabulary (`nn.*`,
`math.*`, `tensors.*`, `distributed.*`, `tir.*`), while `dialects/` is kept strictly for
optional external/custom operator plugins. Target-specific fusion and lowering operate on
this shared vocabulary and closed `Fusion` regions rather than introducing a separate
built-in dialect.

Q, K, and V use ordinary `math.matmul` projections. The importer separates interleaved
checkpoint fields with `tensors.slice` and `tensors.reshape`. Rotary tables come from
`nn.rotary_embedding`. Elementwise operations apply the rotation to the even-width prefix
in FP32 before converting back to the activation dtype.

`nn.update_paged_attention_kv_cache` takes one field at a time. The K and V writes use
the same position, and the last write advances the sequence when requested.
`nn.sparse_index_select` selects visible cache indices for the optional index input to
`nn.paged_attention`.

MoE import computes router logits with `math.matmul` and selects indices and combine
weights with `nn.moe_route`. Three `nn.grouped_matmul` projections, `math.silu`,
`math.mul`, and `nn.moe_combine` form the expert computation. The grouped projections
accept dense or quantized expert banks.

Normalization and residual-fusion patterns stay in the shared `nn.*` and `math.*`
vocabulary (`nn.rms_norm`, `nn.layer_norm`, `math.matmul`, `math.add`, and typed
PreOp/PostOp `Fusion` bodies) and lower into explicit `tir.*` calls during TIR lowering,
preserving observable rounding boundaries without requiring a separate dialect.

## Representation and ownership

The optional `output_lanes` attribute on ReduceSum and KDA
recurrent operations divides the last result dimension into vector lanes while
preserving dtype and rounding. `tensors.repack` represents storage-layout and vector-lane
changes. For KDA,
output lanes apply only to the activation field. Recurrent state keeps its scalar FP32
type and mutation order.

`nn.sparse_experts` decomposes into Dispatch, GateUp, per-route FP32 Down, and Combine
before distribution. Dispatch maps `[T,H]` to `[T,R,H]` where `R` indexes chosen route
slots. The expert-bank axis remains broadcast. Private Dispatch/GateUp and
Down/WeightedSum pairs can fuse after distribution. Route and split-K reductions
stay explicit Boxing operations before the final cast. Qwen3.5 shared experts run as a
separate always-active group with their own sigmoid coefficient and intermediate width.

## Code-enforced guardrails

```sh
flagmega lint --rule arch/core-purity --rule arch/plugin-isolation --json
flagmega lint --rule static/stubs-and-types --json
python scripts/generate_op_stubs.py --check
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
```

`query op` starts with the declaration and related source. Follow the evaluator or rewrite
entries to review behavior and the Atlas dependencies to check package ownership.

Verify a trusted quickstart checkpoint with both its stage and dialect.

```sh
flagmega verify silu.py --expect-stage imported --expect-dialect high_level
```

## Drill down

- [Core IR](../atlas/subsystems/ir.md#core-types) for types and registry definitions.
- [Dialects](../atlas/subsystems/dialects.md#file-placement) for extension placement.
- [Review Radar](../atlas/radar.md#cross-subdomain-dependency-hotspots) for cross-package dependencies.

## Next

Read [Staged pipeline, rewrites, and selection](02-pipeline-and-selection.md) to follow an
operator through rewrite, selection, and lowering.
