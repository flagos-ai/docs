# 安装

**你将获得：** 可用的 `flagmega` 命令、正确的 FlagTree 后端，以及你的 checkpoint 格式所需的
extras。**耗时：** 10–20 分钟，另加 FlagTree 的构建时间。

FlagMega 分两层：

1. **FlagTree** 提供 Triton/TLE 工具链与后端运行时。
2. **FlagMega** 是其上的编译器与 CLI。

**先**装 FlagTree，**再**装 FlagMega。顺序颠倒时，`flagmega` 这个 console script 可能解析到
打包的那份副本，而不是本 checkout 的包。

## 需求

| 需求 | 说明 |
| --- | --- |
| Linux | NVIDIA 与 AMD 示例使用 x86-64。Ascend 示例同时支持 aarch64。 |
| Python 3.10+ | 包声明 `requires-python = ">=3.10"`。在 Python 3.13+、`riscv64` 与 Windows ARM64 上，安装会跳过编译器固定版本的 `ortools` 依赖。 |
| PyTorch | 与你的 GPU 和 FlagTree 后端匹配的构建。单独安装。 |
| FlagTree | 带 TLE、且位于下面固定 revision 的构建。 |
| GPU | 下降到设备代码与执行需要 GPU。写 IR 和 `verify` 不需要，但包仍会 import FlagTree 的 Triton。 |

## 第 1 步 —— FlagTree

参考 revision 固定在 [`ci/flagtree-ref.txt`](https://github.com/flagos-ai/FlagMega/blob/main/ci/flagtree-ref.txt)：
[`ab48b423cc60668e0e8559645947f22a3781be43`](https://github.com/flagos-ai/FlagTree/commit/ab48b423cc60668e0e8559645947f22a3781be43)。
CI 为该 revision 构建一个 wheel，并从缓存复用。

### NVIDIA

```sh
git clone https://github.com/flagos-ai/FlagTree.git
git -C FlagTree checkout ab48b423cc60668e0e8559645947f22a3781be43
python -m pip install -r FlagTree/python/requirements.txt
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

`env -u FLAGTREE_BACKEND` 确保残留的 AMD 设置不会泄漏进 NVIDIA 构建。`FLAGTREE_TLE=1`
启用 FlagMega 生成的 kernel 所使用的 Triton Language Extensions。

如果你使用 CI 的预构建 wheel，请用恰好由该 revision、为你的后端构建的 wheel。不要混用
revision：target 行为与生成的源码都可能变化。

### AMD

使用 ROCm 版 PyTorch 构建，并在构建或安装 FlagTree 时选择 AMD 后端：

```sh
export FLAGTREE_BACKEND=amd
python -m pip install ./FlagTree
```

ROCm 的 `gfx1100`（RDNA3）、`gfx1151`（RDNA3.5 / Ryzen AI Max 395，通过 `--codegen-backend cpp`）
与 `gfx1201`（RDNA4）是已验证的 target。映射见[目标](../design/03-targets-and-codegen.md)。

### Ascend

使用 CANN 以及匹配的 PyTorch 与 torch-npu 构建。用 `FLAGTREE_BACKEND=ascend` 和
[FlagTree PR #1968](https://github.com/flagos-ai/FlagTree/pull/1968) 的 TLE mesh 支持来构建 FlagTree。
checkpoint 与编译命令见 [Ascend 示例](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/ascend-910-q4_0)。

### 分布式（NVIDIA）

NVIDIA 多卡执行需要带 FlagCX 的 FlagTree 构建，而 FlagCX 又需要 NCCL SDK。后端构建要求见
[FlagTree 安装说明](https://github.com/flagos-ai/FlagTree/tree/ab48b423cc60668e0e8559645947f22a3781be43#readme)。

## 第 2 步 —— FlagMega

在 FlagMega checkout 中：

```sh
python -m pip install -e .
flagmega --help
```

按你的 checkpoint 格式安装对应 extra；要跑测试就再装 test extra：

| Extra | 增加 | 何时使用 |
| --- | --- | --- |
| `.[safetensors]` | `safetensors` | 目录型 checkpoint（Llama、Qwen、GLM） |
| `.[gguf]` | `gguf` | GGUF checkpoint（量化示例） |
| `.[chat]` | `transformers` | chat helper 的 tokenizer |
| `.[test]` | `pytest`、`pytest-xdist`、`safetensors` | 运行测试套件 |

```sh
python -m pip install -e '.[safetensors]'
# or
python -m pip install -e '.[gguf]'
# or
python -m pip install -e '.[test]'
```

`python -m flagmega ...` 等价于 `flagmega ...`。如果你想禁用 FlagTree 的 console 入口点及其
额外安装依赖、只用本 checkout 的 CLI，请用 `FLAGTREE_FLAGMEGA=0` 安装 FlagTree。

## 第 3 步 —— 验证安装

```sh
flagmega --help
python -m flagmega --help
```

两者应打印同一份命令列表。然后跑[快速开始](quickstart.md)里的无 GPU 路径：它会构建一个小的
IR module、verify 并 inspect。

成功的 GPU 安装还意味着 `flagmega compile --target <your-target>` 能到达该 target 的 codegen。
第一次编译较慢，因为 FlagTree 要编译一次 kernel。

## 后端与 target 矩阵

| 后端 | Target | 典型硬件 | PyTorch |
| --- | --- | --- | --- |
| NVIDIA | `nvidia-sm90`、`nvidia-sm89`、`nvidia-sm120` | H100/H800、L40S/RTX 4090、RTX 50 系列 | CUDA 构建 |
| AMD | `amd-gfx1100`、`amd-gfx1151`、`amd-gfx1201` | RDNA3（RX 7900 / W7900）、RDNA3.5（Ryzen AI Max 395 / Radeon 8060S）、RDNA4（RX 9070） | ROCm 构建 |
| Ascend | `ascend-910` | Ascend 910B / 910C | 带 torch-npu 的 CANN |
| Enflame | `enflame-gcu400` | GCU400 | 带 TLE 的 FlagTree `gcu` 后端 |
| Hexagon | `hexagon-v73`、`hexagon-v81` | QCS9075、Snapdragon X2 Elite Extreme | 带 ggml-flagos 的 llama.cpp；见 [Hexagon](../guides/hexagon.md) |
| Iluvatar | `iluvatar-mr100` | MR100（MR-V100） | 厂商构建 |
| Iluvatar | `iluvatar-bi-v150` | BI-V150 | 厂商构建 |

CLI 默认 `--target nvidia-sm90`。在脚本里始终显式传 `--target`；默认值只是便利，不是探测机制。

## 更新

```sh
git -C FlagTree checkout <new-revision>
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install --force-reinstall ./FlagTree
python -m pip install -e '.[safetensors]'
```

在 FlagTree 之后重装 FlagMega，让入口点与依赖保持一致。如果某个 target 的生成源码变了，
请重新生成 artifact 而不是复用旧的；manifest 记录了 target 与 codegen 后端，verification
会拒绝过期的 section。

## 常见安装失败

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| import `triton` 时报 `GLIBCXX_3.4.30 not found` | 环境的 `libstdc++` 比 FlagTree wheel 期望的旧 | 使用更新的工具链或兼容的 Conda `libstdcxx-ng`；见[故障排查](../troubleshooting.md)。 |
| `flagmega: command not found` | console script 未安装，或环境未激活 | `python -m pip install -e .`；用 `python -m flagmega` 作为兜底。 |
| `No module named flagmega` | 未安装就在 checkout 外运行 | 从 checkout 安装，或仅在开发时设置 `PYTHONPATH=src`。 |
| 升级后 FlagTree import 报错 | revision 混用或 wheel 过期 | 在固定 revision 上重建/重装 FlagTree，然后重装 FlagMega。 |

## 下一步

- [快速开始](quickstart.md) —— 用 IR 证明安装可用，不需要 GPU。
- [第一个模型](first-model.md) —— 编译并运行一个真实 checkpoint。
- [故障排查](../troubleshooting.md) —— 安装不配合时看这里。
