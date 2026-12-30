# 支持的硬件、模型与算子

## 硬件厂商

| 厂商 | 设备名 | 执行栈 | `MUL_MAT` 权重类型 | 历次测试覆盖的模型家族 |
| --- | --- | --- | --- | --- |
| **SpacemiT K3**（A100 AI 核） | `FlagOS:SpacemiT:0` | `spine-runtime`（`libspert`）+ RVV 1.0 / IME2（INT8/INT4/INT5 + FP16 稠密 `Q4_0`/`Q4_1`/`Q4_K` + 无损 `BF16` 与 3-D `q4_k_native_32x256` + 紧凑 `Q6_K` LM-head，ABI v4） | `Q4_0`、`Q4_1`、`Q4_K`、`Q5_0`、`Q5_K`、`Q8_0`、`Q6_K`、`BF16`、`F32`（含 MoE 3-D 专家 `MUL_MAT_ID`） | 稠密 `Q4_0` / `Q4_K_M`（Llama / Qwen3）、混合 GDN（Qwen3.5）、MoE（`Qwen3.6-35B-A3B`）、QSA + 混合 GDN + MoE（`Qwen4-35B-A3B` `Q4_0` / `Q4_K_M`；MTP replay 已在 `splits = 1` 下完成功能验证） |
| **Iluvatar BI-V150**（`ivcore11`，开发中） | `FlagOS:Iluvatar:0` | CoreX Driver API（仅 `libcuda.so`）+ FlagGems（`_iluvatar`）、`FlagGems-vllm` 与 `tools/kernels/` AOT `.cubin`（`triton.compile` + CoreX SME + Autotune）+ CoreX Graph 捕获 | `F32`、`F16`、`BF16`（启用 CoreX SME 的 `linear_kernel`、`mv_ws` 小 `M` GEMV、`mv_kernel`、`bmm_kernel`），以及基于加载期无损重排的 `Q4_0`（W4A16 decode 与两步反量化+GEMM prefill）与 `Q8_0`（W8A16）（含 MoE 3-D 专家 `MUL_MAT_ID`） | 稠密 FP16（`Qwen3-0.6B/4B-F16`）、稠密 `Q4_0`/`Q8_0`（`Qwen3-0.6B/4B-Q4_0`、`Qwen3-0.6B-Q8_0`）、MoE `Q4_0`（`OLMoE-1B-7B-Q4_0`）、混合 GDN（`Qwen3.5-0.8B-Q8_0`） |

> **ggml-fl v0.1.0 真机验收仅覆盖云端 SpacemiT K3。** 本版保留面向 BI-V150 的 Iluvatar CoreX 插件，仍在开发中（WIP）。
> 本轮仅用主机模拟驱动验证 CoreX 集成，未在 BI-V150 真机上测试。本页的 BI-V150 数据来自历史实测。

## 支持的模型

ggml-fl 通过 `llama.cpp` 加载标准 GGUF 文件；某个架构能否在厂商插件上运行，取决于该厂商的算子覆盖——未实现的算子会回退到 `ggml-cpu`。下表列出真机测试实际跑过的模型家族。

| 模型 | 结构 | 量化 | 覆盖厂商 | 状态 |
| --- | --- | --- | --- | --- |
| Qwen3-0.6B / 4B | 稠密（Llama / Qwen3） | `Q4_0`、`Q4_K_M`、`Q8_0`、`F16` | SpacemiT K3、Iluvatar BI-V150 | 两个厂商均已实测 |
| Qwen3.5 | 混合 GDN | `Q4_0`、`Q4_K_M` | SpacemiT K3 | 已实测 |
| Qwen3.5-0.8B | 混合 GDN | `Q8_0` | Iluvatar BI-V150 | 已实测 |
| Qwen3.6-35B-A3B | MoE | `Q4_0`、`UD-Q4_K_M` | SpacemiT K3 | 每种量化 2 次短请求（`d0`）实测 |
| Qwen4-35B-A3B | QSA + 混合 GDN + MoE | `Q4_0`、`Q4_K_M` | SpacemiT K3 | 已实测；MTP replay 在 `splits = 1` 下功能可用 |
| OLMoE-1B-7B | MoE | `Q4_0` | Iluvatar BI-V150 | 已实测 |

稠密、混合 GDN 与 MoE 三类计算图均已覆盖；不在表内的模型只要所需算子在厂商插件上已实现即可运行，其余算子由 `ggml-cpu` 执行。

## SpacemiT K3 加载期权重转换

**SpacemiT K3 加载期权重转换说明：** `Q4_0`、`Q5_0`、`Q8_0` 与 `BF16`（`bf16_32x8`，附带静态缩放 panel trailer）均为无损重排；`Q4_1` 在满足 `K % 256 == 0` 的 3-D 专家（不满足时回退 `plain`）及 `K % 256 == 0` 的 2-D 权重（除非设置 `FLAGOS_SPACEMIT_DENSE_Q4_1=q8`）上走无损 `q4_1_min_32x256`，其余满足 `N % 32 == 0, K % 32 == 0` 的 2-D `Q4_1` 权重走有损 `Q8_0` 重新量化（`q4_1_q8_0_32x32`）；`Q4_K` 在 3-D `MUL_MAT_ID` 专家上默认走无损 `q4_k_native_32x256`（`4736 B` / `32x256` tile，`FLAGOS_SPACEMIT_Q4_K_LAYOUT=native`，可设 `=q41` 回退），2-D 稠密 `Q4_K` 走有损 `Q41Block<32, 32, 2>`；`Q5_K` 为有损整型零点转换（`nrow_block_q5_1<32>`）；`Q6_K` 在默认 `FLAGOS_SPACEMIT_Q6_COMPACT=auto` 下对 `output.weight` / `token_embd.weight` 或 `N >= 32768` 权重走无损 `q6_k_compact_32x256`（`=all` 时全部 2-D `Q6_K` 无损），其余走有损 `Q8_0` 重新量化；2-D `F32` MoE 路由权重（`*ffn_gate_inp*.weight`，不含 `shexp`，且 `N % 32 == 0, K % 32 == 0`）默认在加载期量化为 `Q8_0`（有损，可通过 `FLAGOS_SPACEMIT_ROUTER=f32` 保持原样 `F32`）。

## 算子覆盖

| 类别 | SpacemiT K3 (`FlagOS:SpacemiT:0`，40 个算子) | Iluvatar BI-V150 (`FlagOS:Iluvatar:0`，31 个算子，FlagGems `_iluvatar`) |
| --- | --- | --- |
| **逐元素与激活** | `ADD`、`MUL`、`SCALE`、`FILL`（`F32`/`F16`）、`CLAMP`、`DIV`、`ABS`、`SQRT`、`SGN`、`SWIGLU`、`SILU`、`SIGMOID`、`SOFTPLUS` | `ADD`、`MUL`、`SCALE`、`FILL`、`CLAMP`、`DIV`、`SWIGLU`、`SILU`、`SIGMOID`、`SOFTPLUS`、`GELU`、`GELU_ERF`、`RELU` |
| **归一化与 Softmax** | `RMS_NORM`（含 `RMS_NORM+MUL` 融合）、`L2_NORM`、`SOFT_MAX`、`SUM_ROWS`、`DSV4_HC_PRE`、`DSV4_HC_POST` | `RMS_NORM`、`NORM`（LayerNorm）、`L2_NORM`、`SOFT_MAX`、`SUM_ROWS` |
| **位置编码与注意力** | `ROPE`、`FLASH_ATTN_EXT`（`F16` K/V，head dim 最高 256，IME2 `vfwmadot` 分块 prefill、符合条件的 `D=128` 和 `D=256` 预填充共享预打包的 KV、`D=256` 流水线解码、QSA `kv_rows`）、`LIGHTNING_INDEXER`（head 折叠 IME2）、`TOP_K`、`TOP_K_MASK`、`ggml_internal_top_k_rows` | `ROPE`（`NORMAL`、`NEOX`、`MROPE`、`IMROPE`）、`FLASH_ATTN_EXT`（`F16` K/V `d=64, 128, 256`；`BF16` K/V `d=64, 128`；`F32` K/V `d=64, 128`（`g=1, 2, 4`）；`F16`/`BF16` `d=64, 128` 掩码调度 CoreX-SME prefill v2 + `F16`/`BF16` GQA 分组掩码 Split-KV decode） |
| **线性注意力 / 状态空间** | `SSM_CONV`、`CONV_2D_DW`、`GATED_DELTA_NET`（chunk-32 IME2 `c_qk` prefill、延迟更新 RVV、MTP/回滚 10 输入 replay） | `SSM_CONV`、`GATED_DELTA_NET`（FlagGems `_iluvatar` + `FlagGems-vllm`） |
| **矩阵乘与 MoE** | `MUL_MAT`、`MUL_MAT_ID`、`MUL_MAT_HADAMARD`、`ARGSORT` | `MUL_MAT`（`F32`/`F16`/`BF16` + W4A16 `Q4_0` / W8A16 `Q8_0`）、`MUL_MAT_ID`（稠密 + W4A16/W8A16 MoE）、`ARGSORT` |
| **张量与索引** | `GET_ROWS`（`F32`/`F16`/`BF16`/量化含 `IQ4_NL`）、`SET_ROWS`、`CPY`、`CONT`（`F32`/`F16`/`BF16`/`I32`/`I16`）、`DUP`、`CONCAT`（维 `0`/`1`）、`REPEAT`、`PAD` | `GET_ROWS`、`SET_ROWS`、`CPY`、`CONT`、`DUP`、`CONCAT`（原生或 `_copy_kernel` 回退） |

上表算子名称沿用 `test-backend-ops` 用例命名；未列入支持的算子会通过 `ggml_backend_sched` 自动回退至 `ggml-cpu` 执行。