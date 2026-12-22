# 处理模型家族

使用模型家族检查，为 Dense、MoE、DeepSeek 类以及特殊 checkpoint 布局选择安全的选择器、量化方案和验证范围。

## 前提条件

选择家族工作流之前：

- run `flagos-compressor inspect --input "$MODEL"`
- 为大型或不熟悉的 checkpoint 保存 JSON 检查输出
- 识别模型是 Dense、标准 MoE、融合 MoE、DeepSeek 类，还是包含 `self_attn.indexer` 等辅助模块
- 在写入权重之前将每条命令都作为空运行执行

## 处理 Dense 模型

对标准注意力加门控 MLP 架构使用 Dense 检查。

从保守的 W8A16 group 基线开始：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

仅在基线有效后再测试其他方案：

| 用例 | 选择范围 | 量化 | 目的 |
|------|-----------|--------------|---------|
| D01 | `linear` | W8A16 group-128 | 保守基线 |
| D02 | `linear` | W4A16 group-32 | 高压缩候选方案 |
| D03 | `linear` | W8A8 通道/token | INT8 激活内核验证 |
| D04 | `attention` | W8A16 channel | 仅注意力的通道权重量化测试 |

W8A16 channel 适用于普通 Dense Linear 和注意力权重。它不适用于路由 MoE 权重。Dense 模型在检查时不应报告路由专家数量。

对于 D04，省略 `--group-size`：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-attn-w8a16-channel" \
  --select attention \
  --bits 8 \
  --activation-bits 16 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

## 处理 MoE 模型

使用 MoE 选择器以保持专家结构完整。

对于路由专家压缩：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-routed-w4a16-g32" \
  --select moe.routed \
  --bits 4 \
  --strategy group \
  --group-size 32 \
  --backend cuda \
  --dry-run
```

对于路由专家加注意力：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-routed-attn-w8a16-g128" \
  --select moe.routed \
  --select attention \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

```{important}
不要使用手写正则只选择融合专家权重组的一部分。融合专家模块中的 gate、up 和 down 投影必须一起选择。不要只选择路由专家权重组的一部分。
```

## 处理 Qwen3.5 MoE 模型

该实现可识别 Qwen3.5 MoE 模型类型 `qwen3_5_moe` 和 `qwen3_5_moe_text`，以及 `Qwen3_5MoeForConditionalGeneration` 和 `Qwen3_5MoeForCausalLM` 等模型类。

受支持的融合专家权重组具有如下逻辑形状：

```text
[num_experts, out_features, in_features]
```

`gate_up_proj` 沿输出维度拆分。融合 W8A8 权重组可能会展开为面向加载器的名称，例如 `experts.<id>.<projection>.weight` 和 `experts.<id>.<projection>.weight_scale`。不要仅根据模型名称推断此布局。请在 `inspect` 和空运行输出中确认布局识别、形状推断和完整权重组数量。未知或不一致的融合布局必须被拒绝，而不是猜测。

## 处理 DeepSeek 类模型

DeepSeek 类模型可能包含 MLA 风格的注意力名称以及标准或融合专家布局。可识别的投影叶节点可能包括：

- `wq`, `wk`, `wv`, `wo`
- `q_a_proj`, `q_b_proj`
- `kv_a_proj_with_mqa`, `kv_b_proj`
- `wq_a`, `wq_b`, `wkv_a`, `wkv_b`
- `kv_proj`, `o_b_proj`
- `in_proj_qkv`, `in_proj_qkvz`, `in_proj_ba`, `in_proj_z`, `in_proj_b`, `in_proj_a`

这些投影叶节点会被分类器识别，但模型专用支持由 `inspect` 和空运行计划决定。对于不熟悉的 DeepSeek 变体，请以这些输出为准。

使用内置选择器，而不是只选择 MLA 对的一半：

```bash
flagos-compressor quantize \
  --input "$MODEL_DEEPSEEK" \
  --output "$MODEL_OUTPUT_ROOT/deepseek-routed-attn-w8a16-g128" \
  --select moe.routed \
  --select attention \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

二维路由专家权重组可能使用 `experts.<id>.gate_proj`、`up_proj` 和 `down_proj`，或 `w1`、`w2` 和 `w3` 等名称。完整的 gate/up/down 集合以及每个被选中的专家都必须保持闭合。融合注意力单元和融合专家权重组必须作为完整推理单元被选择。

某些 DeepSeek 变体包含 `self_attn.indexer`。可以通过以下方式缩小宽泛的注意力选择范围：

```bash
flagos-compressor quantize \
  --input "$INPUT_MODEL" \
  --output "$OUTPUT_MODEL" \
  --select attention \
  --select moe \
  --exclude-name '.*\\.self_attn\\.indexer\\..*\\.weight$' \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

某些 DeepSeek-V4 compressor 或 indexer 模块会被特殊分类，不会成为普通 linear 选择。始终使用空运行输出验证实际集合。

## 验证每个家族用例

生成后，验证每个输出：

```bash
flagos-compressor validate --input "$MODEL_OUTPUT_ROOT/<output-directory>"
```

然后在目标运行时中加载输出，并运行特定任务的准确性、内存和吞吐量检查。

## 回退处理

如果无法安全识别模型家族：

- 缩小选择范围并重新运行空运行
- 对于融合结构，优先使用内置选择器而不是正则表达式
- 不要将一个模型的融合 MoE 布局强行套用到另一个模型
- 在处理未知融合专家 ABI 之前，先添加并测试显式布局支持
