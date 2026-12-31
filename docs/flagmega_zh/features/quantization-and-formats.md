# 量化格式与权重导入

**阅读目标与耗时。** 在 15 分钟内评审 FlagMega 如何把权重与 KV Cache 量化建模为类型化 IR 中的一等契约——从声明式规范 `specs/quant_formats.toml` 与权重导入，一路覆盖 Block-FP8、NVFP4、GGUF/K-Quant、IQ4_XS、端侧分组整数量化与 INT8 KV Cache。

**前置条件。** 能力驱动的代码生成见[目标与代码生成](../design/03-targets-and-codegen.md)，舍入与激活量化边界见[数值契约与门禁](../design/05-numerics-and-gates.md)。

```{mermaid}
flowchart LR
  CKPT["L0/L4 · Safetensors / GGUF / ONNX"] --> IMP["compiler/core/importer/core/ 架构分派"]
  IMP --> IR["L1 · 类型化 IR 与权重编码\nspecs/quant_formats.toml"]
  IR --> SEL["L3/L4 · supported_quant_encodings()"]
  SEL --> TRI["L4 · Triton / TLE 微内核\n与便携回退"]
  SEL --> FTT["L4 · C++ / FTT 量化编解码\n与端侧矩阵指令"]
```

## 后端支持与泛化矩阵

以下支持情况严格对应各 target 注册的 `supported_quant_encodings()` 与 kernel catalog。

| Feature | 泛化性评估 | 是否硬件无关 / 依赖的硬件 Capability | 当前实现限制（Implementation Limitations） | 回归测试 | NVIDIA | AMD | Ascend | Iluvatar | Enflame | Hexagon | CPU | SpacemiT | Espressif |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [**Safetensors 与 GGUF 导入（BF16 / FP16 / FP32）**](#checkpoint-import) | **高 · 零适配**（各后端无需自行实现） | 硬件无关（L0/L4 导入器：`llama3`、`qwen3`、`qwen3.5`、`qwen3.5_moe`、`qwen4`、`qwen4_moe`、`glm5_moe`、`minicpm5_moe`、`dflash`、`dflash2`、`qwen3_vl`、`qwen_image_21_dit`、`qwen_image_21_vae`） | 按 `config.json` 的 `architectures`/`model_type` 显式分派（新模型架构需新增导入器）；不支持通用 ONNX / TorchExport 图导入。 | `tests/features/quantization/test_checkpoint_import.py` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓（小型静态模型） |
| [**Block-FP8**](#block-fp8)（`block_fp8`） | **较高 · 仅少量参数/声明**（注册 `block_fp8` 即可走便携 Triton；峰值性能需 `fp8_mma` 微内核） | 依赖 target 注册 `block_fp8` 编码及 FP8 反量化或 `fp8_mma` 能力 | 假设分块 FP8 缩放布局；仅具备 `fp8_mma` 的目标（`sm90`/`sm120`/`gfx1201`）走原生硬件 FP8 MMA，其余走软件反量化；端侧与 CPU 目标未覆盖。 | `tests/features/quantization/test_block_fp8.py` | ✓（`sm89`、`sm90`、`sm120`） | ✓（`gfx1100`、`gfx1151`、`gfx1201`；`gfx1201` 支持原生 `fp8_mma`） | ✓（`ascend-910`） | ✓（`bi-v150`；`mr100` ✗——未注册该编码） | ✓（`gcu400`） | ✗（Hexagon 未注册，无 FP8 硬件） | ✗（`cpu-aarch64` 未注册） | ✗（`spacemit-k3` 未注册） | ✗（无 FP8 支持） |
| [**NVFP4**](#nvfp4)（`nvfp4`） | **低 · 强绑定硬件/格式**（Blackwell 专有 FP4 张量核格式） | 依赖 `nvfp4` 编码与 Blackwell FP4 微内核 | 严格限定 `nvidia-sm120` Triton；在 `sm89`/`sm90` 与非 NVIDIA GPU 上无软件反量化回退；尚无 C++/FTT NVFP4 微内核。 | `tests/features/quantization/test_nvfp4.py` | ✓（仅 `sm120`；`sm89`/`sm90` ✗——无 Blackwell FP4 硬件） | ✗（无 NVFP4 硬件与 kernel） | ✗（无 NVFP4 硬件与 kernel） | ✗（无 NVFP4 硬件与 kernel） | ✗（无 NVFP4 硬件与 kernel） | ✗（无 NVFP4 硬件与 kernel） | ✗（无 NVFP4 kernel） | ✗（无 NVFP4 kernel） | ✗（无 NVFP4 kernel） |
| [**GGUF 经典与 K-Quant 量化**](#gguf-quants)（`q4_0`、`q8_0`、`q4_k`、`q5_k`、`q6_k`、`q8_1`） | **中 · 需微内核或 HAL 适配**（需注册编码并提供/复用反量化与点积微内核） | 依赖 target 编码注册与对应反量化/点积微内核 | 跨后端覆盖不均衡（`q4_k`/`q5_k` 在 NVIDIA/AMD/Ascend/Enflame/Hexagon/K3 均未注册；`sm89`/`sm90` 仅注册 `q8_0`）；不支持 AWQ/GPTQ/EXL2 checkpoint 导入。 | `tests/features/quantization/test_gguf_quants.py` | ✓（`sm120`：`q4_0`/`q6_k`/`q8_0`/`q8_1`；`sm89`/`sm90`：仅 `q8_0`） | ✓（`q4_0`、`q6_k`、`q8_0`、`q8_1`；`q4_k`/`q5_k` 未注册） | ✓（`q4_0`、`q8_0`；K-quant 未注册） | ✓（`q4_0`、`q4_k`、`q5_k`、`q6_k`、`q8_0`） | ✓（`q4_0`、`q8_0`；K-quant 未注册） | ✓（`q4_0`、`q8_0`；K-quant 未注册） | ✓（`q4_0`、`q4_k`、`q5_k`、`q6_k`、`q8_0`） | ✓（`q4_0`、`q8_0`；K-quant 未注册） | ✓（`q4_0`、`q8_0`；K-quant 未注册） |
| [**IQ4_XS 重要性矩阵 4-bit 量化**](#iq4-xs)（`iq4_xs`、`iq4_xs_q8_1`） | **中 · 需微内核或 HAL 适配**（内置便携 Triton 码本；峰值性能需平台专属查表与点积微内核） | 依赖 `iq4_xs` 编码、查表码本与 warp-row 点积 kernel | 仅在 `nvidia-sm120`、AMD RDNA 与 `cpu-aarch64` 注册；峰值性能高度依赖平台专属码本查表与点积路径（SM120 PTX / RDNA 原生 GGUF）。 | `tests/features/quantization/test_iq4_xs.py` | ✓（`sm120` 含 PTX 码本；`sm89`/`sm90` ✗——未注册） | ✓（RDNA 原生 GGUF 码本） | ✗（`ascend-910` 未注册） | ✗（Iluvatar 未注册） | ✗（Enflame 未注册） | ✗（Hexagon 未注册） | ✓（`cpu-aarch64`） | ✗（K3 未注册） | ✗（ESP32-P4 未注册） |
| [**端侧分组整数量化**](#edge-int-quant)（`int4_gs32` / `fp16_hmx` / `w8a8_hmx` / `int16_block32`） | **低 · 强绑定硬件/格式**（Hexagon HMX / SpacemiT IME2 端侧矩阵指令） | 依赖 `int4_gs32` 编码及 `hmx_u8i8`/`hmx_fp16` 或 `ime2` 微内核 | 端侧专属格式，固定 group size 32；Hexagon prefill 强依赖 `FLAGMEGA_HEXAGON_W8A8_HMX=1`；GPU 后端无对应实现。 | `tests/features/quantization/test_edge_int_quant.py` | ✗（GPU 目标未注册） | ✗（GPU 目标未注册） | ✗（未注册） | ✗（未注册） | ✗（未注册） | ✓（`int4_gs32`、`hmx_fp16`、`hmx_u8i8`） | ✗（使用 GGUF 格式） | ✓（`int4_gs32` + `ime2` Q4 微内核） | ✗（使用 `q4_0`/`q8_0`） |
| [**量化 KV Cache（`INT8`）**](#int8-kv-cache) | **较高 · 仅少量参数/声明**（Triton 内置便携回退）；**中 · 需微内核**（C++ 后端） | 依赖 `update_paged_attention_kv_cache` 的 INT8 打包与注意力读取支持 | 仅支持 INT8 KV（不支持 FP8 或 4-bit KV Cache）；非 NVIDIA 的 Triton 后端走便携软件舍入回退（性能低于 NVIDIA `pack_int8` PTX）；C++/Hexagon/CPU/K3 读取路径仅支持 FP16/BF16。 | `tests/features/quantization/test_int8_kv_cache.py` | ✓（NVIDIA `pack_int8` PTX 辅助 + 便携回退） | ✓（便携 Triton INT8 KV 回退） | ✓（便携 Triton INT8 KV 回退） | ✓（便携 Triton + BI-V150 DSA 阶段） | ✓（便携 Triton INT8 KV 回退） | ✗（Hexagon KV Cache 采用 FP16 token/cell-major 布局） | ✗（CPU 原生 paged attention 使用 FP16/BF16 KV） | ✗（K3 未接入） | ✗（无 KV Cache） |

### 目标量化编码注册总览（`supported_quant_encodings()`）

| 目标 Target | 已注册 `quant_encodings` | 量化矩阵 / ISA 能力 |
| --- | --- | --- |
| `nvidia-sm89`、`nvidia-sm90` | `q8_0`、`block_fp8` | `dp4a`、`bf16_mma`、`fp8_mma`（`sm90` 原生 WGMMA） |
| `nvidia-sm120` | `q4_0`、`q6_k`、`iq4_xs`、`q8_0`、`q8_1`、`nvfp4`、`block_fp8` | `dp4a`、`bf16_mma`、`fp8_mma`、`fp4_mma` |
| `amd-gfx1100`、`amd-gfx1151`、`amd-gfx1201` | `q4_0`、`q6_k`、`iq4_xs`、`q8_0`、`q8_1`、`block_fp8` | `wmma`、`dp4a`、`fp8_mma`（`gfx1201`） |
| `ascend-910`、`enflame-gcu400` | `q4_0`、`q8_0`、`block_fp8` | Cube/Vector（`c220`）、`gcu_gemm`（`gcu400`） |
| `iluvatar-bi-v150` / `mr100` | `q4_0`、`q4_k`、`q5_k`、`q6_k`、`q8_0`（`bi-v150` 含 `block_fp8`） | `warp_specialize`、BI-V150 SME GEMV |
| `cpu-aarch64` | `q4_0`、`q4_k`、`q5_k`、`q6_k`、`iq4_xs`、`q8_0` | NEON / SVE / i8mm C++/FTT 编解码器 |
| `hexagon-v73`、`hexagon-v81` | `int4_gs32`、`q4_0`、`q8_0` | HVX、`hmx_fp16`、`hmx_u8i8`（`v81` `w8a8_hmx`） |
| `spacemit-k3` | `q4_0`、`q8_0`、`int4_gs32` | `rvv`、`ime2`（`vmadotsu`/`vmadotu`） |
| `espressif-esp32p4` | `q4_0`、`q8_0` | 标量 C++/FTT 静态 bFLT 执行体 |

---

<a id="checkpoint-import"></a>
## 1. Safetensors 与 GGUF 权重导入

### 背景与动机
生产模型权重以分片 Hugging Face Safetensors 目录、单文件/分片 GGUF 或端侧 INT4 ONNX 包形式交付。通过统一的惰性存储层导入权重，可以避免急切反量化带来的内存膨胀，为零拷贝产物保留原生字节区间，并在任何编译 pass 运行前固定数值舍入契约。

### 实现架构
- **核心存储与架构分派（`src/flagmega/compiler/core/importer/core/`）**：`checkpoint.py` 中的 `checkpoint_from_path()` 按路径形态与文件格式自动选择读取器：

| 存储类 | 底层实现模块 | 输入格式与存储行为 |
| --- | --- | --- |
| `DirectoryCheckpoint` | `io/safetensors_storage.py` | 分片或单文件 Safetensors + `config.json`；通过 `compiler/core/importer/formats/nvfp4.py` 识别 NVFP4 键 |
| `GGUFCheckpoint` | `io/gguf_storage.py` | 单文件或分片 `.gguf`，只读 `GGUFReader` `mmap` 映射；将原生字节范围打包进 `rdata` |
| `InPlaceGGUFCheckpoint` | `compiler/core/importer/gguf_in_place.py` | 零拷贝 `.gguf` 原地引用，暴露绝对路径、行切片虚拟视图、字节范围与 SHA-256 |
| `OnnxInt4Checkpoint` | `compiler/core/importer/formats/onnx_int4.py` | 含外部 initializer 的端侧 INT4 ONNX 目录 |

- **13 个已注册导入器**：`ModelImporterRegistry`（`registry.py`）与 `compiler/models/__init__.py` 延迟自动发现依据 `config.json` 的 `architectures`/`model_type` 或 GGUF `general.architecture` 分派：`llama3`、`qwen3`、`qwen3.5`、`qwen3.5_moe`、`qwen4`、`qwen4_moe`、`glm5_moe`、`minicpm5_moe`、`dflash`、`dflash2`、`qwen3_vl`、`qwen_image_21_dit` 与 `qwen_image_21_vae`。数值配置档（`vllm-493bd8323-inductor-level3`、`vllm-ae10e855a-inductor-level3`）在导入边界由 `apply_numerical_profile()` 绑定。
- **GGUF 元数据、分片与 PLE 伴生文件**：`gguf_checkpoint.py` 将 `blk.<layer>.*` 映射为 Hugging Face 键名，翻转 `conv1d` 维度（`[out, kernel]` 转为 `[out, 1, kernel]`），记录显式变换（`A_log` 的 `log_neg` 与归一化权重的 `subtract_one`），并挂载虚拟 `weight_scale_inv` 占位张量。`GgufStorage` 识别 `<stem>-00001-of-0000N.gguf` 分片并校验 `split.no`、`split.count` 与 `split.tensors.count`；对 `qwen4exp` 自动加载仅含 `per_layer_token_embd.weight` 的 PLE 伴生 GGUF，交由 `ple_staging.py` 生成宿主机托管查表元数据。

### 泛化性与限制
评定为 **高 · 零适配**（全部 9 个后端自动继承）。导入器按模型架构显式注册，新增架构需添加对应导入器；暂不支持通用 ONNX 或 TorchExport 计算图导入。

---

<a id="block-fp8"></a>
## 2. Block-FP8（`block_fp8`）

### 背景与动机
分块缩放 FP8（E4M3 权重配分块 FP32 逆缩放因子）相较 BF16 将权重访存带宽减半，同时避免大参数 MoE 与稠密模型在整张量缩放下的离群值塌缩。在 IR 中显式保留块缩放布局与激活量化模式，使具备原生 FP8 MMA 的硬件与依赖软件反量化的 GPU 共享同一张计算图。

### 实现架构
- **编码布局与数值契约**：`QUANT_FORMAT_SPECS["block_fp8"]`（`ftt::quant::block_fp8`）定义 128 元素块（`block_bytes = 132`：4 字节 FP32 缩放因子 + 128 字节 FP8 E4M3 码值）。类型化 IR 在 `math.matmul` 上显式标注 `activation_quantization`（`dynamic_fp8`、`dynamic_fp8_sm90` 或 `none`），参考语义位于 `src/flagmega/ir/formats/block_scaled.py`，详见[数值契约与门禁](../design/05-numerics-and-gates.md)。
- **目标注册**：已在 `nvidia-sm89`、`nvidia-sm90`、`nvidia-sm120`、`amd-gfx1100`、`amd-gfx1151`、`amd-gfx1201`、`ascend-910`、`iluvatar-bi-v150` 与 `enflame-gcu400` 的 `supported_quant_encodings()` 中注册。
- **代码生成路径（`fp8_mma` 对比软件反量化）**：硬件 FP8 MMA 由 `fp8_mma` 能力标志控制（`nvidia-sm90`、`nvidia-sm120`、`amd-gfx1201`；`sm89` 具备 FP8 存储与转换但无 Hopper WGMMA）。候选提议阶段，`without_untemplated_fp8_mma()`（`src/flagmega/compiler/core/codegen/triton/families/selection/loader.py`）校验由 `src/flagmega/compiler/ops/matmul/codegen/triton/quantized/cost.py` 通过 `register_platform_templated_variant` 注册的 `(family, variant)` 对（`("block_fp8", "mma")`、`("matmul_glu", "mma")`）的模板可用性，剔除缺少平台模板的 MMA 候选，使选择无缝回退至 SIMT/软件反量化 Triton 路径（`compiler/ops/matmul/codegen/triton/templates/quantized_matmul/local.py.jinja` 及各平台 SIMT 变体）；C++/FTT 通过 `ftt::quant::detail::decode<block_fp8>` 提供解码实现。

### 泛化性与限制
评定为 **较高 · 仅少量参数/声明**：新 Triton 目标注册 `"block_fp8"` 即可复用便携软件反量化路径，峰值吞吐需补充平台 `fp8_mma` 模板。端侧与 CPU 目标（`hexagon-*`、`cpu-aarch64`、`spacemit-k3`、`espressif-esp32p4`）以及 `iluvatar-mr100` 尚未注册该编码。

---

<a id="nvfp4"></a>
## 3. NVFP4（`nvfp4`）

### 背景与动机
Blackwell SM120 引入原生 FP4 E2M1 张量核指令与 16 元素 FP8 E4M3FN 微块缩放，在 ModelOpt 校准下将权重显存占用降至 BF16 的 1/4 并保持 MoE 精度。FlagMega 将 NVFP4 微内核与专家库（expert-bank）内存布局结合，使超大稀疏 MoE 模型可在单卡显存约束下运行。

### 实现架构
- **编码与打包布局**：`QUANT_FORMAT_SPECS["nvfp4"]`（`ftt::quant::nvfp4`）定义 `block_elements = 16`、`block_bytes = 9`（1 字节 FP8 E4M3FN 块缩放 + 8 字节 UINT8 半字节对，编码 16 个 FP4 E2M1 数值 `{±0, ±0.5, ±1, ±1.5, ±2, ±3, ±4, ±6}`），配合张量级 FP32 全局缩放（动态范围 `6 × 448 = 2688.0`，参考量化/解码见 `src/flagmega/ir/formats/nvfp4.py`）。静态物化通过 `Repack` 变换（`swap_nibbles`、`unswizzle_block_scale`）完成；`verify_native_scale_type()` 强制校验 `block_n = 1, block_k = 16`、UINT8 码值/E4M3FN 缩放及 `activation_quantization = "none"`。
- **目标注册与代码生成**：仅 `nvidia-sm120` 同时声明 `fp4_mma` 并在 `quant_encodings` 中注册 `"nvfp4"`。在 SM120 Triton 后端，`routed_experts_nvfp4_gate_up`、`routed_experts_nvfp4_down` 与 `nvfp4_gemv_schedule`（`src/flagmega/compiler/core/codegen/triton/programs/kernel_programs.py`）发射原生 Blackwell FP4 微内核并支持 gather 重叠（`sm120_nvfp4_overlap_gather`）。若在非 SM120（如 `nvidia-sm90`）上编译含 `tensors.quantize(..., encoding="nvfp4")` 的通用 IR，会退化至 `tir.quantized_matmul.local` 而不发射任何 `nvfp4_*` 原生微内核。
- **专家库集成**：`NVFP4ExpertLayout`（`src/flagmega/ir/bufferization/memory_pool.py`，schema `flagmega.modelopt-expert-bank/v1`，`NVFP4_ENCODING_ID = 1001`）将每个专家的 gate/up/down 码值、E4M3FN 缩放与 4 字节全局缩放按 128 字节对齐打包进统一槽位（`component_bytes = align128(rows * (width / 2 + width / 16) + 4)`）。`supports_expert_bank(target)` 将冷专家锁页主机卸载与设备侧 LRU 缓存（`src/flagmega/runtime/offload/expert_bank.py`）严格限定于 `nvidia-sm120` Triton（C++ 后端返回 `False`）。

### 泛化性与限制
评定为 **低 · 强绑定硬件/格式**。原生 NVFP4 微内核与专家库卸载严格限定于 `nvidia-sm120` Triton；`sm89`/`sm90` 与非 NVIDIA GPU 缺少 Blackwell FP4 硬件路径，且尚无 C++/FTT NVFP4 微内核。

---

<a id="gguf-quants"></a>
## 4. GGUF 经典与 K-Quant 量化

### 背景与动机
GGUF/GGML 生态沉淀了大量 4-bit 至 8-bit 量化权重（32 元素经典块与 256 元素 K-Quant 超块）及分层混合精度方案。端到端原生保留 UINT8 GGML 块布局，使 FlagMega 无需二次重量化或复制权重即可直接编译执行社区 GGUF 文件。

### 实现架构
- **块布局定义（`quant_specs.py`、`ir/formats/quantized.py`、`ir/formats/block_formats.py`）**：

| 编码 | 块元素数 | 字节数 | 物理字节布局与量化语义 |
| --- | --- | --- | --- |
| `q4_0` | 32 | 18 | FP16 `d`（2 B）+ 16 B 低/高半字节分离存储，对称量化（`code - 8`） |
| `q8_0` | 32 | 34 | FP16 `d`（2 B）+ 32 B 有符号 INT8 码值 |
| `q8_1` | 32 | 36 | FP16 `d`（2 B）+ FP16 块和 `s`（2 B）+ 32 B INT8 码值（DP4A 激活格式） |
| `q4_0x8` | 256 | 144 | 8 个重组 `Q4_0` 块：8 个 FP16 缩放（16 B）+ Q4_K 序 4-bit 码值（128 B） |
| `q4_k` | 256 | 144 | FP16 `d`、FP16 `dmin`、12 B 打包 6-bit 缩放/最小值、128 B 4-bit 码值（8×32 子块） |
| `q5_k` | 256 | 176 | `q4_k` 头部（16 B）+ 32 B 高位平面 `qh` + 128 B 低 4 位 |
| `q6_k` | 256 | 210 | 128 B `ql` + 64 B `qh` + 16 B 有符号 INT8 缩放 + 2 B FP16 `d`（偏置 `-32`） |

- **目标注册**：各 target 在 `supported_quant_encodings()` 中的覆盖如下：`nvidia-sm120`（`q4_0`、`q6_k`、`q8_0`、`q8_1`）、`nvidia-sm89`/`sm90`（仅 `q8_0`）、AMD RDNA（`q4_0`、`q6_k`、`q8_0`、`q8_1`，`gfx1151` 额外支持 `Q4_0X8` DP4A/WMMA）、Iluvatar（`bi-v150`/`mr100`）与 `cpu-aarch64`（`q4_0`、`q4_k`、`q5_k`、`q6_k`、`q8_0`），以及 `ascend-910`、`enflame-gcu400`、`hexagon-*`、`spacemit-k3`、`espressif-esp32p4`（`q4_0`、`q8_0`）。
- **FTT 与 Triton 路径**：C++/FTT 在 `src/ftt/include/ftt/quant/`（`encoding.h`、`codec.h`、`ggml_encoding.h`、`q8_packed_codec`）中定义统一块特征与编解码器，并按架构特化 `arch/<vendor>/quant_codec.h`。Triton 在 `src/flagmega/compiler/core/codegen/triton/kernels/_shared/jit/portable/ggml_dequant.py` 与 `quantized_matmul/local.py.jinja` 中共享便携反量化逻辑，并叠加平台调优微内核（如 Ascend planar `q4_0`、AMD `q4_0x8`、NVIDIA/AMD `q6_k` + `ggml_q8_1`）。

### 泛化性与限制
评定为 **中 · 需微内核或 HAL 适配**。跨后端覆盖仍不均衡（`q4_k`/`q5_k` 在 NVIDIA、AMD、Ascend、Enflame、Hexagon、K3 均未注册，`sm89`/`sm90` 仅注册 `q8_0`），且暂不支持 AWQ/GPTQ/EXL2 格式导入。

---

<a id="iq4-xs"></a>
## 5. IQ4_XS 重要性矩阵 4-bit 量化（`iq4_xs`、`iq4_xs_q8_1`）

### 背景与动机
均匀 4-bit 量化难以贴合大语言模型权重的长尾分布。GGML 的 `IQ4_XS` 通过 16 项非线性重要性码本（`IQ4_NL`）搭配 6-bit 子块缩放，在约 4.25 bpw 压缩率下显著降低了相对 `Q4_0` 的困惑度退化。

### 实现架构
- **编码布局与码本**：`QUANT_FORMAT_SPECS["iq4_xs"]` 定义 256 元素超块（`136` 字节）：FP16 `d`（2 B）、2 字节高位缩放 `scales_h`、4 字节低位缩放半字节 `scales_l`（拼合为 8 个 6-bit 有符号子块缩放 `(low | (high << 4)) - 32`）以及 128 字节低/高分离的 4-bit 索引，查表映射至固定码本 `[-127, -104, -83, -65, -49, -35, -22, -10, 1, 13, 25, 38, 53, 69, 89, 113]`。配套的 `iq4_xs_q8_1` 计算图契约（`src/flagmega/ir/formats/iq4_xs_q8_1.py`）固定了 `SCHEMA = "flagmega.iq4-q8-graph/r003-v2"`、`INTERFACE = "K4L32-Q8_1-DP4A/r003-v2"` 与 `ABI = "Q8_1-bytes36-le/v1"`。
- **目标注册与多后端执行路径**（已在 `nvidia-sm120`、AMD RDNA、`cpu-aarch64` 注册）：

| 执行路径 | 码本查表 / 点积原语 | 激活量化契约 | 核心源码位置 |
| --- | --- | --- | --- |
| NVIDIA SM120 PTX | 内联 `prmt.b32` 查表 4 个 32-bit 立即数 + DP4A / `fp32_simt` | `ggml_q8_1_fp32` / `none` | `ggml/platforms/nvidia/iq4_codebook.py.jinja`、`jit/nvidia/common/iq4_xs_dispatch.py` |
| AMD RDNA 原生 GGUF | 内联 `v_perm_b32`（`_flagmega_amd_iq4_nl_lookup`）+ 8 行 GEMV | `q8_1_rne`（[数值契约](../design/05-numerics-and-gates.md)） | `ggml/platforms/amd/native_gguf.py.jinja` |
| 便携 Triton 回退 | `tl.where` 二叉决策树（`iq4_value`） | 按 IR 属性配置 | `jit/portable/ggml_dequant.py`、`quantized_matmul/local.py.jinja` |
| CPU AArch64 C++/FTT | `ftt::quant::detail::decode<iq4_xs>`（`iq4_level` 查表） | 标量 / FTT 点积路径 | `ftt/include/ftt/quant/codec.h` |

### 泛化性与限制
评定为 **中 · 需微内核或 HAL 适配**。目前仅在 `nvidia-sm120`、AMD RDNA 与 `cpu-aarch64` 注册；峰值吞吐依赖平台专属字节置换码本与点积微内核（`sm89`/`sm90`、Ascend、Iluvatar、Enflame、Hexagon、K3、ESP32-P4 未注册 `iq4_xs`）。

---

<a id="edge-int-quant"></a>
## 6. 端侧分组整数量化

### 背景与动机
移动端 DSP 与 RISC-V 端侧 SoC 依赖定点矩阵单元（高通 Hexagon HMX、进迭时空 SpacemiT K3 IME2）而非数据中心 FP8/FP4 张量核。固定 32 元素分组的整型权重与激活格式能够直接对齐 VTCM/TCM 瓦片宽度与端侧整型乘加流水线。

### 实现架构
- **格式与激活契约**（`src/flagmega/ir/formats/block_scaled.py`、`quantized.py`、`ftt/quant/encoding.h`）：

| 格式 / 模式 | 分组粒度与数据表示 | 目标硬件与激活门控 |
| --- | --- | --- |
| `int4_gs32` | 32 元素对称分组线性权重（18 B：FP16 `d` + 16 B 打包半字节） | 注册于 `hexagon-v73`、`hexagon-v81`、`spacemit-k3` |
| `int16_block32` | 32 元素 INT16 激活（`d = FP32(amax / 32767)`，钳位 `±32767`） | DSP W8A16 整型点积（`NATIVE_ACTIVATION_QUANTIZATIONS`） |
| `fp16_hmx` | FP16 激活与按子块舍入至 FP16 的权重（`decode_native_rows_fp16_hmx`） | Hexagon HMX FP16 矩阵单元（`hmx_f16_tile`，32×32 VTCM） |
| `w8a8_hmx` | 无符号 8-bit 激活 + INT8 权重面板（`hmx_i8_tile`，64×32） | Hexagon v79+/v81（`FLAGMEGA_HEXAGON_W8A8_HMX=1` / `-DFTT_HEXAGON_W8A8_HMX=1`） |

- **Hexagon HMX 微内核**：`src/ftt/include/ftt/arch/hexagon/ukernels_hmx.h` 封装基于 VTCM 的 `hmx_f16_tile`（32×32 FP16 瓦片，经 HexKL 或原生内联汇编在 v73–v81 上发射 `mxmem` / `hmx_deep_mm`）与 `hmx_i8_tile`（`__HEXAGON_ARCH__ >= 79` 且启用 `FTT_HEXAGON_W8A8_HMX` 时的 64×32 定点瓦片）。
- **SpacemiT K3 IME2 微内核**：`spacemit-k3` 声明 `rvv` 与 `ime2` 能力。`src/ftt/include/ftt/arch/spacemit/ukernels_ime_q4.h` 在 `Q4PanelV2` 权重面板与 32 元素 `ActivationBlock` 上通过 RISC-V IME2 `vmadotsu`/`vmadotu ..., i4` 指令实现 `q4_ime2_dot_impl`（并由 `ukernels_ime.h` 中的 `q8_ime2_dot`、`bf16_ime2_decode_dot` 补全）。

### 泛化性与限制
评定为 **低 · 强绑定硬件/格式**。固定 group size 32 与矩阵瓦片排布仅服务 Hexagon HMX 与 SpacemiT K3 IME2；Hexagon v81 prefill 强制要求 `FLAGMEGA_HEXAGON_W8A8_HMX=1`，GPU 后端不提供对应格式。

---

<a id="int8-kv-cache"></a>
## 7. 量化 KV Cache（`INT8`）

### 背景与动机
长上下文解码阶段的主要瓶颈来自 Paged KV Cache 的显存容量与带宽。按 head 维度每 64 个元素分组将 K/V 量化为有符号 INT8 并存储 FP16 分组缩放因子，可接近减半 KV Cache 显存与 HBM 读写量，同时保持贪心解码精度无损。

### 实现架构
- **存储布局（`int8_g64`）**：在模型导入器（如 `qwen4_moe`）中通过 `kv_quant="int8_g64"` 启用，将 KV Cache 张量 dtype 切换为 `UINT8`。在每个物理页与平面内，`update_paged_attention_kv_cache/decode.py.jinja` 将单头 KV 向量重塑为 `(head_dim // 64, 64)`，计算 `amax = max(|x|, 1e-12)` 与 `scale = fp16(amax / 127.0)`，将 bitcast 后的 INT8 码值写入 `[tok_in_pg, h, d]`，并将 FP16 缩放因子写入尾部的 `plane + scales_row_offset` 元数据区。
- **NVIDIA PTX 加速与便携 Triton 回退**：`src/flagmega/compiler/ops/attention/codegen/triton/templates/update_paged_attention_kv_cache/decode.py.jinja` 条件引入 `pack_int8_template`：
  - **NVIDIA 高速路径（`platforms/nvidia/pack_int8.py.jinja`）**：通过 `tl.inline_asm_elementwise` 发射单指令内联 PTX `cvt.rni.sat.s8.f32 $0, $1;`，完成向最近偶数舍入并饱和至 INT8。
  - **便携 Triton 回退（AMD、Ascend、Enflame、Iluvatar）**：将 `x / scale` 钳位至 `[-128.0, 127.0]`（NaN 映射为 `0.0`），以纯 Triton IR 实现标准 IEEE 最近偶数舍入（`round_up = (fraction > 0.5) | ((fraction == 0.5) & ((lower.to(tl.int32) & 1) != 0))`），并由 `tests/features/quantization/test_int8_kv_cache.py` 跨平台回归覆盖。

### 泛化性与限制
评定为 Triton **较高 · 仅少量参数/声明**、C++ **中 · 需微内核或 HAL 适配**。当前仅支持 `INT8`（`int8_g64`）KV 量化（暂不支持 FP8 或 4-bit KV Cache）；非 NVIDIA Triton 目标走软件舍入回退，性能低于 NVIDIA PTX；C++/FTT、Hexagon、CPU 与 SpacemiT K3 的注意力读取路径仍仅支持 FP16/BF16。

---

## 评审检查点与验证命令

```sh
CUDA_VISIBLE_DEVICES= python -m pytest tests/features/quantization/ -q
python scripts/generate_quant_specs.py --check
```

- [系统底座：目标与代码生成](../design/03-targets-and-codegen.md) · [数值契约与门禁](../design/05-numerics-and-gates.md)
- [代码图谱：Weight Quantization](../atlas/subsystems/weight_quantization.md) · [Importers](../atlas/subsystems/importer.md)
