# QQ 群

**QQ 群号：1085142103**

QQ 群是讨论 FlagTree / FlagMega、分享 trace 以及反馈特定硬件后端问题的最快渠道。群内以中文
交流为主，同时也欢迎英文提问。

> 请在 QQ 中直接搜索群号加入。为防止垃圾广告，不提供公开加群链接。

## 提问前准备

这里讨论 FlagTree / FlagMega 的安装、编译、后端适配、性能优化和踩坑经验。提问前建议先看
[安装](../start/installation.md)、[故障排查](../troubleshooting.md) 和
[常见问题（FAQ）](../faq.md)；如果问题能稳定复现，也欢迎同时开 GitHub Issue，方便
后来人搜索。

提问时请尽量附上：

1. 完整命令，以及命令的完整输出（不要只贴最后一行）。
2. 如果命令支持，附 `--json` 的输出。
3. target、stage、artifact 的 status。
4. FlagTree 的 revision（`ci/flagtree-ref.txt`）以及构建方式。
5. GPU 型号、驱动、PyTorch 版本。
6. 这个问题能否在新编译的 artifact 上复现。

不要贴模型权重、私有数据或未公开的 checkpoint 链接。贴 trace 或日志前先删掉敏感路径。

## QQ 群适合讨论什么

| 主题 | 示例 |
| --- | --- |
| 安装 | FlagTree 构建、后端选择、`libstdc++` 兼容问题 |
| 导入 | 模型家族无法分派、配置键不匹配 |
| 编译 | target/stage 失败、placement 或分布方案疑问 |
| 性能 | trace 分析、kernel 性能差距、基准测试方法讨论 |
| 文档 | 命令失效、页面缺失 |

## 什么内容更适合提 Issue

- 带最小复现命令的可稳定复现编译器 bug。
- 附带确切工作负载与 numerical profile 的数值不一致问题。
- 标明文件与行号的文档错误。
- 带明确使用场景与目标硬件的功能需求。

GitHub Issue 支持检索，且不会被聊天记录刷走；任何需要长期沉淀的问题都建议提 Issue。如果
希望群里快速看一眼，可以把 Issue 链接发到群里。

## 如何高效提问

问题信息越完整，得到有效回复就越快：

```text
Target: nvidia-sm120
Stage: propose-distribution
Command: flagmega compile --model ... --stop-after propose-distribution ...
Error: <full error, including the stage and node id>
FlagTree: ab48b423cc...
PyTorch: ...
What I tried: ...
```

“跑不起来”不是好问题；“可复现的现场”才是好问题。

## 群规与交流规范

- 提问前先搜群消息，答案可能已经置顶或讨论过。
- 保持讨论聚焦；新问题另起消息说明。
- 禁止分享模型权重或私有 checkpoint。
- 讨论性能时请明确说明测了什么以及怎么测的。

## 下一步

- [故障排查](../troubleshooting.md) —— 提问前的第一轮自查清单。
- [贡献指南](https://github.com/flagos-ai/FlagMega/blob/main/CONTRIBUTING.md) —— 代码、测试与文档规范。
- [Agent 接入指南](../agents/README.md) —— 如果你正在用 agent 驱动 FlagMega。
