# FlagTree 0.3.0 发布说明

## 新特性

* 新增多后端支持

目前支持的后端包括 triton_shared cpu、iluvatar、xpu (klx)、mthreads、metax、aipu(arm npu)、ascend npu & cpu、tsingmicro、cambricon、__hcu__，其中 __粗体__ 表示新增。<br>
每个新后端均保持前一版本的能力：跨平台编译与快速验证、基于插件的高差异模块、CI/CD 和质量管理能力。<br>

* 持续对接上游生态

感谢合作伙伴的技术支持，FlagTree 新增了对 Paddle 框架、OpenAnolis 操作系统和北京超级云计算中心的兼容。

* FLIR 持续开发

持续扩展 DSL、TTIR 扩展、Linalg 中间表示与转换扩展以及 MLIR 扩展，以提供编程灵活性、丰富表达能力并提升转换能力。

* 建立编译引导规范，新增多后端编译统一管理模块

flagtree_hints 为硬件单元映射和编译转换优化选择提供引导，并通过统一模块管理后端引导差异。

* 与 FlagGems 算子库联合共建

与 [FlagGems](https://github.com/FlagOpen/FlagGems) 算子库在版本兼容、后端接口、注册机制和测试修改方面协作，支持相关功能。
