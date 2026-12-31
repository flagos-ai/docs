# ListenAI 类型化内存池设计

## 状态

FlagMega 已实现类型化内存池（typed pool）路径。它保留运行时字节池分配格式，并以按 dtype 区分的零拷贝张量视图作为 Triton 指针根；静态与动态偏移在通过元素对齐检查后均以元素为单位表达。

- ListenAI 在 `src/flagmega/abi/platforms/listenai/typed_pool_views.py` 中维护源指针根收集与张量视图物化逻辑。
- 通用包级源指针根契约位于 `src/flagmega/abi/memory/source_roots.py`，负责签名标注与嵌套调用偏移换算。
- 运行时通过 `ListenAIDeviceHal`（`DeviceHal.source_root_dtypes` 与 `materialize_source_roots`）选择并校验类型化视图。

共享消费者仅消费统一的 `source_root_views` 描述符，两个扩展点均通过显式注册机制接入，共享路径不包含平台分支：

- **适配器注册**：`SourcePackageServices.collect_source_roots` 注册平台收集器，源码打包层不判断平台名称。
- **支持的数据类型**：`DeviceHal.source_root_dtypes` 声明后端支持的字节宽度（ListenAI 为 `{"bfloat16": 2, "float32": 4, "int32": 4}`），运行时据此校验所有派生视图。

更多验证记录与共享接缝细节见 [ListenAI Nebula 验证说明](listenai.md)，完整细则可通过右上角切换英文版查看。
