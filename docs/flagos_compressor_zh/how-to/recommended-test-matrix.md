# 运行推荐测试矩阵

本指南保留完整的模型和部署工作流。每个用例都使用新的输出目录，并且每次量化运行都从原始源 checkpoint 开始。

## 通用设置

记录源模型名称、修订版本、目录完整性信息、FlagOS-Compressor 提交、后端、设备、命令或 recipe、检查 JSON、空运行输出和验证 JSON。

```bash
MODEL_QWEN_DENSE=/data/models/qwen3.5-dense
MODEL_QWEN_MOE=/data/models/qwen3.5-moe
MODEL_DEEPSEEK=/data/models/deepseek
MODEL_OUTPUT_ROOT=/data/models/flagos-compressor-tests

git rev-parse HEAD
flagos-compressor inspect --input "$MODEL_QWEN_DENSE" --json > qwen3.5-dense-inspect.json
```

源目录必须与输出目录分离。建议每个用例使用新的空输出目录，以免旧分片、索引、清单或配置文件污染结果。

## 用例概览

| 用例 | 模型 | 选择范围 | 策略 | 目的 | 优先级 |
|------|-------|-----------|--------|---------|----------|
| B00 | 源 FP4 或 FP8 | 所有已识别的低精度权重 | BF16 转换 | 浮点兼容性和质量参考 | 适用时必需 |
| D01 | Qwen3.5 Dense | `linear` | W8A16 group-128 | 保守基线 | 必需 |
| D02 | Qwen3.5 Dense | `linear` | W4A16 group-32 | 高压缩候选项 | 必需 |
| D03 | Qwen3.5 Dense | `linear` | W8A8 通道/token | INT8 权重和激活内核 | 必需 |
| D04 | Qwen3.5 Dense | `attention` | W8A16 channel | 普通注意力通道权重量化测试 | 可选 |
| M01 | Qwen3.5 MoE | `moe.routed` | W4A16 group-32 | 路由专家压缩 | 必需 |
| M02 | Qwen3.5 MoE | `moe.routed` 和 `attention` | W8A16 group-128 | 专家和注意力联合量化 | 必需 |
| M03 | Qwen3.5 MoE | `linear` | W8A8 通道/token | 融合专家展开和全 Linear W8A8 | 必需 |
| M04 | Qwen3.5 MoE | `moe.routed` | W8A8 通道/token | 路由专家 W8A8 | 可选 |
| S01 | DeepSeek 类 | `linear` | W8A16 group-128 | MLA、MLP 和 MoE 冒烟测试 | 必需 |
| S02 | DeepSeek MoE | `moe.routed` | W4A16 group-32 | 二维专家权重组闭包 | 必需 |
| S03 | DeepSeek MoE | `moe.routed` 和 `attention` | W8A16 group-128 | MLA 和专家联合量化 | 必需 |
| S04 | DeepSeek 类 | `linear` | W8A8 通道/token | W8A8 加载探索 | 可选 |
| I01 | 带有 `self_attn.indexer` 的模型 | `attention` 和 `moe`，排除 indexer | W8A8 通道/token | 将辅助 indexer 权重排除在通用路径之外 | 适用时必需 |

对每个用例运行 `inspect`、空运行、生成、`validate`、运行时加载以及适用的准确性、内存、性能和稳定性测试。

## B00：将 FP4 或 FP8 转换为 BF16

仅当检查识别出受支持的 MXFP4 或块 FP8 张量时，才运行此用例：

```bash
flagos-compressor convert \
  --input /data/models/source-low-precision \
  --output "$MODEL_OUTPUT_ROOT/source-bf16" \
  --backend cuda \
  --dry-run

flagos-compressor convert \
  --input /data/models/source-low-precision \
  --output "$MODEL_OUTPUT_ROOT/source-bf16" \
  --backend cuda

flagos-compressor validate \
  --input "$MODEL_OUTPUT_ROOT/source-bf16"
```

如果源是 BF16、FP16 或 FP32，`No supported FP8/FP4 tensors were found` 是预期结果，源模型可直接作为浮点参考。

## D01-D04：Qwen3.5 Dense

先运行空运行，然后在不带 `--dry-run` 的情况下重复同一命令。

### D01：W8A16 group-128

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a16-g128" \
  --select linear \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

### D02：W4A16 group-32

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w4a16-g32" \
  --select linear \
  --bits 4 \
  --activation-bits 16 \
  --strategy group \
  --group-size 32 \
  --backend cuda \
  --dry-run
```

### D03：W8A8 通道/token

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_DENSE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-dense-w8a8" \
  --select linear \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

不要为 W8A8 传递 `--group-size`。

### D04：仅注意力 W8A16 channel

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

W8A16 channel 适用于普通 Linear 和注意力权重。它不适用于路由 MoE 权重。

## M01-M04：Qwen3.5 MoE

可识别 `qwen3_5_moe`、`qwen3_5_moe_text`、`Qwen3_5MoeForConditionalGeneration` 和 `Qwen3_5MoeForCausalLM` 的 Qwen3.5-MoE 布局。受支持的融合权重组具有逻辑形状 `[num_experts, out_features, in_features]`，其中 `gate_up_proj` 沿输出维度拆分。

### M01：路由专家 W4A16

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-routed-w4a16-g32" \
  --select moe.routed \
  --bits 4 \
  --activation-bits 16 \
  --strategy group \
  --group-size 32 \
  --backend cuda \
  --dry-run
```

### M02：路由专家和注意力 W8A16

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-routed-attn-w8a16-g128" \
  --select moe.routed \
  --select attention \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

### M03：所有已识别 Linear 权重 W8A8

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-w8a8" \
  --select linear \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

### M04：路由专家 W8A8

```bash
flagos-compressor quantize \
  --input "$MODEL_QWEN_MOE" \
  --output "$MODEL_OUTPUT_ROOT/qwen3.5-moe-routed-w8a8" \
  --select moe.routed \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

融合专家的 gate、up 和 down 投影必须作为完整单元被选择。未选中的普通浮点权重保持不变；未选中的源低精度权重在默认策略下转换为 BF16。

## S01-S04：DeepSeek 类模型

DeepSeek 类模型可能包含 `wq`、`wk`、`wv`、`wo`、`q_a_proj`、`q_b_proj`、`kv_a_proj_with_mqa`、`kv_b_proj`、`wq_a`、`wq_b`、`wkv_a` 和 `wkv_b` 等 MLA 投影。使用内置选择器以保持融合投影闭包。

### S01：所有已识别 Linear 权重 W8A16

```bash
flagos-compressor quantize \
  --input "$MODEL_DEEPSEEK" \
  --output "$MODEL_OUTPUT_ROOT/deepseek-w8a16-g128" \
  --select linear \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

### S02：路由专家 W4A16

```bash
flagos-compressor quantize \
  --input "$MODEL_DEEPSEEK" \
  --output "$MODEL_OUTPUT_ROOT/deepseek-routed-w4a16-g32" \
  --select moe.routed \
  --bits 4 \
  --activation-bits 16 \
  --strategy group \
  --group-size 32 \
  --backend cuda \
  --dry-run
```

### S03：路由专家和注意力 W8A16

```bash
flagos-compressor quantize \
  --input "$MODEL_DEEPSEEK" \
  --output "$MODEL_OUTPUT_ROOT/deepseek-routed-attn-w8a16-g128" \
  --select moe.routed \
  --select attention \
  --bits 8 \
  --activation-bits 16 \
  --strategy group \
  --group-size 128 \
  --backend cuda \
  --dry-run
```

### S04：所有已识别 Linear 权重 W8A8

```bash
flagos-compressor quantize \
  --input "$MODEL_DEEPSEEK" \
  --output "$MODEL_OUTPUT_ROOT/deepseek-w8a8" \
  --select linear \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

只有在检查、空运行、验证、运行时加载和准确性测试全部通过后，才将 S04 标记为支持某个特定模型变体。

## I01：排除辅助 indexer 权重

检查 indexer 权重：

```bash
rg 'self_attn\.indexer' \
  "${INPUT_MODEL}/model.safetensors.index.json"
```

对于包含这些权重的模型，请将它们从宽泛的注意力和 MoE 选择中排除：

```bash
flagos-compressor quantize \
  --input "${INPUT_MODEL}" \
  --output "${OUTPUT_MODEL}" \
  --select attention \
  --select moe \
  --exclude-name '.*\.self_attn\.indexer\..*\.weight$' \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  --dry-run
```

计划验证后，可以在后台运行同一命令：

```bash
nohup flagos-compressor quantize \
  --input "${INPUT_MODEL}" \
  --output "${OUTPUT_MODEL}" \
  --select attention \
  --select moe \
  --exclude-name '.*\.self_attn\.indexer\..*\.weight$' \
  --bits 8 \
  --activation-bits 8 \
  --strategy channel \
  --backend cuda \
  > quantize-indexer-w8a8.log 2>&1 &

tail -f quantize-indexer-w8a8.log
```

该排除只影响量化选择。未选中的浮点 indexer 权重保持浮点；未选中的源低精度 indexer 权重遵循未选中权重策略。

## YAML recipes

MSE recipes 仍受支持：

```yaml
version: 1
bits: 4
activation_bits: 16
strategy: group
method: mse
group_size: 32
n_candidates: 200
chunk_size: 4096
select:
  - linear
unselected:
  strategy: convert
  format: bf16
```

```yaml
version: 1
bits: 8
activation_bits: 16
strategy: group
method: mse
group_size: 128
n_candidates: 200
chunk_size: 1024
select:
  - moe.routed
  - attention
unselected:
  strategy: convert
  format: bf16
```

```yaml
version: 1
bits: 8
activation_bits: 8
strategy: channel
method: mse
n_candidates: 200
chunk_size: 1024
select:
  - linear
unselected:
  strategy: convert
  format: bf16
```

W8A8 recipes 必须省略 `group_size`。CLI 标量值会覆盖 recipe 值；CLI 和 recipe 选择器会合并。请将 recipe 与源修订版本和命令一起归档。

## 运行时和平台测试

BF16 转换输出是普通的 Hugging Face safetensors 目录。量化输出要求目标运行时支持声明的 `compressed-tensors` schema、模型映射、Linear 和 MoE 内核以及硬件执行路径。

独立测试每个声明的目标：

| 目标 | 指导 |
|--------|----------|
| NVIDIA GPU | 使用匹配的 CUDA、PyTorch、驱动和运行时栈，常见为 `--backend cuda --device cuda:0` |
| PPU | 使用 PPU PyTorch 扩展注册的后端和设备标识符 |
| 海光 DCU | 使用 DCU PyTorch 扩展注册的后端和设备标识符 |

工件可以在 CPU 或 CUDA 上生成并复制到另一个平台，但每个目标仍需要独立的加载、正确性、内存和性能测试。生成成功和 CPU 回退不能证明部署支持。

## 发布验收

- [ ] Source model name, revision, and directory integrity recorded.
- [ ] Actual `git rev-parse HEAD` recorded.
- [ ] `inspect --json` saved.
- [ ] Complete command or recipe saved.
- [ ] Dry-run reports `unmatched quantized: 0`.
- [ ] CPU fallback is explained in the report.
- [ ] `validate` returns `Valid`.
- [ ] Manifest and report are preserved when emitted.
- [ ] BF16 or float reference A/B accuracy test completed.
- [ ] Loading tested on every claimed target platform.
- [ ] Inference framework, PyTorch, driver, and device runtime versions recorded.
- [ ] Kernel and fallback path recorded.
- [ ] Memory, TTFT, TPOT, throughput, and stability measured.
- [ ] Qwen3.5-MoE expert and multi-device communication tests completed.
- [ ] DeepSeek MLA and expert selection counts confirmed.
- [ ] Original source and previous stable artifact retained for rollback.

## 可复现的支持结论

```text
On FlagOS-Compressor <commit>, model <name@revision> was processed with case <ID>
and produced a <W4A16/W8A16/W8A8> compressed-tensors artifact. Inspect, dry-run,
and validate passed. The artifact loaded on <NVIDIA GPU/PPU/Haiguang DCU model>
with <card count>, <inference framework version>, and <PyTorch and device runtime
versions>. On <dataset>, the accuracy change from the BF16 reference was <result>.
Peak memory changed by <result>. TTFT, TPOT, and throughput were <results>.
Kernel fallback was <none or description>. This conclusion applies only to the
specified model revision, recipe, workload, and software and hardware versions.
```

此表述区分了工件生成、结构有效性、运行时加载、内核支持以及测得的质量或性能。
