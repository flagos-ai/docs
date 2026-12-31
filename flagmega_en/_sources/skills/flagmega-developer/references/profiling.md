# Profiling

The hotspot table decides where whole loops of work go, so the tool derives
it. An agent cannot record a profile by hand: `opt profile` validates a
document that `opt profile capture` wrote inside a succeeded job.

## Capture

Capture runs the artifact on a leased GPU and times its operators:

```sh
flagmega opt dispatch --kind command --gpu auto -- \
  python -m flagmega opt profile capture --artifact <artifact dir> --input <input.pt>
```

The worker sets `FLAGMEGA_JOB_ID` and `FLAGMEGA_JOB_DIR`; the output defaults
to `$FLAGMEGA_JOB_DIR/profile`. Inputs bind to the values the runtime's
`prepare` takes, one `--input` file per slot; when the entry takes several
values, either repeat `--input` once per slot or pass a single `.pt` holding a
tuple in slot order or a dict keyed by the slot's buffer id or published name
(`runtime_binding.arguments` for the raw call-graph ABI, the entry tensor
parameters for a narrow adapter that allocates its own output). A stateless
artifact captures one decode step; a stateful one repeats the input set for
each step, and may instead take one bundle reused for every step. Options:
`--steps` (default 20, minimum 2), `--warmup` (default 5), `--top` (default 20),
`--threshold` (default 90, percent of device time), and `--trace` for a chrome
trace beside the profile.

When the job has finished, record the file:

```sh
flagmega opt profile --file <job dir>/profile/profile.json --job <job id>
```

## What the recorder checks

- The document is `flagmega.profile/v1` and was written inside the named
  job's directory.
- The job is recorded, belongs to the current loop, ended `succeeded` with
  exit 0, and its `done.json` agrees.
- The profiled artifact is the one the run would ship now: its `artifact.json`
  sha256 matches the latest verified loop artifact, or the baseline
  `--artifact-sha256` before loop one.
- The profile ran on the task device.
- It took at least two steps, and profiling slowed the workload by at most
  200% (`control.overhead_pct`, computed from an unprofiled window and a
  profiled window on fresh runtime state).

## What the tool derives

`operators` is the only input table: `name`, `calls`, `device_ms`. The tool
sorts it by device time (ties by name), computes `total_device_ms` and each
row's `percent`, and takes hotspots in that order until they reach
`--threshold` percent of device time or `--top` rows — always at least one
when any device time was recorded. `summary` is generated too. A document that
carries its own hotspots, percent, total, or summary is recomputed, never
trusted.

## How the gates use it

The `s1` and `s2` gates carry a `profile` check: the recorded job still
succeeded, at least two steps were timed, the overhead is within the limit,
the hotspots are non-empty, and the profiled digest is one this run recorded.
It can be waived only through the normal block/waive path.

## After the artifact changes

A loop profiles the artifact it starts from. When `INTEGRATE` builds a new
artifact, the next loop captures that one; the recorder always compares
against the latest verified loop artifact. Capture is a job: dispatch it, wait
with `opt wait --any`, then record the file.
