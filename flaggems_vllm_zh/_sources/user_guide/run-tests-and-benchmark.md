# 运行测试与基准

本节介绍如何运行 FlagGems-vLLM 的单元测试、度量覆盖率、执行性能基准,并总结基准结果与 MiniMax M3 算子验证情况。

## 导入冒烟测试

```bash
cd FlagGems-vllm
PYTHONPATH=src python - <<'PY'
import torch
import flag_gems
import flaggems_vllm

flag_gems.enable()
print('torch:', torch.__version__)
print('cuda available:', torch.cuda.is_available())
print('flaggems_vllm 厂商:', flaggems_vllm.vendor_name)
print('flaggems_vllm 设备:', flaggems_vllm.device)
print('grouped_topk:', callable(flaggems_vllm.grouped_topk))
PY
```

## 单元测试

FlagGems-vLLM 的功能测试对照参考实现(vLLM 原生算子、PyTorch 或自定义参考)验证算子正确性。

### 昇腾 dispatch 可复现助手

运行昇腾测试前,先使用该助手验证测试收集并保存完整的节点 ID 列表:

```bash
python tools/repro_ascend_dispatch.py tests/test_unpack_seq.py \
    --output-dir /tmp/flag-gems-vllm-unpack
```

在启用昇腾的主机上,加 `--execute --quick` 会在同一 Python 进程中对相同节点 ID 分别走一次正常 dispatch 和一次强制 TensorView dispatch 到通用实现,并记录每个节点的 pass/fail/skip 结果与路由事件(快路径成功、通用回退、快路径编译错误)。仅收集模式不需要 NPU 执行。

```bash
FLAGGEMS_VENDOR=ascend python tools/repro_ascend_dispatch.py \
    tests/test_unpack_seq.py --execute --quick \
    --output-dir /tmp/flag-gems-vllm-unpack
```

### 收集测试

```bash
cd FlagGems-vllm
PYTHONPATH=src pytest -q tests --collect-only
```

### 快速验证

```bash
PYTHONPATH=src pytest -q tests --quick
```

`--quick` 使用更少的 shape、dtype(通常仅 float16)和更小的张量尺寸,适合快速迭代。

### 完整测试套件

```bash
PYTHONPATH=src pytest -q tests
```

### 单个算子

```bash
PYTHONPATH=src pytest -v tests/test_grouped_topk.py
PYTHONPATH=src pytest -v tests/test_moe_align_block_size.py
PYTHONPATH=src pytest -q tests/test_fused_inv_rope_fp8_quant.py --quick
```

### 测试选项

| 选项 | 含义 |
| --- | --- |
| `--quick` | 减少 shape/dtype,用于快速验证 |
| `--ref {device\|cpu}` | 参考设备(默认 `device`;GPU 参考不可用时使用 `cpu`) |
| `--record` / `--output FILE` | 将测试结果记录为 JSON |
| `-m <marker>` | 仅运行带指定 pytest 标记的测试(如 `-m grouped_topk`) |

### 精度工具

`tests/accuracy_utils.py` 提供:

- `to_reference(tensor)` — 将张量移至参考设备(遵循 `--ref`)
- `gems_assert_equal(result, expected)` — 精确相等
- `gems_assert_close(result, expected, rtol, atol)` — 数值接近
- `gems_assert_shape_equal(result, expected)` — 仅匹配 shape

### 单元测试中的日志断言

除数值正确性外,单元测试还通过 `caplog` 与 `tests.accuracy_utils` 中的辅助函数断言执行确实分发到了 FlagGems-vLLM 的 Triton 实现(或厂商专用实现):

```python
import pytest, torch, flaggems_vllm
import tests.accuracy_utils as utils

@pytest.mark.grouped_topk
@pytest.mark.parametrize("shape", [(16, 64), (64, 128)])
@pytest.mark.parametrize("dtype", [torch.float16, torch.bfloat16])
def test_grouped_topk(shape, dtype, caplog):
    scores = torch.randn(shape, device=flaggems_vllm.device, dtype=dtype)
    entry = flaggems_vllm.grouped_topk
    with caplog.at_level("DEBUG", logger=utils.gems_log_logger(entry)):
        out_weights, out_indices = entry(scores, num_groups=4, topk_group=2, top_k=4)
    assert f"{utils.gems_log_prefix(entry)} GROUPED_TOPK" in caplog.text
    # ... 精度检查
```

使用 `utils.gems_log_prefix(entry)` 而不是硬编码 `"GEMS"`,以保证测试在各厂商后端(NVIDIA、昇腾、海光、沐曦等)上可移植。

### 编写新测试

新增算子时,创建 `tests/test_<op>.py`,使用 `@pytest.mark.<op>` 标记,对代表性 shape 和 dtype 进行参数化,使用 `gems_assert_close` 与参考对比,并测试边界情况(空张量、单位阵、边界条件)。

## 测试覆盖率

覆盖率随算子成熟度变化(根据 `conf/operators.yaml` 机械计算,以每个算子 `stages` 列表最后一项作为其当前阶段):

- **stable(33 个)**:生产算子,shape/dtype/边界覆盖全面(目标 ≥ 90%)。
- **beta(100 个)**:API 稳定的算子,扩展了 shape/dtype 覆盖(目标 ≥ 70%)。
- **alpha(120 个)**:实验性算子,基础覆盖(目标 ≥ 50%)。
- **removed(1 个)**:已从当前版本移除。

覆盖内容包括 shape 覆盖(代表性 vLLM 工作负载 shape)、dtype 覆盖(float16、bfloat16、float32、int8、fp8)以及边界情况。

### HTML 覆盖率报告

```bash
PYTHONPATH=src pytest tests --cov=flaggems_vllm --cov-report=html
open htmlcov/index.html
```

### 各阶段覆盖率目标

- **alpha**:≥ 50%(基础功能)
- **beta**:≥ 70%(扩展 shape/dtype)
- **stable**:≥ 90%(含边界情况的全面覆盖)

## 基准

FlagGems-vLLM 包含由 `benchmark/conftest.py` 中 pytest 选项驱动的综合基准套件。

### 快速开始

```bash
# 收集所有基准
PYTHONPATH=src pytest -q benchmark --collect-only

# 快速冒烟测试
PYTHONPATH=src pytest -q benchmark/test_grouped_topk.py \
    --level core --iter 1 --warmup 1

# 聚焦 MoE / 融合 norm 基准
PYTHONPATH=src pytest -q benchmark/test_moe_align_block_size_triton.py::test_moe_align_block_size_triton \
    --level core --iter 1 --warmup 1
PYTHONPATH=src pytest -q benchmark/test_fused_inv_rope_fp8_quant.py \
    --level core --iter 1 --warmup 1
```

### 基准选项

| 选项 | 含义 |
| --- | --- |
| `--level core`(默认) | `benchmark/core_shapes.yaml` 中的核心 shape |
| `--level comprehensive` | 扩展 shape 覆盖 |
| `--shape_file FILE` | 用自定义 shape YAML 覆盖 |
| `--model-profile FILE` | 加载模型剖析 shape YAML(如 `benchmark/model_shapes/285B.yaml`),增加 **Time Share** 列 |
| `--warmup N` | 预热迭代次数(默认 10) |
| `--iter N` | 测量迭代次数(默认 100) |
| `--dtypes a,b,c` | 逗号分隔的 dtype 列表 |
| `--mode kernel\|operator\|wrapper` | 内核时间 / 算子调用 / 完整包装 |
| `--metrics latency,throughput,memory` | 要报告的指标 |
| `--parallel N` | 在 N 个 GPU 上并行运行 |
| `--record --output FILE` | 记录 JSON 结果(默认 `benchmark_result.json`) |

### Model-profile 模式

`--model-profile` 加载真实模型剖析轨迹中捕获的 shape,并将每个算子的 GPU 时间占比/调用次数作为 **Time Share** 列附加到结果表中,便于权衡内核延迟与真实工作负载权重:

```bash
PYTHONPATH=src pytest -q benchmark/test_fused_add_rms_norm.py \
    --model-profile benchmark/model_shapes/285B.yaml \
    --level core --iter 10 --warmup 5
```

### 加速比计算

```text
SpeedUp = latency_vllm_baseline / latency_flaggems_vllm
```

- **SpeedUp > 1.0**:FlagGems-vLLM 更快
- **SpeedUp < 1.0**:vLLM 基线更快
- **验收目标**:核心 shape 上 SpeedUp ≥ 0.9

### 示例命令

```bash
# 核心 shape,快速验证
PYTHONPATH=src pytest -q benchmark/test_moe_align_block_size_triton.py \
    --level core --iter 10 --warmup 5

# 全面 shape,生产基准
PYTHONPATH=src pytest -q benchmark/test_grouped_topk.py \
    --level comprehensive --iter 100 --warmup 20 \
    --record --output grouped_topk_perf.json

# 指定 dtype
PYTHONPATH=src pytest -q benchmark/test_flash_attention_forward.py \
    --level core --dtypes float16,bfloat16 --iter 50

# 多 GPU
PYTHONPATH=src pytest -q benchmark/test_fused_experts_impl.py \
    --level core --parallel 4
```

## 基准结果

性能结果因后端而异。NVIDIA 调优最成熟(Ampere/Hopper 预置 autotune 配置);AMD 有基线调优;昇腾与其他厂商为实验性,需要 FlagTree。

### 各算子亮点(NVIDIA H100,核心 shape)

#### MoE 算子

| 算子 | 加速比(H100) | 说明 |
|----------|----------------|-------|
| `moe_align_block_size` | 1.2–1.5× | 针对 block_size=32,64,128 预调优 |
| `grouped_topk` | 1.1–1.3× | 针对 n_group=4,8 优化 |
| `fused_experts_impl` | 1.0–1.2× | 融合 matmul + 激活 |

#### 注意力算子

| 算子 | 加速比(H100) | 说明 |
|----------|----------------|-------|
| `flash_attention_forward` | 0.95–1.05× | 与 Flash Attention 2 持平 |
| `flash_attn_varlen_func` | 0.98–1.1× | 变长优化 |
| `triton_unified_attention` | 1.0–1.15× | 多头注意力融合 |

#### 量化

| 算子 | 加速比(H100) | 说明 |
|----------|----------------|-------|
| `per_token_group_quant_fp8` | 1.3–1.6× | 带分组的 FP8 量化 |
| `scaled_int8_quant` | 1.2–1.4× | INT8 对称量化 |

### 基准条件

- **设备**:NVIDIA H100(默认 CI runner)
- **Shapes**:`benchmark/core_shapes.yaml` 中的核心 shape
- **迭代次数**:100(预热 20)
- **基线**:PyTorch 参考实现或 vLLM 原生算子

### 复现结果

```bash
PYTHONPATH=src pytest -q benchmark \
    --level core --iter 100 --warmup 20 \
    --record --output my_results.json
```

## MiniMax M3 支持与量化融合

FlagGems-vLLM 为 MiniMax M3 推理工作负载提供专用算子,覆盖 router GEMM、top-k sigmoid 门控、融合 QK-norm/RoPE/KV-cache 写入、ViT flash attention、OAI MoE(swigluoai_uninterleave)、动态 INT8 融合以及短 INT8 归约。

### 环境变量

`FLAG_GEMS_W8A8_QUANT_FUSION=quant|quant_oai` 为 opt-in,在 import 前读取;默认关闭:

```bash
export FLAG_GEMS_W8A8_QUANT_FUSION=quant
```

### 验证(NVIDIA H100)

- **214 项针对性数值测试**:全部通过,包括 36 项原生 CUDA 缓存写入对比(BF16/E4M3、NHD/HND、三种 rotary 尺寸、三种 token 数)、12 项完整 expert OAI 用例(融合/非融合量化、两种半精度、K1024 累加边界)、可变缓冲区、空输入、tie/NaN 路由、动态 CUDA Graph 输入/序列边界、跨步输入。
- **3 项全图编译边界测试**:通过。
- **6 项现有 W8A8 expert 回归测试**:通过。

### 合成性能(H100)

CUDA Graph 计时:25 次预热,100 次捕获调用,5 次事件采样,2 轮逆序。

| 算子 / shape | 基线(μs) | 候选(μs) | 加速比 |
|---|---:|---:|---:|
| `fp32_router_gemm` [1, 6144, 128] | 7.263 | 2.271 | **3.199×** |
| `fp32_router_gemm` [4, 6144, 128] | 14.172 | 3.489 | **4.061×** |
| `fp32_router_gemm` [8, 6144, 128] | 15.760 | 3.945 | **3.995×** |
| `fp32_router_gemm` [16, 6144, 128] | 16.264 | 5.068 | **3.209×** |
| `fp32_router_gemm` [32, 6144, 128] | 15.375 | 6.997 | **2.197×** |
| `per_token_int8_quant` [1, 6144] | 18.380 | 5.426 | **3.387×** |
| `per_token_int8_quant` [64, 6144] | 33.058 | 5.558 | **5.948×** |
| `per_token_int8_quant` [4096, 6144] | 446.016 | 60.878 | **7.326×** |
| `per_token_int8_quant` [5089, 768] | 66.883 | 12.298 | **5.438×** |
| `per_token_int8_quant` [8192, 768] | 107.506 | 18.474 | **5.819×** |
| `vit_attention` [1, 128, 16, 64] | 6.599 | 5.196 | **1.270×** |
| `vit_attention` [1, 512, 16, 80] | 12.282 | 14.998 | 0.819× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [1, 4, 2, 2, 128] | 3.042 | 3.107 | 0.979× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [64, 4, 2, 2, 128] | 3.573 | 3.410 | 1.048× |
| `fused_minimax_m3_qknorm_rope_kv_insert` [4096, 4, 2, 2, 128] | 21.257 | 35.222 | 0.604× |

说明:router 对比对象是 PyTorch `F.linear`(TF32 关闭),不是原生专用 router;缓存写入在大 prefill batch 上慢于原生 CUDA;D80 shape 上 ViT attention 慢于优化后的 SDPA。

## CI 集成

基准与测试在 CI 中通过 `tools/select_tests.py`(将变更文件映射到测试/基准目标)和 `tools/select_backends.py` 针对变更算子运行。测试以 `--quick` 模式运行以提供快速反馈;完整套件在定时构建中运行。后端 CI 由数据文件(`.github/backends.json`、`.github/backend-capabilities.json`)驱动;后端在其路径变更时(若 `auto_select` 为 true)或维护者添加其 `vendor/*` 标签时运行。

```{note}
- 大多数测试/基准需要与所选后端匹配的 GPU 运行时。
- 建议先使用 `--collect-only` 检查导入与测试发现。
- 使用 `--quick` 进行快速功能验证。
- 使用 `--level core --iter 1 --warmup 1` 进行快速基准冒烟测试。
- 完整基准运行耗时较长,应保留用于性能验证。
```

## 下一步

- [算子列表](../reference/operator_list.md)
- [特性](../overview/features.md)
