# 支持的硬件

FlagRAND 通过后端适配层接入加速卡。下表中的平台在仓库里都有实测文档；平台被列出，只说明存在
对应材料，并不表示其中每个 API 都能与原生库对照。

| 平台 | 后端 | SDK / 运行时 | 覆盖范围 | 对照 baseline | 状态 |
| --- | --- | --- | --- | --- | --- |
| NVIDIA H20 | `nvidia` | 节点 CUDA，Hopper/GH100，compute capability `9.0` | 七个 Philox API | 原生 cuRAND（`libcurand.so`） | 标准 CUDA 后端，也是首个正式验证的硬件；七接口矩阵共 300 个 API/shape 点 |
| 天数 BI-V150 | `iluvatar` | CoreX 4.4.0、torch `2.7.1+corex.4.4.0`、Triton `3.1.0+corex.4.4.0` | 实现七个 Philox API，其中四个可与原生库对照 | CoreX host RNG，`libcurand.so` 版本 `10102` | 部分完成：FP64 均匀分布无原生对照，FP64 正态与对数正态不在已实现矩阵内 |
| PPU-ZW810E | `thead` | PPU SDK 2.0.0、FlagTree `0.6.0+ppu3.6`、torch `2.9.0+ppu2.0.0.oe`、Triton `3.5.0+ppu2.0.0.oe` | 七个 Philox API，以及四生成器与 Poisson 路径 | `ppu_acrand`（`libacrand.so`） | 已实现；ACRAND 的 MTGP32 API 未实现，该族没有原生加速比 |
| 华为 Ascend 910C | `ascend-cann900` | CANN 9.0.0、Python 3.11、torch `2.10.0+cpu`、`torch-npu 2.10.0`、Triton `3.5.0`、`triton_ascend 3.2.1` | 七个 Philox API | CANN 随机算子（ACLNN） | 已实现；三个 FP64 API 是与 baseline 对齐的兼容路径 |
| 沐曦 MetaX C550 | `metax` | MACA AI 3.7.0.107、torch `2.8.0+metax3.7.0.7`；Philox 轮次为 Triton `3.1.0`，四生成器轮次为 FlagTree `0.7.0.post2+metax3.6` 与 Triton `3.6.0` | 七个 Philox API，以及四生成器与 Poisson | mcRAND，`libmcrand.so` 版本 `100000` | pre-main 分支的 216 条矩阵已通过；新 main 集成版需在 C550 重测 |
| 海光 BW1000 | `hygon` | DTK 26.10、HIP `7.2.26365`、torch `2.13.0+dtk2610.2610261432.gefb4e1`、Python `3.12.13`、Triton `3.6.0` / FlagTree `0.7.1a1+hcu3.6`，target `hip / gfx936 / warp_size=64`；DTK 26.04（HIP `6.3.26113`、torch `2.10.0`）仍受支持 | 七个 Philox API | hipRAND，`libhiprand.so` 在 DTK 26.10 上版本 `400200`，DTK 26.04 上为 `300200` | 300 个 API/shape 组合、600 条记录通过；优化后七个 API 均值均达标 |
| 天数 BI-V100 | `iluvatar` | IX-ML 3.2.3、CoreX 3.2.3 与独立的 Triton 3.1.0 | 仅适配实验 | 未建立 | 未验证：没有原生 baseline，多个 kernel 编译失败，不声明任何加速比 |

## 已记录的测量

每个 API 的比值是 `native total_ms_median / FlagRAND total_ms_median`，越大越快。表中数据
照抄自各自所属的仓库轮次，轮次之间不可比较，因为 shape 集合与源码版本不同。

| 平台与轮次 | API 均值 |
| --- | --- |
| 海光 BW1000，baseline 优化轮次 | raw32 `1.072x`、uniform_f32 `1.517x`、uniform_f64 `1.290x`、normal_f32 `1.138x`、normal_f64 `1.008x`、lognormal_f32 `0.984x`、lognormal_f64 `1.001x` |
| 天数 BI-V150，CoreX 4.4.0 轮次 | raw32 `2.191x`、uniform_f32 `1.563x`、normal_f32 `1.370x`、lognormal_f32 `1.431x`（覆盖全部配置 shape）；无 FP64 对照 |
| 沐曦 MetaX C550，Philox 轮次 | raw32 `1.916x`、uniform_f32 `1.880x`、uniform_f64 `1.785x`、normal_f32 `1.532x`、normal_f64 `1.524x`、lognormal_f32 `1.549x`、lognormal_f64 `1.574x`；7/7 API 达标 |
| 沐曦 MetaX C550，四生成器交付 | 32 个 API、1,888 个配对点，32/32 的 shape 几何平均达到 `0.95`；Poisson 几何平均 `1.588938`，MTGP32 `1.614291` |

API 均值是该 API 全部配置 shape 的平均。个别 shape 仍可能低于 `1.0x`：海光轮次中 raw32 在
`N=1,048,575` 为 `0.471x`，normal_f32 在 `N=16,777,216` 为 `0.857x`，且 normal_f32 有
36/42 个 shape 低于 1.0x，尽管其 API 均值为 `1.138x`。仓库保留这些记录，不做筛选。

## 每条汇总了什么

表中每一行都只把平台自身文档压缩为芯片、SDK 或 CANN 版本、覆盖的生成器、对照 baseline 与
结论。完整的验收矩阵、逐 shape 计时、编译器与启动策略说明以及失败记录留在仓库中：

- [NVIDIA H20](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/nvidia-h20.md)：
  环境、cuRAND 正确性契约、预检、smoke 与 300 点矩阵。
- [天数 BI-V150](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/bi-v150.md)
  与
  [BI-V150 实现说明](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/Iluvatar_BI_V150_FlagRAND_%E6%80%A7%E8%83%BD%E6%AD%A3%E7%A1%AE%E6%80%A7%E4%B8%8E%E5%AE%9E%E7%8E%B0%E8%AF%B4%E6%98%8E.md)：
  CoreX 参考实现行为、逐 API 表与 FP64 缺口。
- [天数 BI-V100](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/Iluvatar_BI_V100_%E9%80%82%E9%85%8D%E5%AE%9E%E9%AA%8C%E4%B8%8E%E5%A4%B1%E8%B4%A5%E8%AF%B4%E6%98%8E.md)：
  五次适配尝试，以及为何无法建立 baseline。
- [PPU-ZW810E](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ppu.md)：
  PPU SDK 环境、`ppu-llc` namespace 归一化、预检与 ACRAND 对照。
- [Ascend 910C](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/ascend-910c.md)：
  逐 API 实现表、block 大小、Host 快路径与常见故障。
- [MetaX C550](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/muxi.md)、
  [C550 环境](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-environment.md)
  与 [C550 验收记录](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/c550-acceptance-20261021.md)：
  容器配方、mcRAND baseline、32 API 交付及其 metrics 文件。
- [海光 BW1000](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/non-nvidia/hygon.md)：
  离线交付、完整矩阵，以及带前后数值的启动配置优化。
