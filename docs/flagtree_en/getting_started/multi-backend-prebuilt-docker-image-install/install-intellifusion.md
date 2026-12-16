[<a href="../../../flagtree_zh/getting_started/multi-backend-prebuilt-docker-image-install/install-intellifusion.html">中文版</a>|English]

## 💫 Intellifusion（云天励飞）[intellifusion](https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/)3.8

- Based on Triton 3.8, x64
- Backend identifier `intellifusion`; the native extension is `TritonGPNPU`
- No prebuilt image or wheel is published for this backend yet: build FlagTree from source on the `triton_v3.8.x` branch against the IFWA toolkit

### 1. Quick start

- The IFWA toolkit. Set `IFWA_HOME` to the extracted toolkit, or keep `vcc` discoverable on `PATH` so the backend can derive it. The backend loads `libifwa.so` from the toolkit and reads `ifvm/libdevice/libdevice-ifwa.bc` for libdevice; `TRITON_LIBDEVICE_PATH` overrides the libdevice path
- PyTorch on the target device, plus the `torch_ifwa` plugin when you want `torch.ifwa` device tensors
- Python 3.x, plus `cmake`, `ninja` and a C++ toolchain. LLVM/MLIR is fetched automatically when the network is available

### 2. Build from Source

```shell
cd ${YOUR_CODE_DIR}/FlagTree
git checkout triton_v3.8.x
export FLAGTREE_BACKEND=intellifusion
MAX_JOBS=32 python3 -m pip install . --no-build-isolation -v
```

`FLAGTREE_BACKEND` selects the in-tree backend that is compiled into `libtriton.so` and installed under `python/triton/backends/intellifusion`. Rebuild the native extension after changing C++ or TableGen sources; an older installed `libtriton.so` does not exercise those changes.

### 3. Testing and validation

After installing `flagtree`, check the installation without launching a kernel:

```shell
python3 third_party/intellifusion/ci/check_install.py
```

The script verifies that `triton` resolves to the installed FlagTree, that the `intellifusion` backend is registered together with its driver source, and that the `intellifusion` dialects load. Add `--torch-ifwa` to also require that `torch.ifwa` imports and that the libdevice file resolves from `IFWA_HOME`.

Device-level kernels live in `third_party/intellifusion/examples`, for example:

```shell
python3 -m pytest third_party/intellifusion/examples/test_vector_add.py
```
