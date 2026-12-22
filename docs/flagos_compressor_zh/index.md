# FlagOS-Compressor 文档

FlagOS-Compressor 是一个用于转换检查点和量化本地 [Hugging Face](https://huggingface.co/docs) `safetensors` 模型目录的工具。

使用本文档安装工具、量化模型权重、转换检查点、校准输出，并验证生成的产物。

## 从这里开始

::::{grid} 1 1 2 2
:gutter: 2
:class-container: flagos-home-grid flagos-home-grid-primary

:::{grid-item-card} Run your first quantization
:link: tutorial/index
:link-type: doc

按照一条完整的检查 -> 量化 -> 验证流程处理本地模型目录。
:::

:::{grid-item-card} Install and prepare the CLI
:link: how-to/install
:link-type: doc

在运行任务前配置依赖、可选扩展和命令行入口。
:::

::::

## 常见工作流

::::{grid} 1 2 2 3
:gutter: 2
:class-container: flagos-home-grid

:::{grid-item-card} Quantize weights
:link: how-to/quantize-weights
:link-type: doc

使用配方或显式的命令行选项执行仅权重量化。
:::

:::{grid-item-card} Calibrate models
:link: how-to/calibrate-models
:link-type: doc

收集校准数据，并将其用于量化工作流。
:::

:::{grid-item-card} Select layers
:link: how-to/select-layers
:link-type: doc

使用选择器、正则表达式规则和策略约束定位模块。
:::

:::{grid-item-card} Validate outputs
:link: how-to/validate-outputs
:link-type: doc

在加载或发布压缩模型前检查生成的产物。
:::

:::{grid-item-card} Convert FP4 and FP8
:link: how-to/convert-fp4-fp8-to-bf16
:link-type: doc

根据需要将低精度检查点格式转换回 BF16。
:::

:::{grid-item-card} Troubleshoot failures
:link: how-to/troubleshoot
:link-type: doc

解决常见的配置、验证和模型系列问题。
:::

::::

```{toctree}
:caption: 教程
:maxdepth: 2
:hidden:

tutorial/index
```

```{toctree}
:caption: 说明
:maxdepth: 2
:hidden:

Overview <explanation/index>
explanation/what-is-flagos-compressor
explanation/architecture
explanation/processing-pipeline
explanation/quantization-families
explanation/selection-semantics
explanation/validation-boundaries
```

```{toctree}
:caption: 操作指南
:maxdepth: 2
:hidden:

Overview <how-to/index>
how-to/install
how-to/convert-fp4-fp8-to-bf16
how-to/quantize-weights
how-to/per-selector-quantization
how-to/select-layers
how-to/calibrate-models
how-to/handle-model-families
how-to/recommended-test-matrix
how-to/validate-outputs
how-to/troubleshoot
```

```{toctree}
:caption: 参考
:maxdepth: 2
:hidden:

Overview <reference/index>
reference/cli
reference/formats
reference/selectors
reference/recipes
reference/output-files
reference/compatibility
```
