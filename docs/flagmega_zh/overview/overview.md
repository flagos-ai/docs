# 概览

FlagMega 是面向 FlagTree 的分阶段模型编译器与运行时。它把模型 checkpoint 变成经过校验的可执行产物——生成的 kernel、manifest 和打包好的只读权重——并允许你在任意阶段边界停下、修改中间表示、再续跑。

## 两层结构

| 层 | 提供什么 |
| --- | --- |
| **FlagTree** | Triton/TLE 工具链与后端运行时（逐芯片代码生成、TLE 语言扩展）。 |
| **FlagMega** | 其上的编译器与 `flagmega` 命令行：importer、带类型的 Python IR、pass、target、codegen、产物、运行时、serving。 |

先装 FlagTree，再装 FlagMega。顺序反了的话，`flagmega` 控制台脚本可能解析到内置副本，而不是本仓库的包。见[安装](../getting_started/install.md)。

## 为什么用 FlagMega

| 特性 | 带来什么 |
| --- | --- |
| 每个阶段都可编辑 | Python IR 是可执行的序列化格式，不是调试转储。产出阶段、修改、校验、续跑——`flagmega stage`、`resume`、`replay`、`diff`、`select`。 |
| 一份 IR，两种代码生成后端 | 同一份缓冲区规划与调用 ABI 可生成 Triton Python（默认）或针对 FTT 的 C++（FTT 是面向静态形状向量/张量运算的 C++20 头文件库）。后端选择记录在产物里。 |
| 数值契约显式 | 导入 profile 会标明来源运行时（nncase、vLLM 各级别）。舍入边界在融合与下沉过程中保持不变；放宽的变换会标记为 relaxed。 |
| 天生适合 agent | 每个命令都有稳定的 JSON 信封（`flagmega.cli/v1`）与带类型的退出码。`AGENTS.md`、`llms.txt` 与 `flagmega-developer` skill 给 agent 一份简短契约；`flagmega opt` 在代码层面强制优化流程。 |
| 用证据说话 | 示例都带实测数字、对齐的基线与可检查的产物。打平就报打平。 |

## 流水线一览

一次编译按命名阶段推进。每个阶段读取某一状态的模块、变换它、校验它、写出新状态；输入与输出状态属于该阶段身份的一部分，所以修改无法悄悄跳过边界。

| 阶段 | 发生什么 |
| --- | --- |
| Import | `config.json` 被派发到对应模型 importer，计算图变成带类型的 Python IR（`high_level`，阶段 `imported`）。 |
| Rewrite | gated/attention 拆解、norm/stat 融合、打包、常量处理。 |
| Select | 为目标提出并选定分布式与 kernel 实现（选择点）。 |
| Lower | 选定后的图变成 TIR，再变成缓冲区规划与调用调度（`bufferized_tir`）。 |
| Emit | 生成的 kernel、`ir/final.py`、manifest 与打包好的只读权重。 |

流水线共注册 46 个阶段，中间状态包括 `call_invariants_hoisted`、`stats_combined`、`qkv_combine_lowered`、`frozen_constants`、`selected_microkernels`、`scheduled_tir`。[流水线](../user_guide/pipeline.md)说明这些边界保证什么；完整阶段表在上游 stages 参考里维护。

## 目标与代码生成后端

| Target | 机器 | 典型硬件 | 代码生成平台 |
| --- | --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 | NVIDIA |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 | NVIDIA |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 系列（如 5060 Ti） | NVIDIA |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 | AMD |
| `amd-gfx1201` | RDNA4 | RX 9070 | AMD |
| `iluvatar-bi-v150` | BI-V150 | 天数 BI-V150 | Iluvatar |
| `ascend-910` | Ascend 910 | 昇腾 910B / 910C | CANN + torch-npu |
| `esp32-p4` | ESP32-P4 微控制器 | 乐鑫 ESP32-P4（边缘部署） | ESP-IDF / TLE micro |

两种代码生成后端消费同一份 package descriptor：Triton（默认，`--codegen-backend triton`）与 C++（`--codegen-backend cpp`，基于 FTT 头文件库构建）。一个 package 完全属于单一后端；没有 C++ 模板的 kernel 族会在编译期失败，而不是悄悄回退。细节见[目标](../user_guide/targets.md)。

## 示例

| 示例 | 模型 | 硬件 | 教什么 |
| --- | --- | --- | --- |
| 01 | Llama 3.2 1B BF16 | NVIDIA H800（SM90） | 端到端路径：编译、校验、运行、读取 logits 与 KV 状态 |
| 02 | Qwen3 1.7B BF16 | AMD RDNA3 / RDNA4 | AMD 后端、脚本化运行、decode 基准测试 |
| 03 | Qwen3.8 27B IQ4_XS | NVIDIA RTX 5060 Ti（SM120） | 量化权重流式加载、MTP 投机、对齐的基准测试 |
| 03 | Qwen3.8 27B IQ4_XS | AMD R9700 / W7900（RDNA4 / RDNA3） | RDNA 上的 64 层 IQ4 megakernel，为 llama.cpp HIP 的 1.12–1.15 倍 |

## 发布状态

FlagMega v0.1 以 `v0.1.0` 标签发布。见[发布说明](../release_notes/release-notes.md)。

## 下一步

- [安装](../getting_started/install.md) — 构建 FlagTree、安装命令行。
- [快速开始](../getting_started/quickstart.md) — 五分钟上手 IR，无需 GPU。
- [流水线](../user_guide/pipeline.md) — 阶段、边界，以及怎么驱动。
