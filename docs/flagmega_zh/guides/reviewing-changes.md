# 审阅改动

在 review、创建或更新 pull request 之前使用本指南。大约十分钟内，识别这次改动触及的契约
以及 review 它所需的证据。先看[架构与分类](../design/00-architecture.md)以及该 PR 确切的
base 与 head。重新 review 时，也要检查自上次 review 以来的改动以及那里报告的用例。

## 检查归属与复用

- 用 [`flagmega query where` 与 `flagmega query deps`](../reference/cli.md#query) 找到
  所属层及其现有扩展点。对于新的命令、包或抽象，先指出已有的入口点或设施，并解释为什么
  必须新增。
- 优先复用已有的编译器、target registry、codegen catalog、带类型的 ABI、artifact codec、
  运行时 HAL 与 serving 入口点。把硬件策略放在具备相应契约的 target、catalog 或 HAL 里。
  在跨厂商搬运之前，先把可复用的跨平台行为放到一个共享契约后面。
- 共享产品代码放在 `src/flagmega/`，可复用的原生代码放在它的构建或运行时归属者旁边。
  仓库维护工具放在 `scripts/`，模型与硬件 recipe 与其示例放在一起，固定的测试工具与数据
  跟它们支撑的集成测试放在一起。检查可复用代码是否通过它的常规入口点工作，而不是依赖
  checkout 相对的示例路径或 import-path shim。
- 把构建编排、代码生成与打包留在各自边界。从带类型的 ABI 与 codegen 契约产出 provider 的
  启动与布局信息。用现有的 serving 导出与 artifact verification 流程来打包 provider 需要的
  文件。保留声明的模型身份与 checkpoint provenance，并保持 CLI JSON 外壳与 artifact schema
  准确。

## 验证公开路径

- 走一遍文档化的 CLI 或 API 入口点。检查被改动的默认值、可选参数与相关既有 artifact。
  如果改动增加了缓存或可续跑的工作，重跑一次并检查返回状态满足所请求的选项。
- 在受影响的边界 verify 产出的 IR，并在执行或报告一个 artifact 之前跑
  `flagmega artifact verify`。对于可执行格式，检查 publisher、verifier 与实际消费者在
  所需文件与 ABI 上是否一致。包含一个有效的产出 artifact，以及一个相关的拒绝用例，例如
  缺失 asset、不兼容的 target 或不匹配的 part 布局。serving smoke check 使用全新的 store
  或显式的 artifact 身份，确保请求确实到达被审阅的 bundle。
- 运行受影响的测试以及贡献说明中列出的仓库门禁。对硬件执行类断言，记录确切命令、target
  与设备、软件 revision 以及数值结果。把下降、artifact verification 与设备执行作为三项
  独立检查来报告，包括跳过与硬件不可用的情况。

## 检查示例与性能证据

- 给每个模型分配它自己未用过的编号，并使用
  `<number>-<model>/<hardware>-<precision>/` 约定。在每个可运行变体旁放 `README.md` 与
  `model.json`，保持 catalog ID 稳定，并在移动后更新索引链接与测试路径。遵循
  [示例与 catalog 约定](https://github.com/flagos-ai/FlagMega/tree/main/examples)。
- 检查读者能否从所述目录识别 checkpoint 与运行前置条件、编译、verify 并运行文档里的主要
  变体。保持 README 命令与 catalog 条目同步。检查 serving 或数值 smoke test 确实跑了示例
  中描述的那个 artifact。
- 对性能断言，套用[基准测试指南](benchmarking.md)。记录确切命令、checkpoint 身份、
  artifact 构建 revision、硬件与软件版本、计时边界，以及双方的 run 级数据。使用数值门禁、
  匹配的基线，以及至少两次被测重复。保留失败的运行、打平与退化。给历史性或探索性测量
  打标签，并把它们排除在当前头条对比之外。
- 对发布在文档或模型 catalog 里的性能结果，提供或链接固定的原始测量，并在 `model.json`
  中登记来自 `figures/` 的可复现 SVG。记录源摘要与渲染命令。检查 README、图表与 catalog
  在数值、单位、负载与范围上一致。

## 记录 review

以按影响排序的发现开头。每条发现都链接到受影响的行，并说明观察到的行为、它的后果，以及
能解决它的改动。包含被 review 的 revision 与测试结果。提交 PR 之前，把同样的证据放进 PR
模板，并说明任何遗留缺口。
