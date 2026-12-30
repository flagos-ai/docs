# 性能基准测试

## Python 基准测试

按[测试指南](testing.md#device-tests)准备好 SDK、FlagTree 与可见设备。在代码检出目录中使用内置实现运行算子基准测试。它使用生产环境的注册表、提供方、编译器签名与启动计划。用例在计时前先通过正确性检查，输出缓冲区预先分配。Core 负载由 Python 基准测试与 Optest recipe 共用。[算子表](../overview/operators.md)描述了公开的 C++ API。

如需与原生 OpenCV CUDA 对比，请先构建 [OpenCV CUDA 桥接](#opencv-cuda-bridge)。

```{code-block} shell
python -m pytest benchmark -m add --builtin --device cuda:0 \
  --baseline auto --record json --output /tmp/flagcv-add.json
```

| 选项 | 用途 |
| --- | --- |
| `--builtin` | 使用内置内核。 |
| `--device` | 选择一个可见设备。 |
| `--list-cases` 或 `--case-id` | 列出用例，或按 ID 选择用例。更早的 Python 用例 ID 同样可用。 |
| `--baseline` | 选择原生对比方案。`auto` 表示自动选择，`none` 表示关闭原生对比。 |
| `--base-data PATH` | 加载 Optest 的 NVIDIA 基线。 |
| `--target-profile PATH` | 为匹配的用例加载可选的目标资源测量数据。 |
| `--benchmark-profile` | 选择 `default` 或 `long`。 |
| `--benchmark-samples` | 覆盖配对轮数。 |
| `--record json` 与 `--output PATH` | 将结果保存为 JSON。 |

实现替换与性能分析示例见[算子开发指南](../development/operator-development.md#python-evaluation)。

## C++ 基准测试

使用[设备构建](testing.md#device-tests)并加上 `-DFLAGCV_BUILD_BENCHMARKS=ON`。可执行文件在其目录名与目标名中都带后端名。以下示例沿用测试指南中默认的 `BUILD_DIR`。

```{code-block} shell
BIN="$BUILD_DIR/backends/$BACKEND/validation/flagcv_benchmark_$BACKEND"
"$BIN" 0 /tmp/flagcv-cpp.csv
"$BIN" 0 /tmp/flagcv-cpp-diag.csv 21 --diagnostics
```

C++ 基准测试对每个用例先编译、预热，并在采样前用 OpenCV CPU 实现校验正确性，然后在单个 stream 上使用预先分配的缓冲区采样。**Device Latency** 用设备 Event 测量运算本身。**API Latency** 从公开调用之前开始，到该 stream 上的工作完成时结束，采样前会先排空 stream。`--diagnostics` 额外给出主机侧提交与批量测量。具有代表性的 add、bitwise_not 与 flip 用例还会比较显式 `Handle` 调用与便捷调用。C++ 结果应在同一设备、同一用例、同一输入范围与同一计时协议下比较。

## 基线

(native-baselines)=
### 原生基线

| 后端 | 对比方案 | 支持的用例 |
| --- | --- | --- |
| NVIDIA（H100、H20） | OpenCV CUDA | 语义与 OpenCV CUDA 等价的用例。 |
| Hygon BW1000 | ATen `out=` | 紧密排列的单通道、无掩码 FP32 add、subtract、单位缩放 multiply，以及 UINT8 的 AND 与 NOT。 |

原生对比方案使用等价语义、同一设备与 stream，以及预先分配的输出缓冲区。BW1000 的布局与对齐要求由 [ATen adapter](https://github.com/flagos-ai/FlagCV/blob/main/adapters/aten_hip.py) 定义。UINT16 乘法的性能对比使用 `[0, 32767]` 范围内的输入，并把取值域记录为 `input_domain=u16_product_in_i32`。正确性参考见[数值精度](testing.md#uint16-multiplication)。原生加速比等于原生中位延迟除以 FlagCV 中位延迟。原生对比失败时，正式加速比留空，并记录原因。

### 外部基线

用 `--base-data` 加载[已发布的 Optest 基线](https://github.com/qcxl99/optest/blob/ec1eb1330661ca856032717e5afb77ef936655f7/data/op_flagcv_perf_baseline.json)。每次匹配都使用完整的用例配置、dtype 与计时协议。原始比值是 NVIDIA 基线延迟除以 FlagCV 延迟。对符合条件的用例，再用实测的资源因子去除该比值，资源因子按目标硬件吞吐除以实际 NVIDIA 参考设备上的吞吐计算。

两台设备上应使用可比的 DRAM 流量，或经核实的同资源标量 FP32 算力测量值。缺少资源因子、或缺少采用该因子的证据时，请保留实测延迟与原始比值。`--target-profile` 可以提供目标设备的可选测量数据。匹配规则见[对比实现](https://github.com/flagos-ai/FlagCV/blob/main/helpers/baseline.py)。Optest 的可选基线配置允许在外部文件缺失时继续运行。Python 对比使用的资源因子不适用于 C++ API 基准测试。0.90x 的原生目标与 0.80x 的等价目标是参考值。

### 设备内核传输时间估算

Optest 的 NCU 记录可以在 Event 延迟之外单独给出 `base_kernel_duration_us`。要把它与设备 trace 比较，请通过 `--target-profile` 提供用例配置、运行时设备 UUID 与生产环境的内核派发信息。`kernel_trace` 对象给出性能分析来源、`duration_us` 以及 `single-kernel-after-256mib-eviction-copy/1` 协议。参考侧使用 NCU 的缓存冲刷，目标侧则在计时内核之前做一次独立的驱逐拷贝。两种条件与设备标识都会被记录。

对于工作集超过两块 GPU 各自文档化的最大缓存容量、以 DRAM 为主的参考实现，`equivalent_kernel_us` 把 NCU 时长除以目标与参考之间的流式拷贝带宽比。`normalized_kernel_speedup` 再用该估计值除以实测的目标内核时长。基线文件可以在 `_kernel_dram_calibration` 中提供实测速率、以字节计的最大缓存容量与证据链接，使用 `uint4-copy-512mib-16384x256-median/1` 协议。这些字段仅用于诊断。原生对比与 Optest Event 加速比仍保留各自的计时协议。

(opencv-cuda-bridge)=
### OpenCV CUDA 桥接

为目标 GPU 构建带 `core` 与 `cudaarithm` 的 OpenCV 5。把 `OpenCV_DIR` 设为该构建的 CMake 包目录，然后在 FlagCV 代码检出目录中构建桥接。桥接使用调用方的 stream 与预先分配的输出。

```{code-block} shell
cmake -S adapters/opencv_cuda -B build-opencv-cuda -DOpenCV_DIR="$OpenCV_DIR"
cmake --build build-opencv-cuda --parallel
export FLAGCV_OPENCV_LIBRARY="$PWD/build-opencv-cuda/libflagcv_opencv_cuda.so"
```

加载桥接后，用 `--baseline auto` 运行 Python 基准测试。再加上 `--base-data /path/to/optest/data/op_flagcv_perf_baseline.json` 即可同时加载已发布的参考基线。

(nvidia-baseline-collection-with-optest)=
### 用 Optest 采集 NVIDIA 基线

使用包含 FlagCV 注册信息的 Optest 代码检出，例如上文链接的版本。用 `CUDA_VISIBLE_DEVICES` 选择 GPU。把 `REFERENCE_CHIP` 设为去掉 `NVIDIA ` 前缀的设备名，把 `OP` 设为 [conf/operators.yaml](https://github.com/flagos-ai/FlagCV/blob/main/conf/operators.yaml) 中的某个 ID。采集需要能够访问硬件计数器的 Nsight Compute（`ncu`）。在容器中请使用 `libcuda.so.1` 以及与宿主驱动兼容的 PTX JIT 库。

```{code-block} shell
COLLECT=/path/to/optest/src/nv_baseline/collect_registered.py
CUDA_VISIBLE_DEVICES="$GPU_UUID" python "$COLLECT" FlagCV "$PWD" \
  --reference-chip "$REFERENCE_CHIP" --ops "$OP" \
  --output /tmp/flagcv-native-baseline.json --report-dir /tmp/flagcv-native-ncu
```

每次采集都使用新的输出文件与报告目录。`--plan` 在主机上打印解析后的命令；`--check` 执行设备预检并检查一个用例。省略 `--ops` 即采集所有已注册用例。Optest 负责维护采集脚本与基线文件。请把测量数据与验证报告随 PR、CI 产物或实验归档一并保存。

## 测量方法

Python 默认计时使用 Triton 的 `do_bench`，采用非 Graph 的设备 Event，预热 25 ms、测量预算 100 ms，取中位延迟。同设备原生对比交替进行三轮，并保留每轮各自的时间。`long` 配置档使用 1000 ms 预热与三轮配对。`--warmup` 与 `--iter` 覆盖非 Graph 的时间预算。对于原地输入，基准测试使用五次预热与 25 个设备 Event 采样，并在计时区域之外恢复输入。

Python 基准测试使用设备 Event 计时，以便与 Optest 保持一致。对短小的算子而言，主机侧提交与封装开销可能影响实测延迟。跨平台的资源缩放是近似值，对短小或常驻缓存的负载尤其如此。C++ 的 Event 延迟与 API 延迟分别报告。
