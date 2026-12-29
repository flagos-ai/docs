# 发布说明

本节包含 Torch-FL 的发布信息。

## v2.10.1

在 v2.10.0 之上的补丁版本，重点是各厂商算子的正确性与 Native Host 路径。

- **新增特性**

  - `aten::convolution` 绑定到 FlagGems 调度器。
  - 暴露 Native Host 的 CUDA Graph C++ 接口。
  - 记录调度结果并强制厂商路由。

- **变更特性**

  - 海光：FP64 归约、向量排序与傅里叶变换走 DTK `rocBLAS` / `rocFFT` / `rocPRIM`；host 随机范围、前缀和与 mask 压缩改到设备侧执行。
  - 昇腾：mean 归约使用导入的设备属性编译，双 rank FSDP 编译一致性，恢复共轭拷贝，Native Host 锁在图流上初始化。
  - MetaX：编译下保留 BF16 rotary 与 patch projection，符号图跳过昂贵的 tiling 分析，允许不连续的跨步拷贝。
  - 昆仑芯：addmm 启动缓存移出 Dynamo tracing，FP32 注意力分块写入留在设备侧，Native Host 启动保留元组参数。
  - MUSA：布尔乘法走 FlagGems，eager Native Host L2 norm，MuDNN 内核强制 CPU 回退，遵循 CUDA alias 关闭选项。
  - Apple：切换队列时隔离 Metal 事件信号，传播非有限 softmax 行。
  - 平头哥：设备侧 pitched 拷贝；燧原预编译 Native Host 适配 TOPS 4 头文件。

- **发布状态（发布清单）**
  - 该 tag 含软件 FP8 GEMM 与沐曦 FSDP2 回归；12 月 28 日 Torch-FL 统计为 56/56 组件检查完成。
  - BI-V150 运行时、厂商 dispatch 与 wheel 构建随该 tag 交付；Qwen 训练冒烟测试检查 loss 与梯度是否有限，厂商对比需在该后端使用 Native Host wheel。
- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0148, FEP-0149。
- **已知问题**
  - 七平台 Hugging Face 覆盖矩阵，以及沐曦与海光上配对的 Qwen3-30B FSDP2 结果不完整。
  - 标准 BI-V150 wheel 的独立推理、梯度与优化器更新对比缺失。

## v2.10.0

Torch-FL 作为 FlagOS 一部分的初始版本。

- **统一的 `flagos` 设备** — 基于 `PrivateUse1` 的 PyTorch 设备插件；标准 PyTorch API、张量方法与存储无需修改即可使用。
- **按算子路由后端** — 在同一设备名称下整合 FlagGems Triton 内核、厂商原生算子库、CUDA 兼容性 boxing 与显式 CPU 回退，并提供分平台路由表与逐算子覆盖。
- **多平台支持** — NVIDIA CUDA、MetaX、华为 Ascend、PPU、海光 DCU、燧原 GCU、摩尔线程 MUSA 与地平线 BPU，各自拥有独立的构建选择器。
- **训练栈** — eager 执行与 autograd、`torch.autocast("flagos")` 与 `torch.amp.GradScaler("flagos")`、`torch.compile` 集成，以及通过 `ProcessGroupFlagOS` 的分布式支持（集合通信与 DDP；FSDP2 已在部分厂商平台验证）。
- **可观测性** — 带设备时间线与流向箭头的 `torch.profiler` 集成、逐算子调度与回退日志，以及带 `torch-fl-preflight` 检查工具的 wheel 兼容性清单。
- **平台兼容性** — CUDA boxing、原生 ACLNN 与 topsaten 后端，以及 FlagGems Python 与 C++ 调度路径，并按平台记录状态等级。
