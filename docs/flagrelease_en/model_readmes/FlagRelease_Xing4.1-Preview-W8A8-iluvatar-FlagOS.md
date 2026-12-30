---
language:
- zh
- en
license: apache-2.0
tasks: []
---

# Introduction
Xing4.1-Preview is an MoE model from the Xingchen Semantic Large Model family designed for agent programming and long-horizon complex tasks. It has a total parameter count of 285B with approximately 17B parameters activated per token and natively supports a 1M context window. Adopting MLA for compressed KV representation and DSA sparse attention, the model uses a 45-layer Transformer backbone, 42 of which are MoE layers. For each token, it selects 8 experts out of 256 routed experts together with 1 shared expert. For practical applications, it supports thinking mode switching, tool calling and structured output, and can be applied to multi-step office workflows, in-depth research, code generation and document-intensive business scenarios. The Xing 4 series was trained on fully domestic computing platforms, and this FlagOS adaptation further broadens the inference deployment options for Xing4.1-Preview.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Iluvatar** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.


# Evaluation Results
## Benchmark Result

| Metrics | Xing4.1-Nvidia-Origin | Xing4.1-Iluvatar-FlagOS |
|---|---|---|
| Math-500     | 94.19                          | 92.80                                |
| GPQA_Diamond | 89.58                          | Evaluating                           |
# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (GPU) | Iluvatar BI-V150 **32 GB ×16**（单机） |
| Host OS | Ubuntu 22.04（kernel `5.4.0-148-generic`） |
| Driver | CoreX **4.5.0** — 必须是 kmd `iluvatar.ko` sha256 `6fed4040…` + umd `libcuda.so.1` sha256 `492a8447…` 的 build |
| PyTorch | `2.10.0`（vendor） |
| Python | `3.12.11` |
| vLLM | `0.32.0+empty` |
| vllm-plugin-FL | `0.5.0-dev`，平台分支 `xing4.1-285b-iluvatar` @ `2e2b160`（CI 栈为 `25bc7d6`） |
| FlagGems | `5.3.4.post1.dev11+gbc6d9426c` |
| FlagGems-vllm | `0.3.0.dev1`（`011ea56`） |
| Host memory | ≥ 512 GB |
| Disk | ≥ 300 GB for weights（46 分片，275 GiB / 294.8 GB） |
| Weights storage | `/mnt/share/models`（共享存储） |


## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/hy4-flash-iluvatar-bi-v150-gems5.3.4-pluginfl-27cc489-vllm0.32.0-corex4.5.0:xing4.1-285b-iluvatar-20261120-graph
```

Image content / component commits:

| Component | Version in image | Source branch / commit |
|---|---|---|
| vLLM | `0.32.0+empty` | 官方镜像预装 |
| vllm-plugin-FL | `0.5.0.dev0+4a4dc34` | `flagos-day0/vllm-plugin-FL` **`xing4.1-285b-iluvatar`** @ **`2e2b160`**（基线 `27cc489`） |
| FlagGems | `5.3.4.post1.dev11+gbc6d9426c` | 官方镜像预装（无改动） |
| FlagGems-vllm | `0.3.0.dev1`（`011ea56`） | 官方镜像预装（无改动） |

> CI 0.32 栈（对拍/评测用）：`harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-iluvatar-ci`，
> plugin `25bc7d6`（基于 CI 基线 `62e4aed`），启动脚本 `/work/serve_ci.sh`。
> 两栈在 conc=8 下均复现同一并发问题，conc=4 下均恢复正常。

### Download Open-source Model Weights
```bash
modelscope download --model FlagRelease/Xing4.1-Preview-W8A8-iluvatar-FlagOS
ls /mnt/share/models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849 | wc -l
# 46 个 safetensors 分片 + config/tokenizer，275 GiB（294.8 GB）
```

```bash
python3 - <<'PY'
import json, os
D = "/mnt/share/models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849"
P = D + "-v32"
os.makedirs(P, exist_ok=True)
for f in os.listdir(D):
    if f == "config.json":
        continue
    dst = os.path.join(P, f)
    if os.path.lexists(dst):
        os.remove(dst)
    os.symlink(os.path.join("..", os.path.basename(D), f), dst)
c = json.load(open(os.path.join(D, "config.json")))
c["model_type"] = "deepseek_v32"
json.dump(c, open(os.path.join(P, "config.json"), "w"), ensure_ascii=False, indent=1)
PY
```

### Start the Container
```bash
docker run -dit --privileged --network host --ipc host --shm-size 64g \
  --name xing4.1-1125 \
  -v /dev:/dev -v /sys:/sys -v /lib/modules:/lib/modules -v /usr/src:/usr/src \
  -v /mnt/share/models:/models \
  -v /mnt/share/xing4.1-285b:/work \
  -v /mnt/share/xing4.1-1125/logs:/worklogs \
  -v /usr/local/corex-4.5.0/lib64/libcuda.so.1:/usr/local/corex/lib64/libcuda.so.1 \
  -v /usr/local/corex-4.5.0/lib64/libixml.so:/usr/local/corex/lib64/libixml.so \
  -v /usr/local/corex-4.5.0/bin/ixsmi:/usr/local/corex/bin/ixsmi \
  -w / \
  harbor.baai.ac.cn/flagrelease-public/hy4-flash-iluvatar-bi-v150-gems5.3.4-pluginfl-27cc489-vllm0.32.0-corex4.5.0:xing4.1-285b-iluvatar-20261120-graph \
  sleep infinity
docker exec -it xing4.1-1125 /bin/bash
```

> ⚠️ 工作目录保持在 `/workspace` 之外（`-w /`）；editable 安装下 cwd 为
> `/workspace` 会让 `vllm` 解析成 namespace package。
> 宿主 CoreX 用户态必须 bind-mount（该驱动 build 只有 `libcuda.so.1` +
> `libixml.so`），否则 `torch.cuda.is_available()` 为 False。

### Start the Inference Server
Eager（默认，已验证）：
```bash
# MAX_NUM_SEQS 默认 4（并发上限，见 Platform notes）
docker exec -d xing4.1-1125 bash /work/start_1125_eager.sh
```

Graph（PIECEWISE cap=8，已验证首都 3/3）：
```bash
# 注意：start_1125_eager.sh 内部固定 ENFORCE_EAGER=1，图模式需直接调 vllm_serve.sh
docker exec -d xing4.1-1125 bash -lc \
  'MODEL_PATH=/models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849-v32 \
   MAX_MODEL_LEN=65536 MAX_NUM_SEQS=4 PORT=8077 LOG_DIR=/worklogs \
   ENFORCE_EAGER=0 CAPTURE_SIZES=8 CUDAGRAPH_MODE=PIECEWISE \
   EXTRA_ARGS="--kernel_config.enable_jit_warmup=False" \
   bash /work/vllm_serve.sh'
```

等价手动命令（容器内，先 `cd /`）：

```bash
cd /
export PYTHONPATH=/workspace/vllm-plugin-FL   # 覆盖镜像自带的 /repro/fp8-plugin-source
export GEMS_VENDOR=iluvatar
export VLLM_PLUGINS=fl
export VLLM_WORKER_MULTIPROC_METHOD=spawn
export VLLM_FL_FLAGOS_BLACKLIST=sort,sort_stable
export VLLM_ENGINE_ITERATION_TIMEOUT_S=72000
export VLLM_RPC_TIMEOUT=72000000
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
export VLLM_NO_USAGE_STATS=1
export TRITON_CACHE_DIR=/tmp/triton-cache
export TORCHINDUCTOR_CACHE_DIR=/tmp/inductor-cache

/repro/env/bin/vllm serve /models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849-v32 \
    --served-model-name xing4.1 \
    --host 0.0.0.0 --port 8077 \
    --tensor-parallel-size 16 --pipeline-parallel-size 1 \
    --distributed-executor-backend mp --dtype bfloat16 \
    --gpu-memory-utilization 0.90 --max-model-len 65536 \
    --block-size 64 --kv-cache-dtype auto \
    --max-num-seqs 4 --max-num-batched-tokens 4096 \
    --enable-expert-parallel --no-enable-prefix-caching --trust-remote-code \
    --chat-template /models/Xing4.1-Preview-W8A8-FlagOS-20261125-150849-v32/chat_template.jinja \
    --no-async-scheduling --enforce-eager \
    --kernel_config.enable_jit_warmup=False
```

Key parameters：

| Flag / env | Value | Note |
|---|---|---|
| `--tensor-parallel-size` | 16 | 8×32 GB = 256 GB < 294.8 GB，必须 16 卡 |
| `--max-num-seqs` | **4** | **硬上限**：batch=8 会乱码/退化（见 Platform notes） |
| `--max-num-batched-tokens` | 4096 | 评测/服务默认 |
| `--max-model-len` | 65536 | 长上下文评测用；可按需下调 |
| `--block-size` | 64 | DSA 契约硬要求 |
| `--gpu-memory-utilization` | 0.90 | |
| `--enable-expert-parallel` | on | MoE EP |
| `--no-enable-prefix-caching` | on | 避免跨请求缓存干扰 |
| `--no-async-scheduling` | on | 与历史验证配置一致 |

Expected startup（16×BI-V150，权重在共享存储，page cache 已热）：

```
INFO:     Application startup complete.
GPU KV cache size: 175,040 tokens
Maximum concurrency for 65,536 tokens per request: 2.67x
```

- 权重约 18 GiB/rank，加载 60–72 s；启动到可用约 8–12 min。
- 首个请求会触发 FlagGems 逐 shape autotune（数千组配置），属正常冷启动；
  镜像内置预热的 Triton cache 可减少大部分。
- 图模式捕获 PIECEWISE 1/1（约 2 s）。

### Platform notes（关键取舍）

- **并发上限 `max-num-seqs` 必须 ≤4（2026-12-02 实测）**：batch=8 时 TP16/EP
  前向出现整段 CJK/跨语种乱码、提前 EOS 与跑飞；math-500 前 52 题 greedy
  由 86%（conc=4）降到 69.2%，51/52 条含乱码；conc=2/4 时 0 乱码。
  根因（batch=8 的 kernel specialization / 竞争）未定位，见 `TODO.md`。
- **图模式依赖宿主 CoreX build**：需上文 kmd/umd 指纹对应的 `4.5.0`；
  启动需 `ENFORCE_EAGER=0 CAPTURE_SIZES=8 CUDAGRAPH_MODE=PIECEWISE`
  且加 `--kernel_config.enable_jit_warmup=False`（mock-tensor warmup 在
  Iluvatar Triton 上会报 `cannot cast int32[64,64] to fp8e4nv`）。
- `SparseAttnIndexer.forward_native` 只认 CUDA/ROCm/XPU/CPU；插件通过
  `sys.meta_path` 钩子把它路由到 `forward_cuda`（见 `pr_content.md`）。
- `weak_ref_tensor` 在图模式下被每个 op 参数调用；插件把它接到
  `iluvatar/graph.py::_weak_ref_iluvatar_tensor`（borrowed storage）。
- chunked prefill 的 `gather_and_maybe_dequant_cache` 走纯 PyTorch fallback，
  正确但慢；延迟敏感场景把 `max_num_batched_tokens` 调到高于最长 prompt。
- `deepseek_v2` 的 `use_fused_indexer_q` 以 `is_cuda()` 为门，Iluvatar 上走
  未融合 Q rope+quant 路径（正确性不受影响）。

## Service Invocation
### Invocation Script (Text)
```bash
curl http://localhost:8077/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "xing4.1",
    "chat_template_kwargs": {"enable_thinking": false},
    "messages": [{"role": "user", "content": "中国的首都是哪个城市？只回答城市名。"}],
    "max_tokens": 64,
    "temperature": 0
  }'
```

Expected: an answer containing `北京`.

> 该 checkpoint 默认 thinking 模式。不传 `enable_thinking=false` 时，
> 64 token 的请求可能只输出思考过程（`finish_reason=length`），属模型行为。

### Smoke Test Script
```bash
docker exec xing4.1-1125 bash /work/test_inference.sh 8077
# ---- 首都-中文 ---- '北京'    PASS
# ---- 首都-英文 ---- 'Beijing' PASS
# ---- 算术 ----      '391'     PASS
# ==== overall: PASS ====
```

### Invocation Script (Long Context)
```bash
# > index_topk (2048) 触发 DSA 稀疏选择
python /work/long_context_test.py 8077        # needle 7391, ~2400 prompt tokens
python /work/long_context_test.py 8077 6000   # ~4200 prompt tokens，含 chunked prefill
```

Expected: 模型回答 `7391`（两种情况均 `finish_reason=stop`，已通过）。

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.

## FlagGems
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.

## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support.

## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models. vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.

## FlagCX
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers from all over the world can collaborate, contribute, and exchange ideas on cutting-edge AI solutions and their applications.

## FlagEval Evaluation Framework
FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and metrics to help developers assess the performance of models and their training algorithms. It features multi-dimensional evaluation, industry-grade use cases, and an authoritative evaluation framework.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute new features
3. Improve technical documentation
4. Expand hardware adaptation support

# License
The model weights are derived from Xing4.1-Preview and are open-sourced under the
Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

