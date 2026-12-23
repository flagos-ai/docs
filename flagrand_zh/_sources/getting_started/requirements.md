# 环境要求

FlagRAND 是一个纯 Python 包，算子以 Triton kernel 实现。构建它不需要加速卡；运行它需要
受支持的设备以及可用的厂商软件栈。

## 基础要求

| 项目 | 要求 |
| --- | --- |
| Python | 3.10 及以上（`requires-python = ">=3.10"`） |
| 运行时依赖 | `torch` 与 `triton`，由厂商镜像或 FlagTree 提供 |
| 操作系统 | Linux，并具备目标设备所需的厂商驱动与运行时 |
| 打包 | `setuptools>=68` 与 `wheel` |

Triton 模块可以来自厂商 SDK 或 FlagTree 发行包，而不必是独立的 `triton` wheel。正因为如此，
项目在 uv 解析时排除了 `torch` 与 `triton`，让加速卡镜像保留它自己验证过的运行时。

## 设备与原生库要求

运行算子需要与所用厂商软件栈匹配的驱动和运行时；验收基准还额外需要厂商的原生随机数库，因为
它就是性能对照的 baseline：

| 后端 | 设备 | 作为 baseline 的原生库 |
| --- | --- | --- |
| `nvidia` | NVIDIA H20 | `libcurand.so` |
| `iluvatar` | 天数 BI-V150 | CoreX host RNG（记录轮次中为 `libcurand.so`，版本 `10102`） |
| `thead` | PPU-ZW810E | `libacrand.so`（ACRAND），同时可用 `libcurand.so` 做对照 |
| `ascend-cann900` | 华为 Ascend 910C | CANN 随机算子 |
| `metax` | 沐曦 MetaX C550 | `libmcrand.so`，版本值 `100000` |
| `hygon` | 海光 BW1000 | `libhiprand.so`，DTK 26.10 上版本值 `400200`，DTK 26.04 上为 `300200` |

当库不在默认搜索路径时，可以显式指定位置：`FLAGRAND_NVIDIA_CURAND_PATH`、`COREX_HOME`
（也可用 `FLAGRAND_COREX_SDK_ROOT` 或 `COREX_ROOT`）、`FLAGRAND_PPU_CURAND_PATH`、
`FLAGRAND_PPU_ACRAND_PATH`、`FLAGRAND_MCRAND_PATH`、`FLAGRAND_HIPRAND_PATH`。

## 预置环境

`conf/backends.yaml` 记录了 `setup.sh` 使用的 Python、Triton 与 torch 版本。这些是项目
配置过的组合，并不表示其他版本一定不可用：

| 后端 | Python | Triton | torch 与额外依赖 |
| --- | --- | --- | --- |
| `nvidia` | 3.10 | 来自节点镜像 | 继承 system site packages |
| `hygon` | 3.10 | 来自 DTK 镜像 | 继承 system site packages |
| `metax` | 3.10 | 来自 MACA 镜像 | 继承 system site packages |
| `ascend-cann900` | 3.11 | `triton==3.5.0`，随后 `triton_ascend==3.2.1` | `torch==2.10.0+cpu`、`torch-npu==2.10.0`、`numpy<2` |
| `iluvatar` | 3.12 | `triton==3.1.0+corex.4.4.0` | `torch==2.7.1+corex.4.4.0`、`numpy<2` |
| `thead` | 3.12 | `triton==3.5.0+ppu2.0.0.oe` | `torch==2.9.0+ppu2.0.0.oe`、`numpy<2` |

`conf/backends.yaml` 还包含 CoreX 4.5 的一对 wheel
（`triton==3.2.0+corex.4.5.0.20260804`、`torch==2.10.0+corex.4.5.0.20260804`），
在已安装 SDK 报告该版本时使用。

`hygon` 一行写 `3.10` 是因为在 `system_site_packages` 打开时，`setup.sh` 用镜像自带的解释器
创建虚拟环境。目前最新验证过的海光镜像是 DTK 26.10，其中 Python 为 `3.12.13`、PyTorch 为
`2.13.0+dtk2610.2610261432.gefb4e1`、HIP 为 `7.2.26365`、Triton 为 `3.6.0` /
FlagTree `0.7.1a1+hcu3.6`；DTK 26.04（PyTorch `2.10.0`、HIP `6.3.26113`）仍然支持。

```{note}
节点提供的驱动和运行时不会被 pip 替换。如果镜像已经带有匹配的 torch、Triton 或 FlagTree
构建，应直接复用，只安装 FlagRAND 和测试依赖。
```

## 测试与开发要求

- `test` extra：`numpy`、`PyYAML>=6.0,<7`、`pytest>=8.0,<10`。
- `dev` extra：`black>=24.0,<25`、`build>=1.2,<2`、`flake8>=7.1,<8`、
  `isort>=5.13,<7`、`numpy`、`pre-commit>=3.7,<5`、`PyYAML>=6.0,<7`、
  `pytest>=8.0,<10`、`twine>=5.0,<7`。
- `iluvatar` 与 `thead` extra 额外加入 `ninja>=1.11` 和 `setuptools>=68`；
  `iluvatar` 还固定 `numpy<2`，与 CoreX 镜像保持一致。

下一步：[安装 FlagRAND](install.md)。
