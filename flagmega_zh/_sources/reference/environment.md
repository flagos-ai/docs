# 环境

只有下面这些变量是面向用户的。`FLAGMEGA_*` 下的其他一切都是内部的
开发或调优开关；它不是兼容性表面，某个具体名字可能在
没有弃用警告的情况下改变。

## 安装与后端

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGTREE_BACKEND` | `nvidia`（默认）、`amd` | 在构建/安装时选择 FlagTree 后端。 |
| `FLAGTREE_TLE` | `1` | 以 Triton Language Extensions 构建 FlagTree，FlagMega 生成的 kernel 会用到它。 |
| `FLAGTREE_FLAGMEGA` | `0` | 禁用 FlagTree 的 `flagmega` 控制台入口及其额外的安装依赖。 |
| `PYTHONPATH` | `src` | 仅供开发：不安装、直接从 checkout 运行。不要在 CI 或报告里使用。 |

NVIDIA 构建示例（`env -u` 用于把残留的 AMD 设置排除在构建之外）：

```sh
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

AMD 构建示例：

```sh
FLAGTREE_BACKEND=amd FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

## 设备可见性

| 变量 | 平台 | 作用 |
| --- | --- | --- |
| `CUDA_VISIBLE_DEVICES` | NVIDIA | 限制可见的 CUDA 设备。`0` 表示第一块可见 GPU。 |
| `HIP_VISIBLE_DEVICES` | AMD | 限制可见的 ROCm 设备。 |

请在脚本中显式设置这些变量。一个"哪块 GPU 空闲就跑哪块"的测试或基准
是不可复现的。

## CUDA Graph 重放

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_CUDA_GRAPH` | `1` | 对符合条件的 NVIDIA Triton decode artifact 使用直接 kernel 提交。 |

否则，当准备好的启动使用普通的单设备执行和符合条件的 scratch 存储时，
运行时可以捕获整个 decode 步骤。第一次带 buffer 绑定的 `run_into()`
会直接提交 kernel。复用该绑定即可进行 CUDA Graph
捕获与重放。`run()` 用新分配的输出直接提交 kernel。

## SM120 NVFP4 prefill

| 变量 | 取值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DISABLE_ASYNC_COLD_STAGE` | `1` | 对分组 prefill 使用直接映射的 host 读取。在运行时准备之前设置，以便与 copy-stream staging 做对比。 |
| `FLAGMEGA_PREFILL_LOOKAHEAD_THRESHOLD` | 正整数 | 在该 prefill 长度开始密集 expert 的提前拷贝。默认为 8,192 token。 |
| `FLAGMEGA_PREFILL_ADMIT_MAX_TOKENS` | 整数 | 默认为 512。允许低于该长度的稀疏 prefill 准入。 |
| `FLAGMEGA_PREFILL_FINAL_CLOCK_ADMIT` | `0` 或 `1` | 在 SM120 上默认为 `1`。当 prefill CPU offload 被禁用时，把较长 prompt 最后一个 staged chunk 中频繁被路由到的 expert 准入 CLOCK。 |
| `FLAGMEGA_DISABLE_PREFILL_EXPERT_ADMIT` | `1` | 禁止把 staged prompt expert 拷入动态常驻 cache。 |
| `FLAGMEGA_PREFILL_CPU_COLD_SHARE` | 0 到 1 | 在受支持的稀疏 prefill 路径上，把这一比例的活跃冷 expert offload 到 CPU。优先处理路由数最少的 expert，并把每个 expert 的 CPU 工作量上限设为 32 条路由。默认从 256 token 起为 0.55，低于 256 token 为 0。 |
| `FLAGMEGA_SMALL_T_CPU_COLD` | `0` 或 `1` | 默认为 `0`（GPU 冷 expert 传输）。设为 `1` 可在最多 128 个动态 slot 的兼容紧凑 SM120 NVFP4 执行中使用原生 CPU 协助。 |
| `FLAGMEGA_SMALL_T_CPU_PROMOTE_PER_LAYER` | `0`–`64` | 默认为 `2`。限制每层以及紧凑校验启动中准入 CLOCK 的冷 expert 数量。gather 流会把路由最多的候选拷入符合条件的常驻 slot。设为 `0` 可禁用 decode 准入，并在紧凑校验前完成任何待处理的 prefill workspace 恢复。 |
| `FLAGMEGA_PREFILL_COPY_AHEAD` | `1` | 根据下一层上一次 prefill 的路由计数和可用的 staging slot，预取下一层最多 16 个冷 expert。在运行时准备之前设置。 |
| `FLAGMEGA_PLE_RAM` | `1` | 在打开时填充映射的 Q8_0 embedding 与查找表。操作系统允许时会锁定页面，否则预热 page cache。 |
| `FLAGMEGA_DFLASH2_ADAPTIVE_WINDOW` | `1` | 在具有统一 `small_t` 的 artifact 上，从一到八行中选择 DFlash2 校验宽度。设为 `0` 则每轮校验八行。 |
| `FLAGMEGA_DFLASH2_PDL` | `1` | 为 SM120 drafter 投影启用 programmatic dependent launch。设为 `0` 可禁用。 |
| `FLAGMEGA_DFLASH2_DEFER_COMMIT` | `1` | 在下一个 draft 被排入 CUDA 队列之后再提交目标状态 commit。设为 `0` 则在 draft 之前提交，以便做计时对比。 |

启动时，`flagmega serve` 会检查任何已声明的 NVFP4 host kernel。如果
源码无法构建或加载，它会报告一次原生失败并改用
GPU 冷 expert 传输。

## SpacemiT K3 C++/FTT 运行时

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_K3_THREADS` | `16`（全部核心） | SpacemiT K3 异构 X100/A100 运行时的总 worker 线程数。 |
| `FLAGMEGA_K3_GDN_FP16_STATE` | `1` | 在 SpacemiT K3 上以 FP16 存储 GDN recurrent state（`zvfh`），把 recurrent state 的 DRAM 流量减半（已对 Qwen4-35B-A3B Q4_K_M 做 PPL 校验）。设为 `0` 则强制使用严格的 FP32 GDN state。 |
| `FLAGMEGA_K3_MMAP_RDATA` | `0` | 默认情况下，K3 把 `assets/rdata.bin` 流式读入 2 MiB 对齐的匿名 THP 页，并按 chunk 逐出文件 page cache。设为 `1` 则退回为 `MAP_PRIVATE` 文件 `mmap`。 |

## CPU 测试的可复现性

CPU 套件在隐藏 GPU、使用单线程数学库的情况下运行：

```sh
CUDA_VISIBLE_DEVICES= OMP_NUM_THREADS=1 MKL_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 \
  python -m pytest -n 32 --dist worksteal -m 'not gpu and not multi_gpu'
```

| 变量 | 原因 |
| --- | --- |
| `CUDA_VISIBLE_DEVICES=`（空） | 隐藏 GPU，使 CPU 测试不会意外用到 GPU。 |
| `OMP_NUM_THREADS=1` | 避免与 `-n 32` 一起造成超额订阅。 |
| `MKL_NUM_THREADS=1` | 同上，针对基于 MKL 的 NumPy。 |
| `OPENBLAS_NUM_THREADS=1` | 同上，针对基于 OpenBLAS 的 NumPy。 |

## Agent skill

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `CODEX_HOME` | `~/.codex` | Codex 查找 skill 的位置；开发者 skill 放在 `$CODEX_HOME/skills` 下。 |
| `FLAGMEGA_CODEX_SANDBOX` | `danger-full-access` | 传给 `codex exec -s` 的沙箱模式，用于 `flagmega opt dispatch --kind codex`。空值使用默认值。 |

## Serving 与 Hub 下载

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_MODELS_DIR` | `~/.cache/flagmega/models` | `flagmega serve` 的本地模型存放目录。 |
| `FLAGMEGA_SERVE_HOST` | `127.0.0.1` | `flagmega serve` 的默认绑定 host（或 `host:port`）（也会回退到 `OLLAMA_HOST`）。 |
| `FLAGMEGA_SERVE_PORT` | `11434` | `flagmega serve` 的默认绑定端口。 |
| `FLAGMEGA_HUB` | `huggingface` | 简短 `owner/repo` 引用使用的默认模型 hub（`huggingface` 或 `modelscope`）。 |
| `FLAGMEGA_DEVICE_NGRAM_TABLE` | 在 64+ GiB HIP 上自动开启 | 设为 `1` 强制使用 GPU 常驻的 FP8 n-gram 表，设为 `0` 则把它们留在 host 内存中。 |
| `FLAGMEGA_HIPCC` | `$ROCM_PATH/bin/hipcc` | 为 AMD C++ HIP 后端覆盖 `hipcc` 的路径（`ROCM_PATH`/`HIP_PATH` 同样生效）。 |
| `HF_ENDPOINT` | `https://huggingface.co` | 自定义 Hugging Face 端点或镜像 URL。 |
| `HF_TOKEN` | — | 可选的 Hugging Face 认证 token。 |
| `MODELSCOPE_ENDPOINT` | `https://modelscope.cn` | 自定义 ModelScope 端点 URL。 |
| `MODELSCOPE_API_TOKEN` | — | 可选的 ModelScope 认证 token。 |

## 文档构建

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `FLAGMEGA_DOCS_GITHUB_REF` | `main` | 生成的门户与 Atlas 中源码链接使用的 GitHub 修订版。 |
| `FLAGMEGA_FLAGRELEASE_INDEX` | 存在时为 `ci/flagrelease-index.json` | 指向 FlagRelease CI 索引的路径，该索引会为模型目录增加下载项。 |

## 内部开关

`FLAGMEGA_*` 变量大致分为几组：

- solver 控制（`FLAGMEGA_LAYOUT_SOLVE_*`、`FLAGMEGA_AD_SOLVE_*`），用于分配与
  分布搜索；
- codegen/ABI 控制（`FLAGMEGA_CPP_*`、`FLAGMEGA_IR_VERSION`、`FLAGMEGA_CPP_ABI_VERSION`）；
- 打包 scratch（`FLAGMEGA_RDATA_EXTENT_TMPDIR`），当允许 range-copy 组装时，用于存放临时只读 extent 的目录；
- program 与 grid 控制（`FLAGMEGA_KERNEL_PROGRAMS`、`FLAGMEGA_GRID_MESH`、
  `FLAGMEGA_PROGRAM_EXECUTION`）；
- 目标专用调优（`FLAGMEGA_QKV_*`、`FLAGMEGA_FUNCTION_OFFSET_TABLES`）。

Qwen4 ModelOpt 导入器为打包的 INT8 投影读取 `FLAGMEGA_QWEN4_INT8_SCALE_DTYPE`。
scale 默认为 `float32`，也可以使用 `float16`。在
`FLAGMEGA_QWEN4_PACK_DENSE_INT8=1` 的前提下，再设置 `FLAGMEGA_QWEN4_FUSE_INT8_PROJECTIONS=1`
会把同输入的 attention 与 shared-expert 矩阵合并成更大的 INT8 GEMV。

对于带 `FLAGMEGA_QWEN4_INT8_FP32_STREAMS=1` 的 Qwen4 ModelOpt `x=1/b` decode，
下面这些可选设置用于选择 SM120 Triton 调度。

| 变量（设为 `1`） | 作用 |
| --- | --- |
| `FLAGMEGA_QWEN4_HYBRID_Q6K_Q8` | 以 Q6_K 打包密集 attention 与 shared-expert 投影，以 block-32 FP16 缩放的 INT8（`hc8`）打包 hyper-connection，并把语言模型 head、token embedding 与 PLE host 表以 block-32 `Q8_0` 打包，同时保留原生 ModelOpt NVFP4 routed expert。 |
| `FLAGMEGA_HOST_Q8_CACHE_DIR` | 目录路径（非布尔值），用于跨构建缓存并复用内容已校验的 `Q8_0` host 查找表与 embedding 快照。 |
| `FLAGMEGA_QWEN4_PACK_DENSE_Q6_K` | 在打包 INT8 FP32 streams profile 内，以 Q6_K 打包 GDN 与 QSA 的输入和输出投影。 |
| `FLAGMEGA_QWEN4_INT8_REUSE_ROWS` | 选择在每个 warp 内跨四行复用 FP32 激活的 INT8 GEMV tile。 |
| `FLAGMEGA_QWEN4_PREACTIVATE_NVFP4` | 在 gate/up kernel 中应用 routed SwiGLU，并在 down kernel 中读取已激活的 FP32 行。 |
| `FLAGMEGA_QWEN4_OVERLAP_GATHER` | 在第二个 CUDA 流上把映射的 expert 拷贝与 shared expert 及常驻 routed 投影重叠执行。 |
| `FLAGMEGA_QWEN4_DYNAMIC_EXPERT_SLOTS` | 设置重叠 decode 期间每层可驱逐 NVFP4 slot 的最大数量。DFlash2 校验支持每层最多 128 个 slot。值为 `0` 会钉住整个常驻 bank，并让 routing kernel 规划向 staging 池的拷贝。 |
| `FLAGMEGA_QWEN4_WEIGHT_BUDGET_MIB` | 在导入时设置 Qwen4 NVFP4 权重预算。当打包的 expert bank 保持固定大小时，artifact 会从排序 profile 中记录额外的常驻 expert ID。运行时在这些 expert 能与其预留余量一起放下时提升它们，包括 prefill workspace 从常驻 bank 借用的情况。 |
| `FLAGMEGA_QWEN4_SCREEN_INT8_HEAD` | 把有符号 INT8 码存成连续的 4/2/2 bit 平面，并保留原始的 FP16 block scale。第一遍发布中点 logits 与边界。细化阶段用全部八个 bit 重新计算每一个可能的 greedy 胜者。 |
| `FLAGMEGA_QWEN4_SM120_DECODE_TUNING` | 在启用 INT8 head screening 时，先用高四位开始，用精确的 seed logits 设定截断值，并为逐步变小的候选列表加载中间与低位平面。启用 SM120 的 routed 与 HC 调度，并把 routed 累加融合进残差注入。示例把这个设置暴露为 `--sm120-decode-tuning`。 |
| `FLAGMEGA_QWEN4_QSA_BF16_NORMS` | 在融合 kernel 内把 QSA RMS 归一化的输入和中间 RoPE 输出舍入为 BF16。 |
| `FLAGMEGA_QWEN4_BF16_RESIDUALS` | 在 HC 残差更新原本的边界上把它们舍入为 BF16，同时用 FP32 做流存储。 |
| `FLAGMEGA_QWEN4_PREFILL_BF16_STREAMS` | 让 Qwen4 SM120 打包 INT8 profile 在 prefill bucket 中采用 BF16 残差存储。HC 注入与 RMSNorm 以 FP32 计算，并在 prefill 残差更新上额外加一道 BF16 舍入边界。 |

C++ 渲染器在渲染时通过 `CppCodegenConfig` 读取它的 `FLAGMEGA_CPP_*` 调优开关。
包会把该配置记录在 `codegen.cpp_codegen_config` 中，
运行时用它来校验串行 program。BI-V150 目标在每次 compile 或 stage 调用时
通过 `IluvatarTargetConfig` 读取 `FLAGMEGA_QKV_*`。
显式提供的配置优先于环境变量。

其他开关在相应功能实现的地方被读取。不要因为某个搜索
结果建议就设置开关；有文档化的 CLI 选项时优先用它。如果复现某个已发布结果
确实需要某个开关，发布该结果的页面会点明它。

## 下一步

- [安装](../start/installation.md) —— 完整的安装矩阵。
- [故障排查](../troubleshooting.md) —— 当问题不在环境变量时。
- [CLI 参考](cli.md) —— 改变行为的受支持方式。