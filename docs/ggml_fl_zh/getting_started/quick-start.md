# 快速开始

本节分两部分：先在模拟器上验证设备发现与算子调度，再针对真机构建并安装后端。

## 在模拟器上验证设备发现和算子调度

本节用主机测试构建模拟运行，无需加速卡。K3 模拟器和 CoreX 模拟驱动可在 Linux 或 macOS 上验证设备发现与算子调度；性能测试请在真机上进行。

```bash
git clone --recurse-submodules https://github.com/flagos-ai/ggml-fl.git
cd ggml-fl

cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON  -DFLAGOS_SPACEMIT_HOST_TEST_DEVICE=ON \
  -DGGML_FLAGOS_ILUVATAR=ON  -DFLAGOS_ILUVATAR_HOST_TEST_DEVICE=ON
cmake --build build-host -j --target \
  ggml-fl flagos-checks test-backend-ops llama-bench
```

> 在 macOS 上，可追加 `-DGGML_METAL=OFF -DGGML_BLAS=OFF` 以单独隔离测试模拟的 FlagOS 设备。如需复用本地已有的 `v1.2.0` 版本 `llama.cpp` 目录而非子模块，请传入 `-DFLAGOS_LLAMA_CPP_DIR=/path/to/llama.cpp`。

通过 CTest 运行核心、厂商插件及 SpacemiT 执行器测试（主机与模拟 SPERT）：

```bash
(cd build-host && ctest -L flagos --no-tests=error --output-on-failure)
```

通过 `GGML_BACKEND_PATH` 将 `libggml-fl.so` 加载进原版 `llama.cpp`（后端会自动在同目录下查找 `libflagos-provider-*.{so,dylib}` 插件）：

```bash
GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-fl.so" \
  ./build-host/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-fl.so" \
  ./build-host/bin/test-backend-ops test -b FlagOS:SpacemiT:0 -o ADD
```

`llama-bench --list-devices` 必须列出 FlagOS 设备；`test-backend-ops` 必须报告所选后端、退出码为 0 且用例数为正并全部通过。仅列出支持能力或执行用例数为零均不算通过。

## 真机构建运行

在模拟器上完成设备发现与算子调度验证后，再按[安装](install.md)构建目标平台（SpacemiT K3 或 Iluvatar BI-V150）。

**前提条件——安装 `libggml-fl.so`。** 只安装后端及其插件到指定前缀：

```bash
cmake --install build-spacemit/ggml-fl --prefix /path/to/prefix
```

该命令安装 `libggml-fl.so`、已启用的 `libflagos-provider-*.{so,dylib}` 插件（并列安装于同目录）及 FlagOS 公开头文件。将 `GGML_BACKEND_PATH` 指向已安装的库，用目标构建的工具重复模拟器部分的检查：

```bash
export GGML_BACKEND_PATH="/path/to/prefix/lib/libggml-fl.so"
./build-spacemit/bin/llama-bench --list-devices
./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0
```

模型推理与服务的命令见[安装](install.md)，真机性能数据见[性能](../user_guide/performance.md)。
