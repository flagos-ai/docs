# Qualcomm Hexagon NPU

FlagMega 可将 GGUF decoder 模型编译为面向 Hexagon NPU（cDSP）的 C++ 代码，包含 HVX 向量代码、HMX 矩阵代码与 DMA 传输。编译产物是一个独立的模型库，由 llama.cpp 通过 [`ggml-flagos`](https://github.com/flagos-ai/ggml-flagos) 后端加载执行。本文说明各组件如何协同工作，以及如何扩展新芯片或新模型。

相关示例记录了早期 Hexagon 模型流水线的环境配置、构建步骤与推理流程。当前的 C++ 后端能够渲染受支持的类型化子图（包括打包后的 GGUF 投影）。完整 decoder 配方仍需为门控增量循环（gated-delta recurrence）、专家路由以及 Hexagon prefill 注意力配置等操作提供原生 lowering。默认情况下，模型构建 CLI 要求每个选中的调用都具备有保障的向量 kernel。

| 示例 | 芯片 | 宿主机 |
| --- | --- | --- |
| [Qwen4-35B-A3B Q4_K_M](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m)（含 MiniCPM5 / MiniCPM-V-4.7 配方） | Snapdragon X2 Elite Extreme，`hexagon-v81` | Windows ARM64 |
| [Qwen3.5-4B Q4_K_M / Q8_0](https://github.com/flagos-ai/FlagMega/tree/main/examples/07-qwen3.5-4b/qualcomm-qcs9075-q4_k_m) | QCS9075，`hexagon-v73` | Linux aarch64 |

## 各组件职责划分

| 组件 | 构建来源 | 职责 |
| --- | --- | --- |
| 未修改的 llama.cpp | 独立构建 | 分词器、采样、服务框架；持有权重与 KV cache |
| `ggml-flagos`（`hexagon` provider） | 独立构建 | 从 llama.cpp 接管整段 decoder 层计算图并启动对应 program |
| `flagmega_rt` | `runtime/native` | 根据 prompt 选择 prefill program；读取 manifest |
| FastRPC 传输层 | `runtime/hal/hexagon/common`（Linux 用 `transport/`，Windows ARM64 用 `windows/`） | 映射缓冲区并调用 NPU |
| 模型库 | `flagmega artifact build-hexagon`（`hosting/hexagon_build.py`） | 单个模型的全部 decode 与 prefill program；仅含代码 |

模型按 decoder 层区间切分为若干 **part**。每个 part 会编译为多个 **program**：1 个 decode program（单 token）以及每个 chunk 大小对应的 prefill program。同一 part 下的所有 program 读取相同的权重分块（chunk）与 KV cache，因此在 prefill 与 decode 之间切换无需任何拷贝。

两类 program 来自同一套 importer 与编译流水线。Prefill 采用不同的数值配置（numerical profile），并选择 kernel 的 HMX 版本。FlagMega 编译器负责计算图、内存规划、kernel 选择与 kernel 融合；底层内循环则是 `src/ftt/include/ftt/arch/hexagon/` 下的手写头文件。

## 代码分布

除非以 `examples/` 或 `tests/` 开头，下表路径均相对于 `src/flagmega/`。

| 路径 | 内容 |
| --- | --- |
| `compiler/targets/hexagon/{target,machine,capability}.py` | 共享 target 基类、机器策略与能力表（capability table） |
| `compiler/targets/hexagon/v73/target.py`, `compiler/targets/hexagon/v81/target.py` | 每代芯片对应的 target facade（附 `v73.toml`、`v81.toml`） |
| `compiler/core/passes/`, `compiler/ops/fused/` | 在缓冲区规划与代码生成之前完成的 IR/TIR 算子融合（由 `arch/no-post-codegen-fusion` 强制约束） |
| `compiler/core/codegen/cpp/build.py` | 各架构的编译选项；将多个 program 链接为单个库 |
| `compiler/core/codegen/cpp/platforms/hexagon/chunks.py`, `chunk_projection.py`, `dispatch_source.py`, `launch.py` | 原生分块 rdata 布局表、分块生命周期投影、FastRPC 分发源码与启动能力声明 |
| `compiler/ops/<category>/codegen/cpp/templates/kernels/**/platforms/hexagon/` | Kernel 模板 |
| `src/ftt/include/ftt/arch/hexagon/` | HVX、HMX 与 DMA kernel |
| `compiler/models/ggml_decoder.py`, `compiler/models/qwen4/partition.py` | 模型计算图构建 |
| `compiler/core/importer/gguf_in_place.py` | 原位读取 GGUF 张量，不改变其原始字节 |
| `compiler/core/importer/numerics/dense_decode.py` | 数值配置 `hexagon-decode`、`hexagon-prefill*` |
| `hosting/hexagon_provider.py`, `hosting/hexagon_build.py` | ggml-flagos manifest 生成与共享的多 part 模型构建编排 |
| `runtime/hal/hexagon/common/{transport,windows}/` | Linux 与 Windows ARM64 的 FastRPC host/DSP 传输源码与构建脚本 |
| `examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/*.json` | X2 Elite Extreme 构建用模型配方 |
| `tests/integration/hexagon_oplib/` | v73 ggml `test-backend-ops` 算子库测试框架 |

## 新增一款芯片

1. **能力声明（Capability）。** 在 `compiler/targets/hexagon/capability.py` 中新增一个 `HexagonCapability` 条目，声明架构名、VTCM 大小以及矩阵单元的操作数格式。
2. **Facade。** 复制 `compiler/targets/hexagon/v81/target.py`（以及 `v81/__init__.py` 与 `v81.toml`），修改名称，并为目标类加上 `@register_builtin_target` 装饰器（由 `compiler/targets/__init__.py` 自动发现）。
3. **默认构建配置。** 在 `compiler/core/codegen/cpp/build.py` 的 `_HEXAGON_BUILD_DEFAULTS` 中新增一行：

    | 字段 | 含义 |
    | --- | --- |
    | `native_hmx` | 使用本仓库内置的 HMX 指令实现，而非 Qualcomm 的 HexKL 扩展 |
    | `w8a8_hmx` | 启用 INT8 矩阵投影 |
    | `pool_parts` | HVX 工作线程数 |

4. **Kernel。** 对依赖新指令集的代码使用 `__HEXAGON_ARCH__` 宏进行条件保护。所有头文件必须能针对全部已注册架构正常编译。
5. **Provider。** 在 `ggml-flagos`（`ggml-flagos/providers/hexagon/core/flagos-hexagon.cpp`）中接受新 target 名称；该模块会拒绝未知名称。
6. **传输层。** 使用对应芯片的 `-mvNN` 参数构建 FastRPC runner。Windows 平台还需要已签名的 catalog。
7. **测试。** 在 `src/flagmega/compiler/core/targets/tests/test_hexagon_target.py`、`src/flagmega/compiler/core/codegen/cpp/tests/test_hexagon_program_library.py` 和 `src/flagmega/hosting/tests/test_hexagon_build.py` 的参数化用例中添加新 target。

选择默认配置前务必实测。上一代芯片最快的 kernel 在另一代上可能会变慢：v73 至今保留独立的 prefill 注意力实现（`attention_prefill_hmx_v73.h`）正是出于这个原因。

## 新增一个模型

如果已有 importer 覆盖该模型架构，那么新增模型只需编写一份 JSON 配方文件（例如放在对应示例目录下，如 `examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/`）。

| 字段 | 含义 |
| --- | --- |
| `name`, `library` | 输出名称 |
| `importer` | `ggml_decoder`（Qwen3、Qwen3.5、Qwen3.5-MoE、MiniCPM5-MoE）或 `qwen4_exp` |
| `layers`, `parts` | 总层数以及每个 part 包含的层区间 |
| `host_embedding`, `host_output` | 是否将 token embedding 或最终 norm 与 LM head 保留在 CPU 上执行 |
| `cpu_tensors` | 供 llama.cpp `-ot` 使用的模式，匹配上述两个字段留在 CPU 上的张量 |
| `context` | KV 容量（token 数），须为 256 的倍数；llama.cpp 运行时必须传入相同的 `-c` |
| `prefill_sizes` | 每个 prefill program 的 token 数，按从大到小排列 |
| `numerics` | `decode` 与 `prefill` 各自使用的数值配置 |
| `max_chunk_mib` | 单个权重分块的最大体积 |

通过包 CLI 入口进行构建：

```sh
flagmega artifact build-hexagon --model /path/to/NAME.json \
    --target hexagon-v81 --gguf MODEL.gguf --out OUT
```

构建环境需要设置 `HEXAGON_SDK_ROOT` 与 `HEXAGON_TOOLS_ROOT`（包含 `bin/hexagon-clang++` 的目录），并将 llama.cpp 的 `gguf-py` 加入 `PYTHONPATH`。命令会输出模型库、每个 part 的 manifest，以及供 `FLAGOS_HEXAGON_PARTS=@OUT/parts.txt` 传递给 provider 的 `OUT/parts.txt`。

如何选择切分方式：

- 每个 part 作为整体进行映射与调用。part 越大，每 token 调用次数越少；part 越小，越容易满足更紧张的映射上限。
- 链式调用中的 decode program 共享一个权重映射滑动窗口（`ftt/arch/hexagon/map_window.h`）：辅助线程会在最后一个读取者完成后解除对应分块的映射，并同时映射下一个 part 的分块。宿主机库在解除缓冲区映射之前，必须先发送一条空段链（chain of no segments），正如 X2 Elite Extreme 示例中 `unmap_buffer` 所做的那样。
- 每增加一个 prefill size 都会为每个 part 增加一个 program，从而增加构建时间和库体积。未命中任何预置大小的 prompt 余数会被填充到某个 chunk 中，或逐 token 运行。

**全新模型架构**需要编写 importer 类。如果仅在配置上有所差异，优先扩展 `compiler/models/ggml_decoder.py`；若包含全新的层类型，可仿照 `compiler/models/qwen4/partition.py` 的结构实现。随后：

1. 在 `compiler/core/importer/gguf_in_place.py` 中映射 GGUF 张量名与元数据。
2. 尽量用现有算子搭建计算图。若需新增算子，必须先在 IR 中定义并提供通用平台的 kernel 模板，再补充 Hexagon 特化实现。
3. 在测试中添加一个小型合成 GGUF，并为全部 Hexagon target 执行编译测试，参考 `src/flagmega/hosting/tests/test_hexagon_build.py`。

## Kernel 编写规则

违反以下任意一条规则，kernel 往往依然能够通过编译，甚至在大多数 token 上看起来输出正常。

- **让 qfloat 值始终停留在 qfloat 算术中。** 从 v79 起，存放 `qf32` 或 `qf16` 结果的 HVX 寄存器带有额外精度位。一旦将其写回内存、拷贝，或经由 `vror`、`valign`、`vshuff`、`vdeal`、`vmux` 传递，这些额外位就会丢失；在发生大数相消（cancellation）后，结果可能偏差数个数量级。请先转换为 IEEE 格式（`Q6_Vsf_equals_Vqf32`、`Q6_Vhf_equals_Vqf16`，或 `math_hvx.h` 中的 `hvx_pack_*` 辅助函数）。这也包括用循环变量索引的数组累加器，因为编译器会将其保存在内存中。v73 不存在这些额外位，因此在 v73 上正确的 kernel 在 v81 上可能会出错。
- **单次深度 HMX 乘加最多接受 32 对 tile**（`hmx_deep_tiles`）。超过该长度必须拆分。
- **在代码生成之前确定 kernel。** 目标 catalog 与 lowering 会在 C++ 渲染前确定每次调用的 kernel 族、变体及编译期布局常量，并由 `compiler/core/codegen/cpp/platforms/hexagon/launch.py` 推导经验证的启动能力标志；模板绝不在运行时判断布局。
- **在代码生成前的 IR/TIR pass 中完成融合。** 所有算子融合都在缓冲区规划与 C++ 生成之前的 `compiler/core/passes/` 与 `compiler/ops/fused/` 中完成，由 `arch/no-post-codegen-fusion` 强制约束；绝不允许在缓冲区生命周期规划完成后于生成的 C++ 中重排或融合 kernel 调用。

## 构建环境变量

Target 会决定默认构建选项，但在实验中可通过以下环境变量覆盖：

| 变量 | 作用 |
| --- | --- |
| `FLAGMEGA_HEXAGON_NATIVE_HMX`, `FLAGMEGA_HEXAGON_W8A8_HMX` | 取值 `1` 或 `0`，对应上文同名字段。v81 拒绝 `FLAGMEGA_HEXAGON_W8A8_HMX=0`：对应 prefill kernel 会返回 NaN |
| `FLAGMEGA_HEXAGON_POOL_PARTS` | HVX 工作线程数 |
| `FLAGMEGA_HEXAGON_BUILD_JOBS` | 并行编译进程数 |
| `FLAGMEGA_HEXAGON_LONG_CALLS` | `1` 强制启用长跳转调用（long calls）；当 program 数量达到 20 时会自动启用 |
| `FLAGMEGA_HEXAGON_REQUIRE_KERNELS` | `1` 表示当某个调用没有向量 kernel、将回退到标量循环时中止构建；`flagmega artifact build-hexagon` 默认设为 `1`，设为 `0` 允许回退 |
| `FLAGMEGA_HEXAGON_KERNEL_PROFILE` | `1` 添加逐 kernel 周期计数器 |
| `HEXKL_ROOT` | 使用该路径下的 HexKL 扩展执行 HMX |
| `FLAGMEGA_HEXAGON_Q4K_VRMPY` | `1` 启用更快的 Q4_K 路径（会改变数值结果）；默认关闭 |

## 测试变更

```sh
python -m pytest src/flagmega/compiler/core/targets/tests/test_hexagon_target.py src/flagmega/compiler/core/codegen/cpp/tests/test_hexagon_program_library.py \
    src/flagmega/hosting/tests src/flagmega/compiler/core/importer/tests/test_gguf_in_place.py src/flagmega/compiler/core/importer/tests/test_qwen4_partition.py \
    src/flagmega/runtime/hal/hexagon/tests/test_hexagon_runtime.py src/flagmega/runtime/core/tests/test_native_rt.py
```

上述测试不依赖 NPU 和 Hexagon SDK，但它们无法证明 kernel 在真实芯片上的正确性，因此任何 kernel 改动都必须上板实测：

1. 先单独调优单个算子。整模型构建约需一小时，单算子构建仅需数秒。
2. 对比性能之前，先逐字节对比该算子与上一版本的输出。
3. 同时对照参考实现（例如 CPU 上的 llama.cpp），使用真实文本逐 token 比对。字节一致无法暴露新旧版本共同存在的缺陷，而跨 token 平均值会掩盖少数错误 token。Qwen4-35B 示例使用 [`check/`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/check)（详见其 README 中 "Check the NPU against the CPU" 一节）按 subpart 执行此比对。
4. 使用 `--force` 重新构建完整模型，然后与上一版本对比贪心输出与 `llama-bench` 性能。
5. 同一时间只运行一个 NPU 进程，并在基准测试期间保持 CPU 空闲。

如需对照 `llama.cpp` 的 `test-backend-ops` 验证单个 Hexagon v73 ggml 算子，可构建 `tests/integration/hexagon_oplib/` 下的硬件算子测试库（详见 [`tests/integration/hexagon_oplib/README.md`](https://github.com/flagos-ai/FlagMega/blob/main/tests/integration/hexagon_oplib/README.md)）：

```sh
python tests/integration/hexagon_oplib/build_oplib.py /tmp/hexagon-oplib --jobs 8
```

## 当前限制

- 每次仅支持单条序列，仅支持纯文本。
- 单个模型库绑定特定 GGUF 文件的张量类型、固定的上下文长度以及一组固定的 prefill 大小。
- Hexagon target 仅使用 C++ 后端。

## 下一步

- [Targets](../design/03-targets-and-codegen.md)：target 负责哪些决策。
- [编译器契约与数值门禁](../design/05-numerics-and-gates.md)：新增算子或 kernel 必须遵守的规则。
- [性能基准测试](benchmarking.md)：如何规范报告性能数据。
