# 提示词库

以下提示词面向具备 Shell 执行权限的 coding agent。它们假定 agent 位于 FlagMega 源码仓库中、
已经阅读过 [`AGENTS.md`](https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md)，并且
能够运行 `flagmega` CLI。

每条提示词都明确写出了目标、所需上下文、硬性约束以及“完成标准”。使用时请将 `<...>` 替换为
实际值。不要删掉约束条件——它们是区分“可靠结果”与“听起来像回事的故事”的关键。

## 1. 编译并验证模型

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

## 2. 用实测数据覆盖编译决策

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

## 3. 排查数值不一致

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

## 4. 新增目标后端

```text
Goal: add a FlagMega target for <chip> with the same contracts as an existing target.

Steps:
1. Read docs/vendors/index.md and docs/design/03-targets-and-codegen.md.
2. Model the target on <closest existing target>; implement the machine/capability and
   the policies the target owns.
3. Register it and add the codegen platform/architecture.
4. Add tests under src/flagmega/compiler/core/targets/tests/: registration, a CPU-constructible compile, target
   verification, and one negative case.
5. Run the CPU suite and the applicable GPU suite; report the exact commands.

Constraints:
- Do not copy a target name or claim support you did not test.
- Do not weaken a verification to make a test pass.
- Keep the target's policy version explicit.

Deliverable: the target name, the files changed, the test results, and the hardware
actually exercised.
```

## 5. 生成基准测试报告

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

## 6. 评审文档变更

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

## 与开发者 Skill 配合使用

对于性能优化类任务，可以在上述目标前加上这段引导词：

```text
Use the flagmega-developer skill. Start with `flagmega opt init` and ask me for every ASK
field before freezing the contract. Then follow `flagmega opt brief` every turn: dispatch
long work with `flagmega opt dispatch`, wait with `flagmega opt wait --any`, and never poll.
```

关于该工作流提供的额外能力，见[开发者 Skill](skill.md)。
