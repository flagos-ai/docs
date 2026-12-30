# Supported Operators and Hardware

## Operators

The C++ API accepts caller-allocated outputs with matching extents and depth. Images support one to four interleaved channels and independent byte pitches. Exact source and destination aliasing and disjoint ROIs in the same allocation are supported. Partial pixel overlap is rejected. Masks are single-channel 8U images of the same size; zero mask values preserve the existing destination. See the [C++ Operator Interfaces](../user_guide/cpp-operators.md) for operand and stream requirements.

| Operator | Supported depths | Features |
| --- | --- | --- |
| `add` | 8U, 16U, 16F, 32F | Saturating 8U/16U arithmetic, optional mask, in-place |
| `subtract` | 8U, 16U, 16F, 32F | Saturating 8U/16U arithmetic, optional mask, in-place |
| `multiply` | 8U, 16U, 16F, 32F | Saturating 8U/16U arithmetic, unit scale by default, finite non-unit scale for 32F, in-place |
| `bitwise_and` | All `Depth` values | Bitwise operations on stored values, optional mask, in-place |
| `bitwise_or` | All `Depth` values | Bitwise operations on stored values, optional mask, in-place |
| `bitwise_xor` | All `Depth` values | Bitwise operations on stored values, optional mask, in-place |
| `max` | 8U, 8S, 16U, 16S, 32S, 32F, 64F | Elementwise extrema, in-place |
| `bitwise_not` | All `Depth` values | Bitwise operations on stored values, optional mask, in-place |
| `flip` | All `Depth` values | Bit-for-bit movement, in-place. Positive reverses columns, zero reverses rows, negative reverses both. |

Floating-point `max` selects the non-NaN operand when exactly one input is NaN, and returns NaN when both are NaN. Mixed signed zeros produce `+0`; two zeros with the same sign retain that sign. Finite results are compared exactly, including the sign of zero. NaN payloads may differ.

See [Numerical Accuracy](../user_guide/testing.md#numerical-accuracy) for reference rules and [Benchmarking](../user_guide/benchmarking.md) for performance workloads.

## Hardware Support

| Backend | Validated devices | SDK | FlagTree | Status |
| --- | --- | --- | --- | --- |
| `nvidia` | H100 80GB HBM3, H20 (SM90) | CUDA Toolkit 12.8.93 | `flagtree-nvidia==0.7.1.dev20261125`, bundled Triton 3.6.0 | Validated |
| `amd` | W7900D (`gfx1100`, wave32) | ROCm 7.2.4 | `0.7.0+amd3.6` | Validated |
| `hygon` | BW1000 (`gfx936`, wave64) | DTK 26.04 | `0.7.0+hcu3.6` | Validated |
| `hygon` | BW1101 (`gfx938`, wave64) | DTK 26.10 | `0.7.1a1+hcu3.6` | Validated |
| `iluvatar` | - | CoreX | - | Preview |
| `mthreads` | - | MUSA | - | Preview |
| `thead` | - | PPU | - | Preview |
| `ascend` | - | CANN | - | Planned |

Validated entries have passed device functionality and installation integration checks with the listed toolchain. Preview entries have backend implementations awaiting device validation. See [Device Tests](../user_guide/testing.md#device-tests) for setup and [Benchmarks](../user_guide/benchmarking.md#native-baselines) for native comparator support.

```{note}
The `FLAGCV_BACKENDS` entry selects the plugin to build. `nvidia`, `amd`, `hygon`, `iluvatar`, `mthreads`, `thead` and `ascend` are the build-time names; see [Install FlagCV](../getting_started/install.md) for the configure options.
```
