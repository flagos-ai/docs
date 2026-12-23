# FLIR：统一中间层

## 概述

FLIR 是一个多后端统一的中间层，作为将 Triton 扩展中间表示（例如 Hints、Ops 和 TLE）lowering 到硬件特定方言的中心枢纽。当你使用 Hints 和 TLE 特性时，FLIR 特性会自动使用，无需任何用户干预。

## 在编译管线中的位置

下图展示了 FLIR 在编译管线中的位置。

![alt text](../../assets/images/flagtree_position.png)

## 核心能力

| 能力 | 描述 |
|----------|-------------|
| **语言覆盖** | 支持 76 个 Triton 语言原语和 103 个算子。 |
| **内存访问** | - 结构化内存访问：提供统一的 lowering 路径和实现。<br>- 非结构化内存访问：提供有限数量的 lowering 路径。 |
| **张量计算** | NPU 和 DSA 后端分类特化，例如多元归约的不同算法实现。 |
| **硬件生态支持** | - 完全后端特化，例如扩展缓冲区辅助同步和传递硬件特定信息。<br>- 官方支持 AIPU、华为昇腾和清微智能，通过 `third_party/[backend]/backend/compiler.py` 进行标准化后端注册。 |

## FlagOS 2.3 的平台升级

2.3 在 FLIR 上的工作分两个方向：加深昇腾链路，以及把过去只存在于厂商编译器中的 Layout 与 Warp 级能力提供给国产 GPGPU 平台。两者都是 FLIR 内部的方言与 pass 增补，仍通过现有的 Hints 与 TLE 前端使用，不改变用户侧的 kernel 源码。

### 昇腾平台

- **Tensor View 方言与编译优化链路**：Tensor View 是面向离散、非连续访存的方言。它把 gather/scatter 形式的索引以显式形式保留在 IR 中，而不是逐元素拆解，从而给后续 pass 留下可优化的对象；关键算子的性能工作建立在这一能力之上。
- **L1 Reuse 与片上内存管理**：kernel 中反复读取的数据驻留在 L1 并在不同 tile 间复用，降低片上访存开销以及围绕它的分配与拷贝开销。
- **指令向量化**：昇腾 lowering 中增强向量化，把连续的元素组折叠为单条指令。
- 发布目标：在昇腾上关键算子相对当前 FlagGems 基线提升 30% 以上，并把优化经验沉淀为按平台的模板。

### GPGPU 平台

- **国产平台 Layout 优化**：扩展 Layout 推导与传播，使 kernel 的 layout 由访存模式推导而非由厂商编译器固定，从而提升访存合并效率与算子性能。
- **Layout 评估代价模型**：候选项按 swizzle、convert layout 与访存合并的代价评分，layout 方案由评估决定而不是固定规则。
- **Warp 方言**：构建 Tile Op 到 Warp Op 到 TTGIR 的全链路，使细粒度优化在 Warp 方言中完成、再进入 TTGIR 生成。目的是减少对厂商 TTGIR 优化的依赖，把性能收益交给 FlagTree 自己控制的 pass。
