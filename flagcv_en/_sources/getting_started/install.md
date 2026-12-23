# Install FlagCV

FlagCV is built with CMake. The configure step selects the backend plugins, the build step compiles the core library and those plugins, and the install step writes a relocatable package that other projects consume with `find_package(FlagCV)`.

## 1. Get the source

```{code-block} shell
git clone https://github.com/flagos-ai/FlagCV.git
cd FlagCV
```

## 2. Configure

`FLAGCV_BACKENDS` selects the backend plugins. It is a semicolon-separated list and defaults to `nvidia`.

```{code-block} shell
cmake -S . -B build \
  -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS=nvidia \
  -DFLAGCV_BUILD_TESTS=ON
```

| Option | Default | Meaning |
| --- | --- | --- |
| `FLAGCV_BACKENDS` | `nvidia` | Semicolon-separated backend plugins to build. Each entry must have a directory under `backends/`. |
| `CMAKE_BUILD_TYPE` | none | Use `Release` for benchmarking and for any performance claim. |
| `BUILD_SHARED_LIBS` | `ON` | Builds the relocatable FlagCV shared runtime. |
| `FLAGCV_BUILD_TESTS` | value of `BUILD_TESTING` | Builds the C++ tests and registers the CTest labels. |
| `FLAGCV_BUILD_BENCHMARKS` | `OFF` | Builds the C++ benchmarks. |
| `FLAGCV_WARNINGS_AS_ERRORS` | `OFF` | Adds `-Werror` to FlagCV targets. |
| `FLAGCV_TEST_NVIDIA`, `FLAGCV_TEST_AMD`, `FLAGCV_TEST_HYGON` | `OFF` | Enables the device test target for that backend; see [Device Tests](../user_guide/testing.md#device-tests). |

For AMD or Hygon, point CMake at the HIP package of the matching SDK. The Hygon backend accepts only a DTK `hip::host` and the AMD backend only a ROCm `hip::host`, and configure fails if the wrong SDK is found.

```{code-block} shell
cmake -S . -B build-amd -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS=amd -Dhip_DIR="$HIP_CMAKE_DIR"
```

`HIP_CMAKE_DIR` is the HIP CMake package directory of the selected SDK, the same variable the test flow uses.

```{warning}
Build `amd` and `hygon` in separate build directories against their own SDK, and install them into separate prefixes. They share internal HIP driver helpers but keep separate backend names, providers, registries and artifact paths.
```

For a library-only build without any backend, for example to compile the core on a host with no accelerator SDK:

```{code-block} shell
cmake -S . -B build-host -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS="" -DFLAGCV_BUILD_TESTS=OFF -DFLAGCV_BUILD_BENCHMARKS=OFF
```

## 3. Build

```{code-block} shell
cmake --build build --parallel
```

## 4. Install

```{code-block} shell
cmake --install build --prefix /opt/flagcv
```

The prefix can also be set at configure time with `-DCMAKE_INSTALL_PREFIX`. The install tree is relocatable: the runtime locates its data relative to `libflagcv` and falls back to the source tree and the build tree it came from, so a copied prefix keeps working as long as its layout is intact.

| Installed path | Content |
| --- | --- |
| `lib/libflagcv.so` | Core runtime, with version and SOVERSION symlinks. |
| `lib/flagcv/libflagcv_<backend>.so` | One plugin per built backend, loaded at runtime by name. |
| `include/flagcv/*.hpp` | Public headers, including `<flagcv/flagcv.hpp>`. |
| `share/flagcv/kernels/` | Common kernel registry and kernel sources. |
| `share/flagcv/backends/<backend>/` | Platform registry, kernel sources and `compiler.py`. |
| `share/flagcv/compiler/` | The out-of-process Triton compiler (`flagcv_codegen`). |
| `lib/cmake/FlagCV/` | `FlagCVConfig.cmake`, `FlagCVConfigVersion.cmake` and `FlagCVTargets.cmake`. |

## 5. Use the installed package

The package exports the `FlagCV::flagcv` target. Linking it brings the public headers and the shared runtime; no vendor SDK is linked into the application.

```{code-block} cmake
cmake_minimum_required(VERSION 3.23)
project(flip_demo LANGUAGES CXX)

find_package(FlagCV REQUIRED)

add_executable(flip_demo main.cpp)
target_link_libraries(flip_demo PRIVATE FlagCV::flagcv)
```

Configure the consumer with the install prefix on the search path:

```{code-block} shell
cmake -B build -DCMAKE_PREFIX_PATH=/opt/flagcv
cmake --build build
```

The version file declares `SameMinorVersion` compatibility, so a consumer that asks for a 0.2 release accepts a later 0.2 patch install.

## 6. Verify the build

With `FLAGCV_BUILD_TESTS=ON`, the default test suite runs from the build tree:

```{code-block} shell
ctest --test-dir build --output-on-failure
```

That covers the host tests. Device tests, per-backend labels, installation and integration checks and the benchmark profiles are described in the [Testing Guide](../user_guide/testing.md).

## Where the runtime looks for its files

At run time, kernels, the compiler and platform providers are found under `FLAGCV_DATA_DIR`, else the installed data directory relative to `libflagcv`, else the source tree; plugins are found under `FLAGCV_PLUGIN_DIR`, else `flagcv/` next to `libflagcv`, else the build tree. Override the defaults only when you move one of those pieces; the full list is in [Environment Variables](../reference/environment-variables.md).
