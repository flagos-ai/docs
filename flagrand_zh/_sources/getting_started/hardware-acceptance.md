# 硬件验收

硬件验收是新芯片或新 SDK 的正式入口，覆盖克隆、安装、设备检查、正确性与性能矩阵，以及判定
一次交付是否通过的结果校验。各后端流程相同，只是后端名与厂商环境不同。

## 开始之前

- 节点已部署对应的厂商驱动和运行时。
- node agent 提供的设备可见性掩码会传递到所有测试子进程。日志中的逻辑 GPU0 对应分配掩码中
  的首卡，不能直接改写成物理卡 0。
- 联网克隆默认使用 `main`。`FLAGRAND_REF` 可指定远端已存在的分支或标签，并用
  `git rev-parse HEAD` 记录实际测试的版本。
- 每轮使用独立的结果目录，并连同源码版本与原始失败记录一起保留。

## 克隆、安装与设备检查

```{code-block} shell
git clone --branch "${FLAGRAND_REF:-main}" --single-branch \
  git@github.com:flagos-ai/FlagRAND.git FlagRAND
cd FlagRAND
git rev-parse HEAD
```

用对应的厂商 extra 或 `setup.sh` 安装，然后加载环境并检查设备。后端名同时决定脚本与结果
目录：

| 后端 | 环境准备 | 设备检查 | 结果目录 |
| --- | --- | --- | --- |
| `nvidia` | `./setup.sh nvidia` | `bash tools/gpu_check_nvidia.sh` | `nvidia_results/ci_<RUN_ID>/summary.json` |
| `iluvatar` | `./setup.sh iluvatar` | `bash tools/gpu_check_iluvatar.sh` | `corex_results/ci_<RUN_ID>/summary.json` |
| `thead` | `./setup.sh thead` | `bash tools/gpu_check_thead.sh` | `ppu_results/ci_<RUN_ID>/summary.json` |
| `ascend-cann900` | `./setup.sh ascend-cann900` | `bash tools/gpu_check_ascend.sh` | `ascend_910c_results/ci_<RUN_ID>/summary.json` |
| `metax` | `docker/metax/build.sh`，再 `docker/metax/run.sh` | `bash tools/gpu_check_metax.sh` | `muxi_results/ci_<RUN_ID>/summary.json` |
| `hygon` | `./setup.sh hygon` | `bash tools/gpu_check_hygon.sh` | `hygon_results/ci_<RUN_ID>/summary.json` |

每轮在执行任何命令之前都要 `source scripts/ci/backend_env.sh <backend>`。安装细节见
[安装 FlagRAND](install.md)。

## 执行验收矩阵

`FLAGRAND_PERF_PROFILE=acceptance` 选择完整 profile：环境记录、注册表检查、统一 runner
自测、正确性矩阵、性能矩阵和结果聚合。

```{code-block} shell
export FLAGRAND_RUN_ID="h20_$(date +%Y%m%d_%H%M%S)"
FLAGRAND_PERF_PROFILE=acceptance \
  bash scripts/ci/run_backend_ci.sh nvidia
export SUMMARY="$PWD/nvidia_results/ci_${FLAGRAND_RUN_ID}/summary.json"
```

把 `nvidia` 换成目标后端即可。海光通过 `scripts/delivery/run_hygon.sh` 暴露同一个 runner；
沐曦因为 MACA 镜像自带解释器，需要以 `PYTHON_BIN=python3` 运行。

验收根目录保存统一 `summary.json`。每个 API 在 `performance_raw/` 下保留原始 benchmark
目录，包括 `manifest.json`、`records.jsonl`、`records.csv`、`summary.json` 和
`summary.md`。每个矩阵旁的 `summary.md` 仅供人工阅读；验收判定使用机器可读文件。

```{note}
Ascend 910C 的正式结果采用逐 API 独立进程模式，使进程生命周期、运行时状态和设备执行顺序
不会在 API 之间相互影响。不要用同进程的七 API 矩阵替代正式结果。
```

## 校验 `summary.json`

```{code-block} shell
PYTHON_BIN="${PYTHON_BIN:-$PWD/.venv/bin/python}"
"$PYTHON_BIN" tools/check_acceptance.py "$SUMMARY" \
  --output "$(dirname "$SUMMARY")/acceptance_check.json"
```

校验脚本核对根字段 `timestamp`、`total_duration`、`env`、`result`，按固定顺序排列的交付项
名称——五个基础交付项 `PHILOX4_32_10`、`RAW_BITS`、`UNIFORM`、`NORMAL`、`LOGNORMAL`，
以及 `FLAGRAND_STAGES=all` 跑全量 32 API 时追加的 `XORWOW`、`MRG32K3A`、`MTGP32`、
`POISSON`——以及正确性计数。随后它按当前源码中各后端的固定 shape 配置，从每个 API 的原生与
FlagRAND `records.jsonl` 重新计算 `total_ms_median` 比值，并与 `summary.json` 中的逐 shape
值和均值比对。

通过的轮次最后一行是：

```text
SUMMARY_JSON_CHECK=PASS
```

缺失或不支持的 API、非零正确性失败数、原始记录与汇总不一致，或某个 API 均值不足目标，都会
输出具体原因与 `SUMMARY_JSON_CHECK=FAIL`。请保留原始 summary，不要为了通过校验去调整统计
口径。

满足以下条件才算通过：入口正常结束并生成 `summary.json`，交付项名称与 schema 正确，每个
交付项的正确性失败数为 0，且每个 API 对配置中的全部 shape 计算
`native total_ms_median / FlagRAND total_ms_median` 的算术平均不低于 `0.95x`。不计算跨 API
平均、不设上限、不删除慢点。缺失 API、缺失 shape 或原生库无法运行都必须如实记录，不能记作
七 API 验收通过。

## 已验证平台

下表汇总各平台文档给出的事实；完整矩阵、逐 shape 记录与诊断说明留在最后一列链接的仓库文件中。

| 平台 | 后端 | SDK / 运行时 | 覆盖的生成器 | 对照 baseline | 结论 |
| --- | --- | --- | --- | --- | --- |
| NVIDIA H20 | `nvidia` | 节点 CUDA，Hopper/GH100，compute capability `9.0` | 七个 Philox API | 原生 cuRAND | 标准 CUDA 后端，也是首个正式验证的硬件；七 API 矩阵共 300 个 API/shape 点（每个 API 44 个 raw/uniform shape、42 个正态/对数正态 shape），按单 API 聚合 |
| 天数 BI-V150 | `iluvatar` | CoreX 4.4.0、torch `2.7.1+corex.4.4.0`、Triton `3.1.0+corex.4.4.0` | 实现七个 Philox API，可对照原生库的为四个 | CoreX host RNG，`libcurand.so` 版本 `10102` | 部分完成：去重正确性 106 passed、0 failed；`uniform_f64` 无原生对照，因为三个原生 double 接口均返回 `DOUBLE_PRECISION_REQUIRED`（106）；`normal_f64`/`lognormal_f64` 不在已实现矩阵内 |
| PPU-ZW810E | `thead` | PPU SDK 2.0.0、FlagTree `0.6.0+ppu3.6`、torch `2.9.0+ppu2.0.0.oe`、Triton `3.5.0+ppu2.0.0.oe` | 七个 Philox API，以及四生成器与 Poisson 路径 | `ppu_acrand`（`libacrand.so`） | 已实现；ACRAND 的八个 MTGP32 API 返回 `Unimplemented API`，该族因此没有原生加速比；8 个跳过的 FP64 精确构造用例属于平台能力差异，不计为失败 |
| 华为 Ascend 910C | `ascend-cann900` | CANN 9.0.0、Python 3.11、torch `2.10.0+cpu`、`torch-npu 2.10.0`、Triton `3.5.0`、`triton_ascend 3.2.1` | 七个 Philox API | CANN 随机算子（ACLNN） | 已实现；三个 FP64 API 是为对齐 CANN baseline 而采用的兼容路径，并非独立实现，正式结果按单 API 进程执行 |
| 沐曦 MetaX C550 | `metax` | MACA AI 3.7.0.107、torch `2.8.0+metax3.7.0.7`；Philox 轮次为 Triton `3.1.0`，四生成器轮次为 FlagTree `0.7.0.post2+metax3.6` 与 Triton `3.6.0` | pre-main 分支的七个 Philox API；更新的交付覆盖四生成器与 Poisson | mcRAND，`libmcrand.so` 版本 `100000` | pre-main 分支的 216 条矩阵已通过（7/7 API 达标）；新 main 集成版必须在 C550 重新测量后才能引用其比值；更新轮次覆盖 32 个 API、1,888 个配对点，32/32 的 shape 几何平均达到 0.95 以上 |
| 海光 BW1000 | `hygon` | DTK 26.10、HIP `7.2.26365`、torch `2.13.0+dtk2610.2610261432.gefb4e1`、Python `3.12.13`、Triton `3.6.0` / FlagTree `0.7.1a1+hcu3.6`，target `hip / gfx936 / warp_size=64`；DTK 26.04（HIP `6.3.26113`、torch `2.10.0`）仍受支持 | 七个 Philox API | hipRAND，`libhiprand.so` 在 DTK 26.10 上版本 `400200`，DTK 26.04 上为 `300200` | 300 个 API/shape 组合、600 条实现/baseline 记录全部通过，无失败；baseline 优化后七个 API 均值均达到 `0.95x` 以上 |

各芯片完整文档：

- [硬件验收流程](https://github.com/flagos-ai/FlagRAND/blob/main/docs/getting-started/hardware-acceptance.md)
- [NVIDIA H20](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/nvidia-h20.md)
- [天数 BI-V150](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/bi-v150.md)
- [PPU-ZW810E](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ppu.md)
- [Ascend 910C](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ascend-910c.md)
- [MetaX C550 运行指南](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/muxi.md)
  与 [C550 验收记录](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-acceptance-20261021.md)
- [海光 BW1000](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/hygon.md)

```{warning}
通过交付意味着测试与 benchmark 正确完成，并不意味着每个 shape 都快于原生库。请保留逐 shape
记录，并连同源码版本、SDK 版本与 shape 配置一起报告结果。
```
