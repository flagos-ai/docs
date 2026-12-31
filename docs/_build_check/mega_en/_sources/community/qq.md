# QQ group

**Group number: 1085142103**

The QQ group is the fastest place to ask about FlagTree/FlagMega, share a trace, or report a
target-specific failure. It is a Chinese-speaking group; English questions are welcome.

> Search the group number in QQ and join. There is no public join link to keep the group
> free of spam.

## 中文

**QQ 群：1085142103**

这里讨论 FlagTree / FlagMega 的安装、编译、后端适配、性能优化和踩坑经验。提问前建议先看
[安装](../start/installation.md)、[故障排查](../troubleshooting.md) 和 [FAQ](../faq.md)；
如果问题能稳定复现，也欢迎同时开 GitHub Issue，方便后来人搜索。

提问时请尽量附上：

1. 完整命令，以及命令的完整输出（不要只贴最后一行）。
2. 如果命令支持，附 `--json` 的输出。
3. target、stage、artifact 的 status。
4. FlagTree 的 revision（`ci/flagtree-ref.txt`）以及构建方式。
5. GPU 型号、驱动、PyTorch 版本。
6. 这个问题能否在新编译的 artifact 上复现。

不要贴模型权重、私有数据或未公开的 checkpoint 链接。贴 trace 或日志前先删掉敏感路径。

## What the group is good for

| Topic | Example |
| --- | --- |
| Install | FlagTree build, backend selection, `libstdc++` issues |
| Import | A model family that does not dispatch, a config key mismatch |
| Compile | A target/stage failure, a placement or distribution question |
| Performance | A trace, a kernel gap, a benchmark method question |
| Docs | A command that no longer works, a missing page |

## What belongs in an issue instead

- A reproducible compiler bug with a minimal command.
- A numerical mismatch with the exact workload and profile.
- A documentation error with the file and line.
- A feature request with the use case and the target.

Issues are searchable and survive the chat scroll; use them for anything that should outlive
the conversation. Link the issue in the group when you want a quick look.

## Asking well

A good question gets a useful answer faster:

```text
Target: nvidia-sm120
Stage: propose-distribution
Command: flagmega compile --model ... --stop-after propose-distribution ...
Error: <full error, including the stage and node id>
FlagTree: ab48b423cc...
PyTorch: ...
What I tried: ...
```

A bad question is "it doesn't work". A good question is a reproduction.

## Conduct

- Search before asking; the answer may already be pinned.
- Keep threads on topic; use a new message for a new problem.
- Do not share weights or private checkpoints.
- Be specific about what you measured and how.

## Next

- [Troubleshooting](../troubleshooting.md) — the first pass before asking.
- [Contributing](https://github.com/flagos-ai/FlagMega/blob/main/CONTRIBUTING.md) — code, tests, and docs.
- [Agent guide](../agents/README.md) — if you are driving FlagMega with an agent.
