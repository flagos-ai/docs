[<a href="../../../flagtree_zh/getting_started/multi-backend-prebuilt-docker-image-install/install-evas.html">中文版</a>|English]

## 💫 EVAS Intelligence（奕行智能）[evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/)3.6

- Based on Triton 3.6, x64
- Compiler target profile `EPOCH100`: two dies, four clusters per die, four workers per cluster, 1024-bit vector width
- No prebuilt image or wheel is published for this backend yet: build FlagTree from source and deploy it into an EVAS SDK environment

### 1. Quick start

Ordinary `@triton.jit` kernels are lowered through FLIR to Linalg, SDK `kernel` operations and memrefs, then compiled by EvoFC and `evcc`. A source build needs no SDK; compiling device ELF files and launching kernels does.

- Ubuntu 22.04 host, x64, CPython 3.10–3.14. A release wheel must match the Python ABI of the bundled SDK runtime
- EVAS SDK (HGSS, VISA, `evcc`, `jax_plugins/epu` EvoFC tools, `torch` with the C++11 ABI and `torch-lpu`), installed separately
- `EVAS_SDK_ROOT` set to the extracted SDK root. FlagTree performs no SDK path autodetection
- `EVAS_GCC_INSTALL_DIR` set explicitly when the host uses a non-default GCC installation. FlagTree performs no GCC autodetection

### 2. Build from Source

#### 2.1 Prepare the host tools

```shell
sudo apt-get update
sudo apt-get install -y build-essential git python3.10-dev python3.10-venv \
  zlib1g-dev libzstd-dev libtinfo5 libuuid1
python3.10 -m venv .venv
source .venv/bin/activate
python -m pip install -r python/requirements.txt 'pybind11-stubgen>=0.16.1'
```

#### 2.2 Build the FlagTree wheel

```shell
cd ${YOUR_CODE_DIR}/FlagTree
git checkout main
PYTHON="$VIRTUAL_ENV/bin/python" MAX_JOBS=8 \
  bash third_party/evas/scripts/build_flagtree_evas.sh --wheel
```

The wheel is written to `dist/` by default; set `WHEEL_DIR` to change the output directory (a relative path is resolved from the FlagTree root). Use `--editable` for a development install, and `--check` to verify the sources, Python build dependencies, FLIR checkout and LLVM/MLIR configuration without downloading or compiling anything. LLVM and the pinned FLIR checkout are fetched automatically when the network is available; `LLVM_SYSPATH` reuses a compatible local LLVM/MLIR installation and `TRITON_OFFLINE_BUILD=ON` builds offline. `TRITON_BUILD_PROTON` defaults to `OFF` for this backend.

#### 2.3 Set up the SDK environment

The build script does not install the SDK or its Python packages. The expected SDK layout is:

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

Prepare a virtual environment matching the bundled SDK Python ABI and install the bundled SDK packages, then activate the session from Bash:

```shell
python3 -m venv /absolute/path/to/sdk-venv
/absolute/path/to/sdk-venv/bin/python -m pip install --no-index \
  --find-links /absolute/path/to/sdk-python-wheels \
  torch torch-lpu epu

source third_party/evas/scripts/env_evas.sh \
  /absolute/path/to/sdk-root /absolute/path/to/sdk-venv
```

The helper checks the SDK directory layout, the virtual environment and the compiler pair before activation, then exports `EVAS_SDK_ROOT`, `FLAGTREE_BACKEND=evas`, `TRITON_BUILD_PROTON=OFF` and `PYTHONNOUSERSITE=1`, and configures `PATH`, the SDK and torch-lpu library paths and a static TLS reserve. An optional third argument selects the directory containing both `fc-opt` and `fc-translate`.

Install the wheel into that prepared environment:

```shell
bash third_party/evas/scripts/deploy_evas.sh \
  --sdk-root /absolute/path/to/sdk-root \
  --venv /absolute/path/to/sdk-venv \
  --wheel /absolute/path/to/flagtree-wheel.whl
```

The script installs only the supplied wheel with `--no-index --no-deps --force-reinstall`, then checks wheel contents, required SDK package presence and conflicting Triton installations, and verifies imports, `FLAGTREE_BACKEND`, `GPUTarget("evaca", "epoch100", 0)` routing and the EvoFC pipeline.

#### 2.4 Run a kernel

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

PyTorch devices remain `lpu`; framework device indices select logical LPU devices, not physical dies. The kernel contains no die-specific intrinsic, and ordinary launches automatically use two-die scheduling with local-window planning, falling back to the shared full-buffer bridge when local access proofs are unavailable.

### 3. Testing and validation

After installing `flagtree`, you can check it with:

```shell
python3 -m pip show flagtree
```

Run the backend regression suites from the FlagTree root:

```shell
# Lightweight standalone runtime + packaging check (no Triton build or SDK)
bash third_party/evas/scripts/test_evas.sh --standalone

# Complete host regression (MLIR lit + full host pytest)
bash third_party/evas/scripts/test_evas.sh --host

# Real EVAS SDK ELF compilation gate
bash third_party/evas/scripts/test_evas.sh --sdk --sdk-root /absolute/path/to/sdk-root
```

Refer to [Tests of evas3.6 backend](https://github.com/flagos-ai/FlagTree/blob/main/.github/workflows/evas3.6-build-and-test.yml) and the [EVAS backend README](https://github.com/flagos-ai/FlagTree/blob/main/third_party/evas/README.rst) for the full option list and the current support boundaries.
