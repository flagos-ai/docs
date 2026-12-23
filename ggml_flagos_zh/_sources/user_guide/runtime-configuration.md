# 运行时配置

`ggml-flagos` 的行为全部由环境变量控制，不需要重新编译。核心开关作用于共享的 `libggml-flagos.so`（加载、调度、诊断），provider 专属开关作用于具体厂商插件，后者中的路径覆盖变量优先级高于全局的 `GGML_FLAGOS_PROVIDER_PATH`。

## 核心开关

| 环境变量 | 取值 | 作用 |
| --- | --- | --- |
| `GGML_BACKEND_PATH` | `/path/to/libggml-flagos.so` | 指示原版 `llama.cpp` 动态加载 FlagOS 后端。 |
| `GGML_FLAGOS_PROVIDER_PATH` | `/path/to/libflagos-provider-*.{so,dylib}` | 全局插件路径覆盖（不做回退；下方按 provider 的覆盖变量优先级更高）。 |
| `GGML_FLAGOS_DISABLE_OPS` | `OP1[,OP2,...]` | 按名称拒绝指定 ggml 算子（例如 `FLASH_ATTN_EXT`），由调度器回退至 CPU 执行。 |
| `GGML_FLAGOS_PLAN` | `uid-trust`（默认）\| `none` | 控制单槽编译图计划缓存（兼容已弃用的 `FLAGOS_SPACEMIT_PLAN`，使用时会输出一次告警）。 |
| `GGML_FLAGOS_STATS` | `<path>` \| `-` \| `1` | 进程退出时输出轻量级按图粒度 JSON 执行计数器（含 `graph_captures` 与 `graph_replays`；不会禁用 CoreX Graph 捕获）。 |
| `GGML_FLAGOS_OP_STATS` | `<path>` \| `-` \| `1` | 进程退出时输出按算子粒度 JSON 计时与执行统计（在 Iluvatar 上会启用逐算子 `cuEvent` 计时，从而禁用 CoreX Graph 捕获）。 |
| `GGML_FLAGOS_TRACE_LAUNCH` | `1` | 打印每一步的调度与下发状态日志。 |
| `GGML_FLAGOS_SYNC_LAUNCH` | `1` | 每步单独提交并同步等待（用于问题隔离与调试）。 |

## Provider 专属开关

| 环境变量 | Provider | 作用 |
| --- | --- | --- |
| `FLAGOS_SPACEMIT_DISABLE` | SpacemiT | 设为 `1` 可在探测阶段禁用 SpacemiT provider。 |
| `GGML_FLAGOS_SPACEMIT_PROVIDER_PATH` | SpacemiT | 直接覆盖 SpacemiT 插件 `.so`/`.dylib` 路径（优先级高于 `GGML_FLAGOS_PROVIDER_PATH`）。 |
| `GGML_FLAGOS_KERNEL_VARIANTS` | SpacemiT | 设为 `0` 可在 SpacemiT K3 上强制使用可移植标量参考内核（用于区分内核与分块问题）。 |
| `FLAGOS_SPACEMIT_MM` | SpacemiT | 稠密矩阵乘调度。默认 `fit,staged` 为符合条件的 `Q8_0` 预填充启用 TCM 规划。正常使用时无需设置此变量。用于对比调度策略的 `split` **仅限测试使用**。 |
| `FLAGOS_SPACEMIT_ARGSORT_STATS` | SpacemiT | 可选路由诊断。设为 `stderr`、`-` 或 `1` 时写入标准错误，设为文件路径时追加写入。各流共享计数器，销毁流时输出汇总。计时时请保持未设置。 |
| `FLAGOS_SPACEMIT_DENSE_Q4_0` | SpacemiT | 稠密 `Q4_0` 执行路径：`f16`（默认，≥16 行走 FP16 prefill）、`f16:<rows>`（`1..4096`）或 `int8`。 |
| `FLAGOS_SPACEMIT_DENSE_Q4_1` | SpacemiT | 稠密 `Q4_1`（`K % 256 == 0`）布局与路径：`f16`（默认，无损 `q4_1_min_32x256` 且 ≥16 行走 FP16）、`f16:<rows>`、`int8` 或 `q8`（旧版 `q4_1_q8_0_32x32`）。 |
| `FLAGOS_SPACEMIT_DENSE_Q4_K` | SpacemiT | 2-D `Q4_K` 执行路径（`Q41Block<32, 32, 2>`）：`f16`（默认，≥16 行走 FP16 prefill）、`f16:<rows>`、`int8` 或 `off`（设为 `off` 时也会将 3-D `Q4_K` 专家回退至 CPU）。 |
| `FLAGOS_SPACEMIT_Q4_K_LAYOUT` | SpacemiT | 3-D `Q4_K` MoE 专家布局：`native`（默认，无损 `q4_k_native_32x256`）或 `q41`（旧版有损 `Q41Block<32, 32, 2>`）。 |
| `FLAGOS_SPACEMIT_EXPERT_Q4_0` | SpacemiT | 3-D `Q4_0` MoE 专家布局与路径：`m8`（默认，有符号 `q4_0s_32x256`）或 `plain`（`q4_0_32x256`）。 |
| `FLAGOS_SPACEMIT_ROUTER` | SpacemiT | `F32` MoE 路由权重布局：`q8`（默认，加载期量化为 `Q8_0`）或 `f32`（保持原样 `F32`）。 |
| `FLAGOS_SPACEMIT_Q6_COMPACT` | SpacemiT | 无损紧凑 `Q6_K` LM-head 布局：`auto`（默认，`output.weight` / `token_embd.weight` 或 `N >= 32768`）、`all` 或 `off`。 |
| `FLAGOS_SPACEMIT_BF16` | SpacemiT | 2-D `BF16` 矩阵乘路径（`bf16_32x8`）：`ime2`（默认，`vfwmadot` IME2 prefill + RVV decode）、`rvv` 或 `ref`。 |
| `FLAGOS_SPACEMIT_GDN_CHUNK` | SpacemiT | `GATED_DELTA_NET` prefill chunk-32 IME2 模式：`c_qk`（默认，`2^11` 缩放 Q/K 残差）、`c_s`、`d_qks` 或 `off`（RVV 延迟更新）。 |
| `FLAGOS_SPACEMIT_INDEXER` | SpacemiT | `LIGHTNING_INDEXER` 执行路径：`ime2`（默认，head 折叠 IME2）、`rvv` 或 `ref`。 |
| `FLAGOS_SPACEMIT_HC` | SpacemiT | `DSV4_HC_PRE` / `DSV4_HC_POST` RVV 执行路径：`opt` / `128`（默认）、`opt256` / `256` 或 `legacy` / `64`。 |
| `FLAGOS_SPACEMIT_TOP_K` | SpacemiT | `TOP_K` / `TOP_K_MASK` 执行路径：`rvv` / `on`（默认）或 `ref` / `off`。 |
| `FLAGOS_SPACEMIT_QSA_KV_ROWS` | SpacemiT | `FLASH_ATTN_EXT` `kv_rows` 策略：`qsa`（默认，仅启用 QSA 自定义 `kv_rows` 以保持非 QSA `llama-server` 稠密路径一致）、`supported`、`all` 或 `off`。 |
| `FLAGOS_SPACEMIT_F16_ROUTE` | SpacemiT | 稠密 FP16 矩阵乘路径：`auto`（默认，`K < 2048` 走单步 FP32 直算）、`pairs`、`plain` 或 `direct`。 |
| `FLAGOS_SPACEMIT_RMS_NORM_MUL` | SpacemiT | `RMS_NORM+MUL` 融合开关：`on`（默认）或 `off`。 |
| `FLAGOS_ILUVATAR_DISABLE` | Iluvatar | 设为 `1` 可在探测阶段禁用 Iluvatar provider。 |
| `GGML_FLAGOS_ILUVATAR_PROVIDER_PATH` | Iluvatar | 直接覆盖 Iluvatar 插件 `.so`/`.dylib` 路径（优先级高于 `GGML_FLAGOS_PROVIDER_PATH`）。 |
| `GGML_FLAGOS_KERNEL_DIR` | Iluvatar | 包含 `manifest.json`（`schema_version: 2`）的目录（可直接指向或位于 `iluvatar/<arch>/` 下）。 |
| `GGML_FLAGOS_AUTOTUNE` | Iluvatar | 运行时 `cuEvent` 多配置自动调优开关：`auto`（默认）、`on` 或 `off`。 |
| `GGML_FLAGOS_AUTOTUNE_CACHE` | Iluvatar | 可选文件路径，用于在多次运行间持久化带版本的（`v2\|<arch>\|<bundle>\|<group>\|<shape>\|<stride>`）运行时调优胜出配置。 |
| `GGML_FLAGOS_GRAPH_CAPTURE` | Iluvatar | CoreX Graph 捕获模式：`auto`（默认，命中后触发捕获）、`on` 或 `off`。 |
| `FLAGOS_ILUVATAR_REPACK` | Iluvatar | 设为 `0`/`off`/`false` 可禁用加载期 `Q4_0`/`Q8_0` 权重无损重排（量化权重回退至 CPU）。 |
| `GGML_FLAGOS_ROPE_MAX_POS` | Iluvatar | 覆盖预计算 RoPE cos/sin 表长度：整数 `64..131072`（BI-V150 默认 `65536`；mock 或 `< 4 GiB` 设备默认 `16384`）。 |
