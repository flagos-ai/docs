# 后端硬件优化指南

```{toctree}
:maxdepth: 1

ascend
hygon
```

在异构 AI 加速器上，Triton 内核的最优启动配置和分块大小高度依赖于
物理硬件架构和编译器后端。针对特定硬件目标进行优化时，
我们建议在通过 [FlagGems 调优工作流](../usage/tuning.md) 探索分块参数之前，
先深入了解其存储层级和指令约束。

- **[华为昇腾 NPU 优化](ascend.md)**：AI Core 存储与计算路径（Cube 与 Vector）、
  片上缓冲预算（L0/L1/UB）、Triton-Ascend 编译器参数以及常见瓶颈排查。
- **[海光 DCU 优化](hygon.md)**：DCU/HIP 存储层级、Wavefront 占用率限制、
  DUMMA 硬件矩阵指令形状以及提升 L2 复用的分组调度。

> [!TIP]
> 本指南中的配置与调优建议仅代表经验性基线。
> 在生产环境中采用之前，务必在实际目标设备上配合已安装的编译器工具链，
> 分别验证数值精度和端到端延迟。
