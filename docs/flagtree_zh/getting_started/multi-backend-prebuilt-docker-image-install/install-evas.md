[<a href="../../../flagtree_en/getting_started/multi-backend-prebuilt-docker-image-install/install-evas.html">英文版</a>|中文版]

## 💫 EVAS Intelligence（奕行智能）[evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/)3.6

- 基于 Triton 3.6，x64
- 编译器目标档位 `EPOCH100`：两个 die、每 die 四个 cluster、每 cluster 四个 worker、1024 位向量宽度
- 该后端暂未发布预编译镜像或 wheel 包：请从源码构建 FlagTree，并部署到 EVAS SDK 环境中

### 1. 快速开始

普通 `@triton.jit` kernel 先经 FLIR 下降为 Linalg、SDK `kernel` 操作与 memref，再由 EvoFC 与 `evcc` 编译。源码构建不需要 SDK；编译设备 ELF 并启动 kernel 时才需要。

- Ubuntu 22.04 宿主、x64、CPython 3.10–3.14。发版 wheel 需与打包 SDK 运行时的 Python ABI 匹配
- 需单独安装 EVAS SDK（HGSS、VISA、`evcc`、`jax_plugins/epu` 等 EvoFC 工具、启用 C++11 ABI 的 `torch` 与 `torch-lpu`）
- 需设置 `EVAS_SDK_ROOT` 指向解压后的 SDK 根目录，FlagTree 不做 SDK 路径自动探测
- 宿主使用非默认 GCC 安装时，需显式设置 `EVAS_GCC_INSTALL_DIR`，FlagTree 不做 GCC 自动探测

### 2. 从源码构建

#### 2.1 准备宿主工具

```shell
sudo apt-get update
sudo apt-get install -y build-essential git python3.10-dev python3.10-venv \
  zlib1g-dev libzstd-dev libtinfo5 libuuid1
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r python/requirements.txt 'pybind11-stubgen>=0.16.1'
```

#### 2.2 构建 FlagTree wheel

```shell
cd ${YOUR_CODE_DIR}/FlagTree
git checkout main
PYTHON="$VIRTUAL_ENV/bin/python" MAX_JOBS=8 \
  bash third_party/evas/scripts/build_flagtree_evas.sh --wheel
```

wheel 默认输出到 `dist/`，可用 `WHEEL_DIR` 修改输出目录（相对路径以 FlagTree 根目录为基准）。使用 `--editable` 做开发模式安装；使用 `--check` 仅检查源码、Python 构建依赖、FLIR 源码与 LLVM/MLIR 配置，不下载也不编译。网络可用时 LLVM 与固定版本的 FLIR 检出会自动获取；`LLVM_SYSPATH` 可复用本地兼容的 LLVM/MLIR 安装，`TRITON_OFFLINE_BUILD=ON` 用于离线构建。该后端的 `TRITON_BUILD_PROTON` 默认为 `OFF`。

#### 2.3 配置 SDK 环境

构建脚本不安装 SDK 及其 Python 包。SDK 解压后的目录结构如下：

```text
<SDK_ROOT>/
  base_env/hgss/
    bin/evcc
    bin/ev-clang
    include/
    dev/include/devrt/
    misc/include/
    lib/
  application/visa/include/
```

准备与打包 SDK 的 Python ABI 匹配的虚拟环境并安装 SDK 自带的包，然后在 Bash 中激活会话：

```shell
python3 -m venv /absolute/path/to/sdk-venv
/absolute/path/to/sdk-venv/bin/python -m pip install --no-index \
  --find-links /absolute/path/to/sdk-python-wheels \
  torch torch-lpu epu

source third_party/evas/scripts/env_evas.sh \
  /absolute/path/to/sdk-root /absolute/path/to/sdk-venv
```

该脚本在激活前会检查 SDK 目录结构、虚拟环境与编译器工具对，随后导出 `EVAS_SDK_ROOT`、`FLAGTREE_BACKEND=evas`、`TRITON_BUILD_PROTON=OFF` 与 `PYTHONNOUSERSITE=1`，并配置 `PATH`、SDK 与 torch-lpu 的库路径以及静态 TLS 预留。可选的第三个参数用于指定同时包含 `fc-opt` 与 `fc-translate` 的目录。

将 wheel 安装到该环境：

```shell
bash third_party/evas/scripts/deploy_evas.sh \
  --sdk-root /absolute/path/to/sdk-root \
  --venv /absolute/path/to/sdk-venv \
  --wheel /absolute/path/to/flagtree-wheel.whl
```

该脚本以 `--no-index --no-deps --force-reinstall` 仅安装指定的 wheel，随后检查 wheel 内容、所需 SDK 包是否齐备、是否存在冲突的 Triton 安装，并验证导入、`FLAGTREE_BACKEND`、`GPUTarget("evaca", "epoch100", 0)` 路由与 EvoFC 流水线。

#### 2.4 运行 kernel

```python
import torch
import torch_lpu
import triton
import triton.language as tl

@triton.jit
def add(x, y, out, n, BLOCK: tl.constexpr):
    offsets = tl.program_id(0) * BLOCK + tl.arange(0, BLOCK)
    mask = offsets < n
    a = tl.load(x + offsets, mask, other=0)
    b = tl.load(y + offsets, mask, other=0)
    tl.store(out + offsets, a + b, mask)

n, block = 1000, 128
x = torch.ones(n, device="lpu", dtype=torch.float32)
y = torch.ones_like(x)
out = torch.empty_like(x)
add[(triton.cdiv(n, block),)](x, y, out, n, BLOCK=block)
torch.testing.assert_close(out.cpu(), torch.full((n,), 2.0))
```

PyTorch 设备仍为 `lpu`；框架设备索引选择的是逻辑 LPU 设备，而非物理 die。该 kernel 不含 die 相关内建指令，普通启动会自动采用双 die 调度与本地窗口规划，在本地访问无法证明时回退到共享整缓冲区桥接路径。

### 3. 测试与验证

安装 `flagtree` 后，可用如下命令检查：

```shell
python3 -m pip show flagtree
```

在 FlagTree 根目录运行后端回归套件：

```shell
# 轻量 standalone 运行时与打包检查（无需 Triton 构建，也无需 SDK）
bash third_party/evas/scripts/test_evas.sh --standalone

# 完整宿主回归（MLIR lit + 全量宿主 pytest）
bash third_party/evas/scripts/test_evas.sh --host

# 真实 EVAS SDK ELF 编译门禁
bash third_party/evas/scripts/test_evas.sh --sdk --sdk-root /absolute/path/to/sdk-root
```

完整参数与当前支持边界见 [evas3.6 后端测试](https://github.com/flagos-ai/FlagTree/blob/main/.github/workflows/evas3.6-build-and-test.yml) 与 [EVAS 后端 README](https://github.com/flagos-ai/FlagTree/blob/main/third_party/evas/README.rst)。
