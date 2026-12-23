# 性能

> **FlagOS 2.3 的真机测试仅覆盖云端 SpacemiT K3。** 本版保留面向 BI-V150 的 Iluvatar CoreX 插件，仍在开发中（WIP）。本轮仅用主机模拟驱动验证 CoreX 集成，未在 BI-V150 真机上测试；BI-V150 数据来自历史实测。

## FlagOS 2.3 云端 SpacemiT K3

云端 K3 实测（2026-12-22）搭配 SPERT 0.7.2 和 `llama.cpp b13186`，快速套件通过 59/59 项检查。四个模型的选定检查另计，共通过 60/60 项。两种 4B 量化均检查了缓存和四槽位功能，未测并发性能。最初的模型验收对两种 35B 量化均跳过缓存和服务检查。下列单槽位服务实测另计。

**相对同板原版 CPU 的吞吐提升。** `llama-bench` 使用 8 个线程，开启 Flash Attention，初始上下文为空，每项重复 3 次，微批量为 128。PP128 处理 128 个提示 token，TG32 单独测量生成 32 个 token 的速度。两端在 4B 上都使用 `-lm none`，在 35B 上都使用按需映射加载。

| GGUF 模型 | PP128 相对 CPU | TG32 相对 CPU |
| --- | ---: | ---: |
| `Qwen3-4B-Q4_0` | +1,133.83% | +119.62% |
| `Qwen3-4B-Q4_K_M` | +1,174.34% | +114.65% |
| `Qwen3.6-35B-A3B-UD-Q4_K_M` | +674.46% | +119.13% |
| `Qwen_Qwen3.6-35B-A3B-Q4_0` | +599.50% | +143.02% |

**4B 在不同起始深度下相对 CPU 的吞吐提升。** 单独运行 `spacemit_check.py --depth`，两种量化各通过 6/6 项检查。微批量为 512，每端每项仅测 1 次。深度 d 以 token 计。深度增加时两端生成均变慢，CPU 降幅更大。

| 4B 量化 | TG32 d0 | TG32 d1024 | TG32 d4096 | PP512 d4096 |
| --- | ---: | ---: | ---: | ---: |
| Q4_0 | +113.78% | +123.48% | +438.45% | +693.87% |
| Q4_K_M | +115.89% | +116.63% | +411.46% | +749.61% |

**4B `Q4_K_M` 精度。** 四分块验收中，强制开启和自动选择 Flash Attention 各触发一次 PPL 告警（相对 CPU 均为 +2.82%）。批量平均 KLD 为 0.040083。两项均在 +5% 和 0.05 的限值内。快速模式跳过单 token KLD。

**单槽位 HTTP 服务 · 绝对值。** 两种 4B 量化均完成全量提示网格。表中为 3 次测量的中位数。输入 512 个新 token 时，按服务端提示耗时折算吞吐，客户端记录首条数据延迟（TTFT）。解码时在各缓存深度上新增 4 个 token，生成 128 个 token。

| 4B 量化 | 服务端 PP512（token/s） | 客户端 TTFT（ms） | 客户端解码 d0 / d1024 / d4096（token/s） |
| --- | ---: | ---: | ---: |
| Q4_0 | 281.64 | 1819.43 | 11.68 / 10.01 / 7.91 |
| Q4_K_M | 242.78 | 2110.51 | 10.03 / 8.77 / 7.12 |

缓存 4096 个 token、新增 110 个 token 时，Q4_0 和 Q4_K_M 的首条数据延迟中位数分别为 1304.34 和 1422.77 ms，均超过工具的 1 秒参考目标。每种 35B 量化仅测 2 次短请求（d0，新增 4 个 token，生成 32 个），未做提示长度扫描，也未测并发吞吐。

![SpacemiT K3 相对原版 llama.cpp CPU 模式（-t 8）的吞吐提升百分比](../assets/spacemit-k3-perf-cn-light.svg)

## Iluvatar BI-V150 服务

主机模拟只验证集成。以下数据在 Iluvatar BI-V150 真机（`ivcore11`，CoreX 4.5.0，`llama.cpp` `b13186`，`flag_gems==5.3.5`，零 `libcublas`，`-ngl 999 -fa on -ub 1024 --cache-ram 0 --no-cache-prompt --override-kv qwen3.context_length=int:40960`，`g = 1024`，`24/24` 冷启动全部通过，`37/37` 层全卸载，`graph splits = [2]`）上实测。

| 模型 | 并发 `c` | `TTFT p50 (p=1k / 4k / 32k)` | `TPOT p50 (p=1k / 4k / 32k)` | `单请求速率 (p=1k / 32k)` | `总输出吞吐 (p=1k / 32k)` | 峰值显存 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `Qwen3-4B-Q4_0-pure` | `1` | `323.0 / 845.6 / 13,947.2 ms` | `12.78 / 14.49 / 31.58 ms` | **78.23 / 31.67 t/s** | **76.34 / 22.13 t/s** | `7,474 MiB` |
| `Qwen3-4B-Q4_0-pure` | `2` | `512.7 / 1,614.2 / 13,316.8 ms` | `19.42 / 22.85 / 55.29 ms` | **51.49 / 14.64 t/s** | **100.43 / 24.44 t/s** | `12,262 MiB` |
| `Qwen3-4B-f16` | `1` | `180.8 / 885.1 / 12,176.2 ms` | `20.77 / 22.48 / 39.63 ms` | **48.14 / 25.24 t/s** | **47.77 / 19.42 t/s** | `12,972 MiB` |
| `Qwen3-4B-f16` | `2` | `701.3 / 1,046.5 / 12,479.5 ms` | `24.87 / 28.39 / 60.78 ms` | **40.20 / 13.77 t/s** | **78.30 / 23.41 t/s** | `17,760 MiB` |

此前在 BI-V150 真机上对七种模型配置做了三轮模型验收，共通过 96/96 项检查。上表的冷启动服务测试单独统计。

![Iluvatar BI-V150 端到端 llama-server Prefill 与 Decode 吞吐](../assets/iluvatar-biv150-perf-cn-light.svg)

## 上游报告

- [云端 K3 实测、历史对比及复现命令](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-k3-benchmarks.md)
- [实体 K3 的 Qwen4 研究](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/spacemit-qwen4-results.md)
- [BI-V150 历史服务及模型验收结果](https://github.com/flagos-ai/ggml-flagos/blob/main/docs/iluvatar-mentor-w4a16-exp-20261215.md)
