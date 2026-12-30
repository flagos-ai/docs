# Quick start

This page has two parts: validate device discovery and operator dispatch on the simulator, then build for real hardware and install the backend.

## Validate device discovery and operator dispatch on the simulator

This walkthrough uses the simulated host test build, so no accelerator hardware is needed. The K3 simulator and mock CoreX driver let you check device discovery and operator dispatch on Linux or macOS; use real hardware for performance measurements.

```bash
git clone --recurse-submodules https://github.com/flagos-ai/ggml-fl.git
cd ggml-fl

cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DGGML_FLAGOS_SPACEMIT=ON  -DFLAGOS_SPACEMIT_HOST_TEST_DEVICE=ON \
  -DGGML_FLAGOS_ILUVATAR=ON  -DFLAGOS_ILUVATAR_HOST_TEST_DEVICE=ON
cmake --build build-host -j --target \
  ggml-fl flagos-checks test-backend-ops llama-bench
```

> On macOS, add `-DGGML_METAL=OFF -DGGML_BLAS=OFF` to test the simulated FlagOS devices in isolation. To reuse an existing local `llama.cpp` checkout at `v1.2.0` instead of the submodule, pass `-DFLAGOS_LLAMA_CPP_DIR=/path/to/llama.cpp`.

Run the core, provider and SpacemiT executor checks (host and mock SPERT) via CTest:

```bash
(cd build-host && ctest -L flagos --no-tests=error --output-on-failure)
```

Load `libggml-fl.so` into stock `llama.cpp` via `GGML_BACKEND_PATH` (the backend locates sibling `libflagos-provider-*.{so,dylib}` plugins automatically beside itself):

```bash
GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-fl.so" \
  ./build-host/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-fl.so" \
  ./build-host/bin/test-backend-ops test -b FlagOS:SpacemiT:0 -o ADD
```

`llama-bench --list-devices` must show the FlagOS device, and `test-backend-ops` must report the selected backend, exit code 0 and a positive case count with every case passing. A support listing or zero executed cases cannot count as a pass.

## Build and run on real hardware

Once device discovery and operator dispatch are verified on the simulator, build for your target as described in [Installation](install.md) — SpacemiT K3 or Iluvatar BI-V150.

**Prerequisite — install `libggml-fl.so`.** Install only the backend and its plugins to a prefix:

```bash
cmake --install build-spacemit/ggml-fl --prefix /path/to/prefix
```

This installs `libggml-fl.so`, the enabled `libflagos-provider-*.{so,dylib}` plugins (placed side by side), and the FlagOS public headers. Point `GGML_BACKEND_PATH` at the installed library and repeat the simulator checks with the target build's tools:

```bash
export GGML_BACKEND_PATH="/path/to/prefix/lib/libggml-fl.so"
./build-spacemit/bin/llama-bench --list-devices
./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0
```

Model runs and serving commands are in [Installation](install.md); measured results on real hardware are on [Performance](../user_guide/performance.md).
