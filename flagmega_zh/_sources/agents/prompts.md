# 提示词库

这些提示词是写给拥有 shell 访问权限的编码 agent 的。它们假设 agent 位于一个
FlagMega checkout 中、已经读过 [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md)，
并且能够运行 `flagmega` CLI。

每条提示词都写明了目标、它需要的上下文、硬性约束，以及什么算完成。
把 `<...>` 换成真实值。不要删掉那些约束；它们决定了你拿到的是一个结果，
还是一个听起来很合理的故事。

## 1. 编译并校验一个模型

```text
Goal: compile <checkpoint> for <target> and produce a verified executable artifact.

Context:
- This is a FlagMega checkout. Read AGENTS.md first.
- The checkpoint is a <safetensors directory | GGUF file> for <model family>.
- The target is <target>; the GPU is <device>.

Steps:
1. Inspect the checkpoint config and state the importer you expect.
2. Import the full model in decode-1 mode and verify the checkpoint.
3. Compile with --target <target> --emit-executable.
4. Run `flagmega artifact verify`.
5. Run one decode step and check that logits are finite.

Constraints:
- Use the flagmega CLI for every compiler action; add --json when parsing.
- Do not edit generated source or the manifest.
- Do not claim success without the verify output.

Deliverable: artifact path, verify output, the exact run command, and the observed
next token. Report any deviation from the expected importer or target.
```

## 2. 用实测覆盖一个决策

```text
Goal: decide whether a proposed distribution/kernel candidate should be overridden for
<target>, and prove the decision with a measurement.

Steps:
1. Compile to --stop-after propose-distribution.
2. Run `flagmega candidates` and list the point ids and candidate ids.
3. For each realistic candidate, build an artifact and measure decode with the method in
   docs/guides/benchmarking.md.
4. Write the chosen plan with `flagmega select --rationale "<measured reason>"`.
5. Commit it with `flagmega stage <consuming-stage> --decisions`, resume, verify.
6. Report every measured candidate, including the ones that lost.

Constraints:
- Same checkpoint, prompt, sampling, context, clocks, and metric for every candidate.
- Gate on token identity before timing.
- Do not report a candidate you did not measure.
- If the difference is within noise, recommend the default and say it is a tie.

Deliverable: a table of candidate, measurement, and decision; the selection plan path;
the verified artifact.
```

## 3. 调试数值不一致

```text
Goal: explain why <artifact A> and <reference B> disagree on <prompt/workload>.

Steps:
1. Reproduce the mismatch with the smallest token count that shows it.
2. Confirm the numerical profile and mode of A; confirm B's revision and settings.
3. Diff the IR against a known-good checkpoint if one exists.
4. Run with --dump-flags pass-ir,evaluator and --work-dir; identify the first stage where
   the intermediate deviates from the reference contract.
5. Check rounding boundaries (RoPE, norms, reductions, fused casts) before suspecting
   the kernel.
6. Propose the smallest fix and add a regression test.

Constraints:
- Do not change the numerical profile to make the mismatch disappear.
- Distinguish token mismatch from bitwise mismatch; state which one you observed.
- Do not claim cross-framework bitwise equality.

Deliverable: the first diverging stage, the evidence, the suspected boundary, and a
minimal reproduction command.
```

## 4. 新增一个目标

```text
Goal: add a FlagMega target for <chip> with the same contracts as an existing target.

Steps:
1. Read docs/vendors/index.md and docs/design/03-targets-and-codegen.md.
2. Model the target on <closest existing target>; implement the machine/capability and
   the policies the target owns.
3. Register it and add the codegen platform/architecture.
4. Add tests under tests/targets/: registration, a CPU-constructible compile, target
   verification, and one negative case.
5. Run the CPU suite and the applicable GPU suite; report the exact commands.

Constraints:
- Do not copy a target name or claim support you did not test.
- Do not weaken a verification to make a test pass.
- Keep the target's policy version explicit.

Deliverable: the target name, the files changed, the test results, and the hardware
actually exercised.
```

## 5. 产出一份基准报告

```text
Goal: produce a defensible decode benchmark for <model> on <hardware>.

Steps:
1. State the measurement boundary before running.
2. Verify both artifacts; establish the numerical gate.
3. Warm up, then run at least two measured runs per condition.
4. Match the baseline on checkpoint, prompt, sampling, context, clocks, and metric.
5. Report all runs, ties, and regressions; include acceptance rate and tokens/step for
   speculative decoding.
6. Attach the raw run records and the figure sources.

Constraints:
- No estimated, copied, or rounded numbers.
- A tie is reported as a tie.
- A result from a different build or lineage is labeled and kept out of the headline.

Deliverable: a table with method, per-run values, and a short limitations section.
```

## 6. 评审一处文档改动

```text
Goal: review this documentation change for correctness and navigability.

Check:
1. Every command is valid for the pinned revision; flags and paths exist.
2. Every relative link resolves; anchors match headings.
3. The page states prerequisites, outcome, and a next step.
4. Claims are supported by a command, a test, or a measured result.
5. No page duplicates another page's job; the index routes correctly.
6. The Chinese and English landing pages agree on facts.

Deliverable: a list of concrete defects with file:line, and a yes/no on merge.
```

## 与 skill 一起使用

对于优化类任务，在前面加上：

```text
Use the flagmega-developer skill. Start with `flagmega opt init` and ask me for every ASK
field before freezing the contract. Then follow `flagmega opt brief` every turn: dispatch
long work with `flagmega opt dispatch`, wait with `flagmega opt wait --any`, and never poll.
```

这套流程带来了什么，见[开发者 skill](skill.md)。
