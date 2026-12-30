# Performance Benchmarking

## Python Benchmarks

Set up the SDK, FlagTree and visible device using the [Testing Guide](testing.md#device-tests). From the checkout, run an operator benchmark with the built-in implementation. It uses the production registry, provider, compiler signature and launch plan. Cases pass correctness checks before timing, and the output buffers are preallocated. The Core workloads are shared by Python benchmarks and Optest recipes. The [operator table](../overview/operators.md) describes the public C++ API.

For native OpenCV CUDA comparisons, build the [OpenCV CUDA bridge](#opencv-cuda-bridge) first.

```{code-block} shell
python -m pytest benchmark -m add --builtin --device cuda:0 \
  --baseline auto --record json --output /tmp/flagcv-add.json
```

| Option | Purpose |
| --- | --- |
| `--builtin` | Use the built-in kernel. |
| `--device` | Select a visible device. |
| `--list-cases` or `--case-id` | List cases or select a case by ID. Earlier Python case IDs also work. |
| `--baseline` | Choose the native comparator. Use `auto` for automatic selection or `none` to disable native comparisons. |
| `--base-data PATH` | Load an Optest NVIDIA baseline. |
| `--target-profile PATH` | Load optional target resource measurements for the matched cases. |
| `--benchmark-profile` | Select `default` or `long`. |
| `--benchmark-samples` | Override the number of paired rounds. |
| `--record json` and `--output PATH` | Save results as JSON. |

Implementation overrides and profiling examples are in the [Operator Development Guide](../development/operator-development.md#python-evaluation).

## C++ Benchmarks

Use the [device build](testing.md#device-tests) with `-DFLAGCV_BUILD_BENCHMARKS=ON`. The executable uses the backend name in both its directory and its target. This example uses the default `BUILD_DIR` from the Testing Guide.

```{code-block} shell
BIN="$BUILD_DIR/backends/$BACKEND/validation/flagcv_benchmark_$BACKEND"
"$BIN" 0 /tmp/flagcv-cpp.csv
"$BIN" 0 /tmp/flagcv-cpp-diag.csv 21 --diagnostics
```

C++ benchmarks compile, warm up and validate each case against OpenCV CPU before sampling on one stream with preallocated buffers. **Device Latency** measures the operation with device Events. **API Latency** starts before the public call and ends when the work on that stream completes, with the stream drained before sampling. `--diagnostics` adds host submission and batch measurements. Representative add, bitwise_not and flip cases also compare explicit `Handle` and convenience calls. Compare C++ results on the same device, with the same case, input range and timing protocol.

## Baselines

### Native baselines

| Backend | Comparator | Supported cases |
| --- | --- | --- |
| NVIDIA (H100, H20) | OpenCV CUDA | Cases with equivalent OpenCV CUDA semantics. |
| Hygon BW1000 | ATen `out=` | Packed single-channel unmasked FP32 add, subtract, unit-scale multiply, and UINT8 AND and NOT. |

Native comparators use equivalent semantics, the same device and stream, and preallocated output buffers. BW1000 layout and alignment requirements are defined by the [ATen adapter](https://github.com/flagos-ai/FlagCV/blob/main/adapters/aten_hip.py). UINT16 multiply performance comparisons use inputs in `[0, 32767]` and report the domain as `input_domain=u16_product_in_i32`. See [Numerical Accuracy](testing.md#uint16-multiplication) for the correctness reference. Native speedup is the native median latency divided by the FlagCV median latency. A failed native comparison leaves the formal speedup empty and records the reason.

### External baselines

Load the [published Optest baseline](https://github.com/qcxl99/optest/blob/ec1eb1330661ca856032717e5afb77ef936655f7/data/op_flagcv_perf_baseline.json) with `--base-data`. Each match uses the full case configuration, dtype and timing protocol. The raw ratio is NVIDIA baseline latency divided by FlagCV latency. For eligible cases, divide that ratio by a measured resource factor, calculated as target hardware throughput divided by throughput on the actual NVIDIA reference device.

Use comparable DRAM traffic or verified scalar FP32 compute measurements for the same resource on both devices. Keep the measured latency and raw ratio when a factor or the evidence for applying it is missing. `--target-profile` can supply optional measurements for the target device. See the [comparison implementation](https://github.com/flagos-ai/FlagCV/blob/main/helpers/baseline.py) for matching rules. Optest's optional baseline configuration allows the run to continue when the external file is absent. The resource factor for Python comparisons does not apply to the C++ API benchmark. The 0.90x native and 0.80x equivalent targets are reference values.

### Device kernel transfer estimates

An Optest NCU record can expose `base_kernel_duration_us` separately from its Event latency. To compare it with a device trace, supply `--target-profile` with the case configuration, runtime device UUID and production kernel dispatch. The `kernel_trace` object provides the profiler source, `duration_us` and the `single-kernel-after-256mib-eviction-copy/1` protocol. The reference uses an NCU cache flush, while the target uses a separate eviction copy before its timed kernel. Both conditions and the device identities are recorded.

For a DRAM-dominant reference whose working set exceeds the largest documented cache on each GPU, `equivalent_kernel_us` divides the NCU duration by the target-to-reference streaming-copy bandwidth ratio. `normalized_kernel_speedup` divides this estimate by the measured target kernel duration. The baseline file can supply measured rates, largest cache sizes in bytes and evidence links in `_kernel_dram_calibration` using the `uint4-copy-512mib-16384x256-median/1` protocol. These fields are diagnostic. Native comparisons and Optest Event speedups retain their timing protocols.

### OpenCV CUDA bridge

Build OpenCV 5 with `core` and `cudaarithm` for the target GPU. Set `OpenCV_DIR` to that build's CMake package directory, then build the bridge from the FlagCV checkout. The bridge uses the caller's stream and preallocated output.

```{code-block} shell
cmake -S adapters/opencv_cuda -B build-opencv-cuda -DOpenCV_DIR="$OpenCV_DIR"
cmake --build build-opencv-cuda --parallel
export FLAGCV_OPENCV_LIBRARY="$PWD/build-opencv-cuda/libflagcv_opencv_cuda.so"
```

With the bridge loaded, run the Python benchmark with `--baseline auto`. Add `--base-data /path/to/optest/data/op_flagcv_perf_baseline.json` to load the published reference alongside it.

### NVIDIA baseline collection with Optest

Use an Optest checkout containing the FlagCV registration, such as the revision linked above. Select the GPU with `CUDA_VISIBLE_DEVICES`. Set `REFERENCE_CHIP` to the device name without the `NVIDIA ` prefix and `OP` to an ID from [conf/operators.yaml](https://github.com/flagos-ai/FlagCV/blob/main/conf/operators.yaml). Collection requires Nsight Compute (`ncu`) with access to hardware counters. In a container, use `libcuda.so.1` and a PTX JIT library compatible with the host driver.

```{code-block} shell
COLLECT=/path/to/optest/src/nv_baseline/collect_registered.py
CUDA_VISIBLE_DEVICES="$GPU_UUID" python "$COLLECT" FlagCV "$PWD" \
  --reference-chip "$REFERENCE_CHIP" --ops "$OP" \
  --output /tmp/flagcv-native-baseline.json --report-dir /tmp/flagcv-native-ncu
```

Use a new output file and report directory for each collection. `--plan` prints the resolved command on a Host; `--check` performs a device preflight and checks one case. Omit `--ops` to collect all registered cases. Optest owns the collector and baseline files. Keep measurements and validation reports with the PR, CI artifacts or the experiment archive.

## Measurement Methodology

The default Python timing uses Triton `do_bench` with non-Graph device Events, 25 ms warmup, a 100 ms measurement budget and median latency. A same-device native comparison alternates three rounds and retains their individual times. The `long` profile uses 1000 ms warmup and three paired rounds. `--warmup` and `--iter` override the non-Graph budgets. For in-place inputs, the benchmark uses five warmups and 25 device Event samples, restoring inputs outside the timed region.

Python benchmarks use device Event timing for consistency with Optest. For short operators, host-side submission and wrapper overhead may affect the measured latency. Cross-platform resource scaling is approximate, particularly for short or cache-resident workloads. C++ Event and API latencies are reported separately.
