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
| L4 `dialects/` | FTT, hardware, and quantized operator extensions using the shared schema | Edges from L1 into plugin packages |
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
exposing registration contracts. Concrete dialect installation happens at composition.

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

`FTT.PagedAttentionGatedCombine` takes the max, sum, accumulator partials, and gate as
explicit operands. It preserves both BF16 producer roundings and the result type. The
gate and output have identical types and owners, and a released partial axis may become
an output split. Formation applies to private attention results, before resource planning.

`nn.qkv_parallel_linear` uses explicit Q, K, and V before separate gate projection.
The importer unpacks per-head checkpoint interleaving through constant views. In
`QKVRoPEWithCache`, Q and K are materialized and the two FP32 norm statistics are
separate mandatory operands. The type relation permits head-dimension sharding only
with same-owner rotary pairs. `rotary_dim` is a positive even prefix length measured in
scalar coordinates across vector lanes, bounded by the head width. Apply keeps the
normalized tail and cache/position effects.

`F.nn.update_paged_attention_kv_cache_pair` takes a BF16 `[T,H,2D]` input with K and V
adjacent within each head. Its reference supplies cache geometry and lanes. Both fields
read the same old position, and the sequence advances by `T` only after all owners
finish and the call requests advancement. Every chip needs a complete chunk. Formation
from separate K and V updates preserves shared users and rejects intermediate-state
observers or intervening effects.

`FTT.AddNormStats` accepts a materialized or Sum-partial addend and returns the rounded
sum and additive statistics. `FTT.MatMulNormStats` separately owns the projection.
The older `MatMulNormStatsCombine` name requires regenerating from an earlier boundary.
`NormApply.output_dtype` converts after input-dtype rounding, and
`MatMulNormStats.addend_cast_dtypes` specifies ordered conversions before the add.

## Representation and ownership

The optional `output_lanes` attribute on block-scaled MatMul, ReduceSum, and KDA
recurrent operations divides the last result dimension into vector lanes while
preserving dtype and rounding. FP8 weight packing uses its own K layout. For KDA,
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
