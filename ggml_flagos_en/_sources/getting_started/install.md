# Installation

`ggml-flagos` is an out-of-tree superbuild: it integrates the `llama.cpp/` submodule and the `ggml-flagos/` sources, and produces `libggml-flagos.so` together with the enabled `libflagos-provider-*.{so,dylib}` plugins. Build the host test configuration first if you have no accelerator hardware, then build for your target.

## Host test build (no hardware)

No accelerator hardware is required. Build both providers in host test mode on Linux or macOS and inspect the devices through stock `llama.cpp` tools:

```bash
git clone --recurse-submodules https://github.com/flagos-ai/ggml-flagos.git
cd ggml-flagos

cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON  -DFLAGOS_SPACEMIT_HOST_TEST_DEVICE=ON \
  -DGGML_FLAGOS_ILUVATAR=ON  -DFLAGOS_ILUVATAR_HOST_TEST_DEVICE=ON
cmake --build build-host -j --target \
  ggml-flagos flagos-checks test-backend-ops llama-bench
```

On macOS, add `-DGGML_METAL=OFF -DGGML_BLAS=OFF` to test the simulated FlagOS devices in isolation. To reuse an existing local `llama.cpp` checkout at `b13186` instead of the submodule, pass `-DFLAGOS_LLAMA_CPP_DIR=/path/to/llama.cpp`.

Run the core, provider and SpacemiT executor tests (host and mock SPERT) through CTest:

```bash
(cd build-host && ctest -L flagos --no-tests=error --output-on-failure)
```

## SpacemiT K3

Configure with the SpacemiT provider enabled and the Iluvatar provider disabled, pointing `FLAGOS_SPACEMIT_SPERT_DIR` at the extracted spine-runtime 0.7.2 SDK, then build the backend, the provider plugin, the checks and the stock `llama.cpp` tools:

```bash
cmake -S . -B build-spacemit -G Ninja -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON -DGGML_FLAGOS_ILUVATAR=OFF \
  -DFLAGOS_SPACEMIT_SPERT_DIR="$HOME/spine-runtime.riscv64.0.7.2"
cmake --build build-spacemit --target \
  ggml-flagos flagos-provider-spacemit \
  flagos-checks \
  test-backend-ops llama-bench llama-completion llama-perplexity llama-server
```

## Iluvatar BI-V150

The Iluvatar provider needs an offline AOT kernel bundle before the backend can run, so the build has two steps.

**Step 1 — compile and autotune the FlagGems (`_iluvatar`) AOT kernel bundle:**

```bash
# On FlagOS CoreX 4.5.0 containers with the pinned runtime venv:
unset PYTHONPATH && source /opt/flagos-venv/bin/activate && export PYTHONPATH=/opt/flagtree

python ggml-flagos/providers/iluvatar/tools/compile_kernels.py \
  --flaggems-ext-src <path-to-FlagGems-vllm> \
  --autotune-mode multi-config --autotune-top-k 3 \
  --out-dir "$HOME/flagos-iluvatar-kernels" --verify
```

This writes `$HOME/flagos-iluvatar-kernels/iluvatar/ivcore11/manifest.json` (`schema_version: 2`) and the verified SHA-256 `.cubin` artifacts, and `--verify` validates the compiled kernels against PyTorch reference outputs on the GPU.

**Step 2 — build `ggml-flagos` with the Iluvatar provider:**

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

## Install to a prefix

To install only `libggml-flagos.so`, enabled `libflagos-provider-*.{so,dylib}` plugins (placed side by side), and the FlagOS public headers:

```bash
cmake --install build-spacemit/ggml-flagos --prefix /path/to/prefix
```

To install `llama.cpp` and `ggml-flagos` together, build all targets first (or configure with `-DLLAMA_TESTS_INSTALL=OFF`) and run:

```bash
cmake --install build-spacemit --prefix /path/to/prefix
```

For Iluvatar, placing the compiled AOT kernel bundle under `<prefix>/share/ggml/flagos/iluvatar/<arch>/` lets the installed plugin locate `manifest.json` automatically without setting `GGML_FLAGOS_KERNEL_DIR`.
