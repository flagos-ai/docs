# 安装

**装完得到：** 一个可用的 `flagmega` 命令、与你的芯片匹配的 FlagTree 后端，以及适配 checkpoint 格式所需的 extra。**耗时：** 10–20 分钟，外加 FlagTree 编译时间。

FlagMega 分两层：

1. **FlagTree** 提供 Triton/TLE 工具链与后端运行时。
2. **FlagMega** 是其上的编译器与命令行。

先装 FlagTree，再装 FlagMega。顺序反了的话，`flagmega` 控制台脚本可能解析到内置副本，而不是本仓库的包。

## 环境要求

| 要求 | 说明 |
| --- | --- |
| Linux | x86-64。示例与 CI 均以 Linux 为准。 |
| Python 3.10–3.12 | `requires-python = ">=3.10,<3.13"`。 |
| PyTorch | 与你的 GPU 和 FlagTree 后端匹配的版本，单独安装。 |
| FlagTree | 打开 TLE、处于指定版本（见下）的构建。 |
| GPU | 编译到设备代码与执行时需要。编写 IR 与 `verify` 不需要 GPU，但包仍会导入 FlagTree 的 Triton。 |

## 第 1 步 — FlagTree

参考版本固定在 `ci/flagtree-ref.txt`：`ab48b423cc60668e0e8559645947f22a3781be43`。CI 为该版本构建一个 wheel 并复用缓存。

### NVIDIA

```sh
git clone https://github.com/flagos-ai/FlagTree.git
git -C FlagTree checkout ab48b423cc60668e0e8559645947f22a3781be43
python -m pip install -r FlagTree/python/requirements.txt
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

`env -u FLAGTREE_BACKEND` 确保残留的 AMD 设置不会漏进 NVIDIA 构建；`FLAGTREE_TLE=1` 打开 FlagMega 生成 kernel 所需的 Triton Language Extensions。

若使用 CI 预构建 wheel，务必用同一版本、对应后端的 wheel。不要混用版本：target 行为与生成源码都可能变化。

### AMD

使用 ROCm 版 PyTorch，并在构建/安装 FlagTree 时选择 AMD 后端：

```sh
export FLAGTREE_BACKEND=amd
python -m pip install ./FlagTree
```

ROCm 的 `gfx1100`（RDNA3）与 `gfx1201`（RDNA4）是已验证目标，映射见[目标](../user_guide/targets.md)。

### 分布式（NVIDIA）

NVIDIA 多卡执行需要带 FlagCX 构建的 FlagTree，而 FlagCX 又需要 NCCL SDK。后端构建要求见 FlagTree 仓库的说明。

## 第 2 步 — FlagMega

在 FlagMega 仓库内：

```sh
python -m pip install -e .
flagmega --help
```

按 checkpoint 格式安装对应 extra；要跑测试再装 test extra：

| Extra | 增加 | 适用场景 |
| --- | --- | --- |
| `.[safetensors]` | `safetensors` | 目录式 checkpoint（Llama、Qwen、GLM） |
| `.[gguf]` | `gguf` | GGUF checkpoint（量化示例） |
| `.[chat]` | `transformers` | chat 工具的 tokenizer |
| `.[test]` | `pytest`、`pytest-xdist`、`safetensors` | 跑测试套件 |

```sh
python -m pip install -e '.[safetensors]'
# 或
python -m pip install -e '.[gguf]'
# 或
python -m pip install -e '.[test]'
```

`python -m flagmega ...` 等价于 `flagmega ...`。若想禁用 FlagTree 的控制台入口及其额外安装依赖、只使用本仓库的命令行，可用 `FLAGTREE_FLAGMEGA=0` 安装 FlagTree。

## 第 3 步 — 校验安装

```sh
flagmega --help
python -m flagmega --help
```

两者应打印相同的命令列表。接着跑[快速开始](quickstart.md)里的无 GPU 路径：构建一个小 IR 模块、校验、查看。

GPU 安装成功的另一个标志是 `flagmega compile --target <your-target>` 能走到该 target 的代码生成。首次编译较慢，因为 FlagTree 要把 kernel 编译一次。

## 后端与目标矩阵

| 后端 | Target | 典型硬件 | PyTorch |
| --- | --- | --- | --- |
| NVIDIA | `nvidia-sm90`、`nvidia-sm89`、`nvidia-sm120` | H100/H800、L40S/RTX 4090、RTX 50 系列 | CUDA 版 |
| AMD | `amd-gfx1100`、`amd-gfx1201` | RDNA3（RX 7900 / W7900）、RDNA4（RX 9070） | ROCm 版 |
| Iluvatar | `iluvatar-bi-v150` | BI-V150 | 厂商版 |

命令行默认 `--target nvidia-sm90`。脚本里务必显式传 `--target`；默认值只是便利，不是自动探测。

## 升级

```sh
git -C FlagTree checkout <new-revision>
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install --force-reinstall ./FlagTree
python -m pip install -e '.[safetensors]'
```

FlagTree 之后重装 FlagMega，保证入口与依赖一致。若某 target 的生成源码变了，请重新生成产物而不是复用旧的；manifest 记录了 target 与代码生成后端，校验会拒绝过期分区。

## 常见安装问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 导入 `triton` 时报 `GLIBCXX_3.4.30 not found` | 环境里的 `libstdc++` 比 FlagTree wheel 期望的旧 | 换更新的工具链，或装兼容的 Conda `libstdcxx-ng`。 |
| `flagmega: command not found` | 控制台脚本未安装，或环境未激活 | `python -m pip install -e .`；退回用 `python -m flagmega`。 |
| `No module named flagmega` | 在仓库外运行且未安装 | 从仓库安装，或仅开发时设 `PYTHONPATH=src`。 |
| 升级后 FlagTree 导入报错 | 版本混用或 wheel 过期 | 在指定版本重建/重装 FlagTree，再重装 FlagMega。 |

## 下一步

- [快速开始](quickstart.md) — 用 IR 验证安装，无需 GPU。
- [流水线](../user_guide/pipeline.md) — 编译器接下来做什么。
- [目标](../user_guide/targets.md) — 已注册 target 与代码生成后端。
