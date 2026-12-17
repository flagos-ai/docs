[<a href="../../../flagtree_en/getting_started/multi-backend-prebuilt-docker-image-install/install-intellifusion.html">英文版</a>|中文版]

## 💫 Intellifusion（云天励飞）[intellifusion](https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/)3.8

- 基于 Triton 3.8，x64
- 后端标识为 `intellifusion`，原生扩展为 `TritonGPNPU`
- 该后端暂未发布预编译镜像或 wheel 包：请在 `triton_v3.8.x` 分支上结合 IFWA 工具包从源码构建 FlagTree

### 1. 快速开始

- IFWA 工具包。设置 `IFWA_HOME` 指向解压后的工具包，或保证 `vcc` 在 `PATH` 中可被探测以推导该路径。后端从工具包加载 `libifwa.so`，并读取 `ifvm/libdevice/libdevice-ifwa.bc` 作为 libdevice；`TRITON_LIBDEVICE_PATH` 可覆盖 libdevice 路径
- 目标设备上的 PyTorch；如需 `torch.ifwa` 设备张量，还需 `torch_ifwa` 插件
- Python 3.x，以及 `cmake`、`ninja` 与 C++ 工具链。网络可用时 LLVM/MLIR 会自动获取

### 2. 从源码构建

```shell
cd ${YOUR_CODE_DIR}/FlagTree
git checkout triton_v3.8.x
export FLAGTREE_BACKEND=intellifusion
MAX_JOBS=32 python3 -m pip install . --no-build-isolation -v
```

`FLAGTREE_BACKEND` 指定编入 `libtriton.so` 并安装到 `python/triton/backends/intellifusion` 的树内后端。修改 C++ 或 TableGen 源码后需重新构建原生扩展；已安装的旧 `libtriton.so` 不会体现这些改动。

### 3. 测试与验证

安装 `flagtree` 后，可在不启动 kernel 的情况下检查安装：

```shell
python3 third_party/intellifusion/ci/check_install.py
```

该脚本会检查 `triton` 是否解析到已安装的 FlagTree、`intellifusion` 后端及其驱动源码是否注册、`intellifusion` 方言能否加载。追加 `--torch-ifwa` 还会要求 `torch.ifwa` 可导入，并能从 `IFWA_HOME` 解析到 libdevice 文件。

设备级 kernel 位于 `third_party/intellifusion/examples`，例如：

```shell
python3 -m pytest third_party/intellifusion/examples/test_vector_add.py
```
