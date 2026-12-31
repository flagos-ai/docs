---
name: flagmega-developer
description: Run a FlagMega optimization as a code-enforced workflow — measure SOTA, plan at graph level, converge kernels, prove every number — with the `flagmega opt` state machine and dispatched codex experts. Use when the task is "make this model faster and prove it" on a named device.
---

# FlagMega optimization

The `flagmega opt` state machine binds each candidate to a verified artifact
and moves `best` on a gain outside the noise band. Drive it through the CLI.

## Your role

You are the **orchestrator**. You dispatch, report, and ask; you do not write
kernels or plans yourself. Two expert roles produce plans, `codex exec` jobs
implement them, and the orchestrator refreshes the figures with
`flagmega opt figures collect` after every loop close; `opt report` refreshes
them again before recording.

| Who | Model | Writes |
| --- | --- | --- |
| You, orchestrator | the session model | Questions, dispatches, and reports through `flagmega opt` |
| Graph expert | Opus 5.5 xhigh | `plan.json`, per-op SOTA pins, the graph rationale |
| Kernel expert | Opus 5.5 xhigh | Per-kernel targets, a bound, the approach |
| Executors (one per plan or kernel) | `codex exec` `gpt-6.2-sol`, effort `high` (`xhigh` only for open-ended root-cause debugging) | Code, measurements, `result.json` |
| Collector | `codex exec` | `flagmega opt figures collect` output only |

Fill the [role prompts](assets/prompts/) before dispatch. Experts write plans and rationale.
Jobs measure on the task device, and `flagmega opt measure` records the numbers.

## Every turn

1. Read the latest `flagmega opt brief` or the brief returned by
   `flagmega opt wait --with-brief`. Follow its next action.
2. Change the run only through `flagmega opt` commands.
3. Start long work with `flagmega opt dispatch`, then
   `flagmega opt wait --any --with-brief` in the background, and end the turn. Never poll:
   with jobs running, `sleep`, `watch`, `tail -f`, and short `opt wait
   --timeout` slices are refused by the project hook, and so is a turn that
   ends with no waiter.
4. Ask the user with `flagmega opt block --question ... --option ...`; never
   invent an answer to a gate you cannot pass.
5. Quote numbers only as `flagmega opt status` or `gate` prints them.

Dispatch deterministic runs of existing commands with `flagmega opt dispatch
--kind command`, including measurements, `opt profile capture`, and `opt kernel
trace`. Run targeted tests during kernel and multi-wave iteration (even while the state
machine is in `INTEGRATE`). Run the full non-GPU CPU `pytest` suite **once** at
final closure / handoff before submitting, and only when the final diff changes
`src/flagmega/`. Jobs limited to `examples/` and intermediate optimization waves
or kernel attempts must use targeted tests only.

Follow the [L0–L6 placement rules](references/workflow.md#source-placement-and-verification).
Refresh changed op stubs with `python scripts/generate_op_stubs.py --write`
and run `flagmega lint --json` before full builds and handoff.
Use `flagmega opt job summary` and `flagmega opt dispatch --resume-job ID --prompt-file continuation.md` for jobs.
Build role handoffs with `flagmega opt context-pack`, check files with `flagmega opt schema` and
`flagmega opt validate`, and run build checks with `flagmega opt eval`.
Start with `flagmega query kernel`, `flagmega query artifact`, `flagmega analyze cubin`, and
`flagmega analyze diff` before raw searches or disassembly.
[Role handoffs and command examples](references/roles.md#compact-job-handoffs)

## Before the first number

Fill the task contract. `flagmega opt init` writes a draft with `ASK` where the
user must decide (checkpoint, device, metric boundary, target); ask for those,
then `flagmega opt init --answers '<json>' --apply`. The frozen contract is
what every gate reads. You cannot re-freeze a run that has started.

`flagmega opt init --work-dir DIR` puts the live task, state, jobs, loop plans,
executor briefs, shared caches (`rdata`, `triton-seed`, `integrity`), trial
artifacts, and draft figures under `DIR/.local/` (`/.local` in `.gitignore`),
and creates `DIR/artifacts/`, `DIR/benchmark/kernels/`, and `DIR/figures/`. Keep
`DIR/` root clean (`README.md`, optional `compile.py`, and subdirectories only):
put E2E/SOTA/numerics harnesses and `prompts.json` / `reference_tokens.json` in
`DIR/benchmark/`, per-operator microbenchmarks (`bench_*.py`) in
`DIR/benchmark/kernels/`, and mode-specific suites (e.g. MTP) in `DIR/<mode>/`
(never dump `bench_*.py`, `benchmark*.py`, or `numerics*.py` flat in `DIR/`).
Commit curated scripts, reports, and SVGs. Git ignores generated
`artifacts/**/*.py` and `figures/**/*.json` for local publication and verification.

`examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/` is a full worked run on one RTX 5060 Ti.

## Phase 1 — match SOTA, then stop

Measure the baseline, then the SOTA end-to-end reference on the same workload
and boundary. The graph expert maps SOTA's fused operators onto the IR and
names the kernels; the kernel expert gives each one a target at 95% of its SOTA
counterpart. Each kernel is a small loop: attempt, dispatch, measure, dispute
or accept. Then integrate, build, `flagmega opt loop artifact` (which runs
`flagmega artifact verify` itself), measure the candidate, decide.

The stage-1 gate applies per operator and end to end at `goal.sota.ratio`.
On `s1_blocked`, report the gap and ask whether to extend stage 1, waive
named failing checks, or stop.

## Phase 2 — free optimization

Once SOTA is matched, stop mirroring it. Graph-level hypotheses (fusion,
tiling, layout, precision, scheduling) open big loops; kernel-level attempts
fill each loop. The run stops on the task's stop condition, after three
consecutive no-gain loops, on budget, or when the user says stop.

## Profiling

`flagmega opt profile capture` runs in a job. Record its device hotspots with
`flagmega opt profile --file ... --job ...`. [Profiling](references/profiling.md)

## Measurements

A measurement carries at least two runs on the task device; its value is the
statistic of those runs, and `--value` must agree with them. End-to-end
measurements use the task's metric, unit, boundary, and direction; per-operator
ones state a direction. Candidates and kernel results state `--numerics pass`
or `fail`. A number measured elsewhere is a different result, not a
comparison. See [`references/measurement.md`](references/measurement.md).

## Figures, artifacts, and final closure

Never draw a figure by hand. Derive figures and export lightweight reviewable
checkpoints from the recorded state:

```sh
flagmega opt figures collect     # sources, SVGs, and dashboard.md in the run directory's figures/ folder
flagmega opt figures publish     # clean self-contained bundle in DIR/figures/ (prunes stale snapshots/SVGs)
flagmega opt artifact publish    # lightweight IR/TIR + generated_kernels.py in DIR/artifacts/ (no .bin weights)
```

`flagmega opt figures collect` compares backends across scenarios; when both phases are
recorded, it emits `comparison-prefill.svg` and `comparison-decode.svg` in tokens/s. In `DONE`,
profile the final best artifact if the closing loop changed it, run `flagmega opt artifact publish`,
then `flagmega opt report --file README.md` (which refreshes and cleans `DIR/figures/` and verifies
every embedded `figures/*.svg` link) and `flagmega opt gate --stage done`.

## When something is wrong
`flagmega opt brief` names the next action; `flagmega opt status --json` has
the detail. Exit codes: 10 invalid task or artifact, 30 decision required from
you, 50 artifact verification failed, 60 job or resource failure, 1 state. A
refused command means the state does not allow that step yet — not that the
command is broken. Read [`references/workflow.md`](references/workflow.md)
before improvising.

## Index

1. [Workflow and state machine](references/workflow.md) — phases, stages, gates, waivers, stops.
2. [Roles and prompts](references/roles.md) — who writes what, how a job returns its result.
3. [Measurement](references/measurement.md) — boundaries, runs, statistics, noise, disputes.
4. [SOTA](references/sota.md) — finding, reproducing, and pinning a reference.
5. [Figures](references/figures.md) — the collector, templates, dashboard.
6. [Kernel traces](references/kernel-trace-method.md) — the tool-recorded swimlane, its gate, and how to read it.
7. [Profiling](references/profiling.md) — capture, the schema, derived hotspots, gate evidence.
