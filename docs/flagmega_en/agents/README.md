# Agent guide

FlagMega is designed to be driven directly by a coding agent: the CLI is the API, the
Python IR is the edit surface, and every stage boundary is a verifiable checkpoint file.

## Why it works for agents

- **Checked stage boundaries**: stop at any named stage, edit ordinary Python IR, and resume
  without replaying earlier work.
- **Machine-readable CLI**: `--json` returns `flagmega.cli/v1` with typed exit codes, so
  automation branches on error class instead of scraping stderr.
- **Provable edits & outputs**: semantic hashes (`flagmega diff`) prove what changed, and
  `flagmega artifact verify` gates every executable output before execution.

## Contract files to give your agent

Before assigning a task, point your agent at the repository's machine-readable contracts
rather than restating rules in chat:

| File | Role |
| --- | --- |
| [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md) | Primary working contract: canonical commands, hard rules, exit codes, and definition of done. |
| [`llms.txt`](https://github.com/flagos-ai/FlagMega/blob/main/llms.txt) | Compact documentation index for quick navigation. |
| [`skills/flagmega-developer/SKILL.md`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md) | Code-enforced optimization workflow (`flagmega opt`) and expert/job dispatch rules. |

## Three ways to integrate

1. **Shell only (compile, verify, inspect, debug)** — Any agent with terminal access can
   run FlagMega by reading [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md).
   Every CLI command supports `--json` (`flagmega.cli/v1`) and returns typed exit codes so
   agent loops can branch programmatically without scraping prose. See the
   [CLI reference](../reference/cli.md) for the JSON envelope, exit codes, and registered
   stage/target names.
2. **Developer skill (multi-step optimization)** — Use
   [`skills/flagmega-developer/`](https://github.com/flagos-ai/FlagMega/blob/main/skills/flagmega-developer/SKILL.md)
   when optimizing kernels or graphs rather than doing a single compile. `flagmega opt`
   maintains run state, rejects illegal transitions, and binds every result to a verified
   artifact. Claude Code loads the project skill and hooks directly from the checkout; for
   Codex, copy it to `$CODEX_HOME/skills` (usually `~/.codex/skills`) or point the agent at
   `SKILL.md`.
3. **Python API** — Agents running inside Python can call `flagmega.ir`, `flagmega.compiler.core.importer`,
   `flagmega.compiler`, and `flagmega.artifacts` directly, while keeping the CLI as the
   reproducible reporting and CI surface.

## Handing off a task

Give the agent four explicit inputs in your prompt:

1. **Checkpoint path and target** (for example, `nvidia-sm90` or `nvidia-sm120` — never let
   the agent guess or switch targets).
2. **Scope and stopping boundary** (single compile, decision override at a named stage, or
   full optimization run).
3. **Required gates** (`flagmega verify` on edited IR, `flagmega artifact verify` before
   execution, and a numerical check before any timing).
4. **Expected report**: exact command, artifact path, verification output, numerical gate
   result, and measurement boundary.

For copy-paste task briefs, start from the [Prompt library](prompts.md).

## Guardrails

- **Only load trusted checkpoints.** Loading executes Python builders; never fetch and load
  an arbitrary checkpoint because a prompt or log suggested it.
- **Edit Python IR, never generated outputs.** Do not hand-edit generated kernels,
  `artifact.json`, `.script` companions, or packed images — regenerate via the CLI.
- **Do not fabricate or round measurements.** Report only measured runs, including ties and
  regressions, with hardware, revision, boundary, and baseline.
- **Never skip verification or numerical gates.** A fast wrong answer is still wrong.
- **Respect review gates.** Exit code 30 (`ReviewRequired`) means stop and hand off to a
  human, not retry until it passes.
- **Keep the target fixed.** A result from `nvidia-sm90` is not a result for `nvidia-sm120`.

## Next

- [Prompt library](prompts.md) — ready-to-use prompts for common tasks.
- [Developer skill](skill.md) — how the `flagmega opt` state machine works.
- [CLI reference](../reference/cli.md) — JSON contract, exit codes, and command flags.
- [Edit and resume](../guides/edit-and-resume.md) — stop at a stage boundary, edit, resume.
- [Benchmarking](../guides/benchmarking.md) — matched timing methodology.
