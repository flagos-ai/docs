---
license: apache-2.0
language:
- zh
- en
---

# Introduction

ModelBest, together with OpenBMB, has open-sourced the next-generation on-device multimodal large model MiniCPM-V4.7, releasing two variants at once: 1B and 35B-A3B (MoE). The Zhongzhi FlagOS community completed day-0 cross-chip adaptation covering 12 platforms — T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlunxin, MetaX, Moore Threads, Tsingmicro, Iluvatar CoreX, Sunrise, Mac (M5 Pro), and CIX P1 — based on the FlagOS unified multi-chip software stack.

This deliverable covers **MiniCPM-V-4.7-35B-A3B on Huawei Ascend 910C** using the **SGLang + sglang-plugin-FL** FlagOS stack (the 910C SGLang baseline image from the Qwen4-35B-A3B Ascend FlagOS release). It provides a ready-to-use container image, 6 idempotent compatibility patch scripts (applied automatically at serve time), verification scripts and small-model multimodal evaluation results.

### Integrated Deployment
- Out-of-the-box FlagOS-Ascend container image (`harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-v-4.7-35b-a3b-ascend-20261223`)
- TP=2 on 2 logical Ascend 910C NPUs, BF16, eager mode, 262144 context length
- All runtime compatibility fixes are idempotent Python patches under `patches/` (no upstream repo changes)

### Consistency Validation
- vLLM/SGLang OpenAI-compatible API served `MiniCPM-V-4.7-35B-A3B`; text and image requests passed
- Small-model multimodal protocol: `mm_bench(en)` 1000 + `mm_star` 6×250=1500, 0 errored / 0 empty

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM-V-4.7-35B-A3B-Nvidia-Origin | MiniCPM-V-4.7-35B-A3B-Ascend-FlagOS |
|---|---:|---:|
| Mmbench_en | 92.10 | **91.50** |
| MmStar | 77.13 | **75.07** |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3896).
> Ascend result: 小模型多模态口径, evalscope 1.11.1, `--eval-batch-size 32`,
> sampling from `generation_config.json`: temperature=1.0, top_p=0.95, top_k=20, max_tokens=32768.
> mm_bench(en): 1000 samples, 0 errored / 0 empty; mm_star: 1500 samples, 0 errored / 0 empty.
> See `log.md` and `evidence/` for detailed logs and reports.

### MMStar by category (250 each)

| Category | Accuracy |
|---|---:|
| coarse perception | 68.8% |
| fine-grained perception | 57.6% |
| instance reasoning | 77.6% |
| logical reasoning | 82.8% |
| math | 92.4% |
| science & technology | 71.2% |

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | Huawei Ascend 910C × 2 logical NPU (`/dev/davinci12,13`, 64 GiB/chip) |
| Inference Framework | SGLang `0.0.0.dev0+gc808dcac9007` (commit `c808dcac9007`) |
| FlagOS Components | sglang-fl `0.1.0` (Qwen4 R4) / FlagGems-sglang `0.1.0` / FlagGems `0.0+geb7193762` / FlagTree `0.7.1+ascend3.5` |
| Data Format | BF16 |
| CPython / PyTorch / torch-npu | 3.12.13 / 2.10.0+cpu / 2.10.0.post6 |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 (LTS-SP4), aarch64 |
| Driver | 25.5.0 |
| SDK | CANN 9.1.0 |
| Weights | `/public-flash/models/MiniCPM-V-4.7/weights/35b-a3b` (65.59 GiB / 1152 tensors, BF16) |
| Model | `OpenBMB/MiniCPM-V-4.7-35B-A3B` |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-v-4.7-35b-a3b-ascend-20261223
```
Delivery image digest: `sha256:50dfeabde76702a2c918830a5db2e06984511b00fa5b9428eba2f317462ca682`
(image id `sha256:d44ae22e86ce5c1212102c441ef3a33682935cd7e98ebcee034220896f328daa`, 20.9 GB).
Base image: `harbor.baai.ac.cn/flagrelease-public/qwen4-35b-a3b-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.0.0-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-25.5.0:202612030944`.
The image already contains the 6 compatible patches in container site-packages, plus `/opt/evalscope-111-venv`.

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniCPM-V-4.7-35B-A3B-BF16-ascend-FlagOS --local_dir /data/MiniCPM-V-4.7-35B-A3B
```
On the validation host the official OpenBMB weights are already at
`/public-flash/models/MiniCPM-V-4.7/weights/35b-a3b` (MANIFEST verified; config/chat_template/generation_config
sha256 match the FlagRelease repo).

### Start the Container
```bash
docker run -dit \
  --name minicpm-v-4.7-35b-a3b-ascend \
  --privileged --init \
  --network=host --ipc=host --shm-size=512g \
  --security-opt label=disable \
  --device=/dev/davinci12 --device=/dev/davinci13 \
  --device=/dev/davinci_manager --device=/dev/hisi_hdc --device=/dev/devmm_svm \
  -v /usr/local/sbin:/usr/local/sbin:ro \
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver:ro \
  -v /usr/local/Ascend/firmware:/usr/local/Ascend/firmware:ro \
  -v /usr/local/dcmi:/usr/local/dcmi \
  -v /usr/local/bin/npu-smi:/usr/local/bin/npu-smi:ro \
  -v /etc/ascend_install.info:/etc/ascend_install.info:ro \
  -v /var/queue_schedule:/var/queue_schedule \
  -v /public-flash/models:/public-flash/models:ro \
  -v /data:/data \
  -v <repo_root>:/auto-day0 \
  -w /auto-day0 \
  -e TZ=Asia/Shanghai \
  --entrypoint=/bin/bash \
  harbor.baai.ac.cn/flagrelease-public/sglang-plugin-fl:minicpm-v-4.7-35b-a3b-ascend-20261223 \
  -lc 'exec sleep infinity'
```
> `--privileged` is required on Ascend 910C (strictly following the baseline non-privileged docker flags gives
> `torch_npu.device_count()=0` / `drvGetDevNum` 87 / `dcmi -8020`); only `/dev/davinci12,13` are exposed.

### Start the Inference Server
```bash
docker exec -d minicpm-v-4.7-35b-a3b-ascend bash -c '
  bash /auto-day0/models/ascend/minicpm-v-4.7-35b-a3b/serve_ascend.sh \
    --disable-prefill-cuda-graph --disable-decode-cuda-graph \
    > /data/day0_logs/server-vendor.log 2>&1'
```
`serve_ascend.sh` sources the CANN environment, sets the SGLang/FlagGems env, applies the 6 idempotent
compatibility patches under `patches/` (also already baked into the delivery image), and runs:

```bash
python -m sglang.launch_server \
  --model-path /public-flash/models/MiniCPM-V-4.7/weights/35b-a3b \
  --served-model-name MiniCPM-V-4.7-35B-A3B \
  --dtype bfloat16 --host 0.0.0.0 --port 31059 --device npu \
  --tensor-parallel-size 2 --attention-backend ascend --trust-remote-code \
  --enable-multimodal --chat-template /public-flash/models/MiniCPM-V-4.7/weights/35b-a3b/chat_template.jinja \
  --context-length 262144 --mem-fraction-static 0.68 --mamba-ssm-dtype bfloat16 \
  --chunked-prefill-size 8192 --max-running-requests 64 --disable-radix-cache \
  --numa-node 0 0 --watchdog-timeout 3600 \
  --disable-prefill-cuda-graph --disable-decode-cuda-graph
```
Key env: `ASCEND_RT_VISIBLE_DEVICES=12,13`, `SGLANG_PLATFORM=sglang_fl`, `SGLANG_PLUGINS=sglang_fl`,
`SGLANG_FL_FLAGOS_WHITELIST=ones` (vendor torch_npu for other ATen ops), `SGLANG_FL_PER_OP=`,
`SGLANG_FL_PREFER=vendor`, `SGLANG_FL_DIST_BACKEND=hccl`, `USE_FLAGGEMS=1`.

Wait for log line `The server is fired up and ready to roll!` (warmup loads ~51–58s; scheduler e2e ~81–84s).

### Verification
```bash
# quick text check
curl -sS http://127.0.0.1:31059/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"MiniCPM-V-4.7-35B-A3B","messages":[{"role":"user","content":"中国的首都是哪里?只回答城市名称。"}],"temperature":0,"max_tokens":64}'
# full VERIFY (text + sampling + long generation + 64x64 red image)
docker exec minicpm-v-4.7-35b-a3b-ascend bash -lc \
  'python -u /auto-day0/models/ascend/minicpm-v-4.7-35b-a3b/verify_ascend.py | tee /data/day0_logs/verify.log'
```
Results (`evidence/verify.log`): 首都→`北京`; `1+1=?`→`2`; `17+25=?`→`17 + 25 = 42`;
sampling coherent; 600-token long generation; 64×64 red PNG → `Red` with `image_tokens=64`; 0 ERROR.

### Multimodal evaluation (small model <100B)
Use the evaluation helper in this model directory (see `commands.sh` and `log.md` for the full commands).
- evalscope 1.11.1 in independent venv `/opt/evalscope-111-venv`
- Generation config from model `generation_config.json`:
  `{"temperature":1.0,"top_p":0.95,"top_k":20,"max_tokens":32768,"timeout":10800,"retries":2,"retry_interval":15,"stream":true}`
- Reports: `/data/day0_logs/evalscope/day0/{mm_bench,mm_star}` and `evidence/`

## Reproducibility

- Full adaptation log (23 rounds, root causes, commands) and evidence: `log.md`, `commands.sh`, `evidence/`.
- Delivery image commit & push record: `log.md` Finalize section, `pr_content.md`; image digest verified via Harbor API.
- Runtime patches (`patches/`): `apply_transformers_compat.py`, `apply_sglang_fl_compat.py`,
  `apply_sglang_fl_attn_compat.py`, `apply_sglang_fl_oot_compat.py`,
  `apply_platform_dispatch_compat.py`, `apply_sglang_minicpm_compat.py`.
- Known limitation: eager mode only (prefill/decode NPU graph disabled); FlagGems enabled only for `ones`
  (`SGLANG_FL_FLAGOS_WHITELIST=ones`) to avoid FlagGems 0.0+geb7193762 Ascend backend issues
  (`diff` signature, `mean_dim`/`zeros`/`zero_` SIGSEGV, dynamic recompilation).

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as **FlagScale**, vllm-plugin-fl, sglang-plugin-fl, **FlagGems**, **FlagCX**, and **FlagTree**, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release combinations of <chip + open-source model>.

## FlagGems
FlagGems is a high-performance, generic operator library implemented in Triton language. It is built on backend-neutral kernels aiming to accelerate LLM training and inference across hardware platforms.

## FlagTree
FlagTree is an open-source unified compiler for multiple AI chip platforms, unifying the codebase to support multi-backend compilation and provide upstream/downstream integration examples.

## FlagScale and sglang-plugin-fl
FlagScale is a comprehensive toolkit covering the full lifecycle of large models. sglang-plugin-fl is the FlagOS plugin for SGLang that bridges vendor backends into the unified multi-chip runtime.

## FlagCX
FlagCX is a scalable and adaptive cross-chip communication library.

## FlagEval Evaluation Framework
FlagEval is a comprehensive evaluation system and open platform launched in 2023 by BAAI, providing multi-dimensional evaluation across NLP, CV, Audio and Multimodal tasks.

# Contributing

We welcome developers to join us:
- Submit Issues and Pull Requests
- Contribute code, documentation, and hardware adaptation support

# License
The model weights are derived from OpenBMB/MiniCPM-V-4.7-35B-A3B and are open-sourced under the Apache License 2.0:
https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
| Metrics      | MiniCPM-V-4.7-35B-A3B-Nvidia-Origin | MiniCPM-V-4.7-35B-A3B-Ascend-FlagOS |
|--------------|--------------------------------|--------------------------------------|
| GPQA_Diamond | 81.31                               | 80.81                                |
| ERQA         | 52.26                               | 54.00                                |
