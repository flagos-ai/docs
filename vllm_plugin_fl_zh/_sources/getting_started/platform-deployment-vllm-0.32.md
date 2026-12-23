# vLLM 0.32 各平台部署指南

FlagOS 2.3 将 vLLM 0.32.0 作为 vllm-plugin-FL 的主发布目标。vLLM 0.32.0
适配位于插件仓库的 `0.5.0-dev` 分支；`main` 分支继续对应 vLLM 0.24.0。每个受支持
平台在该分支上都有一份部署指南，镜像、驱动、PyTorch、FlagTree、FlagGems、FlagCX
和 vLLM 软件包的实际组合以该平台的部署指南为准，本页只做汇总。

版本与硬件总览参见[要求](requirements.md)；vLLM 0.24.0 的通用安装流程参见
[安装运行推理任务所需的软件](install.md)。

## 开始之前

- 选择与 vLLM 版本匹配的插件分支。[安装指南](install.md)中的版本表列出了对应
  关系；`0.5.0-dev` 是唯一对应 vLLM 0.32.0 的分支。
- 从平台指南开始。平台指南固定了经过联合验证的容器镜像与依赖组合。不要跨平台
  混用软件包：各厂商发布的版本带有 `0.32.0+empty`、`0.32.0+flagos` 等后缀，
  彼此不通用。
- NVIDIA 使用官方 vLLM 0.32 CUDA 完整发行版及其原生扩展；非 NVIDIA 平台按各自
  指南使用厂商软件包或 `empty` 目标。
- ARM64 CPU 推理目前只覆盖 vLLM 0.24.0，该分支未记录 vLLM 0.32.0 上的 ARM64
  CPU 验证。

## 支持平台

`0.5.0-dev` 分支上提供以下平台的部署指南。

| 平台 | 文档中的硬件 | 说明 | 指南 |
|----------|---------------------|-------|-------|
| NVIDIA | CUDA GPU，包含 A100 与 H20 | 官方 vLLM 0.32 CUDA 完整发行版；上游 V1、V2 runner | [NVIDIA](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/nvidia.md) |
| Ascend | 910C | CANN 9.0.0 与 HCCL；固定镜像中使用 V2 runner | [Ascend](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/ascend.md) |
| MetaX | C550 | | [MetaX](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/metax.md) |
| T-Head | PPU ZW810E | | [T-Head](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/thead.md) |
| Iluvatar | CoreX BI-V150 | | [Iluvatar](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/iluvatar.md) |
| 燧原 | S60 | GCU 后端（`gcu`） | [Enflame](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/enflame.md) |
| 摩尔线程 | MUSA S5000 | | [MUSA](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/musa.md) |
| 海光 | BW1000 | | [Hygon](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/hygon.md) |
| 昆仑芯 | P800 | 厂商 vLLM 软件包 `0.32.0+flagos` | [Kunlunxin](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/kunlunxin.md) |
| AMD | Radeon PRO W7900D（gfx1100） | | [AMD](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/amd.md) |
| 曦望 | PTPU | | [Sunrise](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/sunrise.md) |
| 清微智能 | TX8110 / TXDA 81 | 仅支持 eager 执行 | [Tsingmicro](https://github.com/flagos-ai/vllm-plugin-FL/blob/0.5.0-dev/docs/usage/tsingmicro.md) |

表中的支持范围以各指南记录的硬件、模型、执行模式和软件栈为限，不代表上游所有
模型或所有 graph 配置在每个平台上都可用。

## 平台指南的组织方式

所有指南结构一致，因此新芯片的部署可以对照已知平台来阅读：

1. 运行时要求表，固定加速卡、主机驱动、容器运行时、Python、vLLM 软件包、
   PyTorch、FlagTree/Triton、FlagGems、FlagGems-vllm 以及可选 FlagCX 的版本。
2. 拉取预构建镜像的命令；需要认证时先在拉取前登录镜像仓库。
3. 在容器内以便捷方式从自己的代码检出安装插件，且不改动预装依赖集合。
4. 启动 OpenAI 兼容服务的 `vllm serve` 命令，以及用于验证的请求。
5. 该平台的验证范围：验证过哪些模型、在哪种执行模式下验证，以及明确不在范围内
   的内容。

## 已验证的软件栈

下面三个软件栈在其指南中都有完整记录，列在此处是为了说明各平台固定版本之间的
差异程度。

| 组件 | NVIDIA | Ascend 910C | 昆仑芯 P800 |
|-----------|--------|-------------|----------------|
| vLLM | 官方 CUDA 完整发行版 `0.32.0` | `0.32.0+empty` | `0.32.0+flagos` |
| Python | 来自 CUDA CI 镜像 | `3.11.15` | `3.10` |
| PyTorch | 来自 CUDA CI 镜像 | `2.10.0+cpu` / torch-npu `2.10.0` | `2.9.0+cu129` |
| Triton 提供方 | FlagTree，Triton `3.6.0` | FlagTree `0.7.0+ascend3.5`，Triton `3.5.1` | FlagTree `0.7.0+xpu3.6`，Triton `3.6.0` |
| FlagGems | 开发提交 | `5.4.0` | `5.4.0` |
| FlagGems-vllm | `v0.2.0` | `v0.2.0` 并含 Ascend V2 sampling backport | `v0.2.0` 并含昆仑芯 V2 sampling 修复 |
| 可选 FlagCX | 不设置（使用 NCCL） | `0.14.1+cann9.0.0.910c` | `0.14.1+xre5.37.1` |

镜像地址同样存在差异：NVIDIA 使用
`harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-cuda-ci`，Ascend 与昆仑芯
使用各自的 digest 固定镜像。每次部署都应记录解析后的镜像 digest 与插件提交；
NVIDIA 镜像在 `/opt/fl-ci/provenance.json` 中记录源码与 wheel 来源。

## 执行模式

- eager 执行始终可用，通过 `--enforce-eager` 选择。清微智能指南将 eager 记录为
  唯一支持的模式。
- graph 执行与平台相关。Ascend 使用原生 `FULL_DECODE_ONLY` 捕获；昆仑芯对不
  超过 8 的 batch 使用原生 full-decode 捕获，prefill 与更大 batch 走 eager。
- `VLLM_USE_V2_MODEL_RUNNER` 在同时提供 V1 与 V2 runner 的平台上选择上游
  runner。指南中显式设置了该变量时，以指南为准，不要沿用默认值。

## vLLM 0.32 部署中的 FlagCX

FlagCX 是可选组件。`FLAGCX_PATH` 未设置时，张量并行集合通信用厂商原生库——NVIDIA
用 NCCL，Ascend 用 HCCL。当 `FLAGCX_PATH` 指向 FlagCX 构建目录或 wheel 解包布局
时，插件改用 FlagCX 设备通信器，而 PyTorch 进程组仍使用原生库。Ascend 指南记录了
经过验证的 FlagCX 配置，包括 wheel 校验和以及用于 graph 捕获的 stream patch。

在运行中的服务之上做算子级测量，参见[算子 profiling](operator-profiling.md)。
