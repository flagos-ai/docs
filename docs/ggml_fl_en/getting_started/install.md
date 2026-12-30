# Installation

`ggml-fl` is an out-of-tree superbuild: it integrates the unmodified `llama.cpp/` submodule (pinned to release tag `v1.2.0`, `b13368`) and the `ggml-fl/` sources, and produces `libggml-fl.so` together with the enabled `libflagos-provider-*.{so,dylib}` plugins. Build the host test configuration first if you have no accelerator hardware — see [Quick start](quick-start.md) — then build for your target.

## SpacemiT K3

**Step 1 — build:** configure with the SpacemiT provider enabled and the Iluvatar provider disabled, pointing `FLAGOS_SPACEMIT_SPERT_DIR` at the extracted spine-runtime 0.7.2 SDK, then build the backend, the provider plugin, the checks and the stock `llama.cpp` tools:

```bash
cmake -S . -B build-spacemit -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON -DGGML_FLAGOS_ILUVATAR=OFF \
  -DFLAGOS_SPACEMIT_SPERT_DIR="$HOME/spine-runtime.riscv64.0.7.2"
cmake --build build-spacemit --target \
  ggml-fl flagos-provider-spacemit \
  flagos-checks \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

Do not combine `GGML_FLAGOS_SPACEMIT=ON` with `GGML_CPU_RISCV64_SPACEMIT=ON` in the same build: both claim K3 TCM resources.

**Step 2 — run:**

```bash
GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-fl.so" \
  ./build-spacemit/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## Iluvatar BI-V150

The Iluvatar provider needs an offline AOT kernel bundle before the backend can run, so compiling that bundle is a prerequisite to the build.

**Prerequisite — compile and autotune the FlagGems (`_iluvatar`) AOT kernel bundle:**

```bash
# On FlagOS CoreX 4.5.0 containers with the pinned runtime venv:
unset PYTHONPATH && source /opt/flagos-venv/bin/activate && export PYTHONPATH=/opt/flagtree

python ggml-fl/providers/iluvatar/tools/compile_kernels.py \
  --flaggems-ext-src <path-to-FlagGems-vllm> \
  --autotune-mode multi-config --autotune-top-k 3 \
  --out-dir "$HOME/flagos-iluvatar-kernels" --verify
```

This writes `$HOME/flagos-iluvatar-kernels/iluvatar/ivcore11/manifest.json` (`schema_version: 2`) and the verified SHA-256 `.cubin` artifacts, and `--verify` validates the compiled kernels against PyTorch reference outputs on the GPU. Pass `--flaggems-src /path/to/FlagGems` to compile from a local FlagGems source checkout instead of the installed package, omit `--flaggems-ext-src` when the extension kernels (`GATED_DELTA_NET` and MoE `moe_align_block_size`) are not needed, use `--autotune-mode offline` for a smaller single-config bundle instead of `multi-config --autotune-top-k 3`, pass `--no-runtime-dim-shim` to disable the experimental runtime-dim AST adapter, or pass `--filter-id <prefix1,prefix2> --update-bundle` to rebuild selected kernel families in an existing bundle. The measured `multi-config top-k=3` bundle built on `flag_gems==5.3.5` + `FlagGems-vllm` + `providers/iluvatar/tools/kernels/` contains `2,812` kernels; current FlagOS `iluvatar-corex4.5.0` containers ship `flag_gems==5.4.0`.

**Step 1 — build:** build `ggml-fl` with the Iluvatar provider enabled:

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

**Step 2 — run:**

Point `GGML_FLAGOS_KERNEL_DIR` to the compiled bundle root (or place the bundle at `<prefix>/share/ggml/flagos/iluvatar/ivcore11/` for automatic discovery relative to the installed plugin):

```bash
export GGML_BACKEND_PATH="$PWD/build-iluvatar/bin/libggml-fl.so"
export GGML_FLAGOS_KERNEL_DIR="$HOME/flagos-iluvatar-kernels"

./build-iluvatar/bin/llama-bench --list-devices
./build-iluvatar/bin/test-backend-ops test -b FlagOS:Iluvatar:0
./build-iluvatar/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## Install to a prefix

To install only the backend and its plugins — `libggml-fl.so`, the enabled `libflagos-provider-*.{so,dylib}` plugins (placed side by side) and the FlagOS public headers, without the `llama.cpp` tools — pass the `ggml-fl` subdirectory as the install component:

```bash
cmake --install build-spacemit/ggml-fl --prefix /path/to/prefix
```

To install `llama.cpp` and `ggml-fl` together, build all targets first (or configure with `-DLLAMA_TESTS_INSTALL=OFF`) and run:

```bash
cmake --install build-spacemit --prefix /path/to/prefix
```

For Iluvatar, placing the compiled AOT kernel bundle under `<prefix>/share/ggml/flagos/iluvatar/<arch>/` lets the installed plugin locate `manifest.json` automatically without setting `GGML_FLAGOS_KERNEL_DIR`.
