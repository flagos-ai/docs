# 要求

## 软件要求

下表汇总了各版本 vllm-plugin-FL 所需的软件及其版本：

| 要求 | v0.1.0+vllm0.13.0 | v0.2.2（vLLM 0.20.2） | v0.3.1（vLLM 0.24.0） | 备注 |
|-------------|----------------------|----------------------|----------------------|-------|
| Python | 3.10 - 3.13 | 3.10 - 3.13 | 3.10 - 3.13 | 必需 |
| PyTorch | >= 2.7.1 | >= 2.7.1 | >= 2.7.1 | 必需 |
| vLLM | 0.13.0 | 0.20.2 | 0.24.0 | NVIDIA 使用官方发布；非 NVIDIA 需以 `VLLM_TARGET_DEVICE=empty` 从源码安装 |
| FlagGems | >= v5.0.0 | >= v5.0.0 | v5.3.4；支持 >= v5.0.0 | 算子调度必需。[安装](install.md)步骤固定使用 `v5.3.4`（与上游 README 一致） |
| FlagCX | v0.13.0 | v0.13.0 | v0.13.0 | 可选，用于多芯片通信 |
| FlagTree | 0.4.0 | 0.4.0 | 0.7.0 | 从 `0.7.0` 发版分支配合对应厂商 backend 源码编译（见[安装](install.md)步骤） |

### 分支与 vLLM 版本对应

插件仓库使用长期分支，每个分支跟踪一个社区 vLLM 版本。已发布版本在对应分支上打 tag；
`main` 分支继续对应 vLLM 0.24.0，其最新发布为 v0.3.1。下面的 `*-dev` 分支是开发分支；`0.5.0-dev` 已发布为 `v0.5.0` tag，`0.4.0-dev` 没有正式 tag 版本。

| 插件分支 | 社区 vLLM | 状态 |
|----------|-----------|------|
| `release/0.2` | v0.20.2 | 已发布（v0.2.x） |
| `main` | v0.24.0 | 已发布（v0.3.0、v0.3.1） |
| `0.4.0-dev` | v0.28.0 | 开发分支，未发布 |
| `0.5.0-dev` | v0.32.0 | 已发布为 `v0.5.0` tag |

### vLLM 0.28.0 开发线（`0.4.0-dev`）

`0.4.0-dev` 分支对应 vLLM 0.28.0，是位于 vLLM 0.24.0 线（v0.3.1）与 v0.5.0（vLLM 0.32.0）
之间的未发布开发分支。本文档集不为它提供单独的安装指南或平台矩阵；使用 `0.4.0-dev`
时请参考该分支 README。

### vLLM 0.32.0 版本线

vLLM 0.32.0 是 vllm-plugin-FL v0.5.0 的主发布目标，通过插件仓库的 `0.5.0-dev` 分支交付，并已发布为 `v0.5.0` tag。各组件版本按平台固定，而不是整条版本线统一，因为每个平台镜像自带其 PyTorch 与
Triton 提供方。下表汇总各平台软件栈共有的取值；你所用芯片的
[平台部署指南](platform-deployment-vllm-0.32.md)才具有最终效力。

| 要求 | [`v0.5.0`](https://docs.flagos.io/projects/vllm-plugin-FL/zh-cn/latest/getting_started/platform-deployment-vllm-0.32.html)（vLLM 0.32.0） | 备注 |
|-------------|----------------------|-------|
| Python | 3.10 - 3.13 | 由平台镜像提供，例如昆仑芯 P800 为 3.10、Ascend 910C 为 3.11 |
| PyTorch | >= 2.9.0 | 由平台镜像提供，例如昆仑芯 P800 为 `2.9.0+cu129`、Ascend 910C 为 `2.10.0+cpu` 配 torch-npu `2.10.0` |
| vLLM | 0.32.0 | NVIDIA 使用官方 CUDA 发行版；其他平台使用 `0.32.0+empty` 或厂商软件包（如昆仑芯的 `0.32.0+flagos`） |
| FlagTree | 0.7.0 | 配合对应厂商 backend 编译，提供 Triton 3.5.1 - 3.6.0 |
| FlagGems | 5.4.0 | 在已验证镜像中固定；NVIDIA 镜像固定到指定开发提交 |
| FlagGems-vllm | v0.2.0 | 兼容的显式融合算子需要它；厂商 V2 sampling 修复可叠加在其上 |
| FlagCX | 0.14.1 | 可选，用于多芯片通信 |

```{note}
vLLM 0.32.0 版本线未记录 ARM64 CPU 推理。仅 CPU 主机请使用 vLLM 0.24.0
版本线。
```

## 支持的硬件平台

插件有两条版本线。vLLM 0.32.0 是 vllm-plugin-FL v0.5.0 的主目标；vLLM 0.24.0 仍是 `main`
分支的目标，也是覆盖 ARM64 CPU 主机的版本线。

### vLLM 0.32.0（vllm-plugin-FL v0.5.0）

| 平台 | 文档中的硬件 | 备注 |
|----------|---------------------|-------|
| NVIDIA | CUDA GPU，包含 A100 与 H20 | 官方 vLLM 0.32 CUDA 完整发行版，含原生扩展 |
| Ascend | 910C | CANN 9.0.0 与 HCCL；固定镜像选择 V2 runner |
| MetaX | C550 | |
| T-Head | PPU ZW810E | |
| Iluvatar | CoreX BI-V150 | |
| 燧原 | S60 | GCU 后端（`gcu`） |
| 摩尔线程 | MUSA S5000 | |
| 海光 | BW1000 | |
| 昆仑芯 | P800 | 厂商 vLLM 软件包 `0.32.0+flagos` |
| AMD | Radeon PRO W7900D（gfx1100） | |
| 曦望 | PTPU | |
| 清微智能 | TX8110 / TXDA 81 | 仅支持 eager 执行 |
| 象帝先 EVAS | E100 / E200 | 通过厂商 `torch_lpu` 扩展的 LPU 后端 |
| ARM64 CPU | — | 该版本线未记录 |

### vLLM 0.24.0 及更早版本

下表汇总了支持的硬件及其验证状态：

| 芯片厂商 | 芯片型号 | v0.1.0+vllm0.13.0 | v0.2.2（vLLM 0.20.2） | v0.3.1（vLLM 0.24.0） | 备注 |
|-------------|------------|----------------------|----------------------|----------------------|-------|
| NVIDIA | — | 支持 | 支持 | 支持 | |
| ARM64 CPU | — | — | — | 支持 | ARM64 主机上的纯 CPU 推理 |
| Ascend | 910c | 支持 | — | 支持 | 需要 FlagTree 和 {ref}`eager 执行 <additional-setup-for-huawei-ascend>` |
| MetaX | MACA C550 | 支持 | — | 支持 | MetaX C550 已适配 vLLM 0.24.0 |
| T-Head | PPU | 支持 | — | 支持 | |
| Iluvatar | BI-V150 | 支持 | — | 支持 | BI-V150 已适配 vLLM 0.24.0；启用 CUDA graph |
| Moore Threads | MTT S5000 | 支持 | — | 支持 | MTT S5000 已适配 vLLM 0.24.0 |
| Tsingmicro | TX8110 | 合并中 | — | 支持 | 上游仍在推进 |
| Hygon DCU | BW1000 | 支持 | 支持 | 支持 | 需要 DTK 容器（参见[安装指南](install.md)） |
| Sunrise | S2 | 支持 | — | 支持 | |
| 燧原 | S60 | — | — | 支持 | 燧原 GCU 后端（`gcu`）；容器环境配置参见安装指南 |
| 阿里 PPU | PPU | — | — | 支持 | empty-mode 支持；FlagTree PPU backend 源码编译仍在进行中 |

```{note}
vllm-plugin-FL v0.5.0 的发布范围，依据 FEP
[0140](https://github.com/flagos-ai/community/blob/main/fep/sig-framework/0140-vllm-multi-version-platform-compatibility.md)：
在 vLLM 0.24.0 版本线上，本轮完成 Ascend、昆仑芯、燧原、清微与地平线的适配，
摩尔线程、T-Head、海光、沐曦与天数维持 2.2 基线；vLLM 0.32.0 覆盖十家 2.2 周期
厂商加 NVIDIA 与 AMD；上表另列象帝先 EVAS E100/E200，插件 vLLM 0.32.0 分支已文档化其支持，因此共十三平台。

地平线在 FEP 中列为本轮 0.24.0 线的适配对象，但 vllm-plugin-FL 仓库目前尚无
对应的厂商后端、分支或部署指南，因此未列入上述任一表格。
```

## 支持的模型

理论上，如果不涉及不支持的算子，vllm-plugin-FL 可以支持 vLLM 中所有可用的模型。以下模型已经过端到端验证：

| 模型 | 状态 | 示例 |
|-------|--------|---------|
| Qwen3.5-397B-A17B | 支持 | [qwen3_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_5_offline_inference.py) |
| Qwen3-Next-80B-A3B | 支持 | [qwen3_next_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_next_offline_inference.py) |
| Qwen3-4B | 支持 | [offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/offline_inference.py) |
| MiniCPM-o 4.5 | 支持 | [examples/minicpm/](https://github.com/flagos-ai/vllm-plugin-FL/tree/main/examples/minicpm) |
| GLM-5 | 支持 | [glm_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/glm_5_offline_inference.py) |
| Qwen3.5-35B-A3B | 支持 | [qwen3_5_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/qwen3_5_offline_inference.py) |
| BAAI/bge-m3 | 支持 | [bge_m3.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/vllm_fl/models/bge_m3.py) |
| MiniMax-M2.7 | 支持 | [minimax_m27_offline_inference.py](https://github.com/flagos-ai/vllm-plugin-FL/blob/main/examples/minimax_m27_offline_inference.py) |
| Qwen3.6-35B-A3B | 支持 | {ref}`文本 + 图像推理/服务 <run-a-serving-inference-task>` |
| Qwen3.6-27B | 支持 | {ref}`文本 + 图像推理/服务 <run-a-serving-inference-task>` |
| Qwen2.5-1.5B | 支持 | [运行推理任务](run-inference-task.md) |

这些模型使用的调度 API 参见[调度 API 参考](../reference/dispatch-api-reference.md)。插件分支与 vLLM 版本的对应关系参见[安装指南](install.md)中的版本表。

vLLM 0.32.0 版本线在
[`0.5.0-dev` 分支](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/README.md)
中记录了自己的已验证模型集合，在上述模型之外新增 DeepSeek-V4-Flash（ModelSlim
W8A8，Ascend TP8）。若目标平台只在 vLLM 0.32.0 上有文档，规划部署前请先核对该分支
README 的模型列表。
