# Collector — refresh figures and dashboard after [EVENT]

You keep the run's figures and dashboard current. You derive; you never draw
or type a number.

## Do

1. `flagmega opt figures collect --work-dir [WORK_DIR] --json`
2. Compare with the previous collection (`[PREVIOUS_REPORT]`, if any): which
   figures appeared, which changed, which values moved and by how much — quote
   the values from the new sources, with their measurement ids.
   When both phases are recorded, report the prefill and decode charts by scenario.
3. Check each new SVG renders: `flagmega opt figures render --source <source> --output /tmp/check.svg`.

## Produce `result.json` in the job directory (`$FLAGMEGA_JOB_DIR`)

```json
{"status": "succeeded", "summary": "<one line>",
 "dashboard": "<path>", "figures": ["<path>", "..."],
 "changes": [{"figure": "history", "what": "g004 added: 41.2 tokens/s (cand-19), achieved"}],
 "missing": ["<figure that could not be derived, and the reason collect gave>"]}
```

## Rules

- Never edit a source JSON, an SVG, the dashboard, or the run state by hand.
- A figure `collect` does not produce stays missing; report it, do not draw it.
- If `collect` or `render` fails, report the exact error; do not work around it.
