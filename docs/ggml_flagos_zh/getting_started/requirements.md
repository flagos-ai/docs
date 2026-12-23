# 环境要求

`ggml-flagos` 基于未修改的上游 `llama.cpp`（固定在发布标签 `b13186`）树外构建：核心 `libggml-flagos.so` 不链接任何厂商 SDK，各硬件运行时、驱动与 AOT 算子包都隔离在纯 C11 `dlopen` 插件之后。因此通用工具链要求很低，厂商相关的部分只在对应 provider 上生效。

> **FlagOS 2.3 的真机测试仅覆盖云端 SpacemiT K3。** 本版保留面向 BI-V150 的 Iluvatar CoreX 插件，仍在开发中（WIP）。本轮仅用主机模拟驱动验证 CoreX 集成，未在 BI-V150 真机上测试。

## 通用要求

| 要求 | 说明 |
| --- | --- |
| `llama.cpp` 子模块 | 未修改的上游 `llama.cpp` git 子模块，固定于发布标签 `b13186`。原版可执行程序（`llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops`）无需打任何补丁。 |
| CMake | 3.18 及以上。 |
| Ninja | SpacemiT K3 与 Iluvatar BI-V150 的真机构建使用 `-G Ninja`。 |
| Python | 3.8 及以上。验收脚本（`spacemit_check.py`、`spacemit_ttft.py`、`iluvatar_check.py`）仅依赖 Python 标准库。 |
| 主机操作系统 | 任意 Linux 或 macOS 主机。 |
| 主机测试设备 | 两个 provider 均内置主机测试设备 —— 多 tile K3 模拟器与插件下层 `PROT_NONE` mock CoreX 驱动（可即时捕获对设备内存的非法主机解引用）。无硬件时即可构建并运行核心、加载器与算子调度测试。 |

## SpacemiT K3

SpacemiT K3（`riscv64`）通过 `spine-runtime` 在 A100 AI 核上执行 RVV 1.0 + IME2 算子。

| 要求 | 说明 |
| --- | --- |
| 工具链 | 支持 SpacemiT IME2 指令集的 GCC >= 15（`-march=rv64gcv_zfh_zvfh_zba_zicbop_xsmtvdotii`）。 |
| 运行时 | FlagOS 2.3 使用 [SpacemiT spine-runtime 0.7.2](https://github.com/spacemit-com/spine-runtime/releases/tag/0.7.2)（`libspert`），历史测试也使用过 `0.6.3`。 |
| `FLAGOS_SPACEMIT_SPERT_DIR` | 指向 SDK 安装目录。示例假设已将 Linux riscv64 SDK 解压到 `$HOME`；如已在系统中安装，请将 `FLAGOS_SPACEMIT_SPERT_DIR` 改为安装目录（如 `/usr/local`）。详见 [SDK 下载与校验](https://github.com/flagos-ai/ggml-flagos/blob/main/TESTING_cn.md#2-环境准备)。 |
| 互斥选项 | 请勿在同一次构建中同时开启 `GGML_FLAGOS_SPACEMIT=ON` 与 `GGML_CPU_RISCV64_SPACEMIT=ON`（两者均会占用 K3 的 TCM 资源）。 |

## Iluvatar BI-V150

Iluvatar BI-V150（`ivcore11`）的 CoreX provider 仍在开发中（WIP）：本轮仅用主机模拟驱动验证 CoreX 集成，未在 BI-V150 真机上测试。

| 要求 | 说明 |
| --- | --- |
| CoreX SDK | 天数智芯 Iluvatar CoreX SDK（默认路径 `/usr/local/corex`，已验证版本 `4.5.0`；可通过 `-DFLAGOS_ILUVATAR_COREX_DIR=/path/to/corex` 指定）。 |
| 链接范围 | 插件仅直接链接 `libcuda.so`（零 `libcublas`、零 `libcudart`）。 |
| 算子编译环境 | CoreX 主机上的 Python 环境需安装 [FlagTree](https://github.com/flagos-ai/FlagTree)、[FlagGems](https://github.com/flagos-ai/FlagGems)（`_iluvatar` 后端；如需 `GATED_DELTA_NET` 与 MoE 路由可另配 `FlagGems-vllm`）与 PyTorch，用于通过 `triton.compile` 离线编译并自动调优 AOT `.cubin` 算子包。 |
| 固定版本运行时 | 对应 [FlagOS `iluvatar-corex4.5.0` 运行时](https://flagos-ai.github.io/release-info/runtime/iluvatar-corex4.5.0/)：`torch==2.10.0+corex.4.5.0`、`flag_gems==5.4.0`、`flagtree==0.7.1a1+iluvatar3.6` / `triton==3.6.0`，或上游 `FlagGems` `master`。 |
