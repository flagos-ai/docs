<p align="center">
  <img src="docs/assets/banner.svg" alt="FlagMega —— 面向 FlagTree 的分阶段模型编译器" width="100%">
</p>

<p align="center">
  <a href="https://github.com/flagos-ai/FlagMega/actions/workflows/flagmega-ci.yml"><img src="https://github.com/flagos-ai/FlagMega/actions/workflows/flagmega-ci.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/flagos-ai/FlagMega/actions/workflows/docs.yml"><img src="https://github.com/flagos-ai/FlagMega/actions/workflows/docs.yml/badge.svg?branch=main" alt="Docs"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue" alt="License"></a>
  <a href="docs/start/installation.md"><img src="https://img.shields.io/badge/python-3.10%20%7C%203.11%20%7C%203.12-3776AB" alt="Python 3.10–3.12"></a>
  <a href="docs/design/03-targets-and-codegen.md"><img src="https://img.shields.io/badge/backends-NVIDIA%20%7C%20AMD%20%7C%20Iluvatar-76B900" alt="Backends"></a>
  <a href="docs/community/qq.md"><img src="https://img.shields.io/badge/QQ%20group-1085142103-12B7F5" alt="QQ 群 1085142103"></a>
</p>

<h1 align="center">FlagMega</h1>

**面向 [FlagTree](https://github.com/flagos-ai/FlagTree) 的分阶段模型编译器与运行时 —— IR 可以停下来读、改完再继续。**

FlagMega 把模型 checkpoint 导入为带类型的 Python IR，重写计算图，为目标选择分布方案与 kernel
实现，降到 TIR，并规划运行时缓冲区。最终产物是一个可执行 artifact：生成的 Triton kernel、
manifest，以及打包好的只读权重。

它真正的区别在**阶段边界**：每一个编译阶段都结束在一个可以读取、diff、编辑、继续的 checkpoint 上。
你可以接受编译器的决定，也可以打开这个决定、改掉它，然后从停下的地方继续——手工改、在 CI 里改，
或者交给 coding agent 改。

> English landing page: [`README.md`](README.md)

## 为什么是 FlagMega

| | |
| --- | --- |
| **每个阶段都可编辑** | Python IR 是可执行的序列化格式，不是调试 dump。产出某个阶段、编辑、`verify`、`resume`。命令：`stage`、`resume`、`replay`、`diff`、`select`。 |
| **一套 IR，两种 codegen 后端** | 同一份 buffer plan 与调用 ABI，可生成 Triton Python（默认）或基于 FTT 的 C++。后端选择记录在 artifact 里。 |
| **数值契约是显式的** | 导入 profile 明确标注来源运行时（`nncase`、vLLM 级别）；舍入边界在融合与下降中保持；放宽的变换会明确标注为放宽。 |
| **为 agent 而设计** | 所有命令都有稳定的 JSON 外壳（`flagmega.cli/v1`）与分类退出码。`AGENTS.md`、`llms.txt` 和 `flagmega-developer` skill 给 agent 一份短契约；`flagmega opt` 用代码强制执行优化流程。 |
| **拿数据说话** | 示例附带实测数字、匹配口径的基线和可检查的 artifact。打平的结果就写成打平。 |

```{mermaid}
flowchart LR
  A["Checkpoint<br/>safetensors / GGUF"] --> B["Import<br/>带类型 Python IR"]
  B --> C["Rewrite<br/>decompose · fuse · pack"]
  C --> D["Select<br/>分布 · kernel"]
  D --> E["Lower<br/>TIR · buffer plan"]
  E --> F["Artifact<br/>kernels · manifest · rdata"]
  C -. "停下 · 编辑 · 继续" .-> C
  D -. "停下 · 编辑 · 继续" .-> D
```

## 30 秒跑通（不需要 GPU）

这一段只验证安装与 IR 工作流，不加载权重、不编译 GPU kernel。

```sh
python - <<'PY'
from flagmega import ir

builder = ir.IRBuilder(dialect="high_level", stage="imported")
tensor = ir.tensor_type("bfloat16", [1, 128])
x = builder.var("x", tensor, id="x")
y = builder.call("math.silu", [x], tensor, id="y")
builder.function("main", [x], [y])
ir.emit_module(builder.build(entry="main"), "silu.py")
PY

flagmega verify silu.py
flagmega inspect silu.py --json
```

`verify` 输出 stage、dialect、semantic hash 和节点数；`inspect --json` 还给出 metadata、
常量 recipe 和 selection point。所有编译阶段消费和产出的都是同一种 checkpoint。

## 编译一个模型

先安装对应后端的 FlagTree，再安装 FlagMega（完整矩阵见[安装](docs/start/installation.md)）：

```sh
git clone https://github.com/flagos-ai/FlagMega.git
cd FlagMega
python -m pip install -e '.[safetensors]'
flagmega --help
```

以 H800 上 Llama 3.2 1B 的 batch-one decode 为例：

```sh
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"

python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

输出包含 logits、greedy 下一个 token，以及这一步之后的 paged KV cache。完整步骤、前置条件和
结果解读见[跑通第一个模型](docs/start/first-model.md)。

## 交给 agent

FlagMega 不需要一套专门的 agent API：**CLI 就是 API，IR 就是编辑面，每个边界都是一个文件。**

1. 把 agent 放进仓库，它会读 [`AGENTS.md`](AGENTS.md)——里面是命令、护栏和“什么算完成”。
2. 做优化时，让它读 [`skills/flagmega-developer/`](skills/flagmega-developer/SKILL.md)。这个 skill
   驱动 `flagmega opt`：一个状态机，负责测量 SOTA、跑图级与算子级的循环，并拒绝任何无法验证的步骤或数字。
3. 给它目标，而不是 diff：

```text
Work in this FlagMega checkout. Read AGENTS.md first.

Goal: compile <checkpoint> for <target> and produce a verified artifact.
Constraints:
- Use the `flagmega` CLI for every compiler action; add `--json` when parsing output.
- Stop at a boundary with --stop-after, edit only the emitted Python IR, then resume.
- Run `flagmega artifact verify` before claiming success.
- Report measured numbers only. Never estimate, copy, or round a result into a claim.

Deliverable: the artifact path, the verify output, one decode run, and a short report
of what you changed and why.
```

完整的 agent 接入方式见 [`docs/agents/`](docs/agents/README.md)，现成提示词见
[提示词库](docs/agents/prompts.md)。

在源码仓库中用 [`flagmega query`](docs/reference/cli.md#query) 查找算子、编译目标、阶段和源码符号。

## 社区

- **QQ 群：[1085142103](docs/community/qq.md)**——讨论 FlagTree/FlagMega、贴 trace、报后端问题的
  最快渠道。提问时请附：命令、target、stage、完整报错。
- **Issue**：<https://github.com/flagos-ai/FlagMega/issues>。最好附一个可复现命令和它的 JSON 报错。
- **贡献**：[`CONTRIBUTING.md`](CONTRIBUTING.md)——开发环境、测试、文档规则和 review 清单。

## 实测结果

Qwen3.8 27B IQ4_XS，单张 **RTX 5060 Ti 16 GB**，默认频率，greedy 采样；对照为固定 commit 的
上游 `llama.cpp`，相同 checkpoint、相同 prompt。完整方法、逐步拆解和限制见
[示例](examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md)。

| 条件 | FlagMega | llama.cpp | 结论 |
| --- | ---: | ---: | --- |
| Plain decode，每步 1 token | 28.27 tok/s | 28.2 tok/s | 持平 |
| MTP k = 3，原始 prompt | 49.353 / 49.320 tok/s | 49.192 / 49.355 tok/s | 打平 |
| MTP k = 3，GGUF chat 模板 | 45.604 / 45.603 tok/s | 42.596 / 42.400 tok/s | 领先 7.1% |

原始 prompt 的 MTP 结果是**打平，不是胜出**：双方各跑两次，均值差 0.13%。chat 模板的结果领先。
两个都放上来，是因为只展示胜场的 benchmark 页不叫 benchmark 页。

## 示例

| 示例 | 模型 | 硬件 | 学到什么 |
| --- | --- | --- | --- |
| [01 · Llama 3.2 1B BF16](examples/01-llama3.2-1b/nvidia-h800-bf16/README.md) | Llama 3.2 1B | NVIDIA H800 (SM90) | 端到端路径：编译、验证、运行、读 logits 与 KV state |
| [02 · Qwen3 1.7B BF16](examples/02-qwen3-1.7b/amd-rdna-bf16/README.md) | Qwen3 1.7B | AMD RDNA3/RDNA4 | AMD 后端、脚本化运行、decode 基准 |
| [03 · Qwen3.8 27B IQ4_XS](examples/03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) | Qwen3.8 27B | NVIDIA RTX 5060 Ti (SM120) | 量化权重流式、MTP 推测解码、匹配口径基准、图溯源 |

## 当前支持

**模型**——导入器按 `config.json` 的 `architectures` / `model_type` 分派。格式支持
`safetensors`（目录）或 `GGUF`，按需安装 extra。

| 家族 | 导入器 | 模式 |
| --- | --- | --- |
| Llama 3.x | `llama3` | decode-1, prefill |
| Qwen3 | `qwen3` | decode-1, prefill |
| Qwen3.5 dense | `qwen3.5` | decode-1（仅 layer 0） |
| Qwen3.5 / Qwen3.8 MoE | `qwen3.5_moe` | decode-1, prefill |
| GLM5 MoE | `glm5_moe` | decode-1 |
| DFlash | `dflash` | decode-1 |

**目标**——`nvidia-sm90`、`nvidia-sm89`、`nvidia-sm120`、`amd-gfx1100`、`amd-gfx1151`、`amd-gfx1201`、
`iluvatar-bi-v150`、`ascend-910`、`espressif-esp32p4`、`hexagon-v73`、`hexagon-v81`。见[目标](docs/design/03-targets-and-codegen.md)。

**后端**——默认生成基于 Triton Language Extensions (TLE) 的 kernel；也可走 FTT 的 C++ 预编译
后端。两者消费同一套 buffer plan 和调用 ABI。

## 文档

[FlagMega 文档站](https://flagos-ai.github.io/FlagMega/)提供英文原版的
[设计评审首页](docs/design/index.md)和构建时生成的
[代码图谱](https://flagos-ai.github.io/FlagMega/atlas/)。可使用浏览器翻译阅读。

按你正在做的事选入口：

| 你在做什么 | 从这里开始 | 时间 |
| --- | --- | --- |
| 跑一个模型 | [安装](docs/start/installation.md) → [快速开始](docs/start/quickstart.md) → [第一个模型](docs/start/first-model.md) | ~30 分钟 |
| 理解编译器 | [架构与设计哲学](docs/design/00-architecture.md) → [流水线](docs/design/02-pipeline-and-selection.md) → [IR](docs/design/01-ir-and-dialects.md) → [目标](docs/design/03-targets-and-codegen.md) | ~50 分钟 |
| 改编译决策 | [编辑与继续](docs/guides/edit-and-resume.md) → [Artifact](docs/guides/artifacts.md) | ~20 分钟 |
| 用 agent 驱动 | [Agent 指南](docs/agents/README.md) → [提示词](docs/agents/prompts.md) → [Skill](docs/agents/skill.md) | ~15 分钟 |
| 查命令 | [CLI 参考](docs/reference/cli.md) → [阶段表](docs/reference/stages.md) | — |

查看[模型与产物目录](https://flagos-ai.github.io/FlagMega/models/)和[硬件接入指南](docs/vendors/index.md)。
[`llms.txt`](llms.txt) 是给模型的紧凑索引。

## 仓库结构

| 目录 | 内容 |
| --- | --- |
| [`src/flagmega/`](src/flagmega/) | Python 包与 CLI：导入器、IR、pass、target、codegen、artifact、runtime、serving |
| [`tests/`](tests/) | 按子系统组织的编译、codegen、运行时、数值与 CLI 测试 |
| [`examples/`](examples/) | 可运行的模型教程，附带实测结果与图溯源 |
| [`skills/flagmega-developer/`](skills/flagmega-developer/) | 优化 skill：编排者契约、参考文档，以及 `flagmega opt` 使用的专家/任务提示词 |
| [`docs/`](docs/) | 本文档集 |

## 许可证

Apache License 2.0，见 [`LICENSE`](LICENSE)。
