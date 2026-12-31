# Qualcomm Hexagon NPU

FlagMega 把 GGUF decoder 模型编译成面向 Hexagon NPU（cDSP）的 C++：HVX 向量代码、HMX 矩阵
代码与 DMA。结果是一个库，llama.cpp 通过
[`ggml-flagos`](https://github.com/flagos-ai/ggml-flagos) 后端运行它。本页说明各部分如何
配合，以及如何新增一颗芯片或一个模型。

想现在就跑一个模型，请跟着示例走。它逐步覆盖环境、构建与推理：

| 示例 | 芯片 | 主机 |
| --- | --- | --- |
| [Qwen4-35B-A3B Q4_K_M](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m)（另含 MiniCPM5 / MiniCPM-V-4.7 recipe） | Snapdragon X2 Elite Extreme，`hexagon-v81` | Windows ARM64 |
| [Qwen3.5-4B Q4_K_M / Q8_0](https://github.com/flagos-ai/FlagMega/tree/main/examples/07-qwen3.5-4b/qualcomm-qcs9075-q4_k_m) | QCS9075，`hexagon-v73` | Linux aarch64 |

## 什么在哪里跑

| 部件 | 由谁产出 | 职责 |
| --- | --- | --- |
| llama.cpp，未修改 | 它自己的构建 | tokenizer、采样、服务器；拥有权重与 KV cache |
| `ggml-flagos`，provider `hexagon` | 它自己的构建 | 从 llama.cpp 接收整图层并启动匹配的 program |
| `flagmega_rt` | `runtime/native` | 为 prompt 选择 prefill program；读取 manifest |
| FastRPC transport | `runtime/device/hexagon_host`（Linux 用 `transport/`，Windows ARM64 用 `windows/`） | 映射 buffer 并调用 NPU |
| 模型库 | `flagmega artifact build-hexagon`（`hosting/hexagon_build.py`） | 一个模型的全部 decode 与 prefill program；只有代码 |

一个模型被切成若干 **part**，即 decoder layer 的区间。每个 part 被编译成若干 **program**：
decode（一个 token）以及每个 chunk 大小一个 prefill program。一个 part 的所有 program 读取
相同的权重 chunk 与相同的 KV cache，所以在 prefill 与 decode 之间切换不复制任何东西。

两类 program 都来自同一套导入器与编译器流水线。Prefill 使用另一个数值 profile 并选择
kernel 的 HMX 形式。FlagMega 的编译器决定图、内存规划、kernel 选择与 kernel 融合。内层循环
是 `codegen/cpp/ftt/include/ftt/arch/hexagon/` 下的手写头文件。

## 代码在哪里

除非以 `examples/` 或 `tests/` 开头，路径都相对于 `src/flagmega/`。

| 路径 | 内容 |
| --- | --- |
| `targets/hexagon/` | 能力表、机器策略与 target 基类 |
| `targets/hexagon_v73.py`、`targets/hexagon_v81.py` | 每代芯片一个 facade |
| `codegen/cpp/build.py` | 按架构的编译器标志；把多个 program 链接成一个库 |
| `codegen/cpp/hexagon_fusion.py` | 生成的 C++ 中相邻 kernel 调用的融合 |
| `codegen/cpp/templates/kernels/**/platforms/hexagon/` | kernel 模板 |
| `codegen/cpp/ftt/include/ftt/arch/hexagon/` | HVX、HMX 与 DMA kernel |
| `importer/ggml_decoder.py`、`importer/qwen4_exp.py` | 模型图 |
| `importer/gguf_in_place.py` | 读取 GGUF tensor 而不改变其字节 |
| `importer/numerics/dense_decode.py` | 数值 profile `hexagon-decode`、`hexagon-prefill*` |
| `codegen/cpp/hexagon_chunks.py` | 原生分块 rdata 布局表与 chunk 生命周期规划 |
| `hosting/hexagon_provider.py`、`hosting/hexagon_build.py` | ggml-flagos manifest 与共享的多 part 模型构建编排 |
| `runtime/device/hexagon_host/{transport,windows}/` | Linux 与 Windows ARM64 的 FastRPC host/DSP transport 源码与构建脚本 |
| `examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/*.json` | X2 Elite Extreme 构建的模型 recipe |
| `tests/integration/hexagon_oplib/` | v73 ggml `test-backend-ops` 算子库 harness |

## 新增一颗芯片

1. **能力。** 往 `targets/hexagon/capability.py` 加一个 `HexagonCapability` 值：架构名、
   VTCM 大小与其矩阵单元的操作数格式。
2. **Facade。** 复制 `targets/hexagon_v81.py`，改名字，并在 `targets/__init__.py` 注册该类。
3. **构建默认值。** 在 `codegen/cpp/build.py` 的 `_HEXAGON_BUILD_DEFAULTS` 加一行：

    | 字段 | 含义 |
    | --- | --- |
    | `native_hmx` | 使用本仓库的 HMX 指令，而不是 Qualcomm 的 HexKL 插件 |
    | `w8a8_hmx` | 启用 INT8 矩阵 projection |
    | `pool_parts` | HVX worker 数 |

4. **Kernel。** 用 `__HEXAGON_ARCH__` 保护需要新指令集的代码。这些头文件仍必须能对每个已
   注册架构编译通过。
5. **Provider。** 在 `ggml-flagos`
   （`ggml-flagos/providers/hexagon/core/flagos-hexagon.cpp`）中接受新的 target 名。它会
   拒绝不认识的名字。
6. **Transport。** 用该芯片的 `-mvNN` 标志构建 FastRPC runner。Windows 还需要签名的 catalog。
7. **测试。** 把 target 加进 `tests/targets/test_hexagon_target.py`、
   `tests/codegen/cpp/test_hexagon_program_library.py` 与 `tests/hosting/test_hexagon_build.py`
   的参数化用例。

选默认值之前先测量。某一代上最快的 kernel 在另一代上可能更慢：v73 因此保留了自己的 prefill
注意力（`attention_prefill_hmx_v73.h`）。

## 新增一个模型

如果已有导入器覆盖该架构，模型只需要一个 JSON recipe 文件（例如放在它的示例目录旁，如
`examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/`）。

| 字段 | 含义 |
| --- | --- |
| `name`、`library` | 输出名 |
| `importer` | `ggml_decoder`（Qwen3、Qwen3.5、Qwen3.5-MoE、MiniCPM5-MoE）或 `qwen4_exp` |
| `layers`、`parts` | layer 数量，以及每个 part 的 layer 区间 |
| `host_embedding`、`host_output` | 把 token embedding，或最终 norm 与 LM head，留在 CPU |
| `cpu_tensors` | 上面两个字段留在 CPU 的 tensor 的 llama.cpp `-ot` 模式 |
| `context` | 以 token 计的 KV 容量，256 的倍数；llama.cpp 必须用相同的 `-c` 运行 |
| `prefill_sizes` | 每个 prefill program 的 token 数，从大到小 |
| `numerics` | `decode` 与 `prefill` 的数值 profile |
| `max_chunk_mib` | 最大权重 chunk |

通过包的 CLI 入口构建它：

```sh
flagmega artifact build-hexagon --model /path/to/NAME.json \
    --target hexagon-v81 --gguf MODEL.gguf --out OUT
```

构建需要 `HEXAGON_SDK_ROOT` 与 `HEXAGON_TOOLS_ROOT`（含 `bin/hexagon-clang++` 的目录），以及
`PYTHONPATH` 上的 llama.cpp `gguf-py`。它写出库、每个 part 一个 manifest，以及 `OUT/parts.txt`，
`FLAGOS_HEXAGON_PARTS=@OUT/parts.txt` 会把它传给 provider。

如何选择切分：

- part 作为一个整体被映射与调用。更大的 part 意味着每 token 调用更少；更小的 part 能适应
  更紧的映射限制。
- 链式调用中的 decode program 共享一个权重映射滑动窗口
  （`ftt/arch/hexagon/map_window.h`）：一个辅助线程在最后一个读者之后 unmap 一个 chunk，同时
  map 下一个 part 的 chunk。host 库必须在 unmap 一个 buffer 之前发送一个「无 segment」的链，
  正如 X2 Elite Extreme 示例中的 `unmap_buffer` 所做。
- 每个 prefill 大小为每个 part 增加一个 program，这会消耗构建时间与库体积。不匹配任何大小的
  prompt 余量会被 pad 进一个 chunk，或逐 token 运行。

**新架构**需要一个导入器类。仅在配置上不同的模型放在 `importer/ggml_decoder.py`。有自己
layer 类型的模型，复制 `importer/qwen4_exp.py` 的结构。然后：

1. 在 `importer/gguf_in_place.py` 中映射 GGUF tensor 名与 metadata。
2. 用已有操作构建图。新操作需要先有 IR 定义与通用平台的 kernel 模板，之后才有 Hexagon 版本。
3. 往测试里加一个小的合成 GGUF，并对每个 Hexagon target 编译它，就像
   `tests/hosting/test_hexagon_build.py` 所做的那样。

## Kernel 规则

违反其中一条，kernel 仍然能编译，而且往往在大多数 token 上看起来仍然正确。

- **让 qfloat 值留在 qfloat 算术内。** 从 v79 起，持有 `qf32` 或 `qf16` 结果的 HVX 寄存器有
  额外位。存储、复制，或让它经过 `vror`、`valign`、`vshuff`、`vdeal`、`vmux` 都会丢掉这些位。
  抵消之后该值可能错上若干个数量级。先转成 IEEE
  （`Q6_Vsf_equals_Vqf32`、`Q6_Vhf_equals_Vqf16`，或 `math_hvx.h` 里的 `hvx_pack_*` helper）。
  这包括以循环变量索引的数组中的累加器，因为编译器把那些留在内存里。v73 没有额外位，
  所以在 v73 上正确的 kernel 可能在 v81 上失败。
- **一次 deep HMX 乘积最多 32 对 tile**（`hmx_deep_tiles`）。更长的要拆开。
- **在生成 program 时选定 kernel。** `hexagon_kernel_plan.py` 求值每次调用的索引表达式并
  交出模板常量。模板不会在运行时测试布局。新 kernel 家族要把它自己的 planner 加进
  `LAYOUTS`；没有 planner 覆盖的调用会中止构建。
- **按计划布局而不是按大小配对调用。** 两个同大小的 broadcast 可能对每个 token 重复同一行，
  也可能各用不同行。找不到配对伙伴的融合调用会中止 program。
- **延迟的调用不能比它的输入活得久。** 内存规划会在最后一次计划使用之后复用 buffer。如果
  `hexagon_fusion.py` 把一个调用挪进更后面的调用，中间任何调用都不得写入它仍在读取的
  buffer。

## 构建设置

默认值由 target 决定。下面这些变量可为实验覆盖它们：

| 变量 | 作用 |
| --- | --- |
| `FLAGMEGA_HEXAGON_NATIVE_HMX`、`FLAGMEGA_HEXAGON_W8A8_HMX` | `1` 或 `0`：上面同名字段。v81 拒绝 `FLAGMEGA_HEXAGON_W8A8_HMX=0`：那些 prefill kernel 会返回 NaN |
| `FLAGMEGA_HEXAGON_POOL_PARTS` | HVX worker 数 |
| `FLAGMEGA_HEXAGON_BUILD_JOBS` | 并行编译进程数 |
| `FLAGMEGA_HEXAGON_LONG_CALLS` | `1` 强制 long call；从 20 个 program 起自动启用 |
| `FLAGMEGA_HEXAGON_REQUIRE_KERNELS` | `1` 在某调用没有向量 kernel、只能跑标量循环时中止构建；`flagmega artifact build-hexagon` 会设置它，`0` 接受它们 |
| `FLAGMEGA_HEXAGON_KERNEL_PROFILE` | `1` 加 per-kernel 周期计数器 |
| `HEXKL_ROOT` | 在该路径使用 HexKL 插件做 HMX |
| `FLAGMEGA_HEXAGON_Q4K_VRMPY` | `1` 启用更快的 Q4_K 路径，会改变结果；默认关闭 |

## 测试一次改动

```sh
python -m pytest tests/targets/test_hexagon_target.py tests/codegen/cpp/test_hexagon_program_library.py \
    tests/hosting tests/importer/test_gguf_in_place.py tests/importer/test_qwen4_exp.py \
    tests/runtime/test_hexagon_runtime.py tests/runtime/test_native_rt.py
```

这些不需要 NPU，也不需要 Hexagon SDK。它们不能证明 kernel 在芯片上正确，所以 kernel 改动
还需要在设备上跑一次：

1. 先单独调一个算子。一次模型构建约一小时，一次算子构建只需几秒。
2. 在比较速度之前，先把该算子的输出字节与上一版本比较。
3. 同时与参考比较，例如 CPU 上的 llama.cpp，逐 token 且用真实文本。字节完全相同并不能暴露
   两个版本共有的错误，而对 token 取平均会掩盖少数几个错的。Qwen4-35B 示例按 subpart 这样做，
   见 [`check/`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/check)
   （其 README 的「Check the NPU against the CPU」）。
4. 用 `--force` 重建模型，然后把 greedy 输出与 `llama-bench` 跟上一次构建比较。
5. 一次只跑一个 NPU 进程，benchmark 期间让 CPU 空闲。

要针对 `llama.cpp` 的 `test-backend-ops` 逐个测试 Hexagon v73 ggml 算子，在
`tests/integration/hexagon_oplib/` 下构建硬件算子测试库（见
[`tests/integration/hexagon_oplib/README.md`](https://github.com/flagos-ai/FlagMega/blob/main/tests/integration/hexagon_oplib/README.md)）：

```sh
python tests/integration/hexagon_oplib/build_oplib.py /tmp/hexagon-oplib --jobs 8
```

## 限制

- 一次一个 sequence，仅文本。
- 一个库只适配一个 GGUF 文件的 tensor 类型、一个上下文大小与一组 prefill 大小。
- Hexagon target 只使用 C++ 后端。

## 下一步

- [目标](../design/03-targets-and-codegen.md)：target 决定什么。
- [编译器契约](../design/05-numerics-and-gates.md)：新操作或新 kernel 必须守住的规则。
- [基准测试](benchmarking.md)：如何报告速度。
