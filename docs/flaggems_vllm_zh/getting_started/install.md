# 安装 FlagGems-vLLM

FlagGems-vLLM 是纯 Python 的 `setuptools` 包,运行在厂商提供的 PyTorch/Triton/vLLM 栈之上。它**不**声明也不安装 PyTorch、Triton、FlagTree 或 vLLM 本身——这些必须与目标加速器匹配,由后端镜像或 `tools/setup.sh` 安装。

## 前置条件

### Python

包元数据支持 Python ≥ 3.8。`src/flaggems_vllm/backends.yaml` 中的后端注册表固定了各厂商工具链验证过的版本(目前为 3.10、3.11 或 3.12)。

### 构建工具

```bash
python -m pip install -U "setuptools>=64,<82" wheel packaging pybind11
```

### FlagGems 依赖

**FlagGems-vLLM 依赖 FlagGems。** 多个算子在内部调用 FlagGems 的通用算子。从 FlagOS 索引安装匹配的 `flag-gems` 版本(当前文档与 CI 使用 5.4.0):

```bash
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
```

当厂商镜像已提供 PyTorch/NumPy 时使用 `--no-deps`。在干净环境中,显式安装 FlagGems 的少量纯 Python 依赖(`packaging`、`PyYAML`、`sqlalchemy`)。

### PyTorch、Triton 与 vLLM

安装 FlagGems-vLLM **之前**,先安装与目标加速器兼容的 PyTorch、编译器和 vLLM。NVIDIA 示例:

```bash
python -m pip install torch torchvision torchaudio \
  --index-url https://download.pytorch.org/whl/cu128
```

其他后端请遵循厂商的 PyTorch/Triton 安装说明。经过验证的组合记录在 `src/flaggems_vllm/backends.yaml`(`deps`、`triton`、`flagtree`、`vllm` 字段);这是 `tools/setup.sh` 使用的唯一可信来源。

存在 `flagtree:` 固定版本时优先使用 FlagTree 而非原生 Triton。FlagTree 提供多个算子快路径使用的 TLE(warp 专业化)扩展;没有它算子会回退到可移植内核,结果正确但速度明显变慢。

## 快速安装

```bash
python -m pip install -U "setuptools>=64,<82" wheel packaging
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
python -m pip install --no-build-isolation -e .
```

## 从源码安装

```bash
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm

# 开发/可编辑安装
python -m pip install --no-build-isolation -e .

# 带基础测试依赖(后端无关)
python -m pip install --no-build-isolation -e '.[test]'

# 仅 NVIDIA(额外安装 cupy-cuda12x)
python -m pip install --no-build-isolation -e '.[test,test-nvidia]'
```

`[test]` 安装 `pytest`、`scipy`、`einops`、`distro`。仅 CUDA 使用的 `cupy-cuda12x` 放在单独的 `[test-nvidia]` extra 中,避免非 NVIDIA 后端把 CUDA wheel 拉进厂商环境。

## 使用 `tools/setup.sh` 的多后端安装

`tools/setup.sh` 读取 `src/flaggems_vllm/backends.yaml`,创建 `uv` 虚拟环境,安装厂商 torch 栈、vLLM、FlagGems 和 FlagGems-vLLM,可选地用 FlagTree 替换 Triton,并把厂商环境写入 `.venv/bin/activate`。

### 列出后端

```bash
bash tools/setup.sh --list
```

常用 profile 与别名:

| 别名 | Profile | 厂商 | vLLM 来源 |
| --- | --- | --- | --- |
| `nvidia` | `nvidia-cuda133`(默认) | NVIDIA | PyPI `vllm==0.20.2` |
| `nvidia-cuda128` | `nvidia-cuda128` | NVIDIA | PyPI `vllm==0.20.2` |
| `ascend` | `ascend-cann900` | 华为昇腾 | `vllm-ascend==0.24.0rc1` |
| `ascend-cann850` | `ascend-cann850` | 华为昇腾 | `vllm-ascend==0.24.0rc1` |
| `hygon` | `hygon-dtk2610` | 海光 DCU | 厂商镜像(`--no-venv`) |
| `metax` | `metax-maca3810` | 沐曦 | 厂商 `vllm-metax` wheel |
| `iluvatar` | `iluvatar-corex450` | 天数智芯 | 厂商镜像(`--no-venv`) |
| `mthreads` | `mthreads-musa520` | 摩尔线程 | 厂商镜像(`--no-venv`) |
| `cambricon` | `cambricon-neuware472` | 寒武纪 | 厂商镜像(`--no-venv`) |
| `enflame` | `enflame-tops1106` | 燧原 | 厂商镜像(`--no-venv`) |
| `kunlunxin` | `kunlunxin-xre5371` | 昆仑芯 | 厂商镜像(`--no-venv`) |
| `thead` | `thead-ppu210` | 平头哥 | 厂商 `vllm` wheel |
| `tsingmicro` | `tsingmicro-tsm260610` | 清微 | 厂商镜像(`--no-venv`) |
| `biren`、`spacemit`、`sunrise` | 对应 profile | 厂商 | 厂商镜像(`--no-venv`) |
| `amd` | `amd-rocm` | AMD ROCm | 先安装 ROCm vLLM,再 `--no-venv` |

EVAS/EPOCH100 **规划中(FEP-0218,Provisional)**,目前没有 setup profile。

### 创建虚拟环境

```bash
# 创建 .venv 并打印激活命令
bash tools/setup.sh nvidia

# 或 source 一步完成创建与激活
source tools/setup.sh nvidia
```

支持的参数:

```text
--no-venv        安装到当前 Python 环境
--skip-vllm      不安装 vLLM(镜像已提供)
--skip-compiler  不替换/安装 Triton 或 FlagTree
--skip-smoke     跳过 import 与 pytest 收集检查
--dry-run        只打印命令不执行
```

### 环境变量

所有默认值来自 `src/flaggems_vllm/backends.yaml`,可被覆盖:

| 变量 | 含义 |
| --- | --- |
| `PYTHON` | `--no-venv` 使用的解释器(默认 `python3`)。 |
| `PYTHON_VERSION` | 虚拟环境的 Python 版本。 |
| `VENV_DIR` | 虚拟环境目录(默认 `.venv`)。 |
| `PIP_INDEX_URL` | 主包索引(默认 PyPI)。 |
| `FLAG_GEMS_VERSION` | 覆盖注册表中 `flag-gems` 固定版本(默认 5.4.0)。 |
| `VLLM_VERSION` | 覆盖 vLLM 固定为 `vllm==...` 的 profile(NVIDIA)。 |
| `VLLM_PACKAGE` | 完整 vLLM 依赖或 wheel URL;优先级高于 `VLLM_VERSION`。 |
| `COMPILER` | `flagtree`、`triton` 或 `keep`。 |
| `USE_FLAGTREE` | `1` = 强制 FlagTree,`0` = 强制 Triton。 |
| `FLAGTREE_VERSION` / `TRITON_PACKAGE` | 覆盖编译器固定版本。 |
| `USE_FLAGCX` | `OFF` 跳过 FlagTree 的 flagcx 包装(CUDA 13 主机需要)。 |
| `SKIP_BACKEND_DEPS` | `1` = 不动厂商 torch 栈。 |
| `SKIP_FLAGGEMS` / `SKIP_PROJECT` | 跳过 FlagGems / FlagGems-vLLM 安装。 |
| `STRICT_TRITON_IMPORT` | `1` = `import triton` 失败时直接报错。 |
| `STRICT_PIP_CHECK` | `1` = 依赖解析报告冲突时失败。 |
| `DNN_VENDOR` / `FLAGGEMS_VENDOR` | 强制后端选择(如 `ascend`、`hygon`)。 |

示例:

```bash
# NVIDIA 使用不同的 vLLM 构建
VLLM_PACKAGE="vllm==0.20.2" bash tools/setup.sh nvidia

# Ascend 保留厂商编译器
COMPILER=keep bash tools/setup.sh ascend

# 沐曦在厂商镜像内:只安装本仓库 + 测试
bash tools/setup.sh --no-venv metax
```

## 不使用虚拟环境的手动安装

适用于厂商镜像已包含匹配的 Python、PyTorch、Triton/FlagTree 和 vLLM 栈,只需添加 FlagGems-vLLM 和测试工具的场景,等价于 `bash tools/setup.sh --no-venv <backend>`。

### 1. 激活厂商环境

```bash
source /usr/local/Ascend/cann/set_env.sh          # 昇腾
source /opt/dtk/env.sh                            # 海光 DTK 26.10
source /usr/local/PPU_SDK/envsetup.sh             # 平头哥
python -c "import torch; print(torch.__version__, torch.version.cuda)"
```

### 2. 安装镜像未提供的 Python 依赖

```bash
python -m pip install "setuptools>=64,<82" wheel packaging pybind11 PyYAML sqlalchemy
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
```

### 3. 安装编译器(FlagTree 或 Triton)

厂商镜像通常已自带匹配的编译器。检查 TLE 内核是否可用:

```bash
python - <<'PY'
import importlib
print("triton:", importlib.import_module("triton").__version__)
try:
    importlib.import_module("triton.experimental.tle.language")
    print("TLE 内核:可用")
except Exception as error:
    print(f"TLE 内核:不可用 ({type(error).__name__})")
PY
```

安装 FlagTree(推荐用于 TLE 快路径):

```bash
python -m pip uninstall -y triton
python -m pip install "flagtree==0.7.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-nvidia/simple/
```

CUDA 13 主机还需设置 `export USE_FLAGCX=OFF`。

### 4. 安装 FlagGems-vLLM(不替换厂商栈)

```bash
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm
python -m pip install --no-build-isolation --no-deps -e .
```

在厂商镜像中务必保留 `--no-deps`,避免替换厂商 numpy。

### 5. 安装测试依赖

```bash
python -m pip install \
  "pytest>=7.1.0" \
  "scipy>=1.14,<1.18.0" \
  "einops>=0.6" \
  "distro>=1.9.0"

# 仅 NVIDIA
python -m pip install "cupy-cuda12x>=12.0.0,<14.0.0"
```

依赖 vLLM 的测试(约 35 个文件)需要与厂商栈匹配的 vLLM 构建:

```bash
python -m pip install "vllm==0.20.2"                    # NVIDIA
python -m pip install "vllm-ascend==0.24.0rc1"          # 昇腾
# 沐曦/平头哥:使用 src/flaggems_vllm/backends.yaml 中的 wheel URL
```

### 6. 指定后端

```bash
export FLAGGEMS_VENDOR=ascend   # nvidia, ascend, hygon, metax, ...
export DNN_VENDOR=ascend        # 兼容旧文档
```

### 7. 验证

```bash
python tools/check_backend_env.py \
  --expected-vendor "${FLAGGEMS_VENDOR}" \
  --require-flaggems

python -m pytest tests --collect-only -q
python -m pytest tests -q --quick
```

## 与 FlagGems 和 vllm-plugin-fl 一起安装

完整 FlagOS vLLM 插件栈按以下顺序安装:

```bash
# 1. FlagGems(通用算子后端)
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/

# 2. FlagGems-vLLM(vLLM 专用算子)
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm
python -m pip install --no-build-isolation -e .
cd ..

# 3. vllm-plugin-fl(vLLM 插件集成)
git clone https://github.com/flagos-ai/vllm-plugin-fl.git
cd vllm-plugin-fl
python -m pip install --no-build-isolation -e .
```

若安装了多个 vLLM 插件,选择 FlagOS 插件:

```bash
export VLLM_PLUGINS=fl
```

## 常见问题

### 找不到 CUDA

FlagGems-vLLM 是纯 Python 包;`pip install` 不访问 CUDA。"CUDA not found" 是 Triton/PyTorch 运行时问题:

```bash
python -c "import torch; print(torch.cuda.is_available(), torch.version.cuda)"
export CUDA_HOME=/usr/local/cuda
python -c "import triton"
```

### FlagTree 导入失败:`libcudart.so.12`

在 CUDA 13 主机上,跳过 FlagTree 可选的 flagcx 包装:

```bash
export USE_FLAGCX=OFF
```

`src/flaggems_vllm/backends.yaml` 中的 NVIDIA profile 已设置此项。

### Triton 版本不匹配

FlagGems-vLLM 需要 Triton ≥ 3.0。优先使用 `src/flaggems_vllm/backends.yaml` 中固定的厂商 Triton/FlagTree;通用 `pip install -U triton` 可能替换厂商编译器并导致后端不可用。

### vLLM 导入错误

vLLM wheel 必须与厂商 torch 构建匹配。在厂商镜像内使用:

```bash
bash tools/setup.sh --no-venv <backend>
```

## 下一步

- [基本用法](../user_guide/usage.md)
- [非 NVIDIA 后端](../user_guide/usage.md#非-nvidia-后端)
- [与 vllm-plugin-fl 集成](../user_guide/usage.md#vllm-插件集成)
- [运行测试与基准](../user_guide/run-tests-and-benchmark.md)
