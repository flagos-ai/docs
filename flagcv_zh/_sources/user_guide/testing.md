# 测试指南

## 环境要求

请在 FlagCV 代码检出目录中运行这些命令，并确保使用了 CMake 3.23 或更高版本以及 C++17 编译器。Python 测试需要 Python 3.10 或更高版本、`pytest`、PyTorch，以及可导入 `cv2` 模块的 OpenCV。主机测试使用 CPU 版 PyTorch 与 OpenCV。设备测试使用所选后端对应的 PyTorch 与 FlagTree、厂商 SDK 以及兼容的驱动。C++ 设备测试还需要带 `core` 模块的 OpenCV 5。请将 `OpenCV_DIR` 设置为包含 `OpenCVConfig.cmake` 的目录。

## 主机测试

主机（host）配置档在没有厂商 SDK 的情况下构建库，运行 C++ 与 Python 测试，并检查与已安装包的集成情况。请给 `--output` 一个全新目录，用于存放日志、测试 XML 与汇总。

```{code-block} shell
python tools/check_merge.py --profile host --output /tmp/flagcv-host
```

若只想跑针对性的 Python 主机测试，请使用 `python -m pytest tests/core`。若要配置一个不含任何后端的纯库构建，请把 `FLAGCV_BACKENDS` 置为空值，并设置 `FLAGCV_BUILD_TESTS=OFF` 与 `FLAGCV_BUILD_BENCHMARKS=OFF`。

(device-tests)=
## 设备测试

选择一个后端以及与之匹配的[已验证工具链](../overview/operators.md#hardware-support)。不同后端请使用独立的构建目录与缓存。

| 后端 | SDK 配置 | CMake 测试选项 | CTest 标签 |
| --- | --- | --- | --- |
| `nvidia` | CUDA Toolkit 与兼容的 NVIDIA 驱动 | `FLAGCV_TEST_NVIDIA` | `nvidia` |
| `amd` | ROCm。将 `HIP_CMAKE_DIR` 设置为 ROCm 的 HIP CMake 包目录。 | `FLAGCV_TEST_AMD` | `amd` |
| `hygon` | DTK。将 `HIP_CMAKE_DIR` 设置为 DTK 的 HIP CMake 包目录。 | `FLAGCV_TEST_HYGON` | `hygon` |

(nvidia-environment)=
### NVIDIA 环境

请使用支持表中确切版本的 `flagtree-nvidia`。NVIDIA 提供方要求该发行版及其内置的 Triton 3.6.0。请把 wheel 安装到单独目录，并让编译进程能够看到它。把 `FLAGTREE_VERSION` 设为 NVIDIA 条目中列出的版本。

```{code-block} shell
FLAGTREE_VERSION="${FLAGTREE_VERSION:?Set FLAGTREE_VERSION from the NVIDIA entry in operators.md}"
python -m pip install --no-deps --target /opt/flagcv-flagtree \
  --index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/ \
  "flagtree-nvidia==$FLAGTREE_VERSION"
export PYTHONPATH="/opt/flagcv-flagtree:${PYTHONPATH:-}"
export FLAGCV_PYTHON="$(command -v python)"
"$FLAGCV_PYTHON" -c 'import importlib.metadata as m, triton; print(m.version("flagtree-nvidia"), triton.__version__, triton.__file__)'
```

确认输出显示的是固定版本的 wheel、Triton 3.6.0，以及位于该 wheel 安装目录下的模块路径。用 `CUDA_VISIBLE_DEVICES` 选择测试设备，例如按 GPU UUID 选择。

### AMD 与 Hygon 环境

激活 ROCm 或 DTK 环境及其兼容的 FlagTree 安装。两个后端都使用各自 SDK 的 `hip::host` CMake 目标，以及形如 `hip:<architecture>:<wave-width>` 的 Triton 目标。构造 `Handle` 或设置 `GEMS_VENDOR` 时请使用表中的后端名。用 SDK 的设备可见性设置选择设备，例如 `HIP_VISIBLE_DEVICES`。

### 构建与运行

把 `BACKEND` 设为表中的某个后端键，示例默认为 NVIDIA。使用 AMD 或 Hygon 时，请按上文设置 `HIP_CMAKE_DIR`。在这些环境中，所选 GPU 对 Python 可见为 `cuda:0`。

```{code-block} shell
BACKEND=${BACKEND:-nvidia}
BUILD_DIR="build-$BACKEND"
TEST_OPTION="FLAGCV_TEST_${BACKEND^^}"
sdk_args=()
if [[ "$BACKEND" == amd || "$BACKEND" == hygon ]]; then
  : "${HIP_CMAKE_DIR:?Set the HIP CMake package directory for the selected SDK}"
  sdk_args+=("-Dhip_DIR=$HIP_CMAKE_DIR")
fi

cmake -S . -B "$BUILD_DIR" -DCMAKE_BUILD_TYPE=Release \
  -DFLAGCV_BACKENDS="$BACKEND" -DFLAGCV_BUILD_TESTS=ON \
  "-D$TEST_OPTION=ON" -DOpenCV_DIR="$OpenCV_DIR" "${sdk_args[@]}"
cmake --build "$BUILD_DIR" --parallel
ctest --test-dir "$BUILD_DIR" -L host --no-tests=error --output-on-failure
ctest --test-dir "$BUILD_DIR" -L "$BACKEND" --no-tests=error --output-on-failure
GEMS_VENDOR="$BACKEND" python -m pytest -q tests/test_*.py --builtin --device cuda:0
```

只测试单个算子时，把 `tests/test_*.py` 换成对应的模块，例如 `tests/test_add.py`。实现替换、独立参考与性能分析的说明见[算子开发](../development/operator-development.md#python-evaluation)。

算子改动应覆盖受影响的 depth 与通道、带 pitch 的图像、ROI、掩码、原地调用、输入保护，以及适用时的保护字节。运行时与后端的改动还应覆盖受影响的编译、缓存、派发、stream 与资源生命周期路径。多 GPU 系统上涉及设备绑定的改动，请检查 SDK 设备恢复与 `setDevice()` 切换。

(numerical-accuracy)=
## 数值精度

除非另有说明，正确性测试以 OpenCV 的 CPU 实现作为参考。Python 通过 `reference/<op>.py` 使用 `cv2`。C++ 测试使用对应的 `cv::Mat` 运算。

| 规则 | 适用范围 |
| --- | --- |
| 整数输出完全一致 | 8U 与 16U 的 add、subtract 与 multiply。新增的整数与插值模式从完全匹配开始要求。 |
| 逐比特存储一致 | AND、NOT 与 flip，包括浮点符号位与 NaN payload。 |
| 逐元素浮点比较 | 32F 算术使用 `atol=0, rtol=1e-5`，16F 使用 `atol=0, rtol=1e-4`。误差必须满足 `abs(actual - expected) <= atol + rtol * abs(expected)`。无穷的符号与 NaN 的位置需单独检查。 |
| 舍入例外 | 一个 LSB 的容差必须有明确的算子、参数集、输入范围与可复现的舍入差异。当前未声明任何 1 LSB 例外。 |
| 结构化输出 | 算子需定义空输出、并列与排序情形下的比较方法与覆盖范围。 |

Python 与 C++ 都使用 [tolerance.json](https://github.com/flagos-ai/FlagCV/blob/main/helpers/tolerance.json) 中的浮点阈值。测试会逐字节独立检查被掩码排除的像素、ROI 之外的字节以及只读输入。

(uint16-multiplication)=
### UINT16 乘法

16U 乘法在 65535 处饱和。单位缩放的 `1x1 U16C1` 测试使用数学参考实现：把两个操作数都扩展为 32 位无符号整数，并检查结果恰好为 `min(a * b, 65535)`。其他已验证的尺寸使用关闭优化的 OpenCV CPU 参考实现。参见 [C++ 设备测试](https://github.com/flagos-ai/FlagCV/blob/main/tests/cpp/test_gpu.cpp)中的 `multiply_u16_saturation`。

## 安装与集成测试

使用所选设备对应的配置档，在 C++ 与 Python 设备测试之外检查安装情况。它会安装库、对安装目录做重定位，针对重定位后的包构建[独立使用方](https://github.com/flagos-ai/FlagCV/tree/main/tests/consumer)（使用 `find_package(FlagCV CONFIG REQUIRED)`），并确认运行时来自新的前缀。它还会在所选后端上跑通显式与便捷两种 C++ API。NVIDIA 配置档还会构建 [OpenCV CUDA 桥接](benchmarking.md#opencv-cuda-bridge)，并需要 OpenCV 的 `cudaarithm`。每次运行请使用新的输出目录。

```{code-block} shell
profile_args=()
if [[ "$BACKEND" == amd || "$BACKEND" == hygon ]]; then
  profile_args+=(--hip-dir "$HIP_CMAKE_DIR")
fi
python tools/check_merge.py --profile "$BACKEND" --opencv-dir "$OpenCV_DIR" \
  --output "/tmp/flagcv-$BACKEND" "${profile_args[@]}"
```

如果改动涉及已安装的编译器依赖，请在修改重定位后包中的共享依赖并重启使用方之后，检查是否发生重新编译。提交 PR 结果时请包含所测设备、工具链与 commit。
