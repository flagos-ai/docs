# ListenAI Nebula

FlagMega 的 `listenai-nebula` target 集成了 FlagTree Nebula 仓库提供的 ListenAI 后端。
该适配器将厂商代码隔离在 ListenAI 专属目录中，并复用 FlagTree 的 Triton 编译器与运行时接口。

## 源码位置

| 职责 | FlagMega 路径 |
| --- | --- |
| Target、能力模型与机器策略 | `src/flagmega/compiler/targets/listenai/nebula/` |
| 声明式硬件档案与 TIR 目录 | `src/flagmega/compiler/targets/listenai/nebula.toml`、`src/flagmega/compiler/ops/sampling/codegen/platforms/listenai/nebula.toml` |
| 运行时设备契约（HAL） | `src/flagmega/runtime/hal/listenai/` |
| 类型化源指针根与内存池视图 | `src/flagmega/abi/platforms/listenai/` |
| ListenAI Triton 模板 | `src/flagmega/compiler/ops/{attention,embedding,matmul,sampling}/codegen/triton/templates/*/platforms/listenai/nebula/` |
| Target 测试 | `src/flagmega/compiler/core/targets/tests/test_listenai_target.py` |
| 运行时测试 | `src/flagmega/runtime/hal/listenai/tests/test_listenai_hal.py` |
| 算子仿真冒烟测试 | `tests/integration/listenai/simulator_smoke.py`、`tests/integration/listenai/test_simulator_smoke.py` |

## 架构要点

- **声明式目录**：`listenai-nebula` 基于便携式 Triton 目录，通过 `nebula.toml` 按硬件能力过滤并声明式覆盖渲染参数（`scalar_access_mode`、`output_dtype_source`），同时通过算子归位平台 TOML 注册单核 `greedy_sample` 实现。
- **平台所有调用约定**：`abi/platforms/listenai/__init__.py` 声明 `POOL_FUNCTION_ARGUMENTS = False`，运行时与代码生成按平台自动解析，不写入模型元数据。
- **类型化指针根（Typed Source Roots）**：详见 [ListenAI 类型化内存池设计](listenai-typed-pool-design.md)。
- **仿真器验证边界与构建说明**：完整验证记录请通过右上角语言切换查看英文版。
