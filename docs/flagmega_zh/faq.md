# 常见问题（FAQ）

## FlagMega 是什么？

FlagMega 是面向 FlagTree 的分阶段模型编译器与运行时。它把模型 checkpoint 导入为带类型的
Python IR，对计算图进行重写与分布规划，降到 TIR，完成缓冲区规划，并输出包含生成 kernel
与打包权重的可执行 artifact。同时它也提供一个轻量运行时和一个独立的命令行对话工具。

它不是训练框架，也不是通用在线推理服务引擎。

## 它和 FlagTree 是什么关系？

FlagTree 提供 Triton/TLE 工具链与底层后端运行时；FlagMega 是构建在其上的编译器与 CLI。
安装时请先装 FlagTree，再装 FlagMega。参考的 FlagTree revision 固定记录在
`ci/flagtree-ref.txt` 中。

## 它是用来替代 vLLM 或 llama.cpp 的吗？

不是。FlagMega 是一个附带轻量运行时的编译器。示例里与 `llama.cpp` 对比，是因为编译结果
需要同口径的基准对照，而不是宣称 FlagMega 可以作为 llama.cpp 的直接替代品。所有对比数据
都仅针对明确标注的 checkpoint、硬件与测量边界。

## 当前支持哪些模型？

支持 Llama 3.x、Qwen3、Qwen3.5 dense（layer 0）、Qwen3.5/Qwen3.8 MoE、GLM5 MoE 和
DFlash。包含配置键与模式的权威支持列表见[导入指南](guides/import.md)。对于不支持的
模型家族，导入器会明确抛出具名错误，而不会做“尽力猜测”。

## 支持哪些硬件？

支持的 target 包括：`nvidia-sm90`、`nvidia-sm89`、`nvidia-sm120`、`amd-gfx1100`、
`amd-gfx1201`、`iluvatar-bi-v150`、`iluvatar-mr100`。详见[目标与代码生成](design/03-targets-and-codegen.md)。
CLI 默认使用 `nvidia-sm90`，请在命令中显式传入 `--target`。

## 体验 FlagMega 必须有 GPU 吗？

仅走 IR 路径不需要：构建模块、`verify`、`inspect` 和 `diff` 都不依赖 GPU 或模型权重。
但编译为设备代码并在设备上执行需要 GPU。由于包在导入时仍会加载 FlagTree 的 Triton，因此
即使只走 IR 路径也需要先安装 FlagTree。

## 为什么选择 Python IR 而不是 MLIR？

Python IR 是一种**可执行的序列化格式**。它可以用日常工具直接编辑、按语义做 diff，并由人
或 agent 直接恢复编译，无需额外编写解析器；同时一个 checkpoint 就能承载带类型的 builder
和融合定义。这是出于可编辑性与 agent 友好性的设计取舍，并非宣称 Python 比 MLIR 更适合
作为通用编译器 IR。其中 `Fusion`/`F.*` 这一层借鉴了 nncase 的 IR 风格。

## 可以用来做训练或微调吗？

不可以。FlagMega 只编译并运行推理计算图。微调、LoRA 和训练都不在目标范围内。

## 支持 batching 或 continuous prefill 吗？

导入模式支持 `decode-1`（batch 为 1、单 token）和 `prefill`（静态 prompt 长度）。其中
prefill 是编译期确定长度的因果扫描，而非 continuous batching。如果需要其他 prompt 长度，
请按对应长度重新导入计算图。

## 可以自己新增模型或硬件 target 吗？

可以。新增模型需要注册一个带 `architectures`/`model_type` 键的 `ModelImporterSpec`，并
提供导入器实现。新增 target 需要实现对应的 machine/capability 以及由该 target 负责的策略。
详见[目标与代码生成](design/03-targets-and-codegen.md)和 `CONTRIBUTING.md`。两者都必须
配备测试；没有测试覆盖的注册不算正式支持。

## 有 Python API 吗？

有。CLI 本身是对 `flagmega.ir`、`flagmega.compiler.core.importer`、`flagmega.compiler`、
`flagmega.artifacts` 和 `flagmega.runtime` 的一层薄封装。但在实验报告和 CI 中仍建议优先
使用 CLI，因为它是可复现的标准接口。

## 如何判断一份性能结果是否可信？

看实验方法是否齐全：checkpoint 哈希、target、工具链 revision、测量边界、同口径基线、数值
门禁，以及包含打平结果在内的全部运行记录。具体标准见[基准测试指南](guides/benchmarking.md)。
没有方法说明的数字只是传闻。

## 遇到问题去哪里提问？

实时交流请加入 [QQ 群 1085142103](community/qq.md)；可复现的 bug 请提交到
[GitHub Issues](https://github.com/flagos-ai/FlagMega/issues)。提问时请附上完整命令、
target、stage 和完整报错。
