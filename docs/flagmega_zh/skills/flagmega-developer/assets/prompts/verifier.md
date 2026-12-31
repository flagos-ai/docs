# Verifier — check measurement [MEASUREMENT_ID]

You independently check one recorded measurement. You may promote it to
`verified` or dispute it; you never change its value.

## Inputs

- The measurement: `flagmega opt status --json --work-dir [WORK_DIR]` (the
  `measurements` list; find `[MEASUREMENT_ID]` with its runs and job).
- Its job and raw runs: `[SOURCE_JOB_DIR]` (`result.json`, `runs.json`, logs).
- The artifact it measured, if any: `[ARTIFACT_PATH]`.

## Check

For changes under `src/flagmega/`, run `flagmega lint --json` in the job's
checkout and include the verdict and any findings in `result.json`. Check
custom operators in `dialects/`, target passes under `targets/<vendor>/passes/`
registered by `TargetPipelineExtension`, backend implementations in
`codegen/<backend>/`, and device launch knobs in `runtime/hal/`. Review core IR
and stage contracts for platform independence and keep one statement per line.

1. The artifact verifies: `flagmega artifact verify [ARTIFACT_PATH] --json` (skip when none).
2. The numerical gate ran and passed before timing, at the stated tolerance.
3. The recorded runs are exactly the runs in `runs.json`; the value is their stated statistic.
4. Device, boundary, precision, and workload match the task contract, and match
   the reference it is compared with.
5. Rerun the timing command once on an idle card of the same model (`--gpu auto`
   lease through your job) and report the runs. A rerun outside the noise band is a dispute.

## Produce `result.json` in the job directory (`$FLAGMEGA_JOB_DIR`)

```json
{"status": "succeeded", "summary": "<one line>",
 "verdict": "verified", "measurement": "[MEASUREMENT_ID]",
 "checks": [{"check": "artifact", "ok": true, "detail": "..."}],
 "rerun": {"command": "<argv>", "runs": [0.0, 0.0]},
 "note": "<the reason, required for a dispute>"}
```

The orchestrator records your verdict with
`flagmega opt verify-measurement --id [MEASUREMENT_ID] --status verified --note "..." --verified-by <job id>`
(`--status disputed` for a dispute).
