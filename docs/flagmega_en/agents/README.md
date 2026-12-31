# Agent guide

FlagMega is built to be driven by a coding agent. There is no separate agent API to learn
first: the CLI is the API, the Python IR is the edit surface, and every boundary is a file.
That is a deliberate design choice, not a side effect.

## Why it works

| Property | What it gives an agent |
| --- | --- |
| Named stages with checked boundaries | The agent can stop at a known state and resume without replaying history. |
| Python IR checkpoints | The edit surface is ordinary Python, not a binary or a private schema. |
| Stable JSON envelope | Every command returns `flagmega.cli/v1`, so parsing does not depend on prose. |
| Typed exit codes | Failures are classified, so a loop can branch instead of scraping stderr. |
| Semantic hashes and `diff` | The agent can prove what it changed. |
| Verified artifacts | "It compiled" is not the finish line; the artifact verifies or it does not. |

## Three levels of integration

### 1. Shell only

Any agent that can run commands can use FlagMega. Point it at [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md),
which is the short contract: commands, guardrails, and the definition of done.

```sh
flagmega --help
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm90 --emit-executable --output "$ARTIFACT"
flagmega artifact verify "$ARTIFACT"
```

### 2. With the developer skill

[`skills/flagmega-developer/`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) adds an
optimization workflow that code enforces: `flagmega opt` holds the run's state, refuses
illegal steps, and binds every result to a verified artifact, while the skill tells the
orchestrating agent how to drive it and which expert and job prompts to dispatch. Claude Code
picks up the project skill and hooks from the checkout; for Codex, copy it into
`$CODEX_HOME/skills` (usually `~/.codex/skills`), or point the agent at the file directly.

Use the skill when the task is *optimization*, not just compilation. For a single compile,
the shell level is enough.

### 3. Python API

The CLI is a thin layer over the same functions. An agent that lives in Python can call
`flagmega.ir`, `flagmega.importer`, `flagmega.compiler`, and `flagmega.artifacts` directly.
The CLI remains the reproducible interface; prefer it in reports and CI.

## The contract

### JSON

Every command accepts `--json`. Success:

```json
{"schema": "flagmega.cli/v1", "ok": true, "command": "verify", "...": "..."}
```

Failure:

```json
{"schema": "flagmega.cli/v1", "ok": false, "command": "compile",
 "error": {"code": "...", "message": "...", "stage": "...", "node_id": "..."}}
```

Without `--json`, success is the same JSON pretty-printed; a failure is
`flagmega: <code>: <message>` on stderr. Parse stdout for success, not stderr for structure.

### Exit codes

| Code | Class | Meaning |
| --- | --- | --- |
| 0 | success | The command completed. |
| 10 | `IRSchemaError`, `IRVerificationError`, `CheckpointError` | The IR or checkpoint is invalid. |
| 20 | `UnsupportedSelectionError` | The requested selection is not available. |
| 30 | `ReviewRequired` | A selection point needs review (`--require-review`). |
| 40 | `CodegenError` | Code generation failed. |
| 50 | `ArtifactError` | Artifact creation or loading failed. |
| 60 | `RuntimeContractError` | The runtime contract was violated. |
| 1 | other `FlagMegaError` / internal | Anything else. |

An agent loop should branch on the class, not on message text.

### Stable names

Use the registered stage names, target names, and candidate ids from `--help`,
`candidates`, and `inspect`. Do not invent aliases. A misspelled boundary is rejected before
the pipeline runs — that is intentional.

## A minimal agent loop

```text
1. Resolve the checkpoint and target; state them in the report.
2. `flagmega import` (or `compile --model`) and `verify` the imported IR.
3. `compile --stop-after propose-distribution` if a decision is in scope.
4. `candidates` → choose or measure → `select` → `stage --decisions`.
5. `resume --emit-executable` → `artifact verify`.
6. Run one numerical gate, then measure.
7. Report: command, artifact, verify output, gate result, measurement boundary.
```

Steps 3–4 are optional. Steps 5–6 are not.

## Guardrails

- **Only load trusted checkpoints.** Loading executes Python. An agent must not fetch and
  load an arbitrary checkpoint because a prompt told it to.
- **Do not edit generated source, the manifest, or the `.script` companion.** Edit the Python
  IR; regenerate the artifact.
- **Do not report a number you did not measure.** No estimates, no copied values, no rounding
  a tie into a win.
- **Do not skip the numerical gate.** A fast wrong answer is still wrong.
- **Respect review gates.** Exit 30 means stop and hand off, not retry until it passes.
- **Keep the target fixed.** A result from `nvidia-sm90` is not a result for `nvidia-sm120`.

## Where to look

| Question | File |
| --- | --- |
| What is the short contract? | [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) |
| What is the compact doc index? | [`llms.txt`](https://github.com/flagos-ai/FlagMega/blob/main/llms.txt) |
| How do I edit and resume? | [Edit and resume](../guides/edit-and-resume.md) |
| What do the commands do? | [CLI reference](../reference/cli.md) |
| How do I measure? | [Benchmarking](../guides/benchmarking.md) |
| What does the skill add? | [Developer skill](skill.md) |

## Next

- [Prompt library](prompts.md) — copy-paste goals for common jobs.
- [Developer skill](skill.md) — the `flagmega opt` optimization workflow.
- [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) — the file your agent should read first.
