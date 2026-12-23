# Quick start

Stock `llama.cpp` binaries load the FlagOS backend at runtime through `GGML_BACKEND_PATH`. The backend locates sibling `libflagos-provider-*.{so,dylib}` plugins automatically beside itself, so no provider path needs to be set for a normal in-tree build.

## List devices and run operators

With the host test build in place, point `GGML_BACKEND_PATH` at `libggml-flagos.so` and inspect the devices through the stock tools:

```bash
GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-flagos.so" \
  ./build-host/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-host/bin/libggml-flagos.so" \
  ./build-host/bin/test-backend-ops test -b FlagOS:SpacemiT:0 -o ADD
```

`llama-bench --list-devices` must show the FlagOS device, and `test-backend-ops` must report the selected backend, exit code 0 and a positive case count with every case passing. A support listing or zero executed cases cannot count as a pass.

## Run on SpacemiT K3

After the SpacemiT build, list the devices, run the operator test against `FlagOS:SpacemiT:0`, then generate text with `llama-completion`:

```bash
GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/llama-bench --list-devices

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/test-backend-ops test -b FlagOS:SpacemiT:0

GGML_BACKEND_PATH="$PWD/build-spacemit/bin/libggml-flagos.so" \
  ./build-spacemit/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

## Run on Iluvatar BI-V150

Point `GGML_FLAGOS_KERNEL_DIR` to the compiled bundle root (or place the bundle at `<prefix>/share/ggml/flagos/iluvatar/ivcore11/` for automatic discovery relative to the installed plugin), then export both variables and run the same three commands against the Iluvatar build:

```bash
export GGML_BACKEND_PATH="$PWD/build-iluvatar/bin/libggml-flagos.so"
export GGML_FLAGOS_KERNEL_DIR="$HOME/flagos-iluvatar-kernels"

./build-iluvatar/bin/llama-bench --list-devices
./build-iluvatar/bin/test-backend-ops test -b FlagOS:Iluvatar:0
./build-iluvatar/bin/llama-completion -m /path/to/model.gguf -ngl 999 -p "Hello" -n 64
```

The Iluvatar CoreX provider for BI-V150 is a work in progress (WIP) in this release; it was checked with a mock driver on the host.
