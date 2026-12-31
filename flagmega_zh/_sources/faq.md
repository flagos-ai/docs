# FAQ

## FlagMega 是什么？

面向 FlagTree 的分阶段模型编译器与运行时。它把 checkpoint 导入为带类型的 Python IR，
重写并分布计算图，下降到 TIR，规划缓冲区，并产出带生成 kernel 与打包权重的可执行
artifact。它还提供一个小运行时与一个独立的 chat CLI。

它不是训练框架，也不是通用 serving 引擎。

## 它和 FlagTree 是什么关系？

FlagTree 提供 Triton/TLE 工具链与后端运行时。FlagMega 是其上的编译器与 CLI。先装 FlagTree，
再装 FlagMega。参考的 FlagTree revision 固定在 `ci/flagtree-ref.txt`。

## 它是 vLLM 或 llama.cpp 的替代品吗？

不是。它是一个带小运行时的编译器。示例之所以与 `llama.cpp` 比较，是因为编译器结果需要
匹配的基线，而不是因为 FlagMega 是 llama.cpp 的直接替代品。对比数字只对所述 checkpoint、
硬件与测量边界成立。

## 支持哪些模型？

Llama 3.x、Qwen3、Qwen3.5 dense（layer 0）、Qwen3.5/Qwen3.8 MoE、GLM5 MoE 与 DFlash。
权威列表（含 config key 与模式）见[导入](guides/import.md)。不受支持的家族会以指名的
导入器错误失败，而不是尽力猜测。

## 哪些硬件？

Target：`nvidia-sm90`、`nvidia-sm89`、`nvidia-sm120`、`amd-gfx1100`、`amd-gfx1201`、
`iluvatar-bi-v150`、`iluvatar-mr100`。见[目标](design/03-targets-and-codegen.md)。CLI 默认
`nvidia-sm90`；请显式传 `--target`。

## 试用它需要 GPU 吗？

IR 路径不需要：构建、`verify`、`inspect` 与 `diff` 都不需要 GPU 或权重。下降到设备代码与
执行需要。包仍会 import FlagTree 的 Triton，所以即使只走 IR 路径也要装 FlagTree。

## 为什么用 Python IR 而不是 MLIR？

Python IR 是一种**可执行的序列化格式**。它能用普通工具编辑、做语义 diff，并被人或 agent
续跑，而无需写 parser。它也让 checkpoint 能携带带类型的 builder 与融合定义。这是为了可
编辑性与 agent 操作而做的设计选择，不是声称 Python 比 MLIR 是更好的编译器 IR。
`Fusion`/`F.*` 层的风格参照了 nncase 的 IR。

## 能用它做训练或微调吗？

不能。它编译并运行推理图。微调、LoRA 与训练都在范围之外。

## 支持批处理或连续 prefill 吗？

导入模式是 `decode-1`（batch 为一、单 token）与 `prefill`（一个静态 prompt 长度）。prefill
是已编译 token 的 causal scan，不是连续批处理。如果你需要不同的 prompt 长度，就为那个长度
导入一张图。

## 我能新增一个模型或一个 target 吗？

可以。模型需要注册一个带架构/model-type key 的 `ModelImporterSpec` 以及一个导入器实现。
target 需要机器/能力以及它自己拥有的策略。见[目标](design/03-targets-and-codegen.md)与
`CONTRIBUTING.md`。两者都需要测试；没有测试的注册不算支持。

## 有 Python API 吗？

有。CLI 是 `flagmega.ir`、`flagmega.importer`、`flagmega.compiler`、`flagmega.artifacts`
与 `flagmega.runtime` 之上的薄层。在报告与 CI 中优先用 CLI，因为它是可复现的接口。

## 我怎么知道一个结果可信？

看方法：checkpoint 哈希、target、工具链 revision、测量边界、匹配的基线、数值门禁，以及
包含打平在内的所有运行。[基准测试指南](guides/benchmarking.md)是标准。没有方法的数字是
轶事。

## 去哪里问？

实时讨论用 [QQ 群 1085142103](community/qq.md)，可复现的 bug 用
[GitHub Issues](https://github.com/flagos-ai/FlagMega/issues)。请附上命令、target、stage
与完整报错。
