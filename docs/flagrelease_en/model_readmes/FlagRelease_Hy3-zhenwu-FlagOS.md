---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**Hy3** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community. Leveraging FlagOS's unified multi-chip software stack, the **Hy3-Zhenwu** deployment variant has been released. The model package is available via the FlagRelease entries on both ModelScope and Hugging Face, enabling developers to get out-of-the-box solutions for their respective chips directly.

Hy3 is Tencent Hunyuan team's next-generation MoE large model with integrated fast and slow thinking: 295B total parameters, 21B active parameters (plus 3.8B MTP layer parameters), 192 experts with top-8 activation, supporting 256K context.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Zhenwu** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result（2026-12-23 最新标准栈 v0.32.0-thead-ci 重新适配 / graph FULL_DECODE_ONLY）

| Metrics | Hy3-Nvidia-Origin | Hy3-Zhenwu-FlagOS（v0.32 标准栈） |
|---|---:|---:|
| Math_500 | 97.8 | 94.80 |
| MMLU | 91.4 | 87.63 |

- Math_500：evalscope 1.11.1，全集 500（无 limit），`num=500, score=0.948`，500/500 成功、0 error、0 空输出（9 条撞 32768 上限）
- MMLU：evalscope 1.11.1，57 学科 × `--limit 20` = 1140，`num=1140, score=0.8763, macro=0.8738`，1140/1140 成功、0 error
  （54 条撞 32768 上限，其中 47 条判错；43 条答案为抽取后为空）
- 采样（权重目录 `generation_config.json`）：`temperature=0.9, top_p=1.0`（`top_k=-1` 不传），`max_tokens=32768`，`timeout=10800`，`retries=2`，`retry_interval=15`，`stream=true`；`--eval-batch-size 32`
- 评测产物：`/mnt/efs-017ad4ab/flagos/day0_logs/evalscope/day0/hy3-zhenwu-v032-20261223/`（`math_500/reports/hy3/math_500.json`、`mmlu/reports/hy3/mmlu.json`）

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3942)
> 旧发布镜像（vLLM 0.20.2 栈，2026-12-09）历史复测：Math_500 96.00% / MMLU 90.79%，仅作历史参考。

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (PPU) | PPU-ZW810E 96 GB × 16 (ppu-170 cards 0–15, TP16) |
| Driver | 2.1.1-rbd225061717 (ppu-smi 1.22) |
| Base image | `harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci@sha256:abb224ad4e56ce9a978c1b868a65b439d6ddd8b9260bf5dc1baa97180ae14174` |
| Delivered image | `harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:hy3-zhenwu-20261223`<br>digest `sha256:43f47f0a2dd806730e542e1cfdfe39b25dc8379b41f45ddefc78048631c05daf`（78.8GB） |
| vLLM | 0.32.0+empty（镜像内置） |
| FlagGems | 5.5.0.dev0+g317b76320（镜像内置） |
| FlagTree | 0.7.0+ppu3.6（镜像内置，triton 3.6.0） |
| vllm-plugin-FL | 0.5.0-dev @ `553159fd561eb0ee39adb7d3c114aadce55e95b4`（wheel 0.5.0，sha256 `de79ff09…`，非 editable） |
| FlagGems-vllm | main pin `b5c2c2249319277ccda4d41aa0f65164bd9b2a19`（wheel 0.1.0） |
| Python / Torch / Transformers | 3.12.3 / 2.10.0 / 5.19.0 |
| Data Format | BF16 |
| Model storage | EFS `/mnt/efs-017ad4ab/flagos/models`（共享，挂载到容器 `/data`） |
| FlagOS Components | FlagTree 0.7.0+ppu3.6 / FlagGems 5.5.0.dev0+g317b76320 / plugin-FL 0.5.0-dev@553159fd |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:hy3-zhenwu-20261223
```
也可使用官方标准栈基底镜像并按「基底下安装组件」补装：
```bash
docker pull harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-thead-ci@sha256:abb224ad4e56ce9a978c1b868a65b439d6ddd8b9260bf5dc1baa97180ae14174
# 容器内（/logs/hy3-work/wheels 为本次构建产物，或按源码重新打 wheel）
python -m pip install --no-deps --no-build-isolation \
  flaggems_vllm-0.1.0-py3-none-any.whl vllm_plugin_fl-0.5.0-py3-none-any.whl
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model Tencent-Hunyuan/Hy3 --local_dir /data/Hy3
# 或使用 FlagRelease 发布权重 FlagRelease/Hy3-zhenwu-FlagOS
```

### Start the Container
```bash
docker run -dit --name hy3-zhenwu-v032 \
  --privileged --network=host --ipc=host \
  -e HOST_HOSTNAME=$(hostname) \
  -e CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
  -e THEAD_BASE_PYTHON=/opt/thead/venv/bin/python \
  -e PATH=/opt/thead/venv/bin:/usr/local/bin:/usr/bin:/bin:/home/pai/bin \
  --device=/dev/infiniband --device=/dev/alixpu_ctl --device=/dev/alixpu \
  --ulimit memlock=-1 --ulimit stack=67108864 --shm-size=32g \
  -v /mnt:/mnt \
  -v /mnt/efs-017ad4ab/flagos/models:/data:ro \
  -v /mnt/efs-017ad4ab/flagos/day0_logs:/logs \
  harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:hy3-zhenwu-20261223 sleep infinity
```
> 注意：EFS 集群（ppu-170/176/177/178）宿主 `docker-init` 会 segfault，起容器**不要加 `--init`**。

### Start the Inference Server
```bash
export VLLM_PLUGINS=fl GEMS_VENDOR=thead USE_FLAGGEMS=1 VLLM_FL_USE_FLAGGEMS_VLLM=1
export VLLM_FL_FLAGOS_BLACKLIST_APPEND=moe_align_block_size,index,nonzero_numpy,nonzero,index_put,index_put_,linear,_index_put_impl_,mm,mm_out,bmm,bmm_out,addmm
export VLLM_USE_V2_MODEL_RUNNER=0
export VLLM_ENGINE_ITERATION_TIMEOUT_S=7200 VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200
export NCCL_SOCKET_IFNAME=bond0 GLOO_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1
export CUDA_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
vllm serve /data/Hy3 \
  --served-model-name hy3 --host 0.0.0.0 --port 8021 \
  --dtype bfloat16 --tensor-parallel-size 16 --trust-remote-code \
  --max-model-len 65536 --max-num-seqs 32 --gpu-memory-utilization 0.9 \
  --reasoning-parser hy_v3 \
  --compilation-config '{"mode":"none","cudagraph_mode":"FULL_DECODE_ONLY"}'
```
- 启动耗时参考（EFS 权重 557 GB）：权重加载约 53 min，`init engine` 约 37–141 s（decode FULL graph 7/7 抓图 15–28 s、JIT warmup 91 s），KV cache ~1.30M tokens（65536 上下文 19.90x）
- graph replay 证据（DEBUG 日志）：decode 批次 `Running batch with cudagraph_mode: FULL`（`num_tokens=1, num_reqs=1, uniform=True`），prefill `NONE`
- 调试可用 `--enforce-eager`（语义一致但显著慢：长生成 456 tok 250s vs graph 9s）

### Service Invocation

```bash
curl http://localhost:8021/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "hy3",
    "messages": [{"role": "user", "content": "中国的首都是哪里？只回答城市名。"}],
    "max_tokens": 64,
    "temperature": 0
  }'
```

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.

## FlagGems
FlagGems is a high-performance, generic operator library implemented in Triton language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM training and inference across diverse hardware platforms.

## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem.

## FlagScale and vllm-plugin-fl
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help FlagScale support multi-chip on the vLLM framework.

## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library.

## **FlagEval Evaluation Framework**
FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks to help researchers assess model and training algorithm performance.

# Contributing

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support

# License
The model weights are derived from Tencent-Hunyuan/Hy3 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
| Metrics      | Hy3-Nvidia-Origin | Hy3-Zhenwu-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| GPQA_Diamond | 83.33                              | 85.35                                    |
| arc_challenge_chat        | 96.33                              | 96.33                                    |
