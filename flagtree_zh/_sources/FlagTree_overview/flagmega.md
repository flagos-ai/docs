# FlagMega

FlagMega 是随 FlagTree 在 FlagOS 2.3 中以 v0.1 发布的模型到 megakernel 编译器。它读入模型 checkpoint，把整个 decode 步骤编译成一个融合 kernel（megakernel），并产出可执行产物：生成的 kernel、manifest 和打包后的只读权重。它生成的 kernel 是 TLE kernel，由 FlagTree 编译，因此 FlagMega 支持的每个后端都是 FlagTree 的后端。

与黑盒图编译器不同，FlagMega 的每个阶段都停在一个普通 Python 文件的检查点上。IR 可以被读取、diff、修改并从该点继续编译——手工、在 CI 中，或由编码 agent 完成。

## FlagMega 的位置

```{code-block} text
checkpoint (safetensors / GGUF)
  -> import    类型化 Python IR（high-level 方言）
  -> rewrite   分解、融合、打包
  -> select    分布与 kernel 实现选择
  -> lower     TIR 与 buffer plan
  -> artifact  生成的 kernel、manifest、rdata
```

import 阶段产出的是类型化的 Python IR，而不是调试转储；rewrite、select 和 lower 阶段消费和产出的都是同一种检查点结构。这正是 `--stop-after`、`resume`、`replay`、`diff` 和 `select` 得以成立的原因：某个决策可以被查看、覆盖，编译器随后从该点继续。

## 支持的模型

|模型族|Importer|模式|
|:-----|:-------|:---|
|Llama 3.x|`llama3`|decode-1、prefill|
|Qwen3|`qwen3`|decode-1、prefill|
|Qwen3.5 dense|`qwen3.5`|decode-1（第 0 层）|
|Qwen3.5 / Qwen3.8 MoE|`qwen3.5_moe`|decode-1、prefill|
|GLM5 MoE|`glm5_moe`|decode-1|
|DFlash|`dflash`|decode-1|

Importer 由 checkpoint 的 `config.json`（`architectures` / `model_type`）选择，checkpoint 可以从 safetensors 目录或 GGUF 文件读入。`decode-1` 是 2.3 面向的 batch-one decode 路径：每步一个 token，paged KV cache 在步与步之间传递。

## 目标平台

|Target|机器模型|典型硬件|代码生成平台|
|:-----|:-------|:-------|:-----------|
|`nvidia-sm90`|Hopper, SM90|H100 / H800|NVIDIA|
|`nvidia-sm89`|Ada, SM89|L40S / RTX 4090|NVIDIA|
|`nvidia-sm120`|Blackwell 消费级, SM120|RTX 50 系列|NVIDIA|
|`amd-gfx1100`|RDNA3|RX 7900 / W7900|AMD|
|`amd-gfx1201`|RDNA4|RX 9070|AMD|
|`iluvatar-bi-v150`|BI-V150|天数智芯 BI-V150|天数智芯|

默认 target 是 `nvidia-sm90`，脚本中请显式传入 `--target`。未在当前构建中注册的 target 名称会直接报错，不会被当作别名。

## 代码生成后端

代码生成后端是产物的属性，并记录在产物中：

|后端|参数|输出|
|:---|:---|:---|
|Triton（默认）|`--codegen-backend triton`|`generated_kernels.py` 及内嵌的 program 源码；同步与共享内存使用 TLE|
|C++|`--codegen-backend cpp`|C++ 源码和编译好的共享库，基于 FTT 构建|

两种后端消费同一份 package 描述（buffer plan、调用 ABI、事件调度、索引与谓词代数），因此某个 kernel 家族若没有对应的 C++ 模板，会在编译期失败而不是静默回退。

## 命令行

|命令|用途|
|:---|:---|
|`flagmega compile`|把 checkpoint 编译成产物（`--target`、`--mode`、`--emit-executable`、`--output`）|
|`flagmega stage`|在已有 IR 检查点上运行管线的单个阶段|
|`flagmega resume` / `replay`|从检查点继续，或重放一次已记录的编译|
|`flagmega diff`|比较两个 IR 检查点|
|`flagmega candidates` / `select`|列出各选择点的候选项，并记录选择|
|`flagmega verify` / `inspect`|校验 IR 检查点的 schema 与 SSA 形式，或查看其元数据|
|`flagmega artifact verify` / `run`|校验产物，或在设备上执行产物|

每个命令都有稳定的 JSON 封装（`flagmega.cli/v1`）和类型化的退出码，因此 agent 无需专门的 API 即可驱动编译器。

## 编译一个 batch-one decode 步骤

先为目标后端安装 FlagTree，再安装 FlagMega：

```{code-block} bash
git clone https://github.com/flagos-ai/FlagMega.git
cd FlagMega
python -m pip install -e '.[safetensors]'
flagmega --help
```

在 NVIDIA H800 节点上，为一个完整模型编译 batch-one decode 并跑一步：

```{code-block} bash
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"

python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

保存的输出包含 logits、贪心下一 token，以及该步之后的 paged KV cache。

## vLLM 集成

FlagOS 2.3 面向服务栈的 batch-one decode 路径，因此 FlagMega 产物可以作为 vLLM worker 内部的 decode 步骤执行，而引擎的其余部分（调度器、KV cache 管理、采样）保持不变。传给 worker 的单元就是产物本身：kernel、manifest 和打包权重都通过它寻址。

在 4 卡 H800 节点上运行 GLM5.3 Flash decode，2.3 验证中 FlagMega 的 decode 路径比 vLLM 快 5% 以上。

## 与 FlagTree 的关系

FlagMega 不替代编译器，而是它的使用方：选择阶段挑选 TLE kernel 实现，lowering 产出 TIR 并成为 Triton IR，生成的 kernel 由 FlagTree 为目标后端编译。这意味着 FlagTree 上新增的能力（一个 TLE 原语、一条 FLIR lowering、一个新后端）都会通过正常的 kernel 编译路径提供给 FlagMega。

FlagMega 自身的文档见 [FlagMega 文档](https://github.com/flagos-ai/FlagMega)。TLE kernel 的写法见 [使用 TLE-Lite](../user_guide/use-tle-lite.md)。
