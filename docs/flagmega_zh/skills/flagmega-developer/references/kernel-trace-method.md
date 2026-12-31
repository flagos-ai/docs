# Kernel swimlanes

A swimlane is the device timeline of one planned kernel's programs inside one
untimed decode step. The tool records it from evidence it produced itself; no
agent draws, types, or pastes an interval.

## Capture

```sh
flagmega opt kernel trace --kernel K --artifact <dir> --input <slot0.pt> [--program P]  # repeat --input once per prepare() slot
flagmega opt kernel record --file <job>/kernel-trace.json --job <job id>
```

Run `kernel trace` inside a dispatched job. It times one untimed step with a
CUDA event pair around every program launch, filters to kernel `K`'s programs
(`--program` defaults to the plan's `covers`), writes `kernel-trace.json` below
the job directory, and prints the record command. It records nothing itself:
the job is still running, and a trace must cite a succeeded receipt. After
`opt wait` reports the job succeeded, `opt kernel record` re-reads the file's
bytes, pins the sha256 the verifier will hash, and records it.

Recording refuses a trace that cites another job, a job that did not succeed in
this loop, another device model, a different artifact manifest digest than the
one the kernel's best result came from, or that misses a program the plan
assigns to `K`. `flagmega opt kernel trace` reads the plan, so it cannot drift
from what the loop says the kernel covers.

## The gate

Every **accepted** kernel needs a pinned swimlane before
`flagmega opt loop advance --to INTEGRATE`. `opt brief` names the command from
the KERNEL_LOOPS stage; the boundary itself also refuses, listing each kernel
that is missing one. An open kernel — no verified result yet — does not need a
trace.

The only bypass is the user's answer. Block at KERNEL_LOOPS, then record it:

```sh
flagmega opt block --question "no profiler can run here; waive the swimlane?" --option "waive" --option "capture"
flagmega opt unblock --answer "waive it" --waive-trace K
```

The waiver is scoped to this loop and to the accepted kernels that were missing
a trace at that moment; a kernel accepted later still needs its own trace or a
new answer.

## What the document says

| Field | Meaning |
| --- | --- |
| `panels[0].label` | The kernel id; one panel per trace. |
| `panels[0].invocation` | The loop step the trace was taken from (`loop-<id>-step-1`). |
| `window_ns` | `[0, end]`, rebased to the first selected launch. |
| `lanes[]` | One `hardware` lane per program, in plan order. |
| `intervals[]` | One per launch of that program, `kind: unknown`, `evidence: inflight_envelope`. |
| `timebase` | The graph trace's clock source and resolution, `alignment: validated_common`. |

An interval is the launch's in-flight envelope — issue to completion of one
launch — not a measurement of continuous engine activity. The honest reading:

- Two envelopes overlap only if their launch lifetimes overlap. That establishes
  possible concurrency, never simultaneous work.
- Do not derive fill/steady/drain phases, bubble causes, or idle time from
  envelopes. `unknown` stays unknown; a program that never launched fails the
  capture instead of being drawn empty.
- Absence of a lane means the plan did not assign that program to the kernel,
  not that the program did no work.

## The figure

`flagmega opt figures collect` derives one source per traced kernel,
`sources/kernel-swimlane-<id>.json`, and renders `kernel-swimlane-<id>.svg`.
The source pins a byte copy of the trace under `figures/data/`; `figures
render` refuses panels or a window that differ from that pinned document, so a
committed bundle cannot show a swimlane the run never recorded.

NCU, IKET, or another native profiler remains a legitimate optional diagnostic
for deeper hardware questions. It is not the workflow's evidence: only
`opt kernel trace` pins the swimlane, and a profiler capture never substitutes
for it.
