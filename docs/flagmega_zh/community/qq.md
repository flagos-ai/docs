# QQ 群

**群号：1085142103**

QQ 群是询问 FlagTree/FlagMega、分享 trace 或报告某个 target 特定失败的最快渠道。这是一个
中文群；也欢迎英文提问。

> 在 QQ 里搜索群号并加入。为了让群里不被垃圾信息打扰，没有公开的加入
> 链接。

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

## 这个群适合什么

| 主题 | 例子 |
| --- | --- |
| 安装 | FlagTree 构建、后端选择、`libstdc++` 问题 |
| 导入 | 无法分派的模型家族、config key 不匹配 |
| 编译 | target/stage 失败、placement 或分布问题 |
| 性能 | trace、kernel 缺口、benchmark 方法问题 |
| 文档 | 已失效的命令、缺失的页面 |

## 哪些该开 issue

- 带最小命令的可复现编译器 bug。
- 带确切负载与 profile 的数值不一致。
- 带文件与行号的文档错误。
- 带用例与 target 的功能请求。

Issue 可搜索，并且能熬过聊天滚动；任何应该比对话活得更久的东西都用它。想让人快速看一眼
时，把 issue 链接贴到群里。

## 提好问题

好问题能更快得到有用的回答：

```text
Target: nvidia-sm120
Stage: propose-distribution
Command: flagmega compile --model ... --stop-after propose-distribution ...
Error: <full error, including the stage and node id>
FlagTree: ab48b423cc...
PyTorch: ...
What I tried: ...
```

坏问题是「它不工作」。好问题是一个复现。

## 行为准则

- 提问前先搜索；答案可能已被置顶。
- 保持话题集中；新问题用新消息。
- 不要分享权重或私有 checkpoint。
- 说清你测了什么、怎么测的。

## 下一步

- [故障排查](../troubleshooting.md) —— 提问前的第一遍排查。
- [贡献](https://github.com/flagos-ai/FlagMega/blob/main/CONTRIBUTING.md) —— 代码、测试与文档。
- [Agent 指南](../agents/README.md) —— 如果你在用 agent 驱动 FlagMega。
