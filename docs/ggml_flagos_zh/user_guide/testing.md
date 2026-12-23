# 测试

`ggml-flagos` 的真机测试面向云端 SpacemiT K3，使用 SPERT 0.7.2 和原版 `llama.cpp b13186`。Iluvatar CoreX 仍在开发中（WIP），本轮仅做主机模拟。完整的用例选择、命令与判据见上游 [测试指南](https://github.com/flagos-ai/ggml-flagos/blob/main/TESTING.md)。

## 验收脚本

两个 provider 的真机验收脚本使用 Python 标准库，覆盖单元测试、`test-backend-ops`、相对 CPU 的困惑度与 KLD 对比、多槽位 `llama-server` 响应检查及 `llama-bench` 吞吐。K3 脚本检查所加载插件的路径，Iluvatar 脚本另检查动态库依赖。导出符号需单独检查。

```bash
# K3 通用示例。脚本默认测 TG128，测试指南用 --bench-gen 32 测 TG32。
python3 ggml-flagos/providers/spacemit/tools/spacemit_check.py \
  --build-dir build-spacemit --model /path/to/model.gguf --ppl-text /path/to/ppl.txt

python3 ggml-flagos/providers/spacemit/tools/spacemit_ttft.py \
  --build-dir build-spacemit --model /path/to/model.gguf --cases grid,decode --repeats 3

# Iluvatar BI-V150 验收套件（支持 --model / --model-q4 / --model-q8 / --model-moe / --model-qwen35）
python3 ggml-flagos/providers/iluvatar/tools/iluvatar_check.py \
  --build-dir build-iluvatar --kernel-dir "$HOME/flagos-iluvatar-kernels" \
  --model /path/to/model.gguf --ppl-text /path/to/wikitext-2.raw
```

在云端 K3 上独立测试时，按上游测试指南选择用例、执行命令并核对判据；实际结果请填入[结果记录表](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-test-results.csv)。如需对照维护者的测量数据，参阅 [K3 基准测试与复现](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-benchmarks.md)。

## 验收标准

使用同一份 GGUF 和语料对比 K3 与 CPU。要求 `ACCEPTANCE` 全部通过且退出码为 0。在 `model-enabled.err` 中核对默认放置，模型各层和 KV 均应在 K3，每个 token 只有一个图分片。禁用算子时会主动拆分计算图。

| 检查 | 判据 |
| --- | --- |
| 困惑度（PPL） | `-fa on` 和 `-fa auto` 分别对比 CPU 最终 PPL。升幅超过 2% 且不超过 5% 时告警，超过 5% 失败。下降不判失败 |
| 自洽性与回退 | 自动与强制开启的 PPL 相对偏差绝对值 ≤ 2%。禁用 `FLASH_ATTN_EXT` 后确认图分片增加，前两个分块的 PPL 相对偏差绝对值 ≤ 2% |
| 平均 KL 散度（KLD） | ≤ 0.05 通过，0.01 为参考目标。记录超出目标的结果 |

`--fast-ppl` 请求四个 512 token 分块，跳过单 token KLD。完整模式请求八个分块。语料过短时工具可能自动减少分块数，此时将该项标为 `BLOCKED`，补足语料后再测。单独禁用算子的对照按设计只测两个分块。

## CI 覆盖

自动化检查分三层。主机 CI 在推送到 `main`、提交 PR 或手动触发时，于 Ubuntu 与 macOS 上模拟双后端，检查核心、插件 ABI、注册表、目标、动态加载及两个设备的 ADD 用例；K3 模拟设备的全套检查仅在 Linux 运行。主机 CI 通过后，K3 快速 CI 在 K3 真机上执行核心检查、设备枚举与 `--quick` 套件，无需模型。K3 深度验收在推送到 `main` 或手动触发时运行 Qwen3 0.6B / 4B `Q4_0`（默认 TG128），推送时使用 `--fast-ppl`，手动触发可选模型并跑完整模式，有正式基线时另测回归。两个主机平台均运行 SpacemiT 执行器的主机与模拟 SPERT 检查。完整任务表见上游 [测试指南](https://github.com/flagos-ai/ggml-flagos/blob/main/TESTING.md) 的 CI 覆盖一节，实测结果按[结果记录表](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-test-results.csv)逐行登记。
