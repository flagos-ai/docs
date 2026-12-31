# 导入

导入把 checkpoint 变成带类型的 Python IR。它是唯一读取模型权重的阶段，也是唯一选择源运行时
数值 profile 的地方。

## checkpoint 可以是什么

| 格式 | 如何传入 | Extra |
| --- | --- | --- |
| `safetensors` 目录 | `--model /path/to/model-dir`（含 `config.json` 与权重） | `.[safetensors]` |
| 单个 `safetensors` 组件 | `--model /path/to/component.safetensors` | `.[safetensors]` |
| GGUF 文件 | `--model /path/to/model.gguf` | `.[gguf]` |

导入器对目录型 checkpoint 读 `config.json`，对 GGUF 文件读 GGUF metadata。它根据
`architectures` 与 `model_type` 解析模型家族；没有 `--arch` 标志。无 config 的 ComfyUI
组件文件按 tensor key 识别。

对于切分的 Qwen4 checkpoint，把第一个 `.gguf` 分片作为 `--model` 传入，其余编号分片留在同一
目录。FlagMega 会从 GGUF metadata 校验切分顺序。

对于带独立 per-layer embedding（PLE）表的 Qwen4 checkpoint，FlagMega 会在同一目录查找
`ple-<model>.gguf` 或 `ple-<model>-<quant>.gguf`。`<model>` 是去掉分片编号与量化后缀后的
骨干文件名词干。例如 `Model-IQ4_XS-00001-of-00003.gguf` 优先配 `ple-Model-IQ4_NL.gguf`
（历史配对）。随后 FlagMega 检查与骨干带相同量化后缀的 sidecar。若两个首选文件都不存在，
FlagMega 使用唯一匹配的 sidecar；出现多个匹配或没有匹配时报错。PLE 表支持 `IQ4_NL`、
`Q4_0` 与 `Q8_0` 打包行。

Qwen4 与 Qwen3.5 dense 导入器接受用于 embedding 与 projection 的 `Q4_0` 和 `Q8_0` GGUF 权重。
Torch 求值可以在导入后的 IR 中解码这两种格式。Triton 代码生成拒绝 `Q4_0` embedding 与 matmul。

对原生 IQ4_XS、Q4_K、Q5_K 与 Q6_K projection，decode 图按 32 元素 Q8_1 分组量化激活。
可执行产物按 GGUF 编码存储权重。IQ4_XS projection 保留 FP32 激活 scale。Q5_K projection 使用
DS4 布局，为激活 scale 与 group sum 各存一个独立舍入的 FP16 字段。decoder 激活与循环卷积
state 是 FP32。注意力 K/V cache 是 FP16。

## 支持的家族

| 家族 | 导入器 | Config key | 入口 |
| --- | --- | --- | --- |
| Llama 3.x | `llama3` | `LlamaForCausalLM` / `llama` | Ragged `main` |
| Qwen3 | `qwen3` | `Qwen3ForCausalLM` / `qwen3` | Ragged `main` |
| Qwen3.5 dense | `qwen3.5` | `Qwen3_5ForConditionalGeneration` / `qwen3_5` | Ragged `main`，可选 NextN `mtp_draft` |
| Qwen3.5 / Qwen3.8 MoE | `qwen3.5_moe` | `Qwen3_5MoeForConditionalGeneration`, `Qwen3_5MoeForCausalLM` / `qwen3_5_moe` | Ragged `main` |
| Qwen4 MoE | `qwen4_moe` | `Qwen4MoeForConditionalGeneration` / `qwen4_moe` / GGUF `qwen4exp` | 单 token `main` |
| GLM5 MoE | `glm5_moe` | `Glm5NextForConditionalGeneration` / `glm5_next_text` | 单 token `main` |
| Qwen3-VL 文本条件 | `qwen3_vl` | `Qwen3VLForConditionalGeneration` / `qwen3_vl` | 动态 `main` |
| Qwen Image 2.1 transformer | `qwen_image_21_dit` | `QwenImage21Transformer2DModel` / `qwen_image_21_dit` | `encode_condition`, `denoise_step` |
| Qwen Image 2.1 RGBA decoder | `qwen_image_21_vae` | `AutoencoderKLQwenImage21` / `qwen_image_21_vae` | `main` |
| DFlash | `dflash` | `DFlashForCausalLM` / `dflash` | Checkpoint 导入计划 |

分派必须唯一。两个 spec 同时匹配会抛 `Importer dispatch is ambiguous`；没有匹配会抛
`FlagMega has no ... importer for architectures=...`。

在 `nvidia-sm120` 上，Qwen Image 2.1 通过生成的 Triton program 执行全部四个已编译阶段。
Prefill 使用原生 NVFP4 量化与 GEMM。query token 不超过 128 时，sequence attention 让 softmax
概率与 value 累加保持 FP32。

## 整个模型还是单个 layer

```sh
# Layer 0 only: fast bring-up and backend probes
flagmega import --model "$CHECKPOINT" --layer 0 --output layer0.py

# The complete decoder
flagmega import --model "$CHECKPOINT" --full-model --output full.py
```

`--layer` 默认为 0。用它来 inspect 或编译单个 decoder block。

## 动态 decoder shape

Ragged 文本 decoder 接受扁平的 `input_ids[T]`、`positions[T]` 与 `logits_indices[L]`，外加
由 scheduler 管理的 state。用 `--max-batched-tokens` 与 `--max-num-seqs` 约束 batch 上界。
paged state 为每个活跃 sequence 使用一张 page table。最终 projection 只为 `logits_indices`
选中的行计算 logits。

```sh
flagmega import --model "$CHECKPOINT" --full-model --max-batched-tokens 2048 \
  --max-num-seqs 64 --output imported.py
flagmega verify imported.py --expect-stage imported --expect-dialect high_level
flagmega compile --input imported.py --checkpoint "$CHECKPOINT" --target nvidia-sm120 \
  --emit-executable --output artifact
```

默认声明的 token 区间是 `1`、`2–16`、`17–64` 与 `65–2048`，并裁剪到所选上界。用
`--buckets 1,2-16,17-64` 或 ShapeBucket/v2 JSON 文件选择不同范围。`--bucket decode` 为可编辑
编译或可执行产物选择单 token 点。`--no-shape-bucket` 把整个有界区间编译进一个包。

## 文生图组件

对每个组件使用 `--full-model`。text encoder 与 VAE 暴露 `main`。transformer 暴露
`encode_condition` 与 `denoise_step`。用 `--entry` 选择函数。transformer 接收一个有界的动态
条件前缀与一个配置好的静态图像网格。条件 K/V 使用前导 prefix-token 轴，其后是 layer、head
与 head width。

## 数值 profile

```sh
flagmega import --model "$CHECKPOINT" --full-model \
  --numerical-profile vllm-493bd8323-inductor-level3 \
  --output imported.py
```

默认是 `nncase`。profile 会被记录，之后的 `compile --input` 无法更改它。profile 承诺了什么
见[数值契约](../design/05-numerics-and-gates.md)。

## 完整性报告

目录型 checkpoint 在第一次快照时对每个源文件哈希一次。如果你已经审计过某个 checkpoint，
可以复用结果：

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --checkpoint-integrity-report /path/to/report.json \
  --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

报告必须指向同一个 checkpoint，并包含成功的 SHA-256 记录。报告之后被修改的文件会被拒绝。
摘要复用绑定到 device、inode、size、mtime 与 ctime；被复制或替换的文件不会被当作已审计的
那个。

完整性报告适用于 safetensors **目录**。GGUF 文件在示例需要时由它自身的哈希检查覆盖。

## import 写出什么

`flagmega import` 写两个文件：

| 文件 | 内容 |
| --- | --- |
| `imported.py` | 可执行的 Python checkpoint |
| `imported.script`（或该 dialect 的伴随后缀） | 可读的文本形式 |

两者是同一个 module。编辑与 resume 用 Python 文件；阅读与 review 用文本文件。

## 常见失败

| 报错 | 原因 | 处理 |
| --- | --- | --- |
| 找不到 `config.json` | `--model` 指向了父目录或某个权重文件 | 指向包含 `config.json` 的目录。 |
| `has no layer importer` | 家族不受支持 | 查上表；如果它本该被支持，请带上 config key 提 issue。 |
| `has no full-model importer` | 导入器只实现了 layer 导入 | 在该家族上使用 `--layer`，或换一个带 full-model 导入器的家族。 |
| `Importer dispatch is ambiguous` | registry 条目重叠 | 上报；这是编译器 bug，不是 checkpoint 问题。 |
| `compile --input` 拒绝 token 上界 | 导入后的 tensor 类型已经编码了上界。 | 在导入 checkpoint 时设定上界。 |
| `--numerical-profile does not match the saved IR` | profile 同理 | 用想要的 profile 重新导入。 |

## 下一步

- [编辑与继续](edit-and-resume.md) —— 拿到导入后 IR 的第一件事。
- [第一个模型](../start/first-model.md) —— 同一路径的完整演练。
- [Artifact](artifacts.md) —— 编译产出什么。
