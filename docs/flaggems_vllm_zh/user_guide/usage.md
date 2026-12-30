# 使用 FlagGems-vLLM 算子

安装 FlagGems-vLLM 后,可在 Python 中直接调用其优化算子。本节介绍基本用法、vllm-plugin-fl 集成、非 NVIDIA 后端配置以及调试方法。

## 对 FlagGems 的依赖

**FlagGems-vLLM 依赖 FlagGems**,部分算子在内部调用 FlagGems 算子(例如多头计算 `mhc_pre`、后端专用量化矩阵乘 `bmm_w8a8_int8`、缓存写入 `reshape_and_cache_flash` 在执行时会调用 `flag_gems.bmm_out`、`flag_gems.mm_w8a8_int8`、`torch.ops.flag_gems.*`)。

使用 FlagGems-vLLM 算子前,务必先调用 `flag_gems.enable()` 以初始化 FlagGems 的算子注册并确保正确调度。

## 基本用法

所有算子从 `flaggems_vllm` 包导出。推荐的调用方式是直接调用(`flaggems_vllm.<op>()`);FlagGems-vLLM **不**支持 PyTorch 调度注册,也**不**提供 `flaggems_vllm.use_gems`。

```python
import torch
import flag_gems
import flaggems_vllm

# 必须:启用 FlagGems 通用算子替换
flag_gems.enable()

# 1. MoE token 对齐
topk_ids = torch.randint(0, 16, (128, 2), device='cuda', dtype=torch.int32)
sorted_ids, expert_ids, num_tokens = flaggems_vllm.moe_align_block_size(
    topk_ids=topk_ids,
    block_size=32,
    num_experts=16,
)

# 2. MoE 路由分组 topk
scores = torch.randn((8, 16), device="cuda", dtype=torch.float32)
topk_weights, topk_ids = flaggems_vllm.grouped_topk(
    scores,
    n_group=4,
    topk_group=2,
    topk=2,
    renormalize=True,
)

# 3. Flash Attention
q = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
k = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
v = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
output = flaggems_vllm.flash_attention_forward(q, k, v, causal=True)

# 4. 融合 add + RMS norm
hidden = torch.randn((128, 4096), device='cuda', dtype=torch.float16)
residual = torch.randn((128, 4096), device='cuda', dtype=torch.float16)
weight = torch.randn((4096,), device='cuda', dtype=torch.float16)
output = flaggems_vllm.fused_add_rms_norm(hidden, residual, weight, eps=1e-6)
```

### 查看导出的算子

```python
import flaggems_vllm

ops = flaggems_vllm.ops.__all__
print(f"可用算子数: {len(ops)}")
print(ops[:10])  # 前 10 个
```

### 查看设备与后端

```python
import flaggems_vllm
from flaggems_vllm import runtime

print(f"厂商: {flaggems_vllm.vendor_name}")   # 例如 'nvidia'
print(f"设备: {flaggems_vllm.device}")         # 例如 'cuda'
print(f"设备数: {runtime.device.device_count}")
```

### C++ 原生扩展

FlagGems-vLLM 包含通过 pybind11 编译的可选 C++ 算子。运行时启用:

```bash
export USE_C_EXTENSION=1
```

```python
import flaggems_vllm
print("C++ 扩展可用:", flaggems_vllm.config.has_c_extension)
print("C++ 扩展已启用:", flaggems_vllm.config.use_c_extension)
```

### 错误处理

FlagGems-vLLM 算子对不支持的配置(dtype、shape、后端)抛出 `NotImplementedError`,而不是静默回退到 PyTorch 计算。这是设计如此(`NO_TORCH_COMPUTE_FALLBACK`):

```python
try:
    result = flaggems_vllm.some_operator(unsupported_args)
except NotImplementedError as e:
    print(f"不支持的配置: {e}")
    # 显式处理回退
```

### 算子类别

FlagGems-vLLM 算子分为以下类别(完整 254 个算子见[算子列表](../reference/operator_list.md)):

- **MoE**:`moe_align_block_size`、`grouped_topk`、`fused_experts_impl`、`dispatch_fused_moe_kernel`、`moe_sum`、`topk_softmax`、`topk_sigmoid`
- **注意力**:`flash_attention_forward`、`flash_attn_varlen_func`、`flash_mla`、`triton_unified_attention`、`sparse_attn_triton`、`parallel_nsa`、`concat_and_cache_mla`
- **量化**:`per_token_group_quant_fp8`、`scaled_int8_quant`、`fp8_fp4_mqa_logits`、`act_quant_triton`、`triton_scaled_mm`
- **融合内核**:`fused_add_rms_norm`、`fused_inv_rope_fp8_quant`、`fused_q_kv_rmsnorm`、`gelu_and_mul`、`silu_and_mul`
- **RoPE**:`apply_rotary_pos_emb`、`mrope`
- **Flash Linear Attention (FLA)**:`chunk_kda`、`chunk_gated_delta_rule`、`fused_recurrent_gated_delta_rule`、`parallel_nsa_compression`
- **DSA / 稀疏注意力**:`bucket_sort_topk`、`flash_mla_sparse_fwd`、`fused_kv_compress_norm_rope_insert_sparse_attn_cutedsl`
- **模型专用**:`qwen4_*`、`stage_deepseek_v4_*` / `fused_deepseek_v4_*`、`rwkv_*`、`fp32_router_gemm` / `fused_minimax_m3_*`(MiniMax M3)

## vLLM 插件集成

FlagGems-vLLM 与 [vllm-plugin-fl](https://github.com/flagos-ai/vllm-plugin-fl)(FlagOS 的 vLLM 插件层)无缝协作。

### 架构

```text
vLLM(推理引擎)
    ↓
vllm-plugin-fl(插件层)
    ↓
    ├─→ flag_gems.enable()        (通用 PyTorch 算子)
    └─→ flaggems_vllm.<op>()      (vLLM 专用融合内核)
```

### 安装

按顺序安装三个组件:

```bash
# 1. FlagGems(通用算子,版本 5.4.0)
pip install flag-gems==5.4.0 --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/

# 2. FlagGems-vLLM(vLLM 算子)
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm && pip install --no-build-isolation -e . && cd ..

# 3. vllm-plugin-fl(插件层)
git clone https://github.com/flagos-ai/vllm-plugin-fl.git
cd vllm-plugin-fl && pip install --no-build-isolation -e .
```

### 激活插件

若安装了多个 vLLM 插件,选择 FlagOS:

```bash
export VLLM_PLUGINS=fl
```

插件在 vLLM 初始化时自动激活。

### 使用示例

```python
from vllm import LLM, SamplingParams

# VLLM_PLUGINS=fl 时插件自动激活
llm = LLM(model="meta-llama/Llama-2-7b-hf")

prompts = [
    "Hello, my name is",
    "The president of the United States is",
]
sampling_params = SamplingParams(temperature=0.8, top_p=0.95)

outputs = llm.generate(prompts, sampling_params)
for output in outputs:
    print(output.outputs[0].text)
```

### 通过插件选择后端

插件遵循 `DNN_VENDOR` 环境变量:

```bash
export DNN_VENDOR=nvidia     # 默认
export DNN_VENDOR=amd
export DNN_VENDOR=ascend
```

### 验证插件使用

```python
import os
os.environ["VLLM_PLUGINS"] = "fl"

from vllm import LLM
import logging
logging.basicConfig(level=logging.DEBUG)

llm = LLM(model="meta-llama/Llama-2-7b-hf")
# 在日志中检查 FlagGems-vLLM 算子调用
```

## 非 NVIDIA 后端

FlagGems-vLLM 支持 **17 种硬件后端**(NVIDIA + 16 种非 NVIDIA)。成熟度矩阵见[特性](../overview/features.md#支持的硬件后端)。

### 支持的后端

- **AMD**:基于 ROCm 的 GPU
- **昇腾(Ascend,华为)**:Ascend 910B 及更新版本(950DT/A5)
- **寒武纪**:MLU 系列
- **燧原**:GCU 系列
- **海光**:DCU 系列(DTK 26.10)
- **天数智芯**:CoreX 系列
- **昆仑芯**(百度):XPU 系列
- **沐曦**:C 系列加速器(MACA 3.8.10)
- **摩尔线程**:MTT GPU(MUSA 5.20)
- **AIPU**、**ARM**、**壁仞**、**进迭时空**、**日出**、**平头哥**(PPU)、**清微**

EVAS/EPOCH100 **规划中(FEP-0218,Provisional)**,当前不可用。

完整后端源码见 `src/flaggems_vllm/runtime/backend/`。

### 后端选择

**自动检测**(默认):

```python
import flaggems_vllm
print(f"检测到的厂商: {flaggems_vllm.vendor_name}")
print(f"设备: {flaggems_vllm.device}")
```

**通过环境变量手动覆盖**(必须在 import 前设置):

```bash
export DNN_VENDOR=amd
# 或
export FLAGGEMS_VENDOR=ascend
python your_script.py
```

### AMD(ROCm)

```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm6.0
export DNN_VENDOR=amd
```

Triton 在 ROCm 上开箱即用。

### 华为昇腾

需要 Ascend CANN 工具包与 Torch-NPU。经验证的 profile 为 `src/flaggems_vllm/backends.yaml` 中的 `ascend-cann900`(或 `ascend-cann850`):

```bash
bash tools/setup.sh ascend
```

昇腾推荐使用 FlagTree(OpenAI Triton 支持有限);profile 固定了匹配的 `flagtree` 构建。

#### 使用 vLLM-Ascend 自定义算子的测试

稀疏 Flash Attention 测试与基准以 vLLM-Ascend 为参考,需显式启用其 pytest 插件:

```bash
python -m pytest -p tools.ascend.pytest_custom_ops -q tests/test_sparse_flash_attention.py
python -m pytest -p tools.ascend.pytest_custom_ops -q benchmark/test_sparse_flash_attention.py
```

`tools/run_tests.py` 在 Ascend `sparse_flash_attention` worker 上自动启用此插件。

### 其他厂商

每个厂商通常需要:

1. 厂商专用 PyTorch 构建或插件
2. Triton 或 FlagTree 编译器
3. 设置 `DNN_VENDOR` 环境变量

在已提供 torch/triton/vLLM 的厂商镜像内,使用:

```bash
bash tools/setup.sh --no-venv <backend>
```

常用别名:`nvidia`、`ascend`、`hygon`、`metax`、`iluvatar`、`mthreads`、`cambricon`、`enflame`、`kunlunxin`、`thead`、`tsingmicro`、`biren`、`spacemit`、`sunrise`、`amd`。

### 编译器选择

- **OpenAI Triton**:NVIDIA、AMD(ROCm)
- **FlagTree**:通过厂商专用代码生成支持全部 17 种后端;TLE 快路径必需

```bash
# 安装后端固定的编译器
bash tools/setup.sh ascend

# 环境已就绪时强制指定编译器
COMPILER=flagtree bash tools/setup.sh --no-venv ascend
COMPILER=triton   bash tools/setup.sh --no-venv ascend
```

### 非 NVIDIA 后端排障

**后端未检测到**:

```python
import torch
print(torch.cuda.is_available())

# 昇腾
import torch_npu
print(torch_npu.npu.is_available())
```

自动检测失败时显式设置 `DNN_VENDOR`。

**算子失败**:部分算子可能在所有后端上都可用;检查 `conf/operators.yaml` 中的后端限制;算子对不支持的配置抛出 `NotImplementedError`。

**性能问题**:验证 PyTorch 使用的设备是否正确、autotune 配置是否存在(`ls src/flaggems_vllm/runtime/backend/_<vendor>/tune_configs.yaml`),使用厂商专用 profiler 进行剖析。

## 调试与日志

### 启用 debug 日志

```python
import logging
logging.basicConfig(level=logging.DEBUG)
import flaggems_vllm
```

仅输出 FlagGems-vLLM 的日志:

```python
import logging
logger = logging.getLogger('flaggems_vllm')
logger.setLevel(logging.DEBUG)
handler = logging.StreamHandler()
handler.setLevel(logging.DEBUG)
logger.addHandler(handler)
```

### 常见问题

**1. NotImplementedError** — 不支持的 dtype、shape 或后端。设计如此;实现对应支持或显式处理回退。

**2. 数值差异** — 用 `gems_assert_close`(rtol/atol)检查容差,核对输入 shape/dtype/范围,用更简单的输入测试。

**3. 性能低于预期** — 基准前预热(10+ 次迭代),检查 autotune 配置是否存在,用 Triton/Nsight/PyTorch profiler 剖析。

**4. 导入错误** — 在 `src/flaggems_vllm/ops/__init__.py` 和 `src/flaggems_vllm/__init__.py` 中确认算子已导出,重新以可编辑模式安装。

### 剖析工具

**Triton profiler**:

```python
import triton
with triton.profiler.Profile() as prof:
    result = flaggems_vllm.my_operator(x)
prof.print()
```

**NVIDIA Nsight Compute**:

```bash
ncu --set full -o profile python script.py
```

**PyTorch profiler**:

```python
import torch
from torch.profiler import profile, ProfilerActivity
with profile(activities=[ProfilerActivity.CUDA], record_shapes=True) as prof:
    result = flaggems_vllm.my_operator(x)
print(prof.key_averages().table(sort_by="cuda_time_total"))
prof.export_chrome_trace("trace.json")
```

### 调试 Triton 内核

设置 `TRITON_DEBUG=1` 查看编译日志。在 `@triton.jit` 内核中使用 `tl.device_print()` 打印中间值(慢,生产环境请移除)。通过 `@libtuner(configs=[{"BLOCK_SIZE": 128}], key=[], strategy=[])` 使用单一 autotune 配置测试。

### 测试工具

使用 `tests/accuracy_utils.py` 与参考实现对比:

```python
from tests.accuracy_utils import to_reference, gems_assert_close
ref_input = to_reference(cuda_input)
ref_output = reference_impl(ref_input)
result = flaggems_vllm.my_operator(cuda_input)
gems_assert_close(result, ref_output, rtol=1e-3, atol=1e-5)
```

## 下一步

- [算子列表](../reference/operator_list.md) — 完整 254 个算子
- [运行测试与基准](run-tests-and-benchmark.md)
