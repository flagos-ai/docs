# 特性

FlagGems-vLLM 提供以下关键特性：

- **经过深度性能调优的算子** — 每个算子都针对支持的硬件后端做了吞吐量与延迟优化，NVIDIA Ampere/Hopper 上预置自动调优配置，各厂商覆盖位于 `src/flaggems_vllm/runtime/backend/_<vendor>/`。
- **Triton/FlagTree 内核调用优化** — 通过 `@libentry` / `@libtuner` 装饰器、FlagTree 提供的 TLE（warp-specialization）快路径以及后端专属代码生成，最小化内核启动开销。
- **灵活的多后端支持** — 17 个硬件后端（NVIDIA、AMD、Ascend、Hygon、MetaX、Moore Threads、Iluvatar、Cambricon、Enflame、Kunlunxin、T-Head、Tsingmicro、Biren、SpacemiT、Sunrise、AIPU、ARM），由 `src/flaggems_vllm/backends.yaml` 注册表驱动。
- **广泛的 vLLM 算子覆盖** — 254 个注册算子，覆盖 MoE 路由、Flash Attention 变体（标准、varlen、MLA、sparse、NSA、FLA）、量化（FP8、FP4、INT8、W8A8）、融合归一化+RoPE、激活融合，以及 Qwen4、DeepSeek-v4、RWKV、MiniMax M3 的模型专属内核。
- **直接调用设计** — 算子通过 `flaggems_vllm.<op>()` 显式调用；FlagGems-vLLM 不注册到 PyTorch 分发（通用算子替换由 FlagGems 依赖负责）。
- **NO_TORCH_COMPUTE_FALLBACK** — 生产路径对不支持的形状/dtype 抛出 `NotImplementedError`，而不是静默回退到 PyTorch 计算，保证可预测的性能与正确性。
- **结构化算子元数据** — 每个算子在 `conf/operators.yaml` 中带 `id`、`description`、`for`、`labels`、`kind`、`stages`（alpha/beta/stable）字段，由 CI 校验。
- **可选 C++ 原生扩展** — 性能关键算子可通过 pybind11 编译，运行时通过 `USE_C_EXTENSION=1` 启用。

## 支持的硬件后端

FlagGems-vLLM 支持 **17 个硬件后端**（NVIDIA + 16 个非 NVIDIA 后端）。后端自动检测，也可通过设置 `DNN_VENDOR=<vendor>` / `FLAGGEMS_VENDOR=<vendor>` 强制指定。

| 后端 | 成熟度 | 自动调优 | 编译器 | 备注 |
|------|--------|----------|--------|------|
| NVIDIA（Ampere/Hopper） | ★★★★★ | 是 | Triton / FlagTree | 预置调优配置；FlagTree 提供 TLE 快路径 |
| AMD（ROCm） | ★★★☆☆ | 部分 | Triton | 基线调优，持续完善中 |
| Ascend（华为） | ★★☆☆☆ | 否 | FlagTree | 实验性；稀疏 Flash Attention 测试需要 `tools/ascend/pytest_custom_ops` |
| Hygon DCU | ★★☆☆☆ | 部分 | FlagTree | 厂商镜像下使用 `--no-venv` |
| MetaX | ★★☆☆☆ | 部分 | FlagTree | 厂商 `vllm-metax` wheel |
| Moore Threads | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| Iluvatar CoreX | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| Cambricon MLU | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| Enflame GCU | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| Kunlunxin XPU | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| T-Head PPU | ★☆☆☆☆ | 否 | FlagTree | 厂商 `vllm` wheel |
| Tsingmicro | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| Biren、SpacemiT、Sunrise | ★☆☆☆☆ | 否 | FlagTree | 厂商镜像 |
| AIPU、ARM | ★☆☆☆☆ | 否 | FlagTree | 基础功能 |

EVAS/EPOCH100 后端支持**规划中（FEP-0218，Provisional）**，当前版本尚不可用。

## 算子成熟度生命周期

`conf/operators.yaml` 中每个算子带 `stages` 字段记录成熟度：

- **stable（稳定）**：经过充分验证、集成自动调优、通过完整 CI 与真实推理负载至少一个发布周期。
- **beta**：API 稳定，性能调优进行中；新的手写融合算子通常从此阶段起步。
- **alpha**：早期原型或实验性质（常由 AI 生成）；API 可能变更。
- **removed（已移除）**：已从当前版本移除。

若发现重大缺陷,算子可降级(stable → beta/alpha)。

当前阶段分布(根据 `conf/operators.yaml` 机械计算,以每个算子 `stages` 列表最后一项为当前成熟度):

- **stable**:33 个算子
- **beta**:100 个算子
- **alpha**:120 个算子
- **removed**:1 个算子

合计 254 个算子。每个算子的阶段历史见[算子列表](../reference/operator_list.md)。

## 设计规则

- **仅 vLLM 算子** — FlagGems-vLLM 不接受通用 PyTorch 算子（通用算子属于 FlagGems）。
- **通用基线 + 厂商覆盖** — `src/flaggems_vllm/ops/` 下是可移植 Triton 代码；厂商专属优化位于 `src/flaggems_vllm/runtime/backend/_<vendor>/`。
- **日志约定** — 每个算子入口输出 `DEBUG` 日志，前缀为 `GEMS <OP_NAME>`（通用基线）或 `GEMS_<VENDOR> <OP_NAME>`（厂商覆盖）；单元测试断言该日志以确认分发正确。
- **C++ 扩展可选** — 构建依赖满足时 C++ 算子自动编译；运行时通过 `export USE_C_EXTENSION=1` 启用。

完整的 254 算子清单见[算子列表](../reference/operator_list.md)。

## 与 FlagGems 和 vllm-plugin-fl 的关系

这三个仓库配合使用，但各自承担不同的职责：

- **FlagGems**：通用 FlagGems 算子库。提供常见的 PyTorch/Triton 算子替换，通过 `flag_gems.enable()` / `flag_gems.use_gems()` 注册到 PyTorch 调度。
- **FlagGems-vllm**：即本仓库。包含 vLLM 场景的算子实现以及测试/基准，对相同算子与 FlagGems 实现保持一致。通过 `flaggems_vllm` Python 包暴露算子，例如 `flaggems_vllm.grouped_topk`、`flaggems_vllm.fused_experts_impl`、`flaggems_vllm.moe_align_block_size`。
- **vllm-plugin-fl**：vLLM 插件层。通过导入 FlagGems 并调用 `flag_gems.enable()` 将 FlagGems 用作全局算子后端；对未通过 PyTorch 调度启用的 vLLM 专用融合内核，显式从 FlagGems-vLLM 导入并调用。

典型 vLLM 插件环境中的调用流程：

```text
vLLM
    -> vllm-plugin-fl
            -> flag_gems.enable()  注册通用 FlagGems 算子
            -> flaggems_vllm.<operator>()  调用 vLLM 专用融合算子
```

`FlagGems` 与 `FlagGems-vllm` 互补：`FlagGems` 提供通用算子基础，`FlagGems-vllm` 提供面向 vLLM 的内核以及供 `vllm-plugin-fl` 使用的兼容性测试/基准。
