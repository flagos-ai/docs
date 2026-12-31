# 环境变量

只有下文列出的变量面向用户。其他所有 `FLAGMEGA_*` 变量均属于内部开发或调优开关，不属于兼容性接口，具体名称可能会在不经过弃用流程的情况下发生变化。

<a id="install-and-backend"></a>
## 安装与后端

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGTREE_BACKEND` | `nvidia`（默认）、`amd` | 在构建/安装阶段选择 FlagTree 后端。 |
| `FLAGTREE_TLE` | `1` | 启用 Triton Language Extensions 构建 FlagTree，FlagMega 生成的 kernel 依赖该扩展。 |
| `FLAGTREE_FLAGMEGA` | `0` | 禁用 FlagTree 的 `flagmega` 控制台入口及其额外安装依赖。 |
| `PYTHONPATH` | `src` | 仅限开发使用：不经安装直接从源码目录运行。请勿在 CI 或报告中使用。 |

NVIDIA 构建示例（`env -u` 用于避免残留的 AMD 配置影响构建）：

```sh
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

AMD 构建示例：

```sh
FLAGTREE_BACKEND=amd FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

<a id="device-visibility"></a>
## 设备可见性

| 变量 | 平台 | 作用 |
| --- | --- | --- |
| `CUDA_VISIBLE_DEVICES` | NVIDIA | 限制可见的 CUDA 设备。`0` 表示第一块可见 GPU。 |
| `HIP_VISIBLE_DEVICES` | AMD | 限制可见的 ROCm 设备。 |

请在脚本中显式设置这些变量。运行在“任意空闲 GPU”上的测试或基准结果是不可复现的。

<a id="schedule-tuning-table"></a>
## 调度调优覆写表

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_SCHEDULE_TUNING_FILE` | `.toml` 或 `.json` 文件路径 | 加载 `flagmega.schedule-tuning/v1` 格式的外部调度覆写表；优先级高于 `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 内置的 `[[schedule_rules]]` 与 `ScheduleSolver` / `TritonScheduler` 启发式。 |
| `FLAGMEGA_FUSION_TUNING_FILE` | `.toml` 或 `.json` 文件路径 | 加载 `flagmega.fusion-tuning/v1` 格式的外部融合覆写表；在 `fuse_regions` 中优先级高于 `src/flagmega/compiler/targets/<vendor>/<arch>.toml` 内置的 `[fusion]` 与 `[[fusion_rules]]`。 |

<a id="cuda-graph-replay"></a>
## CUDA Graph 回放

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_CUDA_GRAPH` | `1` | 对符合条件的 NVIDIA Triton decode artifact 使用直接 kernel 提交，而非 CUDA Graph。 |

默认情况下，当准备好的 launch 使用常规单设备执行和符合条件的 scratch 存储时，运行时可以捕获整个 decode step。使用某组缓冲区绑定首次调用 `run_into()` 时会直接提交 kernel；复用同一绑定则可触发 CUDA Graph 捕获与回放。`run()` 会分配新的输出缓冲区并直接提交 kernel。

<a id="sm120-nvfp4-prefill"></a>
## SM120 NVFP4 Prefill

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_ASYNC_COLD_STAGE` | `1` | 在分组 prefill 中使用直接映射主机内存读取。在运行时准备前设置，用于与 copy-stream 暂存策略对比。 |
| `FLAGMEGA_PREFILL_LOOKAHEAD_THRESHOLD` | 正整数 | 达到该 prefill 长度时启动稠密 expert 预拷贝（copy-ahead）。默认为 8,192 个 token。 |
| `FLAGMEGA_PREFILL_ADMIT_MAX_TOKENS` | 整数 | 默认为 512。允许在低于该长度时进行稀疏 prefill 准入（admission）。 |
| `FLAGMEGA_PREFILL_FINAL_CLOCK_ADMIT` | `0` 或 `1` | 在 SM120 上默认为 `1`。将长 prompt 最后一个暂存分块中被高频路由到的 expert 准入 CLOCK 缓存。 |
| `FLAGMEGA_DISABLE_PREFILL_EXPERT_ADMIT` | `1` | 禁止将暂存的 prompt expert 拷贝进动态常驻缓存。 |
| `FLAGMEGA_PREFILL_COPY_AHEAD` | `1` | 根据下一层上一次 prefill 的路由计数和可用暂存槽位，预取最多 16 个冷 expert。需在运行时准备前设置。 |
| `FLAGMEGA_PLE_RAM` | `1` | 打开文件时即填充映射的 Q8_0 embedding 与查找表。若操作系统允许则锁页，否则预热页缓存。 |
| `FLAGMEGA_DFLASH2_ADAPTIVE_WINDOW` | `1` | 在包含统一 `small_t` 桶的 artifact 上，于 1 到 8 行之间自适应选择 DFlash2 验证宽度。设为 `0` 则每轮固定验证 8 行。 |
| `FLAGMEGA_DFLASH2_PDL` | `1` | 为 SM120 drafter 投影启用 Programmatic Dependent Launch（PDL）。设为 `0` 以禁用。 |
| `FLAGMEGA_DFLASH2_DEFER_COMMIT` | `1` | 在 CUDA 上将下一轮 draft 入队之后再提交目标状态更新。设为 `0` 则在 draft 之前提交，便于计时对比。 |

<a id="spacemit-k3-cftt-runtime"></a>
## SpacemiT K3 C++/FTT 运行时

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_K3_THREADS` | `16`（全核） | SpacemiT K3 异构 X100/A100 运行时的总工作线程数。 |
| `FLAGMEGA_K3_GDN_FP16_STATE` | `1` | 在 SpacemiT K3（`zvfh`）上以 FP16 存储 GDN 循环状态，将循环状态 DRAM 流量减半（已针对 Qwen4-35B-A3B Q4_K_M 完成 PPL 验证）。设为 `0` 可强制严格 FP32 GDN 状态。 |
| `FLAGMEGA_K3_MMAP_RDATA` | `0` | 默认情况下，K3 会将 `assets/rdata.bin` 流式读入 2 MiB 对齐的匿名 THP 页，并按分块驱逐文件页缓存。设为 `1` 可回退至 `MAP_PRIVATE` 文件 `mmap`。 |

<a id="cpu-test-reproducibility"></a>
## CPU 测试可复现性

运行 CPU 测试套件时应隐藏 GPU 并将数学库限制为单线程：

```sh
CUDA_VISIBLE_DEVICES= OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python -m pytest -n 32 --dist worksteal -m 'not gpu and not multi_gpu'
```

| 变量 | 原因 |
| --- | --- |
| `CUDA_VISIBLE_DEVICES=`（空值） | 隐藏 GPU，防止 CPU 测试意外使用 GPU。 |
| `OMP_NUM_THREADS=1` | 避免与 `-n 32` 叠加造成线程过度订阅。 |
| `MKL_NUM_THREADS=1` | 同上，针对基于 MKL 的 NumPy。 |
| `OPENBLAS_NUM_THREADS=1` | 同上，针对基于 OpenBLAS 的 NumPy。 |

<a id="agent-skill"></a>
## Agent Skill

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `CODEX_HOME` | `~/.codex` | Codex 查找 skill 的目录；开发者 skill 位于 `$CODEX_HOME/skills` 下。 |
| `FLAGMEGA_CODEX_SANDBOX` | `danger-full-access` | `flagmega opt dispatch --kind codex` 传给 `codex exec -s` 的沙箱模式。空值表示使用默认值。 |
| `FLAGMEGA_OPT_WORKER_DRIVERS` | — | 可选的逗号或分号分隔 `module` / `module:factory` 列表，与 `flagmega.optimize.worker_drivers` entry points 一起在 `opt dispatch` 及后台独立 worker 中懒加载自定义 `WorkerDriver` 动作。 |

<a id="serving-and-hub-downloads"></a>
## 推理服务与 Hub 下载

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_MODELS_DIR` | `~/.cache/flagmega/models` | `flagmega serve` 的本地模型存储目录。 |
| `FLAGMEGA_SERVE_HOST` | `127.0.0.1` | `flagmega serve` 的默认绑定主机（或 `host:port`；未设置时也会回退读取 `OLLAMA_HOST`）。 |
| `FLAGMEGA_SERVE_PORT` | `11434` | `flagmega serve` 的默认绑定端口。 |
| `FLAGMEGA_HUB` | `huggingface` | 短格式 `owner/repo` 引用所使用的默认模型仓库平台（`huggingface` 或 `modelscope`）。 |
| `FLAGMEGA_DEVICE_NGRAM_TABLE` | 在 64+ GiB HIP 设备上自动启用 | 设为 `1` 强制将 FP8 n-gram 表常驻 GPU，设为 `0` 保持在主机内存中。 |
| `FLAGMEGA_HIPCC` | `$ROCM_PATH/bin/hipcc` | 覆盖 AMD C++ HIP 后端所使用的 `hipcc` 路径（`ROCM_PATH`/`HIP_PATH` 同样生效）。 |
| `HF_ENDPOINT` | `https://huggingface.co` | 自定义 Hugging Face 端点或镜像 URL。 |
| `HF_TOKEN` | — | 可选的 Hugging Face 认证令牌。 |
| `MODELSCOPE_ENDPOINT` | `https://modelscope.cn` | 自定义 ModelScope 端点 URL。 |
| `MODELSCOPE_API_TOKEN` | — | 可选的 ModelScope 认证令牌。 |

<a id="documentation-build"></a>
## 文档构建

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DOCS_GITHUB_REF` | `main` | 生成的门户页面与 Atlas 中源码链接所使用的 GitHub 版本引用。 |
| `FLAGMEGA_FLAGRELEASE_INDEX` | 存在时为 `ci/flagrelease-index.json` | 指向 FlagRelease CI 索引文件的路径，用于向模型目录添加下载链接。 |

<a id="internal-knobs"></a>
## 内部开关

`FLAGMEGA_*` 变量大致分为以下几类：

- 求解器控制（`FLAGMEGA_LAYOUT_SOLVE_*`、`FLAGMEGA_AD_SOLVE_*`）：用于分配与分布搜索；
- codegen/ABI 控制（`FLAGMEGA_CPP_*`、`FLAGMEGA_IR_VERSION`、`FLAGMEGA_CPP_ABI_VERSION`）；
- 打包临时目录（`FLAGMEGA_RDATA_EXTENT_TMPDIR`）：允许按区间拷贝组装只读数据时存放临时只读 extent 的目录；
- program 与 grid 控制（`FLAGMEGA_KERNEL_PROGRAMS`、`FLAGMEGA_GRID_MESH`、`FLAGMEGA_PROGRAM_EXECUTION`）；
- 目标专属调优（`FLAGMEGA_QKV_*`、`FLAGMEGA_FUNCTION_OFFSET_TABLES`）。

Qwen4 ModelOpt 导入器会读取 `FLAGMEGA_QWEN4_INT8_SCALE_DTYPE` 以确定打包 INT8 投影的缩放因子类型。缩放因子默认为 `float32`，也可使用 `float16`。当启用 `FLAGMEGA_QWEN4_PACK_DENSE_INT8=1` 时，设置 `FLAGMEGA_QWEN4_FUSE_INT8_PROJECTIONS=1` 会将同输入的注意力与共享 expert 矩阵合并为更大的 INT8 GEMV。

在启用 `FLAGMEGA_QWEN4_INT8_FP32_STREAMS=1` 的 Qwen4 ModelOpt `x=1/b` decode 配置下，以下可选开关用于选择 SM120 Triton 调度方案：

| 变量（设为 `1`） | 作用 |
| --- | --- |
| `FLAGMEGA_QWEN4_HYBRID_Q6K_Q8` | 将稠密注意力与共享 expert 投影打包为 Q6_K，将 hyper-connection 打包为 block-32 FP16 缩放的 INT8（`hc8`），并将语言模型 head、token embedding 与 PLE 主机查找表打包为 block-32 `Q8_0`，与原生 ModelOpt NVFP4 路由 expert 配合使用。 |
| `FLAGMEGA_HOST_Q8_CACHE_DIR` | 目录路径（非布尔值），用于跨构建缓存并复用经内容校验的 `Q8_0` 主机查找表与 embedding 快照。 |
| `FLAGMEGA_QWEN4_PACK_DENSE_Q6_K` | 在打包 INT8 FP32 streams 配置中，将 GDN 与 QSA 的输入和输出投影打包为 Q6_K。 |
| `FLAGMEGA_QWEN4_INT8_REUSE_ROWS` | 选择每个 warp 跨四行复用 FP32 激活值的 INT8 GEMV tile。 |
| `FLAGMEGA_QWEN4_PREACTIVATE_NVFP4` | 在 gate/up kernel 中执行路由 SwiGLU，并在 down kernel 中读取已激活的 FP32 行。 |
| `FLAGMEGA_QWEN4_OVERLAP_GATHER` | 在第二个 CUDA stream 上将映射 expert 拷贝与共享 expert 及常驻路由投影重叠执行。 |
| `FLAGMEGA_QWEN4_DYNAMIC_EXPERT_SLOTS` | 设置重叠 decode 期间每层可驱逐的 NVFP4 槽位上限。DFlash2 验证每层最多支持 128 个槽位。设为 `0` 会锁定整个常驻 bank，并由路由 kernel 规划向暂存池的拷贝。 |
| `FLAGMEGA_QWEN4_WEIGHT_BUDGET_MIB` | 在导入时设置 Qwen4 NVFP4 权重预算。当打包的 expert bank 保持固定大小时，artifact 会根据排序后的 profile 记录额外的常驻 expert ID。当这些 expert 与预留余量（含 prefill 工作区借用常驻 bank 的情形）一同可容纳时，运行时会自动将其提升为常驻。 |
| `FLAGMEGA_QWEN4_SCREEN_INT8_HEAD` | 将有符号 INT8 编码存储为连续的 4/2/2-bit 平面并保留原始 FP16 block 缩放因子。第一遍发布中点 logits 与上下界；精化阶段用完整 8 位重算所有可能成为贪婪胜者的候选。 |
| `FLAGMEGA_QWEN4_SM120_DECODE_TUNING` | 配合 INT8 head 筛选使用时，先从高 4 位开始，依据精确种子 logits 设定截断阈值，再为逐步缩小的候选列表加载中位与低位平面；同时启用 SM120 路由与 HC 调度，并将路由累加融合进残差注入。示例脚本将该设置暴露为 `--sm120-decode-tuning`。 |
| `FLAGMEGA_QWEN4_QSA_BF16_NORMS` | 在融合 kernel 内部将 QSA RMS 归一化输入与中间 RoPE 输出舍入到 BF16。 |
| `FLAGMEGA_QWEN4_BF16_RESIDUALS` | 在原始边界处将 HC 残差更新舍入到 BF16，同时流存储保持 FP32。 |
| `FLAGMEGA_QWEN4_PREFILL_BF16_STREAMS` | 为 Qwen4 SM120 打包 INT8 配置在 prefill 桶中启用 BF16 残差存储。HC 注入与 RMSNorm 仍在 FP32 下计算，并在 prefill 残差更新处增加一个 BF16 舍入边界。 |

C++ 渲染器在渲染时通过 `CppCodegenConfig` 读取 `FLAGMEGA_CPP_*` 调优开关。打包产物会将该配置记录在 `codegen.cpp_codegen_config` 中，供运行时验证串行 program。BI-V150 目标会在每次 `compile` 或 `stage` 调用时通过 `IluvatarTargetConfig` 读取 `FLAGMEGA_QKV_*`。显式传入的配置对象优先于环境变量。

其他开关均在对应功能的实现位置读取。切勿仅因搜索结果提及而随意设置内部开关；若存在对应的文档化 CLI 选项，请优先使用 CLI 选项。如果复现某项已发布结果需要特定开关，发布该结果的页面会明确列出它。

<a id="next"></a>
## 下一步

- [安装](../start/installation.md) — 完整安装矩阵。
- [故障排查](../troubleshooting.md) — 当问题不在于环境变量时的排查指南。
- [CLI 参考](cli.md) — 受支持的行为配置方式。
