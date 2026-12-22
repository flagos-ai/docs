# 验证输出

在运行时加载之前验证生成的工件，以便一致地检查文件结构、元数据、分片索引和量化声明。结构验证是更大部署工作流中的一道关口。

## 前提条件

验证前，请确保你已具备：

- 已完成转换或量化的输出目录
- 完整输出目录，而不仅是 `.safetensors` 文件
- 生成时使用的确切命令、recipe、模型修订版本和后端
- 可访问目标推理框架，以便在结构验证后执行运行时检查

## 运行结构验证

验证输出目录：

```bash
flagos-compressor validate --input "$OUTPUT_MODEL"
```

预期结果：

```text
Valid
```

报告或归档结果时保存 JSON 输出：

```bash
flagos-compressor validate \
  --input "$OUTPUT_MODEL" \
  --json > validate-result.json
```

## 检查输出契约

保持整个生成目录完整。不同输出 ABI 所需的方法专用文件不同。

compressed-tensors 输出通常包含：

```text
config.json
model.safetensors.index.json or model.safetensors
model-*.safetensors when indexed
quantization_manifest.json
quantization_report.json
tokenizer files when present
```

原生 GPTQ 或 AutoRound 输出通常包含 `config.json`、`quantize_config.json`、原生 GPTQ 张量和分片，以及生成时的原生索引或单文件权重文件。原生 AWQ 输出通常包含 `config.json`、`quant_config.json`、原生 AWQ 张量和分片，以及生成时的原生索引或单文件权重文件。BF16 转换可能包含 `conversion_report.json`。

```{warning}
不要只发布或复制 `.safetensors` 文件。存在配置、索引或单文件权重、方法元数据、量化元数据以及支持 tokenizer 文件时，请一并保留。
```

目录级契约请参见 [output files reference](../reference/output-files.md)。

## 了解验证会检查什么

验证会检查生成工件的结构和元数据，包括：

- 分片与索引一致性
- 与索引条目对应的实际分片张量
- 存在时声明的总大小
- compressed-tensors 清单声明的权重和 scale
- INT4 和 INT8 存储形状及元数据
- 原生 GPTQ 张量，例如 `qweight`、`qzeros`、`scales` 和 `g_idx`
- 原生 AWQ 张量，例如 `qweight`、`qzeros` 和 `scales`
- `config.json` 中的量化配置和方法元数据
- W8A8 输出支持的动态 token INT8 激活声明
- 源模型保留 tokenizer 和支持文件时的这些文件

验证不会解码打包字来证明半字节或字节码语义。它也不会独立证明物理存储与逻辑形状之间的每一个数学关系，并且无法证明孤立清单条目在所有可能的畸形工件中都有对应张量。

## 了解验证不会检查什么

验证不能证明：

- 目标推理框架能够加载该工件
- 目标加速器具备 W4A16、W8A16、W8A8、GPTQ、AWQ 或 AutoRound 内核
- 运行时选择了预期内核而不是回退路径
- 准确率可接受
- 内存使用、延迟、TTFT、TPOT 或吞吐量满足生产目标
- 张量并行设置正确
- 模型已可用于生产

## 运行运行时加载检查

结构验证之后，在目标运行时中加载模型。运行时必须支持：

1. 读取 `config.json` 及其 `quantization_config` 或原生方法元数据。
1. 加载声明的 compressed-tensors、GPTQ、AWQ 或 AutoRound ABI。
1. 映射确切的模型架构和层名称。
1. 执行所需的 Linear 或 MoE 内核路径，或已验证正确性的回退路径。
1. 使张量并行、KV cache、工作区、通信缓冲区、图捕获和框架开销都能放入可用内存。

兼容 vLLM 环境的在线服务命令示例：

```bash
vllm serve /data/models/flagos-compressor-tests/<MODEL_CASE> \
  --served-model-name <SERVED_MODEL_NAME> \
  --tensor-parallel-size <TP_SIZE> \
  --port <PORT>
```

离线冒烟测试示例：

```python
from vllm import LLM, SamplingParams

model = LLM(
    model="/data/models/flagos-compressor-tests/<MODEL_CASE>",
    tensor_parallel_size=1,
)
outputs = model.generate(
    ["Briefly introduce FlagOS."],
    SamplingParams(temperature=0.0, max_tokens=128),
)
print(outputs[0].outputs[0].text)
```

vLLM 可以在特定的版本、模型、硬件和量化方案组合下支持 compressed-tensors。请参见 [vLLM compressed-tensors integration guide](https://docs.vllm.ai/en/stable/features/quantization/llm_compressor/) 和 [vLLM quantization support matrix](https://docs.vllm.ai/en/stable/features/quantization/)，然后独立验证确切的目标组合。`compressed-tensors` 包描述并存储量化权重，但不会为每个框架或加速器提供内核。

检查运行时日志中的以下内容：

- 是否识别声明的量化方法
- 预期的 W4A16、W8A16、W8A8、GPTQ、AWQ 或 AutoRound 路径
- 兼容的 Dense 或 MoE 内核路径
- 没有意外回退或反量化
- 实际的张量并行和内存设置

如果 vLLM 或其他运行时加载失败，不要仅凭该失败就断定模型文件无效。请检查运行时版本、模型架构映射、硬件支持、驱动和设备运行时以及内核可用性。

## 测试目标平台

使用本地 PyTorch 扩展实际注册的后端名称：

| 目标 | 生成或加载指导 |
|--------|--------------------------------|
| NVIDIA GPU | 使用兼容的 CUDA、PyTorch、驱动和运行时栈，常见为 `--backend cuda --device cuda:0` |
| PPU | 使用 PPU PyTorch 扩展注册的后端和设备标识符 |
| 海光 DCU | 使用 DCU PyTorch 扩展注册的后端和设备标识符 |
| 其他加速器 | 使用实际注册的 PyTorch 后端名称，而不是从厂商名称推断 |

如果目标扩展或量化算子尚未就绪，请在 CPU 或 CUDA 上生成，并将工件复制到目标环境中进行独立的加载、正确性、内存和性能测试。转换和非校准 MSE 可以使用算子级 CPU 回退。校准式 GPTQ、AWQ 和 AutoRound 执行需要可用后端，不会静默回退到 CPU。

## 运行准确性和性能测试

使用相同的模型修订版本、tokenizer、prompt、运行时版本、硬件、张量并行配置和工作负载，将每个候选方案与未量化或 BF16 参考进行比较。

至少记录：

- 任务或评估数据集以及 prompt 格式
- 精确输出对比或分数
- 峰值内存和内存分配设置
- 首 token 时间，即 TTFT
- 每输出 token 时间，即 TPOT
- prompt 和生成吞吐量
- 批大小、序列长度、并发度和张量并行大小
- 内核和回退消息
- 失败、卡住以及长时间运行稳定性

成功的生成命令只是功能性证据。它本身并不是准确性、内存、吞吐量或生产可用性的证据。

## 执行推荐测试矩阵

每个用例都使用新的输出目录。对每个用例运行 `inspect`、空运行、生成、`validate`、运行时加载以及适用的质量测试。

| 用例 | 推荐模型 | 选择范围 | 量化 | 目的 |
|------|-------------------|-----------|--------------|---------|
| B00 | 源 FP4 或 FP8 模型 | 所有已识别的低精度权重 | BF16 转换 | 浮点兼容性和质量参考 |
| D01 | Qwen3.5 Dense | `linear` | W8A16 group-128 | 保守的全 Linear 基线 |
| D02 | Qwen3.5 Dense | `linear` | W4A16 group-32 | 高压缩候选方案 |
| D03 | Qwen3.5 Dense | `linear` | W8A8 通道和 token | INT8 权重和激活内核验证 |
| D04 | Qwen3.5 Dense | `attention` | W8A16 channel | 仅注意力的通道权重量化测试 |
| M01 | Qwen3.5 MoE | `moe.routed` | W4A16 group-32 | 路由专家压缩 |
| M02 | Qwen3.5 MoE | `moe.routed` 和 `attention` | W8A16 group-128 | 专家和注意力联合量化 |
| M03 | Qwen3.5 MoE | `linear` | W8A8 通道和 token | 融合专家展开和全 Linear W8A8 |
| M04 | Qwen3.5 MoE | `moe.routed` | W8A8 通道和 token | 保留其他权重的路由专家 W8A8 |
| S01 | DeepSeek 类 | `linear` | W8A16 group-128 | MLA 加 MLP 和 MoE 冒烟测试 |
| S02 | DeepSeek MoE | `moe.routed` | W4A16 group-32 | 二维专家权重组闭包 |
| S03 | DeepSeek MoE | `moe.routed` 和 `attention` | W8A16 group-128 | MLA 和专家联合量化 |
| S04 | DeepSeek 类 | `linear` | W8A8 通道和 token | W8A8 加载探索 |
| I01 | 带有 `self_attn.indexer` 的模型 | `attention` 和 `moe`，排除 indexer | W8A8 通道和 token | 将辅助 indexer 权重排除在通用路径之外 |

D04 策略对普通注意力权重使用 W8A16 channel，并省略 `--group-size`。W8A16 channel 仍不适用于路由 MoE；那里请使用 W8A16 group。使用完整 W8A8 组合时允许 W8A8 路由 MoE。不要为了组合用例而对已生成的 compressed-tensors 工件再次运行量化。每个用例都应从原始源 checkpoint 开始。

## 发布验收检查清单

对于发布给用户的每个候选方案：

- [ ] Save source model name, revision, and directory integrity information.
- [ ] Save the actual `git rev-parse HEAD` output.
- [ ] Save `inspect --json` output.
- [ ] Save the complete command line or recipe.
- [ ] Confirm `unmatched quantized: 0` in dry-run output.
- [ ] Explain any CPU fallback in the generation report.
- [ ] Confirm `validate` returns `Valid`.
- [ ] Preserve the manifest and report when the compressed-tensors path emits them.
- [ ] Complete BF16 or floating-point A/B accuracy testing in the same runtime stack.
- [ ] Complete actual loading tests on each target platform, including NVIDIA GPU, PPU, and Haiguang DCU when those targets are claimed.
- [ ] Record inference framework, PyTorch, driver, and device runtime versions.
- [ ] Record the selected kernels and any fallback path.
- [ ] Complete memory, TTFT, TPOT, throughput, and stability tests.
- [ ] Complete expert and multi-device communication tests for Qwen3.5 MoE.
- [ ] Confirm actual MLA and expert selection counts for DeepSeek-class models.
- [ ] Keep the original source and previous stable artifact for rollback.

## 编写可复现的支持结论

不要只报告某个模型或芯片受支持。请记录确切的证据边界：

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

这种格式区分了五种不同声明：工具生成了工件、工件通过了结构验证、运行时加载了它、目标硬件使用了受支持的内核路径，以及测得的质量和性能达到了声明目标。

## 回退处理

如果结构验证通过但运行时加载失败：

1. 验证推理框架是否支持声明的 `quantization_config` 或原生方法元数据。
1. 检查 PyTorch、驱动、设备运行时和框架版本。
1. 确认目标硬件具备匹配的内核。
1. 检查模型架构和张量名称映射。
1. 测试更小的张量并行设置和内存限制。
1. 当 `quantization_report.json` 存在时，将运行时日志与其进行比较。
1. 仅将 CPU 回退视为功能性证据。它不能证明加速器性能或部署兼容性。
