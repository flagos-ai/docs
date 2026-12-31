# 模型导入（Import）

导入阶段将 checkpoint 转换为带类型的 Python IR。它是整个编译流程中唯一读取模型权重的阶段，也是唯一选择源运行时数值配置（numerical profile）的环节。

## 支持的 Checkpoint 格式

| 格式 | 传入方式 | 可选依赖 extra |
| --- | --- | --- |
| `safetensors` 目录 | `--model /path/to/model-dir`（包含 `config.json` 与权重） | `.[safetensors]` |
| 单个 `safetensors` 组件 | `--model /path/to/component.safetensors` | `.[safetensors]` |
| GGUF 文件 | `--model /path/to/model.gguf` | `.[gguf]` |

Importer 会为目录形式 checkpoint 读取 `config.json`，为 GGUF 文件读取 GGUF 元数据，并根据 `architectures` 和 `model_type` 自动解析模型家族；无需 `--arch` 参数。无配置文件的 ComfyUI 组件文件会通过张量键名自动识别。

对于分片（split）Qwen4 checkpoint，请将第一个 `.gguf` 分片传给 `--model`，并确保其余带编号的分片位于同一目录下。FlagMega 会依据 GGUF 元数据校验分片顺序。

对于带有独立逐层嵌入（per-layer embedding，PLE）表的 Qwen4 checkpoint，FlagMega 会在同一目录下查找 `ple-<model>.gguf` 或 `ple-<model>-<quant>.gguf`。其中 `<model>` 为主干文件名去掉分片编号和量化后缀后的词干。例如，`Model-IQ4_XS-00001-of-00003.gguf` 会优先查找历史配对文件 `ple-Model-IQ4_NL.gguf`；其次查找与主干具有相同量化后缀的旁路文件（sidecar）。如果这两个优先文件均不存在，当目录中仅有一个匹配的旁路文件时 FlagMega 会直接使用它；若存在多个匹配或完全无匹配，则会报错。PLE 表支持 `IQ4_NL`、`Q4_0` 和 `Q8_0` 打包行格式。

Qwen4 与 Qwen3.5 稠密模型 importer 接受 `Q4_0` 和 `Q8_0` GGUF 权重用于 embedding 与投影层。Torch 求值器可以在导入后的 IR 中解码这两种格式；Triton 代码生成则会拒绝 `Q4_0` 的 embedding 与 matmul。

Decode 计算图会针对原生 IQ4_XS、Q4_K、Q5_K 和 Q6_K 投影，按 32 元素一组将激活量化为 Q8_1 分组。可执行产物按原始 GGUF 编码保存权重。IQ4_XS 投影保留 FP32 激活缩放因子（scale）；Q5_K 投影采用 DS4 布局，以两个独立舍入的 FP16 字段分别存放激活缩放因子与组内和（group sum）。Decoder 激活与循环卷积状态为 FP32，注意力 K/V cache 为 FP16。

## 支持的模型家族

FlagMega 共注册 12 个内置模型导入器：

| 模型家族 | Importer | 配置键（`architectures` / `model_type`） | 入口函数 |
| --- | --- | --- | --- |
| Llama 3.x | `llama3` | `LlamaForCausalLM` / `llama` | Ragged `main` |
| Qwen3 | `qwen3` | `Qwen3ForCausalLM` / `qwen3` | Ragged `main`（支持原位 GGUF） |
| Qwen3.5 dense | `qwen3.5` | `Qwen3_5ForConditionalGeneration` / `qwen3_5` | Ragged `main`，可选 NextN `mtp_draft` |
| Qwen3.5 / Qwen3.8 MoE | `qwen3.5_moe` | `Qwen3_5MoeForConditionalGeneration`, `Qwen3_5MoeForCausalLM` / `qwen3_5_moe`, `qwen3_5_moe_text` | Ragged `main` |
| Qwen4 dense | `qwen4` | `Qwen4ForConditionalGeneration` / `qwen4` | 整模型 `main`（原生 GGUF） |
| Qwen4 MoE | `qwen4_moe` | `Qwen4MoeForConditionalGeneration`, `Qwen4MoeForCausalLM`, `Qwen4ExpForConditionalGeneration`, `Qwen4ExpForCausalLM` / `qwen4_moe`, `qwen4_moe_text`, `qwen4_exp`, `qwen4_exp_text`, `qwen4exp` | 单 token / 固定 token / 多分桶 `main` |
| GLM5 MoE | `glm5_moe` | `Glm5NextForConditionalGeneration` / `glm5_next_text` | 单 token `main` |
| MiniCPM5 MoE | `minicpm5_moe` | `MiniCPM5MoEForCausalLM` / `minicpm5_moe` | `main`（经 `ggml_decoder` 原位 GGUF） |
| DFlash | `dflash` | `DFlashForCausalLM` / `dflash` | Checkpoint 导入计划 / draft `main` |
| Qwen3-VL 文本条件编码 | `qwen3_vl` | `Qwen3VLForConditionalGeneration` / `qwen3_vl` | 动态 `main`（仅整模型） |
| Qwen Image 2.1 transformer | `qwen_image_21_dit` | `QwenImage21Transformer2DModel` / `qwen_image_21_dit` | `encode_condition`, `denoise_step`（仅整模型） |
| Qwen Image 2.1 RGBA decoder | `qwen_image_21_vae` | `AutoencoderKLQwenImage21` / `qwen_image_21_vae` | `main`（仅整模型） |

分发结果必须唯一。若同时匹配多个规格，会抛出 `Importer dispatch is ambiguous`；无匹配时则抛出 `FlagMega has no ... importer for architectures=...`。

在 `nvidia-sm120` 上，Qwen Image 2.1 的全部四个编译阶段均通过生成的 Triton 程序执行。Prefill 使用原生 NVFP4 量化与 GEMM；对于不超过 128 个 query token 的序列注意力，softmax 概率与 value 累加均保持在 FP32。

## 整模型导入或单层导入

```sh
# Layer 0 only: fast bring-up and backend probes
flagmega import --model "$CHECKPOINT" --layer 0 --output layer0.py

# The complete decoder
flagmega import --model "$CHECKPOINT" --full-model --output full.py
```

`--layer` 默认值为 0，适用于快速检查或编译单个 decoder block（注意：`qwen4` 与 Qwen Image 2.1 组件仅支持 `--full-model`；`qwen3.5` 稠密模型的非原位单层导入仅支持 `--layer 0`，而 `--full-model` 支持导入完整 decoder）。

## 动态 Decoder 形状

Ragged 文本 decoder 接收扁平化的 `input_ids[T]`、`positions[T]` 和 `logits_indices[L]` 以及由调度器管理的状态张量。通过 `--max-batched-tokens` 和 `--max-num-seqs` 限定批处理上界。分页状态为每条活跃序列维护一张页表（page table）。最终输出投影仅对 `logits_indices` 选中的行计算 logits。

```sh
flagmega import --model "$CHECKPOINT" --full-model --max-batched-tokens 2048 \
  --max-num-seqs 64 --output imported.py
flagmega verify imported.py --expect-stage imported --expect-dialect high_level
flagmega compile --input imported.py --checkpoint "$CHECKPOINT" --target nvidia-sm120 \
  --emit-executable --output artifact
```

默认声明包含 `1`、`2–16`、`17–64` 和 `65–2048` 四个 token 区间，并按所选上界截断。可使用 `--buckets 1,2-16,17-64` 或 ShapeBucket/v2 JSON 文件指定自定义区间。`--bucket decode` 为可编辑编译或可执行产物选择单 token 点；`--no-shape-bucket` 则将整个有界区间编译到单个包中。

## 文生图组件

每个组件均使用 `--full-model` 导入。文本编码器与 VAE 暴露 `main` 入口；transformer 暴露 `encode_condition` 与 `denoise_step` 入口，可通过 `--entry` 指定要编译的函数。Transformer 接收有界动态条件前缀和配置好的静态图像网格；条件 K/V 的维度顺序为前缀 token 轴在前，其后依次为层、注意力头和头维度宽度。

## 数值配置（Numerical profile）

```sh
flagmega import --model "$CHECKPOINT" --full-model \
  --numerical-profile vllm-493bd8323-inductor-level3 \
  --output imported.py
```

默认配置为 `nncase`。该配置会被写入 IR，无法在后续 `compile --input` 时更改。关于各数值配置的契约承诺，请参阅[数值契约与门禁](../design/05-numerics-and-gates.md)。

## 完整性报告（Integrity reports）

目录形式 checkpoint 在首次快照时会对每个源文件计算一次哈希。如果你已经审计过该 checkpoint，可以直接复用审计报告：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --checkpoint-integrity-report /path/to/report.json \
  --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

报告必须指向同一个 checkpoint，且包含成功的 SHA-256 校验记录。报告生成后发生变更的文件会被拒绝。摘要复用绑定到文件的 device、inode、size、mtime 和 ctime；经复制或替换的文件不会被视作已审计文件。

完整性报告适用于 `safetensors` **目录**。GGUF 文件在示例需要校验时会由其自身的哈希检查覆盖。

## Import 的输出文件

`flagmega import` 会写出两个文件：

| 文件 | 内容 |
| --- | --- |
| `imported.py` | 可执行的 Python IR checkpoint |
| `imported.script`（或该 dialect 对应的伴随后缀） | 易于阅读的文本表示 |

两者代表同一个模块。编辑与恢复编译请使用 Python 文件；阅读与审查请使用文本文件。

## 常见报错

| 错误 | 原因 | 解决方法 |
| --- | --- | --- |
| `config.json` not found | `--model` 指向了父目录或单个权重文件 | 指向包含 `config.json` 的目录。 |
| `has no layer importer` | 尚未支持的模型家族 | 对照上表检查；如应支持，请携带配置键提交 issue。 |
| `has no full-model importer` | 该 importer 仅实现了单层导入 | 对该家族使用 `--layer`，或改用支持整模型导入的家族。 |
| `Importer dispatch is ambiguous` | 注册表条目存在重叠 | 请上报该问题；这属于编译器缺陷，而非 checkpoint 问题。 |
| `compile --input` 拒绝 token 上界参数 | 导入后的张量类型已经编码了边界信息 | 请在导入 checkpoint 时设置边界参数。 |
| `--numerical-profile does not match the saved IR` | 同上，针对数值配置 | 使用目标数值配置重新执行导入。 |

## 下一步

- [编辑与恢复编译](edit-and-resume.md) —— 拿到导入后的 IR 后第一步做什么。
- [第一个模型](../start/first-model.md) —— 同一条路径的完整端到端演练。
- [Artifact 产物](artifacts.md) —— 编译最终产出了什么。
