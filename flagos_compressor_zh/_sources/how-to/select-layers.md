# 选择层

当你需要仅量化检查点的一部分，或排除应保持未量化的权重时，请有针对性地选择层。

## 前置条件

选择层之前，先运行检查：

```bash
flagos-compressor inspect --input "$INPUT_MODEL"
```

以报告的模块组和检查点权重名称为准。不要仅根据模型名称推断名称。

## 优先选择内置选择器

对于已识别的融合布局和专家权重组，内置选择器比正则表达式更安全。

| 选择器 | 覆盖范围 |
|----------|----------|
| `linear` | 所有已识别的注意力、MLP、共享专家和路由专家线性层 |
| `attention` | Q/K/V/O、MLA 以及其他已识别的注意力投影 |
| `mlp` | 非路由专家的 MLP 线性层 |
| `moe` | 路由专家和共享专家 |
| `moe.routed` | 仅路由专家 |
| `moe.shared` | 仅共享专家 |

```{note}
`linear` 不包括嵌入层或 `lm_head`。
```

## 组合选择器

多个 `--select` 和 `--select-name` 选项会形成并集：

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

预期选择结果：路由专家和注意力投影。

## 按选择器或名称排除

使用排除规则从已选集合中扣除内容：

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-attn-skip-layer0" \
  --select attention \
  --exclude-name '.*\.layers\.0\..*' \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

你也可以排除一个内置组：

```bash
--select moe \
--exclude moe.shared
```

## 按检查点权重名称选择

仅当内置选择器范围过宽时，才使用 `--select-name`：

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select-name '.*\.self_attn\.o_proj\.weight$' \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

正则表达式匹配检查点权重名称。在 POSIX shell 中使用单引号，以避免意外转义。

## 避免拆分融合单元

```{danger}
不要只选择融合推理单元或路由专家权重组的一部分。部分选择可能生成结构无效或无法被推理内核使用的产物。
```

避免拆分：

- MLA 风格的融合对，例如 `q_a_proj` 和 `kv_a_proj_with_mqa`
- 融合专家权重组的 gate/up/down 组
- 路由专家权重组中的部分专家。

对于融合结构，使用 `attention`、`moe` 或 `moe.routed` 等内置选择器。

## 处理辅助索引器权重

某些模型包含 `self_attn.indexer` 辅助模块。如果这些模块被意外选中，请将其排除：

```bash
--exclude-name '.*\.self_attn\.indexer\..*\.weight$'
```

添加排除规则后，务必重新运行 dry-run。

## 验证选择结果

只有完成 dry-run 验证后，选择任务才算完成：

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select-name '<your-pattern>' \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

检查以下内容：

- 已选数量与模型结构一致
- 没有出现 `selectors did not match` 消息
- 没有拆分任何融合对或专家权重组
- 已选层满足位宽、策略和组大小约束
- 校准选择覆盖每个必需的专家，并且校准数据会将 token 路由到每个已选专家
