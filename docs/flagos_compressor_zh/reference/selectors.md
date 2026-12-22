# 选择器参考

层选择器文档。

## Built-in selectors

| 选择器 | 覆盖范围 |
|----------|----------|
| `linear` | 所有已识别的注意力、MLP、共享专家和路由专家线性层 |
| `attention` | Q/K/V/O、MLA 和其他已识别的注意力投影 |
| `mlp` | 非路由专家 MLP 线性层 |
| `moe` | 路由专家 + 共享专家 |
| `moe.routed` | 仅路由专家 |
| `moe.shared` | 仅共享专家 |

```{note}
`linear` 选择器不包括嵌入或 `lm_head`。
```

## 选择器用法

### 单个选择器

```bash
--select linear
```

### 多个选择器

```bash
--select moe.routed \
--select attention
```

### 选择器排除

```bash
--select moe \
--exclude moe.shared
```

## 按名称选择

### 按模式选择

```bash
--select-name '.*\.self_attn\.q_proj\.weight$'
```

### 按模式排除

```bash
--exclude-name '.*\.layers\.0\..*'
```

## 选择语义

### 并集操作

```bash
--select attention
--select mlp
# Result: attention + mlp
```

### 差集操作

```bash
--select linear
--exclude-name '.*\.layers\.0\..*'
# Result: all linear layers except layer 0
```

### 优先顺序

1. 按 `--select` 和 `--select-name` 选择
1. 移除 by `--exclude` and `--exclude-name`

## 模式示例

### 注意力投影

```bash
# All attention projections
--select attention

# Only query projections
--select-name '.*\.self_attn\.q_proj\.weight$'

# All except first layer attention
--select attention
--exclude-name '.*\.layers\.0\.self_attn\..*'
```

### MLP 层

```bash
# All MLP
--select mlp

# Only gate projections
--select-name '.*\.mlp\.gate_proj\.weight$'
```

### MoE 专家

```bash
# All routed experts
--select moe.routed

# All experts (routed + shared)
--select moe
```

## 约束

### 融合结构

- 不要选择部分融合对。
- 不要选择部分专家库。
- 对融合结构使用内置选择器。

### 试运行验证

始终使用试运行进行验证：

```bash
flagos-compressor quantize \
  --input "$MODEL" \
  --output "$OUTPUT" \
  --select <your-selector> \
  --bits 8 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

验证以下内容：

- 匹配数量正确。
- 没有出现 `selectors did not match` 警告。