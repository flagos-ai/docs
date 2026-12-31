# 故障排查

由外向内排查：安装 → 导入 → 编译 → codegen → artifact → 运行时。每一层都有各自的报错，
CLI 的退出码会告诉你是哪一层失败。

## 安装

### import `triton` 时报 `GLIBCXX_3.4.30 not found`

FlagTree 的 `libtriton.so` 是针对比你的环境 `libstdc++` 更新的 C++ 运行时构建的。

```sh
strings "${CONDA_PREFIX:-/usr}/lib/libstdc++.so.6" | grep GLIBCXX_3.4.3
```

如果缺 `GLIBCXX_3.4.30`：

- 往环境里装一个更新的 `libstdcxx-ng`（Conda：`conda install -c conda-forge libstdcxx-ng`），或
- 在编译会话中把 `LD_LIBRARY_PATH` 指向该工具链的 `libstdc++`。

不要就地替换系统 `libstdc++`；请用环境。这个失败发生在 import 阶段，早于任何 FlagMega
代码运行。

### `No module named flagmega`

你在 checkout 之外且没有安装。要么从 checkout 安装（`python -m pip install -e .`），要么
仅在开发时用 `PYTHONPATH=src` 运行。

### `flagmega: command not found`

console script 不在 `PATH` 上，或你处在另一个环境里。先用 `python -m flagmega` 确认包，
再从 checkout 用 `python -m pip install -e .` 重装。

### FlagTree 与 FlagMega 不一致

FlagTree 升级可能改变 target 行为或生成的源码。在固定 revision 上重装 FlagTree，然后重装
FlagMega。重新生成 artifact；不要跨不兼容的 revision 复用 artifact。

## 导入

### `FlagMega has no ... importer for architectures=..., model_type=...`

该家族不受支持，或 `--model` 指错了目录。指向包含 `config.json` 的目录。报错会列出它看到
的 key；把它们与[导入](guides/import.md)里的表对照。

### `Importer dispatch is ambiguous`

有两个 registry 条目匹配。这是编译器 bug；请上报 config key。不要通过编辑 checkpoint 来
绕过。

### `Importer ... supports layer import but has no full-model importer`

对 layer 导入器支持的 checkpoint 使用 `--layer`。要 full-model 支持，请检查模型配置及其
权重格式。

### `--numerical-profile does not match the saved IR`

编译之前用想要的数值 profile 重新导入 checkpoint。

### GGUF checkpoint 被拒绝

安装 `.[gguf]` extra。safetensors 目录需要 `.[safetensors]`。

## 编译

### `Unknown FlagMega target '...'`

该 target 未在本次构建中注册。`python -m flagmega --help` 列出可选值。检查拼写，以及
FlagTree/FlagMega 的 revision 是否不匹配。

### `Target '...' does not support explicit placements.`

你把 `--placement` 传给了一个没有 `with_placement` 的 target。去掉该标志，或换一个支持它的
target。

### `Dump flags require CompileOptions.work_dir (CLI: --work-dir).`

使用 `--dump-flags` 或 `--emit-every-stage` 时加上 `--work-dir DIR`。

### `Unknown compiler stop boundary '...'`

`--stop-after` 接受阶段名、组名或输出状态。查[阶段](reference/stages.md)。该错误在流水线
运行之前抛出，所以没有任何决策被冻结。

### `Changing bufferize optimization level requires resuming before Bufferize`

buffer plan 是封闭契约。在 `bufferize` 之前的 checkpoint resume，并在那里设置
`--bufferize-opt-level`。

### 退出码 30 / `ReviewRequired`

`--require-review` 在 selection point 停下了。inspect 这个 checkpoint，选择或编辑，然后
resume。不要重试同一条命令指望不同结果。

### 打包时内存不足

编译器持有源 checkpoint 并写出打包镜像。用 `--rdata-cache-dir` 复用镜像、关掉其他任务，
或先编译一个 layer 验证路径。

## Codegen

### `A kernel family without a C++ template raises at compile time`

一个 C++ 包必须完全 C++ 或完全 Triton。要么选 Triton 后端，要么补上缺失的模板；设计上没有
per-kernel 回退。

### `A hand-edited or stale .so is rejected`

C++ 库是被哈希的 section。重新生成 artifact；不要 patch 这个库。

### `--cpp-max-registers` 被拒绝

取值范围是 1–255，且作用于 NVIDIA 上的 C++ 后端。检查该值与后端。

## Artifact

### `Executable artifacts with readonly-data buffers require a checkpoint`

你用 `--emit-executable` 编译了已编辑 IR 但没给 `--checkpoint`。加上源 checkpoint，让
编译器能物化打包镜像。

### `artifact verify` 失败

manifest 与某个 section 不一致，或文件缺失。重新生成。不要编辑 `artifact.json` 或任何
section；两者都是被哈希的。

### `artifact run` 报 `RuntimeContractError`

检查输入数量与 `--steps`：有状态 artifact 期望一个可复用输入，或恰好 `--steps` 个输入。
非正的 `--steps` 会被拒绝。运行时还需要 PyTorch 来做张量序列化。

### artifact 跑在了错误的设备上

显式传 `--device`。为某个架构编译的 target 不能移植到另一个架构；manifest 记录了 target。

## 测试

| 现象 | 含义 |
| --- | --- |
| GPU 测试被跳过 | 没有可见 GPU，或后端构建缺失。 |
| `gpu_exclusive` 因设备忙而失败 | 另一个进程持有 CUDA context；用空闲 GPU。 |
| `multi_gpu` 在单 GPU 上失败 | 该测试需要多张物理 GPU。 |
| `requires_flagcx` 失败 | FlagTree 构建时没带 FlagCX，或缺 NCCL。 |
| CPU 套件在 `-n 32` 下很慢或不稳 | 线程过度订阅；设置 `OMP_NUM_THREADS=1`、`MKL_NUM_THREADS=1`、`OPENBLAS_NUM_THREADS=1`。 |

确切的 CPU 命令见[环境](reference/environment.md)。

## 报告问题

请包含：

1. 确切命令及其完整输出。
2. 如果命令支持，附 `flagmega --json` 输出。
3. target、stage 与 artifact 状态。
4. FlagTree revision（`ci/flagtree-ref.txt`）及其构建方式。
5. GPU 型号、驱动与 PyTorch 构建。
6. 该失败在干净的 artifact 上能否复现。

想快速看看，可以到 [QQ 群 1085142103](community/qq.md) 提问；可复现的 bug 请开 issue。

## 下一步

- [安装](start/installation.md) —— 预期的环境。
- [CLI 参考](reference/cli.md) —— 退出码与标志。
- [FAQ](faq.md) —— 不是故障的问题。
