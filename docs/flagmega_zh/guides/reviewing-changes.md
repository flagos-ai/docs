# 变更审查指南

在审查、提交或更新 Pull Request 之前，请先阅读本指南。约十分钟即可厘清变更触及的契约以及审查所需的验证证据。请从[架构与目录分类](../design/00-architecture.md)以及 PR 确切的 base 和 head 提交开始。复审（re-review）时，既要核查自上次审查以来的新改动，也要复核前一次审查中指出的问题。

## 检查归属与复用

- 使用 [`flagmega query where` 和 `flagmega query deps`](../reference/cli.md#query) 定位归属层及其现有扩展点。凡是新增命令、模块包或抽象，都应指出已有的入口或基础设施，并说明需要新增的缺口所在。
- 优先复用现有的编译器、target 注册表、codegen 目录、类型化 ABI、artifact 编解码器、运行时 HAL 与 serving 入口。将硬件策略放在具备相应契约的 target、catalog 或 HAL 中；在跨厂商复用前，先将可复用的跨平台行为沉淀到共享契约之后。
- 共享产品代码放在 `src/flagmega/` 下，可复用的原生代码放在对应的构建或运行时归属目录旁。仓库维护工具放在 `scripts/`，模型与硬件配方随示例目录存放，固定测试工具与测试数据随对应的集成测试存放。确认可复用代码能够通过常规入口正常工作，而不依赖相对工作区的示例路径或临时 import-path shim。
- 让构建编排、代码生成与打包各守其边界。provider 的启动与布局信息应从类型化 ABI 和 codegen 契约生成；使用现有的 serving 导出与 artifact 校验流程来打包 provider 所需文件。保留声明的模型标识与 checkpoint 溯源信息，并保证 CLI JSON 封套与 artifact schema 准确无误。

## 检查模块边界与防霰弹枪手术

- **通用底座按层划分，业务特性按垂直切片自治。** 稳定复用的基础设施留在分层底座包内，变化快且内部紧耦合的业务特性收口到独立垂直切片（如 `runtime/offload/`、`runtime/host_staged/`、`runtime/pipelines/`）。每当准备在通用底座文件里加第 2 个 `if <具体特性/模型/芯片>:` 分支时，应改为抽离扩展钩子（Extension Hook）、模板方法或注册表，而不是继续扩散分支。
- **机制与策略分离。** 与模型或业务相关的策略决策（如 `compile_options`、stream/graph 捕获策略）由编译器或归属业务模块以类型化字段下传；HAL 与通用执行底座只执行通用机制，不得反向识别具体算子名或模型家族。
- **严守单向依赖，禁止兼容转发壳。** 下层模块不得反向 import 上层模块，已清理的历史重导出转发壳不得重新引入。
- **模块测试就近自治与渐进式门禁纳入。** 已登记在 `src/flagmega/lint/rules/arch/slice_contracts.py` 中 `SUBSYSTEM_CONTRACTS` 的子系统（覆盖 `runtime`、`serving`、`lint`、`optimize`、`analyze`、`artifacts`、`compiler`、`ir`、`abi`、`hosting`、`query`），由 `arch/module-slice-boundaries` 自动守护内部层级 DAG、底座纯度、兼容壳禁用与 `<module>/tests/` 就近测试布局。独立 C++ FTT 头文件与单测位于 `src/ftt/` 与 `src/ftt/tests/`；顶层 `tests/` 仅保留跨层端到端套件（`integration/`、`features/`、`architecture/`、`examples/`、`generalization/`）与共享测试夹具。

## 验证公开入口路径

- 实际运行文档化的 CLI 或 API 入口。检查变更后的默认值、可选参数以及受影响的既有 artifact。如果变更引入了缓存或可恢复任务，请执行重跑并确认返回状态满足请求参数。
- 在受影响的阶段边界校验生成的 IR，并在运行或报告任何 artifact 之前执行 `flagmega artifact verify`。对于可执行格式，确认发布方、校验方与实际消费方在必需文件列表和 ABI 上保持一致。测试中既要包含合法生成的 artifact，也要覆盖相关的拒绝场景（例如缺失资产、不兼容 target 或不匹配的 part 布局）。对 serving 进行冒烟检查时，使用干净的模型存储目录或显式 artifact 标识，以确保请求真正命中待审产物。
- 运行受影响的测试以及贡献说明中列出的仓库门禁。凡是涉及硬件执行的声明，必须记录精确命令、target 与设备、软件修订版本以及数值结果。将 lowering、artifact 校验与设备实测作为独立检查项分别报告，包含跳过的用例与不可用的硬件。

## 检查示例与性能证据

- 为每个模型分配独立且未占用的编号，并遵循 `<number>-<model>/<hardware>-<precision>/` 命名约定。在每个可运行变体旁放置 `README.md` 与 `model.json`，保持目录（catalog）ID 稳定，目录移动后同步更新索引链接与测试路径。请遵循[示例与目录规范](https://github.com/flagos-ai/FlagMega/tree/main/examples)。
- 确认读者能够从指定目录识别 checkpoint 与前置依赖，并按文档完成主变体的编译、校验与运行。保持 README 命令与 catalog 条目同步，确认 serving 或数值冒烟测试覆盖的正是示例中描述的 artifact。
- 凡涉及性能声明，须遵循[性能基准测试指南](benchmarking.md)。记录精确命令、checkpoint 标识、artifact 构建版本、软硬件版本、计时边界以及双方的单次运行数据。必须包含数值门禁、对齐的基线以及至少两次正式重复测量；保留失败运行、平手结果与性能回退；对历史或探索性数据加注标签，不要放入当前核心对比。
- 对于发布在文档或模型目录中的性能结果，提供或链接固定的原始测量数据，并在 `model.json` 中注册 `figures/` 下可复现的 SVG 图表，同时记录数据源摘要与渲染命令。核对 README、图表与目录在数值、单位、工作负载和适用范围上完全一致。

## 记录审查结论

按影响程度从高到低先列出发现的问题。每条发现应链接到受影响的代码行，说明观察到的行为、造成的后果以及可解决该问题的修改方案，同时附上审查的修订版本与测试结果。在提交 PR 前，请将同样完整的证据填入 PR 模板，并说明尚存的任何缺口。
