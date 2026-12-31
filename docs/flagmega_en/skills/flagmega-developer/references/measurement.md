# Measurement

A number is a result only inside its boundary. Two numbers are comparable only
when metric, unit, direction, boundary, precision, workload, and device model
all agree; `flagmega opt` refuses a comparison that does not.

## What a measurement carries

```sh
flagmega opt measure --kind candidate \
  --run 38.42 --run 38.51 --run 38.47 \
  --numerics pass \
  --job j-013 \
  --note "graph g003: fused rmsnorm into the projection epilogue"
```

| Field | Rule |
| --- | --- |
| `--run` | Every timing run; at least two for `verified`. Repeat the flag. |
| `--value` | Optional. If given, it must equal the statistic of the runs. |
| `--statistic` | `median` (default) or `mean`. |
| `--kind` | `baseline`, `sota_e2e`, `candidate`, `sota_per_op`, `kernel_result`. |
| `--numerics` | Required for `candidate` and `kernel_result`; `pass` or `fail`. |
| `--boundary` | Defaults to the task's for end-to-end kinds; required for per-operator ones. |
| `--metric`, `--unit` | Default to the task's for end-to-end kinds and to `latency_ms`/`ms` for per-operator ones. |
| `--direction` | Per-operator kinds default to `lower` for `latency_ms`; any other per-operator metric must state it. |
| `--hardware` | Defaults to the task device; a result from another card is not comparable. |
| `--job` | Required for `verified`: the succeeded job that produced the runs. Its `done.json` must name the same job and a successful exit, `runs.json` must hold exactly these runs, and `result.json` must carry the same numerical verdict. |
| `--status` | `verified` (default with two runs), `provisional`, `disputed`. |
| `--artifact-sha256` | Optional cross-check for a candidate; the state stamps the loop artifact's digest itself and refuses a different one. |

A verified measurement cites the job that produced it. The state machine refuses
a verified measurement that names no job, a job that did not succeed, a job with
no worker `done.json` receipt, a missing `runs.json`, runs that differ from that
file, or numerics that contradict `result.json`. A candidate, kernel result, or
per-operator SOTA also has to cite a job dispatched in the loop that proves it.
A number typed from memory, estimated, or copied from another run is not a
measurement.

For backend comparisons across prefill and decode, record matched per-run
scenarios in the timing job. The primary scenario must reproduce the
verified `runs_ms` in order. See [the timing JSON format](figures.md#record-prefill-and-decode-scenarios).

A candidate can only be recorded at `VERIFY_MEASURE` and is bound to the
artifact this loop registered and verified. A kernel result needs an open
attempt (`opt loop attempt --kernel X`) in the current loop; the state stamps
the attempt and loop itself.

## Runs, statistics, noise

`best` moves only when the gain over the previous best exceeds the task's
`noise_pct` (2% by default). A tie inside the band is a no-gain loop, recorded
as such, and counts toward the three-no-gain stop. Report it as a tie; never
round it into a win.

## Comparing against SOTA

The ratio is `candidate / sota` for `higher`-is-better and `sota / candidate`
for `lower`-is-better. The stage-1 gate needs `goal.sota.ratio` (0.95 by
default) both per operator and end to end. A per-operator SOTA is comparable
only at the same kernel boundary — same shapes, precision, batch, and whether
the number includes launch overhead.

## Disputes

```sh
flagmega opt verify-measurement --id cand-7 --status disputed \
  --note "three runs but the card was shared with another process; rerun on an idle card"
```

A disputed measurement stays in the record; it cannot become `best`. Re-record
a new measurement for a new attempt rather than editing the disputed one.
