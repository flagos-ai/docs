# 故障排查

排查问题建议由外向内逐层定位：安装 → 导入 → 编译 → 代码生成 → artifact → 运行时。每一层
都有各自明确的报错信息，CLI 的退出码也能直接告诉你失败发生在哪一层。

## 安装

### 导入 `triton` 时提示 `GLIBCXX_3.4.30 not found`

FlagTree 的 `libtriton.so` 是针对比你当前环境更新的 C++ 运行时（`libstdc++`）编译的。

```sh
strings "${CONDA_PREFIX:-/usr}/lib/libstdc++.so.6" | grep GLIBCXX_3.4.3
```

如果输出中缺少 `GLIBCXX_3.4.30`：

- 在当前环境中安装更新版本的 `libstdcxx-ng`（Conda 环境可执行：
  `conda install -c conda-forge libstdcxx-ng`），或者
- 在编译会话中将 `LD_LIBRARY_PATH` 指向新版工具链的 `libstdc++`。

不要直接原地替换系统级 `libstdc++`，请通过独立环境解决。该错误发生在导入阶段，早于任何
FlagMega 代码执行。

### `No module named flagmega`

你在仓库目录外运行，且尚未安装该包。请在仓库目录中执行安装（`python -m pip install -e .`），
或在仅用于本地开发时通过 `PYTHONPATH=src` 运行。

### `flagmega: command not found`

控制台入口脚本不在 `PATH` 中，或者你未激活对应的 Python 环境。可先用 `python -m flagmega`
确认包是否可用，再在仓库目录中重新执行 `python -m pip install -e .`。

### FlagTree 与 FlagMega 版本不匹配

升级 FlagTree 可能会改变 target 行为或生成源码。请将 FlagTree 重新安装到固定 revision，
再重新安装 FlagMega，并重新生成 artifact；不要跨不兼容的 revision 复用旧 artifact。

## 导入

### `FlagMega has no ... importer for architectures=..., model_type=...`

该模型家族暂不受支持，或者 `--model` 指向了错误的目录。请确保路径指向包含 `config.json`
的目录。报错会列出实际读取到的键，可对照[导入指南](guides/import.md)中的表格核对。

### `Importer dispatch is ambiguous`

注册表中有两个导入器同时匹配。这属于编译器缺陷，请上报对应的配置键，不要通过手动修改
checkpoint 来绕过。

### `Importer ... supports layer import but has no full-model importer`

对于仅提供单层导入器的 checkpoint，请使用 `--layer`。若需要整模型导入，请核对模型配置及其
权重格式是否受整模型支持。

### `--numerical-profile does not match the saved IR`

在编译前，请使用目标 numerical profile 重新导入该 checkpoint。

### GGUF checkpoint 被拒绝

请安装 `.[gguf]` extra。safetensors 目录格式则需要安装 `.[safetensors]`。

## 编译

### `Unknown FlagMega target '...'`

当前构建未注册该 target。可执行 `python -m flagmega --help` 查看可用选项，并检查是否存在
拼写错误或 FlagTree/FlagMega 版本不一致。

### `Target '...' does not support explicit placements.`

你对未实现 `with_placement` 的 target 传入了 `--placement`。请移除该参数，或改用支持显式
placement 的 target。

### `Dump flags require CompileOptions.work_dir (CLI: --work-dir).`

使用 `--dump-flags` 或 `--emit-every-stage` 时，必须同时传入 `--work-dir DIR`。

### `Unknown compiler stop boundary '...'`

`--stop-after` 接受 stage 名称、stage 分组名或输出状态名，详见[阶段参考](reference/stages.md)。
该错误会在流水线启动前抛出，因此不会冻结任何编译决策。

### `Changing bufferize optimization level requires resuming before Bufferize`

buffer plan 是一份封闭契约。如需修改 `--bufferize-opt-level`，必须从 `bufferize` 之前的
checkpoint 恢复编译并在恢复时设置该参数。

### 退出码 30 / `ReviewRequired`

`--require-review` 在某个 selection point 处停下来等待评审。请检查该 checkpoint、做出
选择或编辑 IR，然后再恢复编译。不要反复重试同一条命令指望得到不同结果。

### 打包权重时内存不足（OOM）

编译器在打包过程中需要同时读取源 checkpoint 并写出打包镜像。可以通过 `--rdata-cache-dir`
复用已打包镜像、关闭其他占用内存的任务，或先编译单层验证路径。

## 代码生成

### `A kernel family without a C++ template raises at compile time`

一个 C++ 执行包必须完全使用 C++ 或完全使用 Triton。请改用 Triton 后端，或者补齐缺失的
C++ 模板；按设计不提供逐 kernel 的静默回退。

### `A hand-edited or stale .so is rejected`

C++ 共享库属于带哈希校验的 section。请重新生成 artifact，不要手动修补 `.so` 文件。

### `--cpp-max-registers` 被拒绝

该参数取值范围为 1–255，且仅适用于 NVIDIA 平台上的 C++ 后端。请核对取值与所选后端。

## Artifact

### `Executable artifacts with readonly-data buffers require a checkpoint`

你使用 `--emit-executable` 编译编辑后的 IR 时未提供 `--checkpoint`。请补充源 checkpoint，
以便编译器物化打包权重镜像。

### `artifact verify` 失败

manifest 与某个 section 不一致，或者缺少文件。请重新生成 artifact；不要手动编辑
`artifact.json` 或任意 section，它们均受哈希校验保护。

### `artifact run` 抛出 `RuntimeContractError`

请检查输入数量与 `--steps`：有状态的 artifact 需要 1 份可复用的输入，或者恰好 `--steps`
份输入。非正数的 `--steps` 会被拒绝。运行时同样依赖 PyTorch 进行张量序列化。

### Artifact 运行在错误的设备上

请显式传入 `--device`。针对某一硬件架构编译的 artifact 不能跨架构移植，manifest 中已记录
对应的 target。

## 测试

| 现象 | 原因 |
| --- | --- |
| GPU 测试被跳过 | 当前无可见 GPU，或缺少对应后端构建。 |
| `gpu_exclusive` 因设备忙失败 | 其他进程占用了 CUDA 上下文；请换用空闲 GPU。 |
| `multi_gpu` 在单卡上失败 | 该测试需要多张物理 GPU。 |
| `requires_flagcx` 失败 | 编译 FlagTree 时未启用 FlagCX，或缺少 NCCL。 |
| 使用 `-n 32` 跑 CPU 测试套缓慢或偶发失败 | 线程过度订阅；请设置 `OMP_NUM_THREADS=1`、`MKL_NUM_THREADS=1`、`OPENBLAS_NUM_THREADS=1`。 |

完整的 CPU 测试命令见[环境变量参考](reference/environment.md)。

## 上报问题

请附上以下信息：

1. 完整命令及其完整输出（stdout 和 stderr）。
2. 如果命令支持，请附上 `flagmega --json` 的输出。
3. target、stage 和 artifact 状态。
4. FlagTree revision（`ci/flagtree-ref.txt`）及其构建方式。
5. GPU 型号、驱动版本和 PyTorch 构建版本。
6. 该故障是否能在全新生成的 artifact 上稳定复现。

如需快速交流，欢迎在 [QQ 群 1085142103](community/qq.md) 提问；可复现的缺陷请提交
GitHub Issue。

## 下一步

- [安装指南](start/installation.md) —— 推荐的环境配置。
- [CLI 参考](reference/cli.md) —— 退出码与命令行参数。
- [常见问题（FAQ）](faq.md) —— 非故障类的常见疑问。
