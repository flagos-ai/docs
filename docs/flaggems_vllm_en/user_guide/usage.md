# Use FlagGems-vLLM Operators

After installing FlagGems-vLLM, you can call its optimized operators directly in Python. This page covers basic usage, vllm-plugin-fl integration, non-NVIDIA backend setup, and debugging.

## Dependency on FlagGems

**FlagGems-vLLM depends on FlagGems**, and several operators invoke FlagGems operators internally (e.g. multi-head computation `mhc_pre`, backend-specific quantized matrix multiplications `bmm_w8a8_int8`, and cache writers `reshape_and_cache_flash` call `flag_gems.bmm_out`, `flag_gems.mm_w8a8_int8`, `torch.ops.flag_gems.*` during execution).

Always call `flag_gems.enable()` before using FlagGems-vLLM operators to initialize FlagGems' operator registration and ensure proper dispatch.

## Basic Usage

All operators are exported from the `flaggems_vllm` package. The recommended invocation pattern is direct call (`flaggems_vllm.<op>()`); FlagGems-vLLM does **not** support PyTorch dispatch registration and does **not** expose `flaggems_vllm.use_gems`.

```python
import torch
import flag_gems
import flaggems_vllm

# Required: enable FlagGems general operator replacement
flag_gems.enable()

# 1. MoE token alignment
topk_ids = torch.randint(0, 16, (128, 2), device='cuda', dtype=torch.int32)
sorted_ids, expert_ids, num_tokens = flaggems_vllm.moe_align_block_size(
    topk_ids=topk_ids,
    block_size=32,
    num_experts=16,
)

# 2. Grouped topk for MoE routing
scores = torch.randn((8, 16), device="cuda", dtype=torch.float32)
topk_weights, topk_ids = flaggems_vllm.grouped_topk(
    scores,
    n_group=4,
    topk_group=2,
    topk=2,
    renormalize=True,
)

# 3. Flash attention
q = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
k = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
v = torch.randn((2, 8, 128, 64), device='cuda', dtype=torch.float16)
output = flaggems_vllm.flash_attention_forward(q, k, v, causal=True)

# 4. Fused add + RMS norm
hidden = torch.randn((128, 4096), device='cuda', dtype=torch.float16)
residual = torch.randn((128, 4096), device='cuda', dtype=torch.float16)
weight = torch.randn((4096,), device='cuda', dtype=torch.float16)
output = flaggems_vllm.fused_add_rms_norm(hidden, residual, weight, eps=1e-6)
```

### Discover exported operators

```python
import flaggems_vllm

ops = flaggems_vllm.ops.__all__
print(f"Available operators: {len(ops)}")
print(ops[:10])  # First 10 operators
```

### Check device and backend

```python
import flaggems_vllm
from flaggems_vllm import runtime

print(f"Vendor: {flaggems_vllm.vendor_name}")   # e.g. 'nvidia'
print(f"Device: {flaggems_vllm.device}")         # e.g. 'cuda'
print(f"Device count: {runtime.device.device_count}")
```

### C++ native extensions

FlagGems-vLLM includes optional C++ operators compiled via pybind11. Enable at runtime:

```bash
export USE_C_EXTENSION=1
```

```python
import flaggems_vllm
print("C++ extension available:", flaggems_vllm.config.has_c_extension)
print("C++ extension enabled:", flaggems_vllm.config.use_c_extension)
```

### Error handling

FlagGems-vLLM operators raise `NotImplementedError` for unsupported configurations (dtype, shape, backend) instead of silently falling back to PyTorch compute. This is by design (`NO_TORCH_COMPUTE_FALLBACK`):

```python
try:
    result = flaggems_vllm.some_operator(unsupported_args)
except NotImplementedError as e:
    print(f"Unsupported configuration: {e}")
    # Handle fallback explicitly
```

### Operator categories

FlagGems-vLLM operators fall into these categories (see [Operator List](../reference/operator_list.md) for the complete 254-op inventory):

- **MoE**: `moe_align_block_size`, `grouped_topk`, `fused_experts_impl`, `dispatch_fused_moe_kernel`, `moe_sum`, `topk_softmax`, `topk_sigmoid`
- **Attention**: `flash_attention_forward`, `flash_attn_varlen_func`, `flash_mla`, `triton_unified_attention`, `sparse_attn_triton`, `parallel_nsa`, `concat_and_cache_mla`
- **Quantization**: `per_token_group_quant_fp8`, `scaled_int8_quant`, `fp8_fp4_mqa_logits`, `act_quant_triton`, `triton_scaled_mm`
- **Fused kernels**: `fused_add_rms_norm`, `fused_inv_rope_fp8_quant`, `fused_q_kv_rmsnorm`, `gelu_and_mul`, `silu_and_mul`
- **RoPE**: `apply_rotary_pos_emb`, `mrope`
- **Flash Linear Attention (FLA)**: `chunk_kda`, `chunk_gated_delta_rule`, `fused_recurrent_gated_delta_rule`, `parallel_nsa_compression`
- **DSA / sparse attention**: `bucket_sort_topk`, `flash_mla_sparse_fwd`, `fused_kv_compress_norm_rope_insert_sparse_attn_cutedsl`
- **Model-specific**: `qwen4_*`, `stage_deepseek_v4_*` / `fused_deepseek_v4_*`, `rwkv_*`, `fp32_router_gemm` / `fused_minimax_m3_*` (MiniMax M3)

## vLLM Plugin Integration

FlagGems-vLLM is designed to work seamlessly with [vllm-plugin-fl](https://github.com/flagos-ai/vllm-plugin-fl), the vLLM plugin layer for FlagOS.

### Architecture

```text
vLLM (inference engine)
    ↓
vllm-plugin-fl (plugin layer)
    ↓
    ├─→ flag_gems.enable()        (general PyTorch ops)
    └─→ flaggems_vllm.<op>()      (vLLM-specific fused kernels)
```

### Installation

Install all three components in order:

```bash
# 1. FlagGems (general operators, version 5.4.0)
pip install flag-gems==5.4.0 --extra-index-url https://resource.flagos.net/repository/flagos-pypi-daily/simple/

# 2. FlagGems-vLLM (vLLM operators)
git clone https://github.com/flagos-ai/FlagGems-vllm.git
cd FlagGems-vllm && pip install --no-build-isolation -e . && cd ..

# 3. vllm-plugin-fl (plugin layer)
git clone https://github.com/flagos-ai/vllm-plugin-fl.git
cd vllm-plugin-fl && pip install --no-build-isolation -e .
```

### Activating the plugin

If multiple vLLM plugins are installed, select FlagOS:

```bash
export VLLM_PLUGINS=fl
```

The plugin is activated automatically when vLLM initializes.

### Usage example

```python
from vllm import LLM, SamplingParams

# The plugin is activated automatically when VLLM_PLUGINS=fl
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

### Backend selection via plugin

The plugin respects `DNN_VENDOR`:

```bash
export DNN_VENDOR=nvidia     # default
export DNN_VENDOR=amd
export DNN_VENDOR=ascend
```

### Verifying plugin usage

```python
import os
os.environ["VLLM_PLUGINS"] = "fl"

from vllm import LLM
import logging
logging.basicConfig(level=logging.DEBUG)

llm = LLM(model="meta-llama/Llama-2-7b-hf")
# Check logs for FlagGems-vLLM operator invocations
```

## Non-NVIDIA Backends

FlagGems-vLLM supports **17 hardware backends** (NVIDIA plus 16 non-NVIDIA backends). See [Features](../overview/features.md#supported-hardware-backends) for the maturity matrix.

### Supported backends

- **AMD**: ROCm-based GPUs
- **Ascend** (Huawei): Ascend 910B and newer (950DT/A5)
- **Cambricon**: MLU series
- **Enflame**: GCU series
- **Hygon**: DCU series (DTK 26.10)
- **Iluvatar**: CoreX series
- **Kunlunxin** (Baidu): XPU series
- **MetaX**: C-series accelerators (MACA 3.8.10)
- **Moore Threads**: MTT GPUs (MUSA 5.20)
- **AIPU**, **ARM**, **Biren**, **SpacemiT**, **Sunrise**, **T-Head** (PPU), **Tsingmicro**

EVAS/EPOCH100 is **planned (FEP-0218, Provisional)** and is not yet available.

See `src/flaggems_vllm/runtime/backend/` for the complete backend source list.

### Backend selection

**Automatic detection** (default):

```python
import flaggems_vllm
print(f"Detected vendor: {flaggems_vllm.vendor_name}")
print(f"Device: {flaggems_vllm.device}")
```

**Manual override** via environment variable (must be set before importing):

```bash
export DNN_VENDOR=amd
# or
export FLAGGEMS_VENDOR=ascend
python your_script.py
```

Or in Python:

```python
import os
os.environ['DNN_VENDOR'] = 'ascend'
import flaggems_vllm
```

### AMD (ROCm)

```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm6.0
export DNN_VENDOR=amd
```

Triton works out-of-the-box with ROCm.

### Huawei Ascend

Requires Ascend CANN toolkit and Torch-NPU. Validated profile is `ascend-cann900` (or `ascend-cann850`) in `src/flaggems_vllm/backends.yaml`:

```bash
bash tools/setup.sh ascend
```

FlagTree is recommended for Ascend (OpenAI Triton has limited support); the profile pins a matching `flagtree` build.

#### Tests using vLLM-Ascend custom ops

Sparse flash attention tests and benchmarks use vLLM-Ascend as their reference. Enable its pytest plugin explicitly:

```bash
python -m pytest -p tools.ascend.pytest_custom_ops -q tests/test_sparse_flash_attention.py
python -m pytest -p tools.ascend.pytest_custom_ops -q benchmark/test_sparse_flash_attention.py
```

`tools/run_tests.py` enables this plugin automatically for Ascend `sparse_flash_attention` workers.

### Other vendors

Each vendor typically requires:

1. Vendor-specific PyTorch build or plugin
2. Triton or FlagTree compiler
3. `DNN_VENDOR` environment variable set

Inside a vendor image that already provides torch/triton/vLLM, use:

```bash
bash tools/setup.sh --no-venv <backend>
```

Common aliases: `nvidia`, `ascend`, `hygon`, `metax`, `iluvatar`, `mthreads`, `cambricon`, `enflame`, `kunlunxin`, `thead`, `tsingmicro`, `biren`, `spacemit`, `sunrise`, `amd`.

### Compiler selection

- **OpenAI Triton**: NVIDIA, AMD (ROCm)
- **FlagTree**: All 17 backends via vendor-specific codegen; required for TLE fast paths

```bash
# Install the compiler pinned for the backend
bash tools/setup.sh ascend

# Force a compiler when the environment is already prepared
COMPILER=flagtree bash tools/setup.sh --no-venv ascend
COMPILER=triton   bash tools/setup.sh --no-venv ascend
```

### Troubleshooting non-NVIDIA backends

**Backend not detected**:

```python
import torch
print(torch.cuda.is_available())

# For Ascend
import torch_npu
print(torch_npu.npu.is_available())
```

Set `DNN_VENDOR` explicitly if auto-detection fails.

**Operator failures**: Some operators may not work on all backends. Check `conf/operators.yaml` for backend restrictions; operators raise `NotImplementedError` for unsupported configurations.

**Performance issues**: Verify PyTorch is using the correct device, check whether autotune configs exist (`ls src/flaggems_vllm/runtime/backend/_<vendor>/tune_configs.yaml`), and profile with vendor-specific profilers.

## Debugging and Logging

### Enable debug logging

```python
import logging
logging.basicConfig(level=logging.DEBUG)
import flaggems_vllm
```

Selective logging (only FlagGems-vLLM messages):

```python
import logging
logger = logging.getLogger('flaggems_vllm')
logger.setLevel(logging.DEBUG)
handler = logging.StreamHandler()
handler.setLevel(logging.DEBUG)
logger.addHandler(handler)
```

### Common issues

**1. NotImplementedError** — unsupported dtype, shape, or backend. This is by design; implement support or handle fallback explicitly.

**2. Numerical differences** — check tolerance with `gems_assert_close` (rtol/atol), verify input shapes/dtypes/ranges, test with simpler inputs.

**3. Performance slower than expected** — warm up before benchmarking (10+ iterations), check autotune config exists, profile with Triton / Nsight / PyTorch profiler.

**4. Import errors** — verify the operator is exported (`grep` in `src/flaggems_vllm/ops/__init__.py` and `src/flaggems_vllm/__init__.py`), reinstall in editable mode.

### Profiling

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

### Debugging Triton kernels

Set `TRITON_DEBUG=1` to see compilation logs. Use `tl.device_print()` inside `@triton.jit` kernels for intermediate values (slow; remove in production). Test with a single autotune config via `@libtuner(configs=[{"BLOCK_SIZE": 128}], key=[], strategy=[])`.

### Testing utilities

Use `tests/accuracy_utils.py` to compare against reference implementations:

```python
from tests.accuracy_utils import to_reference, gems_assert_close
ref_input = to_reference(cuda_input)
ref_output = reference_impl(ref_input)
result = flaggems_vllm.my_operator(cuda_input)
gems_assert_close(result, ref_output, rtol=1e-3, atol=1e-5)
```

## Next Steps

- [Operator List](../reference/operator_list.md) — full 254-op inventory
- [Run Tests and Benchmarks](run-tests-and-benchmark.md)
