# Developer skill

`skills/flagmega-developer/` turns "make this model faster and prove it" into
a workflow that code enforces. The workflow itself is the `flagmega opt`
subcommand: an append-only state machine that refuses illegal steps, binds
every candidate to a verified artifact, and moves the best result only on a
gain outside the noise band. The skill tells an orchestrating agent how to
drive it, and ships the prompts for the experts and the jobs it dispatches.
Use it when the task is optimization; use the plain CLI when the task is
"compile this model".

## What it is

| Piece | Contents |
| --- | --- |
| `SKILL.md` | The orchestrator's contract: every turn, the two phases, measurements, figures. |
| `references/workflow.md` | Phases, the big-loop stages, plans, jobs, gates, waivers, stopping. |
| `references/roles.md` | Who writes what, and the `result.json` every codex job returns. |
| `references/measurement.md` | Boundaries, runs, statistics, the noise band, disputes. |
| `references/sota.md` | Finding, measuring, and pinning SOTA (vLLM, SGLang, TRT-LLM, llama.cpp, Strata). |
| `references/figures.md` | The collector, the packaged templates, the dashboard. |
| `references/kernel-trace-method.md` | The tool-recorded kernel swimlane, its INTEGRATE gate, and how to read it. |
| `assets/prompts/` | Graph expert, kernel expert, executor, collector, verifier. |
| `assets/examples/plan.json` | A plan the state machine accepts. |

The CLI half lives in the package (`src/flagmega/optimize/`), so it is tested
with the rest of the compiler; `src/flagmega/optimize/workflow/tests/test_skill.py` checks that every
command the skill prints parses and that the example plan is accepted.

## Roles

| Role | Model | Produces |
| --- | --- | --- |
| Orchestrator | the session's model | Dispatches, questions to the user, progress reports |
| Graph expert | Opus 5.5, effort xhigh | The loop's plan: SOTA fusions mapped onto the IR, kernel units, per-op SOTA pins |
| Kernel expert | Opus 5.5, effort xhigh | One kernel's approach, bound, measurement, and executor prompt |
| Executor | `codex exec`, `gpt-6.2-sol`, effort xhigh | Code and timing runs, in a leased job |
| Collector | `codex exec` | `flagmega opt figures collect` output and what changed |
| Verifier | asynchronous job | A verdict on one measurement |

Experts write plans, not numbers. Only a dispatched job on the task device
produces a number, and only `flagmega opt measure` records it.

## The run: Dual-loop optimization & hard gates

`flagmega opt` separates whole-graph planning from fast per-operator iteration:

- **Outer loop (whole graph):** captures device hotspots (`opt profile capture`), scans the launch graph, TTGIR, and cubin (`opt analyze`, `analyze cubin`), plans global fusion and static memory reuse (`Graph Expert`), integrates converged kernels, and promotes `best` only when repeated end-to-end measurements beat the noise band under every gate.
- **Inner loop (per operator):** dispatches independent hotspot kernels in parallel across leased GPUs and isolated git worktrees (`Kernel Expert` + `codex exec`), iterating with second-level microbenchmarks and hardware swimlanes (`opt kernel trace`) before merging back into the outer loop.

![Dual-loop whole-graph and per-operator optimization](../assets/diagrams/dual-loop-optimization.svg)

1. **Contract.** `flagmega opt init` drafts `optimize/task.yaml`; the user
   answers every `ASK` (checkpoint, device, metric boundary, target), and
   `flagmega opt init --answers ... --apply` freezes it.
2. **Baseline.** `flagmega opt measure --kind baseline`, then `flagmega opt start`.
3. **Stage 1 — match SOTA.** Measure the SOTA end-to-end reference. Each big
   loop profiles, plans (the graph expert maps SOTA's fused operators onto the
   IR), runs one small loop per kernel to 95% of its SOTA counterpart,
   integrates, verifies the artifact, and measures. The gate is per operator
   and end to end; if it does not pass, the run stops and asks the user.
4. **Stage 2 — free optimization.** Any legal graph or kernel change. The run
   stops at the task's target, after three no-gain loops, on budget, or when
   the user says so.

Every edit passes through two independent verification gates owned by the compiler and harness — never by the agent:

![46-stage white-box pipeline and two independent compiler gates](../assets/diagrams/staged-pipeline-gates.svg)

Every stage boundary is a command the state machine checks; see
[`references/workflow.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/references/workflow.md).

## Staying on the workflow

Long runs drift: the orchestrator forgets the flow or polls a job instead of
waiting for it. The project's committed Claude Code hooks
(`.claude/settings.json`, implemented by the stdlib-only
`src/flagmega/optimize/harness/hook.py`) keep it on track while a run is active:

| Hook | Does |
| --- | --- |
| `SessionStart` (startup, resume, clear, compact), `UserPromptSubmit` | Injects the contract and `flagmega opt brief` — the next action — into context |
| `PreToolUse` (Bash, Write, Edit, MultiEdit, NotebookEdit) | Refuses polling while jobs run, a direct `codex exec`, and any write to the run state |
| `Stop` | Refuses to end a turn while jobs run with nothing waiting on them |

Every hook fails open: without an active run, or on any error, it does nothing.
`FLAGMEGA_OPT_WORK_DIR` names the run explicitly when the session's working
directory is elsewhere. Other agents get the same contract from `SKILL.md` and
`flagmega opt brief`; the hooks only make it hard to ignore.

## Install

Claude Code picks up the project skill and hooks from the checkout. For Codex,
copy the directory into the skills directory (`$CODEX_HOME/skills`, usually
`~/.codex/skills`):

```sh
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R skills/flagmega-developer "${CODEX_HOME:-$HOME/.codex}/skills/"
```

Agents without skill support can read
[`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)
directly; it is self-contained.

## When to use it

| Task | Use the skill? |
| --- | --- |
| Compile a model, run it, verify it | No — the CLI and [First model](../start/first-model.md) are enough. |
| Make a model faster on a named card and prove it | Yes. |
| Match or beat a reference implementation | Yes — stage 1 is exactly that. |
| Add a target or a pass | Use the [vendor guide](../vendors/index.md) or [pipeline design](../design/02-pipeline-and-selection.md). |

## Guardrails

The skill inherits the [agent guardrails](README.md#guardrails). In addition:

- A plan, a build, or a bound is not a result; only a recorded measurement is.
- A gain inside the noise band is a tie, and is reported as one.
- A number from another device is a different result, not a comparison.
- Figures come from `flagmega opt figures collect`, never from a hand-written source.
- Measured tile/warp/maxnreg schedule wins are promoted into `targets/<vendor>/<arch>.toml` (`[[schedule_rules]]`) via `flagmega opt tuning export` and verified with `flagmega opt tuning validate`.

## Next

- [`SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) — the orchestrator's contract.
- [CLI reference: `flagmega opt`](../reference/cli.md#flagmega-opt) — every subcommand.
- [Benchmarking](../guides/benchmarking.md) — the measurement contract the skill assumes.
