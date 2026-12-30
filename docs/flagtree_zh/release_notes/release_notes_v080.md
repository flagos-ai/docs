# FlagTree 0.8.0 发布说明

- **新增特性**
  - 后端：
    - 新增 [intellifusion](https://github.com/flagos-ai/FlagTree/tree/triton_v3.8.x/third_party/intellifusion/) 后端集成（云天励飞，基于 Triton 3.8）。
    - 新增 [evas](https://github.com/flagos-ai/FlagTree/tree/main/third_party/evas/) 后端集成（奕行智能，基于 Triton 3.6）。
    - 以下后端升级支持新硬件：[ppu](/getting_started/multi-backend-prebuilt-docker-image-install/install-ppu.md) 支持平头哥 890、[hcu](/getting_started/multi-backend-prebuilt-docker-image-install/install-hcu.md) 支持海光 BW1100。
  - Triton 3.7 接口兼容：
    - 分析了需要兼容的 Python API 列表，新增 plugin-fl 下一版本所需的 Triton 3.7 接口，同时保留 Triton 3.6 的接口。
    - 两套接口在同一次发布中并存，FlagGems 的算子实现无需修改。
  - FlagMega v0.1，端到端模型到 megakernel 编译器（参见 [FlagMega](../../flagmega_zh/index.html)）：
    - 支持将完整模型编译为单个融合的 decode kernel，覆盖主流的 Qwen3.8 与 GLM-5.3 Flash 模型。
    - 面向 batch-one（`bs=1`）decode 场景，可集成到 vLLM。支持的后端为 NVIDIA、AMD 和天数（CoreX 5.0）。
    - 支持单机多卡；在 4 卡 H800 节点上运行 GLM-5.3 Flash decode，decode 路径相比 vLLM 提升 5% 以上。该数字为 FlagOS 在 4 卡 H800 节点上的内部实测值，未在上游组件仓库中发布。
  - 国产后端的 TLE-Raw：
    - TLE-Raw 原语已支持五个国产后端：燧原 GCU400、天数 BI150、华为昇腾 910B、海光 BW1000、昆仑芯 P800，此外也支持平头哥。参见 [使用 TLE-Raw](/user_guide/use-tle-raw.md)。
  - TLE 分布式原语：
    - 分布式原语集已支持至少四个国产后端，每个后端支持至少三个通算融合算子，性能与等价的 torch 实现对比测量。参见 [使用 TLE-Lite](/user_guide/use-tle-lite.md)。
    - 分布式原语 kernel 支持 autotune，graph 模式与 eager 模式均可触发搜索。
  - FLIR 升级：
    - 昇腾平台：引入 Tensor View 方言及其编译优化链路、L1 Reuse 与片上内存管理、增强的指令向量化。参见 [FLIR](/FlagTree_overview/compilation_architecture/flir.md)。
    - GPGPU 平台：面向国产 GPGPU 平台的 Layout 推导与优化、Layout 评估代价模型，以及 Tile Op 到 Warp Op 到 TTGIR 全链路的 Warp 方言。
  - 编译器优化与 FlagTune：
    - FlagTune 用该平台上该 kernel 的模型对已适配 kernel 的合法配置排序，只测量保留的候选：在已适配 kernel 上用 `triton.flagtune.flagtune` 替代 `triton.autotune`，通过 `FLAGTUNE_ENABLE=1` 启用；调优成本与选中 kernel 的延迟作为两项独立测量分别报告。参见[编译器优化与 FlagTune](/FlagTree_overview/compilation_architecture/compiler-optimizations.md)。
    - NVIDIA 上增强的冗余 Layout 转换去除，由 `FLAGTREE_RLC_ENHANCE` 控制（默认开启）；另有 warp 特化任务的显式 barrier 控制、所选国产加速器上的指令重排与融合、低精度格式与累加器复用，以及冗余 barrier 与等待的去除。
    - 这些优化累计覆盖二十个算子/设备组合，涉及 NVIDIA、平头哥 PPU、海光、沐曦与摩尔线程，每个组合只计一次。

