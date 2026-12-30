# FlagBLAS 概览


```{raw} html
<iframe class="flagos-arch" src="../../atlas/embed/flagblas.html" title="Component architecture" style="width:100%;aspect-ratio:16/9;height:auto;border:1px solid #d8dde5;border-radius:10px;background:#0d1117;margin:0 0 20px;display:block"></iframe>
```


FlagBLAS 是一个遵循 BLAS（基础线性代数子程序）标准接口的高性能通用算子库，面向多芯片后端。它是 [FlagOS](https://flagos.io/) 生态系统的组成部分，定义了向量和矩阵等数值计算的核心操作，支持科学计算、工程仿真、机器学习和人工智能等领域的高性能计算。

FlagBLAS 使用 OpenAI 推出的 [Triton 编程语言](https://github.com/openai/triton) 实现，使内核代码能够在多种硬件上移植。

## 特性

- **深度性能调优** —— 所有 BLAS 算子均经过广泛的吞吐量和延迟优化。
- **Triton 内核调用优化** —— 内核启动模式最小化开销并最大化硬件利用率。
- **灵活的多后端支持** —— 可插拔的后端机制通过统一的 BLAS 兼容 API 面向不同芯片厂商。

## 架构

FlagBLAS 遵循标准 BLAS 接口层次结构：

1. Level 1 —— 向量-向量操作（点积、缩放、范数）。
2. Level 2 —— 矩阵-向量操作（矩阵-向量乘法、秩 1 更新）。
3. Level 3 —— 矩阵-矩阵操作（通用矩阵乘法、三角求解）。

Python API 层与 PyTorch 集成，而 Triton 内核层提供芯片无关的实现，调度到相应的硬件后端。
