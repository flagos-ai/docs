# 安装

**完成本页后你将获得：** 可用的 `flagmega` 命令、匹配硬件的 FlagTree 后端，以及对应
checkpoint 格式所需的扩展依赖。**预计耗时：** 10–20 分钟（另加 FlagTree 编译时间）。

FlagMega 由两层组成：

1. **FlagTree** 提供 Triton/TLE 工具链与底层后端运行时。
2. **FlagMega** 是构建在其上的编译器与 CLI。

请**先装 FlagTree，再装 FlagMega**。如果顺序反了，`flagmega` 控制台命令可能会解析到
随包附带的副本，而不是当前源码仓库中的版本。

## 环境要求

| 要求 | 说明 |
| --- | --- |
| Linux | NVIDIA 与 AMD 示例基于 x86-64；Ascend 示例同时支持 aarch64。 |
| Python 3.10+ | 包声明 `requires-python = ">=3.10"`。在 Python 3.13+、`riscv64` 与 Windows ARM64 上，安装会自动跳过编译器固定的 `ortools` 依赖。 |
| PyTorch | 与你的 GPU 和 FlagTree 后端匹配的构建版本，需单独安装。 |
| FlagTree | 开启 TLE 且位于固定 revision（见下文）的构建版本。 |
| GPU | 编译为设备代码以及实际执行时需要 GPU。仅编写 IR 与运行 `verify` 不需要 GPU，但导入包时仍会加载 FlagTree 的 Triton。 |

## 步骤 1 —— 安装 FlagTree

参考 revision 固定记录在 [`ci/flagtree-ref.txt`](https://github.com/flagos-ai/FlagMega/blob/main/ci/flagtree-ref.txt)：
[`ab48b423cc60668e0e8559645947f22a3781be43`](https://github.com/flagos-ai/FlagTree/commit/ab48b423cc60668e0e8559645947f22a3781be43)。
CI 会为该 revision 构建单个 wheel 并缓存复用。

### NVIDIA

```sh
git clone https://github.com/flagos-ai/FlagTree.git
git -C FlagTree checkout ab48b423cc60668e0e8559645947f22a3781be43
python -m pip install -r FlagTree/python/requirements.txt
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

`env -u FLAGTREE_BACKEND` 用于避免环境中残留的 AMD 配置影响 NVIDIA 构建；`FLAGTREE_TLE=1`
用于启用 FlagMega 生成 kernel 所需的 Triton Language Extensions。

如果使用 CI 预编译的 wheel，请确保它严格对应上述 revision 与你的后端。切勿混用不同
revision，否则 target 行为和生成源码可能发生变化。

### AMD

请使用 ROCm 版本的 PyTorch，并在构建或安装 FlagTree 时选择 AMD 后端：

```sh
export FLAGTREE_BACKEND=amd
python -m pip install ./FlagTree
```

已验证的 ROCm target 包括 `gfx1100`（RDNA3）、`gfx1151`（RDNA3.5 / Ryzen AI Max 395，通过
`--codegen-backend cpp`）和 `gfx1201`（RDNA4）。完整映射见[目标与代码生成](../design/03-targets-and-codegen.md)。

### Ascend

请使用 CANN 以及与之匹配的 PyTorch 和 torch-npu 版本。构建 FlagTree 时设置
`FLAGTREE_BACKEND=ascend`，并包含来自
[FlagTree PR #1968](https://github.com/flagos-ai/FlagTree/pull/1968) 的 TLE mesh 支持。
checkpoint 准备与编译命令见 [Ascend 示例](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/ascend-910-q4_0)。

### 分布式（NVIDIA）

NVIDIA 多卡执行要求 FlagTree 启用 FlagCX 构建，而 FlagCX 依赖 NCCL SDK。各后端的具体构建
依赖见 [FlagTree 构建说明](https://github.com/flagos-ai/FlagTree/tree/ab48b423cc60668e0e8559645947f22a3781be43#readme)。

## 步骤 2 —— 安装 FlagMega

在 FlagMega 源码仓库根目录执行：

```sh
python -m pip install -e .
flagmega --help
```

按你的 checkpoint 格式安装对应 extra；如需跑测试，再安装 test extra：

| Extra | 附加依赖 | 适用场景 |
| --- | --- | --- |
| `.[safetensors]` | `safetensors` | 目录形式 checkpoint（Llama、Qwen、GLM） |
| `.[gguf]` | `gguf` | GGUF checkpoint（量化示例） |
| `.[chat]` | `transformers` | 对话助手的 tokenizer |
| `.[test]` | `pytest`, `pytest-xdist`, `safetensors` | 运行测试套 |

```sh
python -m pip install -e '.[safetensors]'
# or
python -m pip install -e '.[gguf]'
# or
python -m pip install -e '.[test]'
```

`python -m flagmega ...` 与 `flagmega ...` 等价。如果希望禁用 FlagTree 自带的控制台入口
及其额外安装依赖、只使用当前仓库的 CLI，可在安装 FlagTree 时设置 `FLAGTREE_FLAGMEGA=0`。

## 步骤 3 —— 验证安装

```sh
flagmega --help
python -m flagmega --help
```

两条命令应当输出完全一致的子命令列表。随后可以运行[快速开始](quickstart.md)中的无 GPU
流程：构建一个小型 IR 模块，执行 `verify` 并 `inspect`。

对于 GPU 环境，安装成功也意味着 `flagmega compile --target <your-target>` 可以正常走到目标
后端的 codegen。首次编译会慢一些，因为 FlagTree 需要首次编译 kernel。

## 后端与目标矩阵

| 后端 | Target | 典型硬件 | PyTorch |
| --- | --- | --- | --- |
| NVIDIA | `nvidia-sm90`, `nvidia-sm89`, `nvidia-sm120` | H100/H800, L40S/RTX 4090, RTX 50 系列 | CUDA 构建 |
| AMD | `amd-gfx1100`, `amd-gfx1151`, `amd-gfx1201` | RDNA3 (RX 7900 / W7900), RDNA3.5 (Ryzen AI Max 395 / Radeon 8060S), RDNA4 (RX 9070) | ROCm 构建 |
| Ascend | `ascend-910` | Ascend 910B / 910C | CANN + torch-npu |
| Enflame | `enflame-gcu400` | GCU400 | 开启 TLE 的 FlagTree `gcu` 后端 |
| Hexagon | `hexagon-v73`, `hexagon-v81` | QCS9075, Snapdragon X2 Elite Extreme | llama.cpp + ggml-flagos；见 [Hexagon 指南](../guides/hexagon.md) |
| Iluvatar | `iluvatar-mr100` | MR100 (MR-V100) | 厂商定制构建 |
| Iluvatar | `iluvatar-bi-v150` | BI-V150 | 厂商定制构建 |

CLI 默认值为 `--target nvidia-sm90`。在脚本中请始终显式传入 `--target`；默认值仅图方便，
并不会自动探测硬件。

## 更新版本

```sh
git -C FlagTree checkout <new-revision>
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install --force-reinstall ./FlagTree
python -m pip install -e '.[safetensors]'
```

更新 FlagTree 后请重新安装 FlagMega，以保持入口脚本和依赖一致。如果目标后端的生成源码有
变化，请重新生成 artifact 而不是复用旧产物；manifest 中记录了 target 和 codegen 后端，
验证阶段会拒绝过期的 section。

## 常见安装故障

| 现象 | 原因 | 解决方法 |
| --- | --- | --- |
| 导入 `triton` 时提示 `GLIBCXX_3.4.30 not found` | 当前环境的 `libstdc++` 比 FlagTree wheel 期望的版本旧 | 换用新版工具链或兼容的 Conda `libstdcxx-ng`；见[故障排查](../troubleshooting.md)。 |
| `flagmega: command not found` | 尚未安装控制台脚本，或未激活对应环境 | 执行 `python -m pip install -e .`；也可用 `python -m flagmega` 作为备选。 |
| `No module named flagmega` | 未安装包却在仓库目录外运行 | 在仓库中执行安装，或在开发调试时临时设置 `PYTHONPATH=src`。 |
| 升级后 FlagTree 导入报错 | 混用了不同 revision 或残留旧 wheel | 按固定 revision 重新构建/安装 FlagTree，再重装 FlagMega。 |

## 下一步

- [快速开始](quickstart.md) —— 无需 GPU，通过 IR 验证安装。
- [跑通第一个模型](first-model.md) —— 编译并运行真实 checkpoint。
- [故障排查](../troubleshooting.md) —— 安装遇到异常时查阅。
