# Benchmarking

A performance number is a claim about a measurement, not about a compiler. This page is the
method FlagMega expects a result to carry. It is short because the rules are simple; it is
strict because most bad benchmark tables are produced by skipping one of them.

## 1. Define the boundary first

Decide, before running, what is inside the timer:

| Question | Examples |
| --- | --- |
| Does load time count? | Usually no; state it. |
| Does JIT / kernel compilation count? | Usually no; state it. |
| Does graph capture count? | No for steady-state decode; state it. |
| Does prompt ingestion count? | TTFT, or excluded from decode; state it. |
| Does sampling count? | Include the GPU greedy selection if the baseline does. |
| Does host round-trip count? | Include it if the baseline includes one CPU token return. |
| How many tokens are charged? | A fixed count, not "until it stops". |

If the two implementations use different boundaries, the comparison is not a comparison. The
Qwen3.8 example states its boundary explicitly: host milliseconds per generated token,
including GPU greedy selection and one CPU token return, excluding load, JIT, warmup, state
reset, and prompt injection.

## 2. Gate on correctness before timing

Never time a run that has not passed its numerical gate. A fast wrong answer is still wrong.

- Generated tokens must match a freshly generated reference on the same prompt.
- All logits must be finite.
- The eager, graph, and reset trajectories must agree where the artifact supports them.
- Speculative decoding must verify every accepted token through the target; acceptance rate
  is reported, not assumed.

If the gate fails, stop. Fix the numerical problem before collecting a timing.

## 3. Match the baseline

A baseline is matched when all of these agree, or the difference is stated:

| Dimension | Must match |
| --- | --- |
| Checkpoint | Same file, same quantization, same hash |
| Prompt | Same text and template, including whether role/system tokens are added |
| Sampling | Greedy vs sampled; seed; temperature/top-k/top-p |
| Context | Prompt length, generated length, KV capacity |
| Hardware | Same card, same power cap, same clocks (or report the difference) |
| Software | Pinned revisions for both sides |
| Metric | Same boundary and same charged token count |

The Qwen3.8 example compares a raw prompt and the model's 69-token chat template separately
because the template changes the token count and the result. It reports `llama.cpp`'s
`predicted_ms + dur(g,a)` over the same 127 tokens, and FlagMega's complete loop wall time
over the same count.

## 4. Warm up and repeat

- Discard at least one warmup per prompt.
- Run at least two measured runs per condition.
- Alternate the order between implementations when thermal or clock drift is plausible.
- Flush caches if the measurement is sensitive to residency, and say so.
- Report every run, not the best one.

A single run is an anecdote. Two runs with a stated spread are evidence. If the two-run means
differ by 0.1%, call it a tie.

## 5. Report the shape of the result

For decode, report at least:

| Metric | Why |
| --- | --- |
| ms per token | The primary latency number. |
| Tokens per second | The inverse, for readers who think in throughput. |
| TTFT | Prompt ingestion, separate from decode. |
| p50 / p95 per-token latency | A mean hides stalls. |
| Acceptance rate and emitted tokens/step | Required for speculative decoding. |
| Per-component breakdown | Draft, verify, commit, host. |

For speculative decoding, a tokens/second number without acceptance rate is not
interpretable. "2.4 tokens per step at 0.478 acceptance" explains the result; "49 tok/s"
alone does not.

## 6. Keep the negative results

- A tie is a result. Report it as a tie.
- A regression is a result. Keep it in the table or in a linked report.
- A build that is not reproduced by the current tree is not a result for this tree. Label it
  and keep it out of the headline.
- An earlier lineage's number (different harness, different packaging) is not comparable.
  Say so rather than mixing it in.

The Qwen3.8 example does all three: it reports the raw-prompt MTP result as a tie, labels an
earlier 75.9 tok/s lineage as not reproduced by this tree, and states that the draft is not
bitwise equal to a single K = 10240 dot product.

## 7. Make figures traceable

A figure should name its input, its transformation, and its hash. In the Qwen3.8 example,
each figure is rendered from one captured invocation of the compiled artifact; the sources
and derived datasets live under `figures/` in the local publication. With the
published JSON available, re-render a figure from its pinned source.

```sh
flagmega opt figures render \
  --source examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/sources/graph-trace.json \
  --output examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/figures/graph-trace.svg
```

During an optimization run, `flagmega opt figures collect` derives every figure from the
recorded state instead, plotting decode throughput in tokens/s whatever the task metric is;
`flagmega opt figures publish --output <dir>` copies that bundle, with its pinned snapshot,
for a tutorial to commit. See [Developer skill](../agents/skill.md).

A chart without provenance is decoration. A chart with provenance is evidence.

## Checklist

- [ ] Boundary defined before running.
- [ ] Numerical gate passed.
- [ ] Baseline matched on checkpoint, prompt, sampling, context, hardware, software, metric.
- [ ] Warmup discarded; at least two measured runs.
- [ ] All runs reported; ties and regressions included.
- [ ] Speculative results carry acceptance rate and tokens/step.
- [ ] Figures have pinned sources.
- [ ] The artifact was verified before timing.

## Decode performance gates in FlagTree CI

FlagTree's `FlagMega-Test` reuses the current job's installed FlagTree and
FlagMega. The existing example step runs Llama, Qwen3 and Qwen4 IQ4_XS on
NVIDIA, Qwen3 on AMD, and Qwen4 Q4_0 on Ascend for pull requests to `main`.
The shared `ci/run-performance-gates.py` runner reports each model's median
decode latency, its baseline comparison when available, and the result. Each
gate logs its raw samples, revisions and measurement boundary.

The [Llama 3.2 1B example](https://github.com/flagos-ai/FlagMega/blob/main/examples/01-llama3.2-1b/nvidia-h800-bf16/README.md#ci-decode-gate-with-random-weights)
compiles all 16 BF16 layers from a local seed-2026 checkpoint, verifies the
`nvidia-sm90` PDL artifact, then checks finite logits, greedy selection and KV
lengths. It measures five samples of synchronized host time for 100 greedy
decode steps after 128 fixed prompt tokens. The timer includes GPU token
selection and GPU feedback. Checkpoint generation, artifact load, JIT and prompt
ingestion are outside the timer. The H800 baseline stores the raw samples and
build provenance. A matching configuration enforces the 10% median slowdown
limit. An SM90 configuration with no matched baseline reports measured latency
without a comparison. The published H800 catalog result uses the Instruct
checkpoint, CUDA Graph replay and host token readback.

The Qwen3 gate builds one temporary Qwen3-1.7B BF16 artifact with locally
generated random weights (seed 2026), verifies it, and checks that logits are
finite and greedy tokens match the logits before timing.

The example's `benchmark/performance_baseline.json` records five measured
latencies, hardware, and provenance per target and GPU.
The gate measures five samples with the current build and fails if their median
is more than 10% above the recorded median. Each sample measures synchronized
host time per token for 100 decode steps after 128 warmup tokens, including GPU
token selection and feedback. The recorded CI baselines cover the H100 and the
AMD gfx1100 runner. A new runner needs a measured baseline for its hardware
before it can run the gate.

To build the artifact independently in an existing FlagMega environment, run

```sh
OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python examples/02-qwen3-1.7b/benchmark/build_performance_artifact.py \
    --target nvidia-sm90 --output /tmp/qwen3-1.7b-artifact
```

## Next

- [Example 03](https://github.com/flagos-ai/FlagMega/blob/main/examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) — the method applied end to end.
- [Artifacts](artifacts.md) — verify before you measure.
- [Agent prompts](../agents/prompts.md) — how to ask an agent to produce a defensible result.
