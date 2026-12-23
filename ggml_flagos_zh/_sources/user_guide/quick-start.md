# 快速开始

`ggml-flagos` 的加载方式是运行时注入：原版 `llama.cpp` 可执行程序无需任何补丁，只要通过 `GGML_BACKEND_PATH` 指向 `libggml-flagos.so`，后端就会在同目录下自动查找 `libflagos-provider-*.{so,dylib}` 插件并注册对应设备。先按[安装](../getting_started/install.md)完成构建，再执行下面的命令。

## 列出设备并运行算子

通过 `GGML_BACKEND_PATH` 将 `libggml-flagos.so` 加载进原版 `llama.cpp`（后端会自动在同目录下查找 `libflagos-provider-*.{so,dylib}` 插件）：

```bash
GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-flagos.so" \
  ./build-host/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-flagos.so" \
  ./build-host/bin/test-backend-ops test -b FlagOS:SpacemiT:0 -o ADD
```

第一条命令应列出 FlagOS 设备；第二条在指定后端上跑单个算子用例，核对后端名、退出码 0 和通过数等于总数且大于 0。若只想单独看模拟的 FlagOS 设备，macOS 上可在构建时追加 `-DGGML_METAL=OFF -DGGML_BLAS=OFF`。

## 在 SpacemiT K3 上运行

在 K3 真机上使用 `build-spacemit` 构建产物。先枚举设备，再跑算子测试，最后用原版 `llama-completion` 生成一段文本：

```bash
GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## 在 Iluvatar BI-V150 上运行

通过 `GGML_FLAGOS_KERNEL_DIR` 指定编译好的算子包根目录（或将算子包放置在 `<prefix>/share/ggml/flagos/iluvatar/ivcore11/` 下，安装后的插件会自动相对路径发现 `manifest.json`）：

```bash
export GGML_BACKEND_PATH="$PWD/build-iluvatar/bin/libggml-flagos.so"
export GGML_FLAGOS_KERNEL_DIR="$HOME/flagos-iluvatar-kernels"

./build-iluvatar/bin/llama-bench --list-devices
./build-iluvatar/bin/test-backend-ops test -b FlagOS:Iluvatar:0
./build-iluvatar/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

Iluvatar 的 CoreX provider 仍在开发中（WIP）：本轮仅用主机模拟驱动验证 CoreX 集成，未在 BI-V150 真机上测试。完整的算子与调度开关见[运行时配置](runtime-configuration.md)。
