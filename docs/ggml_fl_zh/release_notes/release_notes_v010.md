# ggml-fl v0.1.0 发布说明

- **新增**
  - ggml-fl 作为面向未修改 `llama.cpp` 的树外 ggml 后端：固定发布标签 `v1.2.0`（`b13368`），通过 `GGML_BACKEND_PATH` 在运行时加载。
  - 插件边界：`libggml-fl.so` 不链接任何厂商 SDK；各厂商运行时、驱动与 AOT 算子包以 `libflagos-provider-<vendor>.{so,dylib}` 插件形式发布，位于带版本号的 C11 `dlopen` ABI 之后。
  - [SpacemiT K3](../overview/supported-hardware.md) 厂商插件（`FlagOS:SpacemiT:0`）：通过 `spine-runtime` 0.7.2（`libspert`）在 A100 AI 核上执行 RVV 1.0 + IME2 内核，覆盖 40 个算子，插件 ABI v4。
  - [Iluvatar BI-V150](../overview/supported-hardware.md) 厂商插件（`FlagOS:Iluvatar:0`）：经 CoreX Driver API（仅 `libcuda.so`）覆盖 31 个算子，算子来自 FlagGems（`_iluvatar`）并由 FlagTree 离线编译（`triton.compile` + 自动调优；多配置 top-3 算子包共 2,812 个内核），结合 CoreX Graph 捕获执行。
  - 两个厂商插件均内置主机测试设备 —— 多 tile K3 模拟器与插件下层 `PROT_NONE` mock CoreX 驱动 —— 无需加速卡即可运行核心、加载器与算子调度测试。
  - 验收脚本：`spacemit_check.py`、`spacemit_ttft.py`、`iluvatar_check.py`。
- **已知限制**
  - 面向 BI-V150 的 Iluvatar CoreX 插件仍在开发中：本轮仅用主机模拟驱动验证 CoreX 集成，BI-V150 数据来自此前真机测试。
  - 35B 量化每种仅测 2 次短请求，未测并发吞吐。
