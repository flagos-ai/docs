# 参考资料

上游仓库维护的实测报告与调研记录。下表给出源文件链接，正文不复制到本站。

| 文档 | 内容 |
| --- | --- |
| [SpacemiT K3 基准测试与复现](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-benchmarks.md) | 云端与历史 K3 的吞吐、精度、单槽位服务、算子与模型覆盖记录，以及复现这些测量所用的命令。 |
| [实体 K3 上的 Qwen4-35B-A3B](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-qwen4-results.md) | Qwen4 各优化阶段的验证、验收、KLD 隔离探测与算子剖析。 |
| [SpacemiT K3 FlagGems AOT 调研](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-flaggems-aot-investigation.md) | 评估 AOT 编译的 FlagGems Triton 内核能否补充或替代原生 RVV/IME2 内核，以及本版不采用 AOT 的决定。 |
| [Iluvatar BI-V150 长上下文服务与验收](https://github.com/flagos-ai/ggml-fl/blob/main/docs/iluvatar-biv150-benchmarks.md) | BI-V150 服务实测、CoreX `ivcore11` AOT 工程规则与历史 96/96 模型验收检查。 |
| [K3 测试结果（CSV）](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-test-results.csv) | K3 各表格背后的逐次原始测试结果。 |

这些测量的摘要见[性能](../user_guide/performance.md)。
