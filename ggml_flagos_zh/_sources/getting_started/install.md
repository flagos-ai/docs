# 安装

`ggml-flagos` 以树外（out-of-tree）方式构建：先克隆仓库并拉取未修改的 `llama.cpp` 子模块（固定在发布标签 `b13186`），再用 CMake 打开所需 provider 的开关。无需加速卡硬件即可先完成主机测试构建，验证核心、加载器与算子调度。

## 主机测试构建（无需硬件）

无需加速卡硬件。可在任意 Linux 或 macOS 主机上以模拟测试设备模式编译两个 provider、运行单元测试，并通过原版 `llama.cpp` 工具验证加载：

```bash
git clone --recurse-submodules https://github.com/flagos-ai/ggml-flagos.git
cd ggml-flagos

cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON  -DFLAGOS_SPACEMIT_HOST_TEST_DEVICE=ON \
  -DGGML_FLAGOS_ILUVATAR=ON  -DFLAGOS_ILUVATAR_HOST_TEST_DEVICE=ON
cmake --build build-host -j --target \
  ggml-flagos flagos-checks test-backend-ops llama-bench
```

> 在 macOS 上，可追加 `-DGGML_METAL=OFF -DGGML_BLAS=OFF` 以单独隔离测试模拟的 FlagOS 设备。如需复用本地已有的 `b13186` 版本 `llama.cpp` 目录而非子模块，请传入 `-DFLAGOS_LLAMA_CPP_DIR=/path/to/llama.cpp`。

通过 CTest 运行核心、provider 及 SpacemiT 执行器测试（主机与模拟 SPERT）：

```bash
(cd build-host && ctest -L flagos --no-tests=error --output-on-failure)
```

## SpacemiT K3

真机构建只打开 SpacemiT provider，并指向 `spine-runtime` 0.7.2 的 SDK 目录。示例假设已将 Linux riscv64 SDK 解压到 `$HOME`；如已在系统中安装，请将 `FLAGOS_SPACEMIT_SPERT_DIR` 改为安装目录（如 `/usr/local`）。

```bash
cmake -S . -B build-spacemit -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON -DGGML_FLAGOS_ILUVATAR=OFF \
  -DFLAGOS_SPACEMIT_SPERT_DIR="$HOME/spine-runtime.riscv64.0.7.2"
cmake --build build-spacemit --target \
  ggml-flagos flagos-provider-spacemit \
  flagos-checks \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

请勿在同一次构建中同时开启 `GGML_FLAGOS_SPACEMIT=ON` 与 `GGML_CPU_RISCV64_SPACEMIT=ON`（两者均会占用 K3 的 TCM 资源）。构建完成后即可按[快速开始](../user_guide/quick-start.md)加载后端并运行模型。

## Iluvatar BI-V150

Iluvatar 的 CoreX provider 仍在开发中（WIP）：本轮仅用主机模拟驱动验证 CoreX 集成。真机构建分两步，先离线编译并自动调优 FlagGems AOT 算子包，再编译启用 Iluvatar provider 的 `ggml-flagos`。

**1. 编译并自动调优 FlagGems (`_iluvatar`) AOT 算子包：**

```bash
# 在预装 FlagOS CoreX 4.5.0 固定版本运行时的容器中激活环境：
unset PYTHONPATH && source /opt/flagos-venv/bin/activate && export PYTHONPATH=/opt/flagtree

python ggml-flagos/providers/iluvatar/tools/compile_kernels.py \
  --flaggems-ext-src <path-to-FlagGems-vllm> \
  --autotune-mode multi-config --autotune-top-k 3 \
  --out-dir "$HOME/flagos-iluvatar-kernels" --verify
```

如需从本地 FlagGems 源码树编译而非已安装包，可追加 `--flaggems-src /path/to/FlagGems`；如不需要扩展仓库中的 `GATED_DELTA_NET` 与 MoE `moe_align_block_size` 算子，可省略 `--flaggems-ext-src`；如需生成更轻量的单配置离线包，可将 `--autotune-mode multi-config --autotune-top-k 3`（为每个形状桶产出 Top-K `.cubin` 供运行时 `GGML_FLAGOS_AUTOTUNE=on` 通过 `cuEvent` 择优）改为 `--autotune-mode offline`；可传入 `--no-runtime-dim-shim` 关闭实验性动态维度 AST 适配层；若需在已有算子包上增量重编指定算子族，可传入 `--filter-id <前缀1,前缀2> --update-bundle`。该命令会生成 `$HOME/flagos-iluvatar-kernels/iluvatar/ivcore11/manifest.json`（`schema_version: 2`）及带 SHA-256 校验的 `.cubin` 产物，并通过 `--verify` 在真机 GPU 上比对 PyTorch 参考结果。

**2. 编译启用 Iluvatar provider 的 `ggml-flagos`：**

```bash
cmake -S . -B build-iluvatar -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_CUDA=OFF -DGGML_NATIVE=OFF \
  -DGGML_FLAGOS_SPACEMIT=OFF -DGGML_FLAGOS_ILUVATAR=ON
cmake --build build-iluvatar --target \
  ggml-flagos flagos-provider-iluvatar \
  flagos-check-provider flagos-check-target \
  flagos-check-registry flagos-check-core flagos-check-iluvatar \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

## 安装到指定前缀

仅安装 `libggml-flagos.so`、已启用的 `libflagos-provider-*.{so,dylib}` 插件（并列安装于同目录）及 FlagOS 公开头文件：

```bash
cmake --install build-spacemit/ggml-flagos --prefix /path/to/prefix
```

对于 Iluvatar，将编译好的 AOT 算子包放入 `/path/to/prefix/share/ggml/flagos/iluvatar/<arch>/` 后，已安装的插件无需设置 `GGML_FLAGOS_KERNEL_DIR` 即可自动定位 `manifest.json`。

如需将 `llama.cpp` 与 `ggml-flagos` 一同安装，请先编译全部目标（或配置 `-DLLAMA_TESTS_INSTALL=OFF`），再执行：

```bash
cmake --install build-spacemit --prefix /path/to/prefix
```
