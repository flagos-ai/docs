# 安装

`ggml-fl` 以树外（out-of-tree）方式构建：先克隆仓库并拉取未修改的 `llama.cpp` 子模块（固定在发布标签 `v1.2.0`，即 `b13368`），再用 CMake 打开所需厂商的开关。无需加速卡硬件时，可先按[快速开始](quick-start.md)完成模拟主机测试构建，再按本节构建目标平台。

## SpacemiT K3

**1. 编译：** 真机构建只打开 SpacemiT 厂商插件，并指向 `spine-runtime` 0.7.2 的 SDK 目录。示例假设已将 Linux riscv64 SDK 解压到 `$HOME`；如已在系统中安装，请将 `FLAGOS_SPACEMIT_SPERT_DIR` 改为安装目录（如 `/usr/local`）。

```bash
cmake -S . -B build-spacemit -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON -DGGML_FLAGOS_ILUVATAR=OFF \
  -DFLAGOS_SPACEMIT_SPERT_DIR="$HOME/spine-runtime.riscv64.0.7.2"
cmake --build build-spacemit --target \
  ggml-fl flagos-provider-spacemit \
  flagos-checks \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

请勿在同一次构建中同时开启 `GGML_FLAGOS_SPACEMIT=ON` 与 `GGML_CPU_RISCV64_SPACEMIT=ON`（两者均会占用 K3 的 TCM 资源）。

**2. 运行：**

```bash
GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## Iluvatar BI-V150

Iluvatar 的 CoreX 厂商插件仍在开发中（WIP）：本轮仅用主机模拟驱动验证 CoreX 集成。离线编译并自动调优 FlagGems AOT 算子包是构建的前提条件，之后再编译并运行 `ggml-fl`。

**前提条件——编译并自动调优 FlagGems (`_iluvatar`) AOT 算子包：**

```bash
# 在预装 FlagOS CoreX 4.5.0 固定版本运行时的容器中激活环境：
unset PYTHONPATH && source /opt/flagos-venv/bin/activate && export PYTHONPATH=/opt/flagtree

python ggml-fl/providers/iluvatar/tools/compile_kernels.py \
  --flaggems-ext-src <path-to-FlagGems-vllm> \
  --autotune-mode multi-config --autotune-top-k 3 \
  --out-dir "$HOME/flagos-iluvatar-kernels" --verify
```

如需从本地 FlagGems 源码树编译而非已安装包，可追加 `--flaggems-src /path/to/FlagGems`；如不需要扩展仓库中的 `GATED_DELTA_NET` 与 MoE `moe_align_block_size` 算子，可省略 `--flaggems-ext-src`；如需生成更轻量的单配置离线包，可将 `--autotune-mode multi-config --autotune-top-k 3`（为每个形状桶产出 Top-K `.cubin` 供运行时 `GGML_FLAGOS_AUTOTUNE=on` 通过 `cuEvent` 择优）改为 `--autotune-mode offline`；可传入 `--no-runtime-dim-shim` 关闭实验性动态维度 AST 适配层；若需在已有算子包上增量重编指定算子族，可传入 `--filter-id <前缀1,前缀2> --update-bundle`。该命令会生成 `$HOME/flagos-iluvatar-kernels/iluvatar/ivcore11/manifest.json`（`schema_version: 2`）及带 SHA-256 校验的 `.cubin` 产物，并通过 `--verify` 在真机 GPU 上比对 PyTorch 参考结果。按 `multi-config top-k=3` 实测的算子包（基于 `flag_gems==5.3.5` + `FlagGems-vllm` + `providers/iluvatar/tools/kernels/` 构建）包含 `2,812` 个 kernel；当前 FlagOS `iluvatar-corex4.5.0` 容器自带 `flag_gems==5.4.0`。

**1. 编译：** 编译启用 Iluvatar 厂商插件的 `ggml-fl`：

```bash
cmake -S . -B build-iluvatar -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_CUDA=OFF -DGGML_NATIVE=OFF \
  -DGGML_FLAGOS_SPACEMIT=OFF -DGGML_FLAGOS_ILUVATAR=ON
cmake --build build-iluvatar --target \
  ggml-fl flagos-provider-iluvatar \
  flagos-check-provider flagos-check-target \
  flagos-check-registry flagos-check-core flagos-check-iluvatar \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

**2. 运行：**

通过 `GGML_FLAGOS_KERNEL_DIR` 指定编译好的算子包根目录（或将算子包放置在 `<prefix>/share/ggml/flagos/iluvatar/ivcore11/` 下，安装后的插件会自动相对路径发现 `manifest.json`）：

```bash
export GGML_BACKEND_PATH="$PWD/build-iluvatar/bin/libggml-fl.so"
export GGML_FLAGOS_KERNEL_DIR="$HOME/flagos-iluvatar-kernels"

./build-iluvatar/bin/llama-bench --list-devices
./build-iluvatar/bin/test-backend-ops test -b FlagOS:Iluvatar:0
./build-iluvatar/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## 安装到指定前缀

对于 Iluvatar，将编译好的 AOT 算子包放入 `/path/to/prefix/share/ggml/flagos/iluvatar/<arch>/` 后，已安装的插件无需设置 `GGML_FLAGOS_KERNEL_DIR` 即可自动定位 `manifest.json`。

若只安装后端及其插件——`libggml-fl.so`、已启用的 `libflagos-provider-*.{so,dylib}` 插件（并列安装于同目录）及 FlagOS 公开头文件，不含 `llama.cpp` 工具——可把 `ggml-fl` 子目录作为安装组件传入：

```bash
cmake --install build-spacemit/ggml-fl --prefix /path/to/prefix
```

如需将 `llama.cpp` 与 `ggml-fl` 一同安装，请先编译全部目标（或配置 `-DLLAMA_TESTS_INSTALL=OFF`），再执行：

```bash
cmake --install build-spacemit --prefix /path/to/prefix
```
