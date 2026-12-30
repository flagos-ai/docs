# 受支持的算子与硬件

(operators)=
## 算子

C++ API 接受由调用方分配、尺寸与 depth 匹配的输出。图像支持 1 到 4 个交错通道，以及各自独立的字节 pitch。支持源与目标的完全别名，也支持同一块分配中互不相交的 ROI。部分像素重叠会被拒绝。掩码是与图像同尺寸的单通道 8U 图像；掩码取值为零的位置保留目标图像原有内容。操作数与 stream 的要求见 [C++ 算子接口](../user_guide/cpp-operators.md)。

| 算子 | 支持的 depth | 特性 |
| --- | --- | --- |
| `add` | 8U、16U、16F、32F | 8U/16U 饱和运算，可选掩码，支持原地 |
| `subtract` | 8U、16U、16F、32F | 8U/16U 饱和运算，可选掩码，支持原地 |
| `multiply` | 8U、16U、16F、32F | 8U/16U 饱和运算，默认单位缩放，32F 支持有限的非单位缩放，支持原地 |
| `bitwise_and` | 所有 `Depth` 取值 | 对存储的比特做位运算，可选掩码，支持原地 |
| `bitwise_or` | 所有 `Depth` 取值 | 对存储的比特做位运算，可选掩码，支持原地 |
| `bitwise_xor` | 所有 `Depth` 取值 | 对存储的比特做位运算，可选掩码，支持原地 |
| `max` | 8U、8S、16U、16S、32S、32F、64F | 逐元素求极值，支持原地 |
| `bitwise_not` | 所有 `Depth` 取值 | 对存储的比特做位运算，可选掩码，支持原地 |
| `flip` | 所有 `Depth` 取值 | 逐比特搬移，支持原地。正数翻转列，零翻转行，负数同时翻转两者。 |

浮点 `max` 在两个输入中只有一个为 NaN 时选择非 NaN 的那个操作数，两者都为 NaN 时返回 NaN。符号不同的两个零产生 `+0`；符号相同的两个零保留该符号。有限值结果按精确比较，包括零的符号。NaN payload 可能不同。

参考规则见[数值精度](../user_guide/testing.md#numerical-accuracy)，性能测试负载见[性能基准测试](../user_guide/benchmarking.md)。

(hardware-support)=
## 硬件支持

| 后端 | 已验证设备 | SDK | FlagTree | 状态 |
| --- | --- | --- | --- | --- |
| `nvidia` | H100 80GB HBM3、H20（SM90） | CUDA Toolkit 12.8.93 | `flagtree-nvidia==0.7.1.dev20261125`，内置 Triton 3.6.0 | 已验证 |
| `amd` | W7900D（`gfx1100`，wave32） | ROCm 7.2.4 | `0.7.0+amd3.6` | 已验证 |
| `hygon` | BW1000（`gfx936`，wave64） | DTK 26.04 | `0.7.0+hcu3.6` | 已验证 |
| `hygon` | BW1101（`gfx938`，wave64） | DTK 26.10 | `0.7.1a1+hcu3.6` | 已验证 |
| `iluvatar` | - | CoreX | - | 预览 |
| `mthreads` | - | MUSA | - | 预览 |
| `thead` | - | PPU | - | 预览 |
| `ascend` | - | CANN | - | 计划中 |

已验证的条目已使用所列工具链通过设备功能测试与安装集成检查。预览条目表示后端实现已就绪，尚待设备验证。环境搭建见[设备测试](../user_guide/testing.md#device-tests)，原生对比方案的覆盖范围见[基准测试](../user_guide/benchmarking.md#native-baselines)。

```{note}
`FLAGCV_BACKENDS` 的取值决定构建哪个插件。`nvidia`、`amd`、`hygon`、`iluvatar`、`mthreads`、`thead` 与 `ascend` 是构建时使用的名称；配置选项见[安装 FlagCV](../getting_started/install.md)。
```
