# 发布说明

本节包含 vllm-plugin-FL 的发布信息。

## v0.5.0

vllm-plugin-FL v0.5.0 面向 [vLLM 0.32.0](https://github.com/vllm-project/vllm/tree/v0.32.0)，tag 打在 `release/v0.5.0` 分支上，是最新发布。vLLM 0.24.0 版本线继续在 `main` 上，其最新发布为 v0.3.1。

- **新增功能**

  - 在十二个平台上支持 vLLM 0.32.0：NVIDIA、Ascend 910C、MetaX C550、T-Head PPU ZW810E、天数智芯 Iluvatar CoreX BI-V150、燧原 S60、摩尔线程 MUSA S5000、海光 BW1000、昆仑芯 P800、AMD Radeon PRO W7900D（gfx1100）、曦望 PTPU，以及清微智能 TX8110 / TXDA 81（仅 eager 模式）。每个平台都有一份部署指南，固定其镜像、驱动、PyTorch、FlagTree、FlagGems、FlagCX 与 vLLM 软件包；参见 [vLLM 0.32 各平台部署指南](../getting_started/platform-deployment-vllm-0.32.md)。
  - 算子 profiling 工具：一次 profiling 运行即可导出模型服务所执行的算子与 kernel 清单、每个 kernel 的 input shape 与 dtype、调用次数和 kernel 耗时，并可与原生 vLLM 基线对比。参见[算子 profiling](../getting_started/operator-profiling.md)。
  - 支持 DeepSeek-V4-Flash，Ascend TP8 上使用 ModelSlim W8A8 权重。
  - 可选的 FlagCX `0.14.1` 设备集合通信（张量并行），包含 Ascend 的 wheel 布局以及 graph 捕获所需的 stream 处理。

- **变更**

  - vLLM 0.32.0 成为主发布目标；各组件版本改为按平台镜像固定，不再整条版本线共用。
  - NVIDIA 部署使用官方 vLLM 0.32 CUDA 完整发行版及其原生扩展，不再编译 `vllm_fl._C`。
  - ARM64 CPU 推理未记录在 vLLM 0.32.0 版本线上，继续保留在 vLLM 0.24.0 线上。

```{note}
在同一发布周期内，vLLM 0.24.0 版本线完成 Ascend、昆仑芯、燧原、清微与地平线
的厂商适配，摩尔线程、T-Head、海光、沐曦与天数维持 2.2 基线（FEP 0140）。各版本线
在仓库中有文档记录的硬件见[要求](../getting_started/requirements.md)。
```

- **发布状态（发布清单）**

  - GA 清单并列两条：`vllm-plugin-fl` 为 `v0.3.1`（vLLM 0.24.0 线），`vllm-plugin-fl-vllm0.32` 为 `v0.5.0`（vLLM 0.32.0 线）。`v0.3.1` 补齐 vLLM 0.24 剩余五家后端；`v0.5.0` 在十家厂商加 NVIDIA 与 AMD 的全矩阵上发布 0.32 版本。两个 tag 均包含算子 profiling。
  - profiling 导出器记录 kernel 调用次数与耗时，并映射可获得的 shape 与 dtype 元数据，可与原生 vLLM 基线对比。
  - 部署需求页另列 EVAS E100/E200（经厂商 LPU 后端），不在本次发布跟踪的十二家厂商矩阵内。

- 来源：`release/2.3/release-2.3.yaml` 与 FEP-0140。
- **已知问题**

  - 12 月 28 日快照中昇腾与清微共八项精度与性能用例的逐用例结果仍缺失（community #239、#240）。
## v0.3.1

vllm-plugin-FL v0.3.1 是 vLLM 0.24.0 版本线的收尾发布：在 `v0.3.0` 之后有 47 个提交，tag 打在 `main` 上。

- **新增功能**

  - 新增壁仞 SUPA 厂商后端。
  - 燧原 S60 适配到 vLLM 0.24 版本线。
  - 昆仑芯 P800 升级到 vLLM 0.24.0，并支持 FlagTree。
  - 天数智芯 Iluvatar BI-V150 适配到 vLLM 0.24 版本线。
  - 曦望 Sunrise graph 模式，并将 0.2.1 补丁集移植到 `main` 的 Sunrise 后端。
  - GCU300 通过 inductor 与 CUDA graph 启用 graph 模式。
  - 支持 HY4 H100 的 FlagOS 适配。
  - 昇腾在 vLLM 0.24 上支持 full-decode graph 与 Qwen3.6。
  - 新增 adaptation gate 用例与算子 profiling 工具。
  - 支持 MiniMax-M3.1 并提供推理示例。

- **变更**

  - 引入 FlagGems-vllm，作为兼容的显式融合算子的提供方。
  - CI 改为三档（PR / nightly / weekly），按差异路由平台并以标签门控 PR 测试；新增 T-Head PPU CI，MetaX CI 启用并把 vLLM 提到 0.24.0。
  - 在加速器 graph 中捕获通用 attention 元数据，并在 graph 捕获前预热缓存算子。

- **修复问题**

  - 昆仑芯导入失败后残留的 FlashAttention 模块，以及昆仑芯/昇腾 Triton 兼容钩子。
  - MiniMax-M3 经 FL dispatch 的部分 RoPE。
  - 天数智芯多路 attention 缓存在无 CUDA capability 覆盖时的绑定。
  - 昇腾的 graph dispatch、流水并行缓存与混合注意力路径。

## v0.3.0


vllm-plugin-FL v0.3.0 需要 [vllm v0.24.0](https://github.com/vllm-project/vllm/tree/v0.24.0)。


- **新增功能**

  - 支持 vLLM 0.24.0，包括官方 vLLM 0.24 CUDA stable-ABI wheel；FlagCX connector 的兼容范围扩展至 vLLM 0.20–0.24。
  - 面向 vLLM 0.24.0 升级的厂商后端：沐曦 MetaX C550、摩尔线程 MUSA（MTT S5000）、天数智芯 Iluvatar BI-V150、T-Head（PPU）attention 后端与 empty mode、曦望 Sunrise attention 后端、清微智能 TXDA 以及海光工作流。
  - 量化推理：W8A8 推理适配 vLLM 0.24；Arm CPU 支持 Qwen packed W4A8 与 GDN。
  - vLLM 0.24 上的 Qwen3.5 纯文本运行时兼容。

## v0.2.2


vllm-plugin-FL v0.2.2 需要 [vllm v0.20.2](https://github.com/vllm-project/vllm/tree/v0.20.2)。支持的平台：NVIDIA、Hygon DCU。

- **新增功能**

  - Qwen3.6-35B-A3B 模型支持，包含文本和图像推理/服务
  - Qwen3.6-27B 模型支持，包含文本和图像推理/服务
  - Hygon DCU 平台支持，通过 DTK 容器部署
  - 基于服务的测试工作流（vllm serve + OpenAI 客户端），用于多模态模型

- **功能增强**

  - 扩展 NVIDIA 平台测试矩阵，覆盖 Qwen3.6 模型
  - 更新 vLLM 兼容性至 v0.20.x

## v0.2.1

vllm-plugin-FL v0.2.1 是 vLLM 0.20.2 版本线上的补丁发布。提交清单见上游 tag，本文档集不重复罗列。

## v0.2.0

vllm-plugin-FL v0.2.0 开启 vLLM 0.20.2 版本线，相对 `v0.1.1+vllm0.13.0` 的变更见上游发布页。

## v0.1.0+vllm0.13.0

vllm-plugin-FL v0.1.0+vllm0.13.0 需要 [vllm v0.13.0](https://github.com/vllm-project/vllm/tree/v0.13.0)。支持的平台：NVIDIA、Ascend、T-Head、MetaX、Iluvatar。

- **新增功能**

  - vllm-plugin-FL 初始发布，作为 vLLM 推理/服务框架插件
  - 通过 FlagGems 和 FlagCX 集成实现统一多芯片后端支持
  - 灵活的算子调度系统，支持 FlagGems、厂商特定和 PyTorch 参考后端
  - 端到端验证支持 Qwen3.5-397B-A17B、Qwen3-Next-80B-A3B、Qwen3-4B、MiniCPM-o 4.5、GLM-5、Qwen3.5-35B-A3B 和 BAAI/bge-m3 模型
  - 硬件支持 NVIDIA、Ascend、T-Head、MetaX 和 Iluvatar 芯片
  - 平台特定配置文件（ascend.yaml、cuda.yaml），用于自动检测默认值
  - 基于环境变量的配置，用于后端选择、厂商过滤和算子控制
  - YAML 配置文件支持，用于完整调度策略覆盖
  - 多进程安全的算子注册表，支持线程安全缓存操作

- **功能增强**

  - 优化调度流程，对已解析算子进行缓存
  - 从首选后端到可用替代后端的失败回退机制
  - 每个算子的后端选择顺序配置
  - FlagGems 和 OOT 算子的白名单和黑名单支持
  - 调试日志模式，用于调度系统故障排除
