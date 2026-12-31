# Numerical Contracts, Lint Gates & Agent Query

**Outcome and time.** In 12 minutes you will be able to distinguish numerical, structural,
and performance evidence and route an agent to the source and checks for a proposed change.

**Prerequisites.** Read the [artifact review](04-abi-artifacts-and-runtime.md). For `opt gate`, use the work
directory of an existing [optimization run](../agents/skill.md).

```{mermaid}
flowchart LR
  I["Import profile"] --> IR["IR rounding and quantization choices"]
  IR --> M["Versioned materialization"]
  IR --> L["Lowering and buffer plan"]
  M --> A["Verified artifact"]
  L --> A
  A --> N["Numerical comparison against fixed reference"]
  N --> B["Matched baseline and candidate timing"]
  G["Source and generalization checks"] --> O["Optimization gate"]
  A --> O
  B --> O
```

Each input to the optimization gate answers a different review question. Use the
[benchmarking guide](../guides/benchmarking.md) to fix the reference, workload, hardware,
and timing boundary before collecting runs.

## Owns and non-goals

| Contract or tool | Owns | Does not own |
| --- | --- | --- |
| Import profile | Source-runtime behavior, profile revision, and observable numerical choices recorded in IR | Bitwise identity across every backend and relaxed rewrite |
| `MaterializationContract/v2` | Versioned storage representation and numerical preparation of readonly values | Inference-time sampling choices |
| `flagmega lint` | Architecture, taxonomy, static checks, coding style, size/surface budgets, and debt ratchet | Model-level numerical acceptance |
| `flagmega opt gate` | Required verified evidence and recorded decisions for an optimization run | Replacing evidence with a measured-looking summary |
| `flagmega query` | Read-only source and registry lookup with paths and line numbers | Executing a pass, applying a selection, or certifying correctness |

## Key trade-offs and invariants

### Keep numerics visible at the boundary

Import profiles name their reference behavior. The default `nncase` profile and the
revision-qualified vLLM profiles carry their rounding conventions in module metadata.
Keep the profile fixed across comparisons. A conversion can move into a fused emitter
while the observable rounding point remains explicit in IR. A relaxed transform that
drops a rounding point requires acceptance evidence for the actual workload.

The `flagmega.materialization-contract/v2` schema pins the writer version, byte order,
dtypes, and numerical versions for operators used to prepare constants. This ties reusable
packed data to the semantics that created it. Review format and layout changes against the
recorded contract before reusing any previously materialized data.

### Import profiles and rounding

`--numerical-profile` selects a versioned importer contract stored as
`numerical_contract` in the module. An explicit conflicting profile on `compile --input`
is an error. Apply a profile at the imported graph boundary.

| Profile | Scope |
| --- | --- |
| `nncase` | Default importer rounding and operator semantics |
| `vllm-493bd8323-inductor-level3` | Pinned vLLM conventions for Llama and Qwen3 |
| `vllm-ae10e855a-inductor-level3` | Pinned vLLM conventions for Qwen3.5 MoE, including wider residuals and projection rounding |

RoPE promotes inputs and tables independently to FP32, then rounds the rotated output.
A table can declare a narrower storage boundary with `output_dtype`. Fused normalization,
GLU, and QKV paths retain explicit projection, cache, and rounding semantics. Where a
contract permits a different reduction tree, the C++ and Triton results may differ in
the low bits. A true FP32 MatMul output omits the BF16 store. Replacing a BF16 MatMul
followed by a widening cast with this form is a relaxed transform.
`FoldCast` is also relaxed when discarding an intermediate rounding in floating-point
`A → B → A` round trips. PreOps and PostOps retain those conversions.

## Activation quantization

Quantizing a projection's activations is a numerical choice, so it is an attribute of the
projection in the typed IR (`activation_quantization` on `math.matmul`), part of the semantic hash, kept by every checkpoint and resume, and sealed
in the artifact's IR. Templates implement the choice the IR makes; they do not make it.

| Value | Weights | Contract |
| --- | --- | --- |
| `dynamic_fp8` | FP8 E4M3 | Per-block dynamic FP8 activations |
| `dynamic_fp8_sm90` | FP8 E4M3 | SM90 reciprocal FP8 quantization, BF16 input |
| `none` | FP8 E4M3 | Original activations |
| `q8_1_rne` | native IQ4_XS | Per group of 32 BF16 activations: `inverse = fl32(127 / amax)` (correctly rounded FP32 quotient), `q = rne(fl32(x * inverse))` (the product rounded to FP32, then half to even, as INT8), `scale = fp16(fl32(amax / 127))`; llama.cpp's MMVQ `q8_1` activation format. Native weight scales are unchanged. |

The CPU evaluator and the RDNA kernels follow the same arithmetic (IEEE FP32 division and multiplication, no fused multiply-add), so they agree at every rounding tie; the CPU evaluator applies the round trip before the native IQ4_XS dot, so the IR's
reference result follows the selected contract. `q8_1_rne` is implemented by the RDNA
native IQ4_XS templates of the [AMD Qwen3.8 example](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/amd-rdna-iq4/README.md);
code generation rejects a `q8_1_rne` call that no installed template implements, and those
templates reject IQ4_XS calls that do not request it. The example records its acceptance
criteria next to the choice, in the module's `numerical_acceptance` metadata: greedy tokens
equal a llama.cpp HIP golden on the same GGUF, with the near-tie rule described there, and
finite logits.

## What to compare

Token identity checks the tested prompt and profile, and logit cosine or maximum absolute
difference measures error at a chosen boundary. Finite logits and top-1 agreement check
valid values and the greedy decision. An end-to-end gate can also compare eager, graph,
and reset trajectories. Keep reference revision, prompt template, sampling, token
count, and context fixed. Use `flagmega diff` and stage diagnostics before attributing
a mismatch to a backend.

### Use the evidence at the boundary it measures

| Evidence | What to review |
| --- | --- |
| Numerical acceptance | Reference checkpoint and profile, metric and threshold, finite outputs, and required token or state comparisons |
| Artifact integrity | The verified artifact digest matches the one measured |
| Matched runs | Hardware, software revisions, checkpoint, prompt, sampling, clocks, context, and timing window match the baseline |
| Optimization gate | Architecture, generalization, artifact integrity, and the other unwaivable checks have evidence recorded in the run |

The architecture and generalization checks are unwaivable. The artifact admission step
checks source hygiene and compiles synthetic projection shapes on CPU for SM90 and SM120.
A passing source gate supports a structural claim. A performance claim comes from the
actual hardware and stated workload, including repeated runs and results inside the noise band.

## Code-enforced guardrails

```sh
flagmega lint --json
flagmega lint --pack arch --pack taxonomy --pack static --pack style --pack budget --pack ratchet --json
flagmega opt gate --work-dir "$RUN" --stage done --json
```

The full lint command runs **28 rules across six packs**: `arch` checks layer DAG,
isolation, and purity (14 rules, including `arch/portable-template-purity`,
`arch/schedule-config-purity`, and `arch/abi-and-core-purity`), `taxonomy` checks placement and names (7 rules), `static`
checks templates, stubs, and safety (3 rules), `style` runs the repository's Ruff gate
(1 rule), `budget` enforces file/directory size and core surface ceilings (2 rules), and
`ratchet` validates debt-ledger monotonicity (1 rule). See the
[CLI lint reference](../reference/cli.md#lint) for the full rule list. The optimization
gate evaluates recorded evidence for the existing run at `RUN`.

### Progressive disclosure for agents

Start with the domain question. Query dependencies and symbols after the first response
has narrowed the relevant module. Use the JSON envelope to retain exact source references.

```sh
flagmega query op nn.rms_norm --json
flagmega query recipe add-op --json
flagmega query deps ir.ops.nn --json
flagmega query symbols ir.ops.nn --json
flagmega query radar --top 15 --json
```

The radar uses Ruff C901 complexity. Each nested function adds one point to the
enclosing score, which also counts branches in nested function and class bodies. Directory rankings count
direct `.py` files excluding `__init__.py` and identify where the taxonomy cap applies.

## Drill down

- [Hosts and tooling](../atlas/subsystems/tooling.md#module-inventory) for lint, optimization, and query implementation.
- [ABI](../atlas/subsystems/abi.md#module-inventory) for materialization and execution contracts.
- [Review Radar](../atlas/radar.md) for import coupling, branch counts, and package width.

## Next

Use the [query reference](../reference/cli.md#query) to build a source lookup for your change
or the [design hub](index.md#published-benchmark-gallery) to inspect published evidence.
