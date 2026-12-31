# Figures

Figures are derived from the run state; nobody draws them by hand. The
maintained renderer and its templates ship with the package
(`flagmega.optimize.render` and `flagmega/optimize/assets/workspace-figures/`),
so every run, every agent, and every example draws the same charts.

## Collect

```sh
flagmega opt figures collect [--json]
```

writes, under `optimize/figures/`:

| Output | Contents |
| --- | --- |
| `snapshots/state-<sha12>.json` | The frozen run state every source pins by sha256. |
| `sources/history.json`, `history.svg` | One point per closed big loop: the best verified candidate, plotted as decode throughput. A gain within the noise band is drawn as no-gain. |
| `comparison-prefill.svg`, `comparison-decode.svg` | Final FlagMega best and measured external backends across prefill and decode scenarios. Each phase has its own source and timing breakdown. |
| `sources/comparison.json`, `comparison.svg` | Single-phase backend comparison, with per-scenario bars when supported by the job's timing breakdown. |
| `sources/operator-latency.json`, `operator-latency.svg` | Mean per-step device time per operator from the recorded profile when its artifact matches a verified measurement. |
| `sources/graph-trace.json`, `graph-trace.svg` | The device timeline of every program launch in one profiled step. |
| `sources/kernel-<id>.json`, `kernel-<id>.svg` | Each planned kernel's SOTA against its verified best, at its boundary. |
| `sources/kernel-swimlane-<id>.json`, `kernel-swimlane-<id>.svg` | The pinned device swimlane of each kernel that recorded one; see [kernel traces](kernel-trace-method.md). |
| `dashboard.md` | Phase, next action, end-to-end numbers, kernel rows, loops, jobs, figures. |

Every plotted value carries the id of the verified measurement it came from.
Unverified, provisional, disputed, or numerically failed results are not
plotted; their slot shows a reason instead. Collecting twice from the same
state reproduces the same bytes.

## Throughput, whatever the task metric

Decode rate charts plot **decode throughput in tokens/s**, even when the task
is scored on bandwidth utilization, latency, or a ratio. The phased comparison
charts plot each phase's throughput in tokens/s. Kernel figures keep their own
metrics. Gains and the run's phase logic use the task metric.

The plotted number is derived, not typed. A verified measurement records the
job's raw per-run times in `runs_ms` (backfilled from the job's `runs.json` when
an older state lacks them). Each row then carries a `derivation` block:

```json
{"kind": "throughput", "statistic": "median", "tokens_per_step": 1.0,
 "runs_ms": [35.058, 35.064, 35.051],
 "source_metric": "bandwidth_utilization", "source_unit": "%",
 "source_value": 91.0356}
```

`tokens_per_step` is the task workload's batch. At render time the value is
recomputed from `runs_ms` against the pinned snapshot; a row that disagrees with
its own times, or whose `runs_ms` differ from the measurement's, does not
render. A measurement without raw times is drawn as a reason, never as a value.

## Record prefill and decode scenarios

In the timing job directory, add a `scenarios` map to `runs.json` or another
timing JSON file. For a SOTA job, `all_stacks` can carry additional measured
backends and `selected_stack` can identify the entry already represented by
the top-level timings.

```json
{
  "runs_ms": [20, 25],
  "scenarios": {
    "pp128": {"runs_ms": [1, 1.1]},
    "tg128@d64": {"runs": [50, 40]}
  },
  "all_stacks": {
    "alternate": {
      "label": "Alternate backend",
      "software": "backend@revision",
      "scenarios": {
        "pp128": {"runs_ms": [1.2, 1.3]},
        "tg128@d64": {"runs": [45, 37]}
      }
    }
  }
}
```

Keep the normal top-level measurement fields in `runs.json`. Each scenario
has one positive finite value per recorded run. Use `runs_ms` for latency
in ms/token or `runs` for throughput in tokens/s. If both are present, the
collector uses `runs_ms`.

Use `phase: "prefill"` or `phase: "decode"` for custom names. The collector
also recognizes `pp128`, `P=128`, and names beginning with `prefill`, as well
as `tg128`, `tg128@d64`, `mtp=1`, and names beginning with `decode`.
Combined scenarios such as `pp512+tg128` are skipped.

A verified job must report both phases and a primary scenario whose per-run
timings match the measurement's `runs_ms` in order. The collector pins this
link as `primary_scenario_ms` in each `data/comparison-<phase>-scenarios.json`.
The renderer checks `primary_scenario` and `primary_runs_ms` even when the
primary scenario belongs to the other phase. It recomputes every bar from
its pinned framework and scenario runs. Extra backends cite the selected
SOTA measurement and retain their own per-scenario timings.

## Publish a bundle

```sh
flagmega opt figures publish [--output <dir>] [--clean] [--json]
```

collects first, copies the sources, pinned data, pinned snapshot, and SVGs into
`<dir>/sources/`, `<dir>/data/`, `<dir>/snapshots/`, and `<dir>/`, and by
default (`--clean`) removes stale snapshots, sources, data, and SVGs from
earlier runs in `<dir>/` so the bundle pins a single state snapshot. It refuses
to write the run state. `flagmega opt report --file <report.md>` automatically
refreshes `<dir>` when present (or when `<report.md>` embeds `figures/*.svg`)
and validates every embedded SVG link.


## Render one source

```sh
flagmega opt figures render --source optimize/figures/sources/history.json [--output out.svg]
```

The renderer validates before it draws: a source must bind a packaged template
by id (`"template_binding": {"source": "package", "template_id": ..., "sha256":
..., "renderer_sha256": ...}`), every provenance pin must match its file, and
every measured value needs a measurement id. A source that fails any check
writes no SVG and exits 40.

## Templates

| Template | Kind | Use |
| --- | --- | --- |
| `milestones` | series | compact milestone curve without an optimization table |
| `history` | series | progress per big loop/revision, with a wrapped `Main optimization` table (used by `history`) |
| `backends` | grouped bars | implementations side by side per scenario (used by the comparison and kernel figures) |
| `operators` | bars | per-operator device time from a full-model trace, longest first |
| `graph` | timeline | start/end of every kernel invocation in one full-model step |

Traces for `graph` and `operators` come from a captured invocation. The kernel
swimlane source is a `flagmega.kernel-trace/v1` document pinned by
`opt kernel trace`; `flagmega opt figures render` draws it with the same
renderer and refuses panels that differ from the pinned file.

## What a figure may not do

- Show a number that is not a recorded, verified measurement.
- Bridge a missing point with a line, or draw it as zero.
- Plot a standalone kernel timing as a model result.
- Label a synthetic example as measured; every template is marked `SYNTHETIC
  EXAMPLE` until real data replaces it.
