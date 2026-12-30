# Install FlagGems-vLLM

FlagGems-vLLM is a pure-Python `setuptools` package that runs on top of a vendor-provided PyTorch/Triton/vLLM stack. It does **not** declare or install PyTorch, Triton, FlagTree or vLLM itself — those must match the target accelerator and are installed by the backend image or by `tools/setup.sh`.

## Prerequisites

### Python

Python ≥ 3.8 is supported by package metadata. The backend registry in `src/flaggems_vllm/backends.yaml` pins the version each vendor toolchain is validated against (currently 3.10, 3.11, or 3.12).

### Build tools

```bash
python -m pip install -U "setuptools>=64,<82" wheel packaging pybind11
```

### FlagGems dependency

**FlagGems-vLLM depends on FlagGems.** Several operators call general FlagGems operators internally. Install a matching `flag-gems` release (5.4.0 is the version used by current docs and CI) from the FlagOS index:

```bash
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
```

Use `--no-deps` when the vendor image already provides PyTorch/NumPy. In a clean environment, install FlagGems' small pure-Python dependencies explicitly (`packaging`, `PyYAML`, `sqlalchemy`).

### PyTorch, Triton and vLLM

Install a PyTorch build, compiler, and vLLM build compatible with your target accelerator **before** installing FlagGems-vLLM. For NVIDIA:

```bash
python -m pip install torch torchvision torchaudio \
  --index-url https://download.pytorch.org/whl/cu128
```

For other backends, use the vendor's PyTorch/Triton instructions. Validated combinations live in `src/flaggems_vllm/backends.yaml` (fields `deps`, `triton`, `flagtree`, `vllm`); this is the single source of truth used by `tools/setup.sh`.

Prefer the backend's `flagtree:` pin over stock Triton where one exists. FlagTree provides TLE (warp-specialization) extensions that several operators use for their fast path; without it they fall back to portable kernels that are correct but noticeably slower.

## Quick Install

```bash
python -m pip install -U "setuptools>=64,<82" wheel packaging
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
python -m pip install --no-build-isolation -e .
```

## Install from Source

```bash
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm

# Development / editable install
python -m pip install --no-build-isolation -e .

# With base test dependencies (backend-neutral)
python -m pip install --no-build-isolation -e '.[test]'

# NVIDIA only (adds cupy-cuda12x)
python -m pip install --no-build-isolation -e '.[test,test-nvidia]'
```

`[test]` installs `pytest`, `scipy`, `einops`, and `distro`. The CUDA-only `cupy-cuda12x` dependency is in the separate `[test-nvidia]` extra so non-NVIDIA backends do not pull a CUDA wheel into their vendor environment.

## Multi-Backend Setup with `tools/setup.sh`

`tools/setup.sh` reads `src/flaggems_vllm/backends.yaml`, creates a `uv` virtual environment, installs the vendor torch stack, vLLM, FlagGems and FlagGems-vLLM, optionally replaces Triton with FlagTree, and writes the vendor environment into `.venv/bin/activate`.

### List backends

```bash
bash tools/setup.sh --list
```

Common profiles and aliases:

| Alias | Profile | Vendor | vLLM source |
| --- | --- | --- | --- |
| `nvidia` | `nvidia-cuda133` (default) | NVIDIA | PyPI `vllm==0.20.2` |
| `nvidia-cuda128` | `nvidia-cuda128` | NVIDIA | PyPI `vllm==0.20.2` |
| `ascend` | `ascend-cann900` | Huawei Ascend | `vllm-ascend==0.24.0rc1` |
| `ascend-cann850` | `ascend-cann850` | Huawei Ascend | `vllm-ascend==0.24.0rc1` |
| `hygon` | `hygon-dtk2610` | Hygon DCU | vendor image (`--no-venv`) |
| `metax` | `metax-maca3810` | MetaX | vendor `vllm-metax` wheel |
| `iluvatar` | `iluvatar-corex450` | Iluvatar CoreX | vendor image (`--no-venv`) |
| `mthreads` | `mthreads-musa520` | Moore Threads | vendor image (`--no-venv`) |
| `cambricon` | `cambricon-neuware472` | Cambricon MLU | vendor image (`--no-venv`) |
| `enflame` | `enflame-tops1106` | Enflame GCU | vendor image (`--no-venv`) |
| `kunlunxin` | `kunlunxin-xre5371` | Kunlunxin XPU | vendor image (`--no-venv`) |
| `thead` | `thead-ppu210` | T-Head PPU | vendor `vllm` wheel |
| `tsingmicro` | `tsingmicro-tsm260610` | TsingMicro | vendor image (`--no-venv`) |
| `biren`, `spacemit`, `sunrise` | matching profile | vendor | vendor image (`--no-venv`) |
| `amd` | `amd-rocm` | AMD ROCm | install ROCm vLLM, then `--no-venv` |

EVAS/EPOCH100 is **planned (FEP-0218, Provisional)** and does not yet have a setup profile.

### Create a virtual environment

```bash
# Creates .venv and prints the activation command
bash tools/setup.sh nvidia

# Or source it to create and activate in the current shell
source tools/setup.sh nvidia
```

Supported flags:

```text
--no-venv        install into the current Python environment
--skip-vllm      do not install vLLM (already provided by the image)
--skip-compiler  do not replace/install Triton or FlagTree
--skip-smoke     skip import and pytest collection checks
--dry-run        print commands without executing them
```

### Environment variables

All defaults come from `src/flaggems_vllm/backends.yaml` and can be overridden:

| Variable | Meaning |
| --- | --- |
| `PYTHON` | Interpreter used by `--no-venv` (default `python3`). |
| `PYTHON_VERSION` | Python version for the virtual environment. |
| `VENV_DIR` | Virtual environment directory (default `.venv`). |
| `PIP_INDEX_URL` | Primary package index (default: PyPI). |
| `FLAG_GEMS_VERSION` | Override the registry's `flag-gems` pin (default 5.4.0). |
| `VLLM_VERSION` | Override a profile whose vLLM pin is `vllm==...` (NVIDIA). |
| `VLLM_PACKAGE` | Full vLLM requirement or wheel URL; wins over `VLLM_VERSION`. |
| `COMPILER` | `flagtree`, `triton` or `keep`. |
| `USE_FLAGTREE` | `1` = force FlagTree, `0` = force Triton. |
| `FLAGTREE_VERSION` / `TRITON_PACKAGE` | Override the compiler pin. |
| `USE_FLAGCX` | `OFF` skips FlagTree's flagcx wrapper (needed on CUDA 13 hosts). |
| `SKIP_BACKEND_DEPS` | `1` = leave the vendor torch stack untouched. |
| `SKIP_FLAGGEMS` / `SKIP_PROJECT` | Skip FlagGems / FlagGems-vLLM install. |
| `STRICT_TRITON_IMPORT` | `1` = fail when `import triton` fails. |
| `STRICT_PIP_CHECK` | `1` = fail when dependency resolution reports conflicts. |
| `DNN_VENDOR` / `FLAGGEMS_VENDOR` | Force backend selection (e.g. `ascend`, `hygon`). |

Examples:

```bash
# NVIDIA with a different vLLM build
VLLM_PACKAGE="vllm==0.20.2" bash tools/setup.sh nvidia

# Ascend with the vendor compiler left untouched
COMPILER=keep bash tools/setup.sh ascend

# MetaX inside the vendor image: install only this repo + tests
bash tools/setup.sh --no-venv metax
```

## Manual Installation Without a Venv

This is the supported path when the vendor image already contains a matched Python, PyTorch, Triton/FlagTree and vLLM stack. It is equivalent to `bash tools/setup.sh --no-venv <backend>`.

### 1. Activate the vendor environment

```bash
source /usr/local/Ascend/cann/set_env.sh          # Ascend
source /opt/dtk/env.sh                            # Hygon DTK 26.10
source /usr/local/PPU_SDK/envsetup.sh             # T-Head
python -c "import torch; print(torch.__version__, torch.version.cuda)"
```

### 2. Install Python dependencies not provided by the image

```bash
python -m pip install "setuptools>=64,<82" wheel packaging pybind11 PyYAML sqlalchemy
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/
```

### 3. Install the compiler (FlagTree or Triton)

A vendor image usually ships a matched compiler. Check whether TLE kernels are reachable:

```bash
python - <<'PY'
import importlib
print("triton:", importlib.import_module("triton").__version__)
try:
    importlib.import_module("triton.experimental.tle.language")
    print("TLE kernels: available")
except Exception as error:
    print(f"TLE kernels: unavailable ({type(error).__name__})")
PY
```

To install FlagTree (recommended for TLE fast paths):

```bash
python -m pip uninstall -y triton
python -m pip install "flagtree==0.7.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-nvidia/simple/
```

On a CUDA 13 host also set `export USE_FLAGCX=OFF`.

### 4. Install FlagGems-vLLM without replacing the vendor stack

```bash
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm
python -m pip install --no-build-isolation --no-deps -e .
```

Keep `--no-deps` in vendor images to avoid replacing vendor numpy.

### 5. Install test dependencies

```bash
python -m pip install \
  "pytest>=7.1.0" \
  "scipy>=1.14,<1.18.0" \
  "einops>=0.6" \
  "distro>=1.9.0"

# NVIDIA only
python -m pip install "cupy-cuda12x>=12.0.0,<14.0.0"
```

vLLM-dependent tests (about 35 files) need the vLLM build matching the vendor stack:

```bash
python -m pip install "vllm==0.20.2"                    # NVIDIA
python -m pip install "vllm-ascend==0.24.0rc1"          # Ascend
# MetaX / T-Head: use wheel URLs in src/flaggems_vllm/backends.yaml
```

### 6. Point FlagGems-vLLM at the right backend

```bash
export FLAGGEMS_VENDOR=ascend   # nvidia, ascend, hygon, metax, ...
export DNN_VENDOR=ascend        # kept for compatibility
```

### 7. Verify

```bash
python tools/check_backend_env.py \
  --expected-vendor "${FLAGGEMS_VENDOR}" \
  --require-flaggems

python -m pytest tests --collect-only -q
python -m pytest tests -q --quick
```

## Install with FlagGems and vllm-plugin-fl

For the full FlagOS vLLM plugin stack, install in this order:

```bash
# 1. FlagGems (general operator backend)
python -m pip install --no-deps "flag-gems==5.4.0" \
  --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/

# 2. FlagGems-vLLM (vLLM-specific operators)
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm
python -m pip install --no-build-isolation -e .
cd ..

# 3. vllm-plugin-fl (vLLM plugin integration)
git clone https://github.com/flagos-ai/vllm-plugin-fl.git
cd vllm-plugin-fl
python -m pip install --no-build-isolation -e .
```

If multiple vLLM plugins are installed, select the FlagOS plugin:

```bash
export VLLM_PLUGINS=fl
```

## Troubleshooting

### Missing CUDA

FlagGems-vLLM is pure-Python; `pip install` does not access CUDA. A "CUDA not found" error is a Triton/PyTorch runtime issue:

```bash
python -c "import torch; print(torch.cuda.is_available(), torch.version.cuda)"
export CUDA_HOME=/usr/local/cuda
python -c "import triton"
```

### FlagTree imports fail with `libcudart.so.12`

On CUDA 13 hosts, skip FlagTree's optional flagcx wrapper:

```bash
export USE_FLAGCX=OFF
```

NVIDIA profiles in `src/flaggems_vllm/backends.yaml` already set this.

### Triton version mismatch

FlagGems-vLLM requires Triton ≥ 3.0. Prefer the vendor Triton/FlagTree pin in `src/flaggems_vllm/backends.yaml`; a generic `pip install -U triton` can replace the vendor compiler and break the backend.

### vLLM import errors

The vLLM wheel must match the vendor torch build. Inside a vendor image, use:

```bash
bash tools/setup.sh --no-venv <backend>
```

## Next Steps

- [Basic Usage](../user_guide/usage.md)
- [Non-NVIDIA Backends](../user_guide/usage.md#non-nvidia-backends)
- [Integration with vllm-plugin-fl](../user_guide/usage.md#vllm-plugin-integration)
- [Run Tests and Benchmarks](../user_guide/run-tests-and-benchmark.md)
