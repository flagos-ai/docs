---
license: apache-2.0
language:
- zh
- en
---

# Introduction
ModelBest has open-sourced its MoE model, **MiniCPM5-15B-A2.5B**. The Zhongzhi FlagOS community completed Day 0 cross-chip adaptation. Built on FlagOS’ unified multi-chip software stack, the model supports **10 platforms: T-Head, NVIDIA, Huawei Ascend, Hygon, Kunlun, Metax, Moore Threads, Iluvatar, Mac (M5), and CIX P1**. BF16 variants are available for eight AI chip platforms, while W4A8 variants are offered for the CPU platforms of Mac (M5) and CIX P1. Model packages are released via the FlagRelease portals on ModelScope and Hugging Face. This adaptation extends the MiniCPM5 series’ cloud-to-edge deployment roadmap, enabling developers to select either data center or ARM edge deployment options based on their existing computing infrastructure and local runtime requirements.

MiniCPM5-15B-A2.5B is a native edge-agent base model developed by ModelBest for devices such as smartphones and PCs. It adopts a sparse MoE architecture with **15B total parameters and 2.5B activated parameters**, delivering advanced reasoning and general agent capabilities. The model can interface with mainstream agent frameworks including Codex and Claude Code, and perform multi-step tasks such as code development and document analysis through local inference and tool calling. According to benchmark results published by ModelBest, the model scored **11 on the Artificial Analysis Intelligence Index (AA-Index), ranking first among models under 20B parameters**. Using a “generate–verify–refine” test-time scaling approach, it achieved **123 out of 126 points in the 2026 Chinese Mathematical Olympiad (CMO 2026) final and received official gold medal recognition**. In self-assessment for IMO 2026, it scored **32 points, exceeding the gold medal cutoff of 29 points**.

# Evaluation Results
## Benchmark Result

| Metrics | MiniCPM5-15B-A2.5B-Nvidia-Origin | MiniCPM5-15B-A2.5B-BF16-metax-FlagOS |
|---|---:|---:|
| Math_500     | 96.40                            | 95.80                                |
| GPQA_Diamond | 86.9                             | 85.35                                |
NVIDIA-origin reference: native vLLM 0.32.0 on H100 (provided benchmark table).

The original task tested Chinese text inference and completed FlagEval on lm_eval-gpqa_diamond_generative_cot, lm_eval-math_500.

# User Guide
## Environment Setup
### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | MetaX C550 |
| Tensor parallel size | 1 |
| Data format | bfloat16 |
| vLLM version | 0.32.0+empty |
| Shared memory | 32 GiB |

## Operation Steps
### Download FlagOS Image

```bash
docker pull harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.0.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca38-x64-3.8.1:202611271711
docker image inspect --format '{{range .RepoDigests}}{{println .}}{{end}}' harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.0.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca38-x64-3.8.1:202611271711 | grep -Fx harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.0.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca38-x64-3.8.1@sha256:930728d887ccd9c6be5fcb0206bf05aa9a07cce6988da95329a4389532781f93
```

### Download Open-source Model Weights

```bash
export WEIGHTS="${WEIGHTS:-$PWD/MiniCPM5-15B-A2.5B-BF16-metax-FlagOS}"
case "${DAY0_MODEL_HUB:-modelscope}" in
  modelscope) modelscope download --model FlagRelease/MiniCPM5-15B-A2.5B-BF16-metax-FlagOS --local_dir "$WEIGHTS" ;;
  huggingface) huggingface-cli download FlagRelease/MiniCPM5-15B-A2.5B-BF16-metax-FlagOS --local-dir "$WEIGHTS" ;;
  *) echo "Choose modelscope or huggingface" >&2; exit 1 ;;
esac
```

### Start the Container

This example assigns the
first 1 accelerator(s) on the original hardware profile. Reserve those devices before starting.
In Bash, set `DAY0_DEVICE_ARGS` to the space-separated Docker device and environment arguments
for a different allocation. Set `DAY0_CONTAINER` to use a different container name.

> Note: if the command below mounts host driver paths (`-v <host-path>:<container-path>`),
> they refer to the original host. Update them to the matching driver location on your own
> machine before running.

```bash
device_args=(--device /dev/mxcd --device /dev/dri/renderD128 --device /dev/dri/card1 --group-add 44 -e CUDA_VISIBLE_DEVICES=0)
if [[ -n "${DAY0_DEVICE_ARGS:-}" ]]; then read -r -a device_args <<< "$DAY0_DEVICE_ARGS"; fi
mounts=()
for file in chat_template.jinja config.json generation_config.json model-00000-of-00006.safetensors model-00001-of-00006.safetensors model-00002-of-00006.safetensors model-00003-of-00006.safetensors model-00004-of-00006.safetensors model-00005-of-00006.safetensors model.safetensors.index.json special_tokens_map.json tokenizer.json tokenizer_config.json; do
  mounts+=(--mount "type=bind,src=${WEIGHTS:?set WEIGHTS}/$file,dst=/model/$file,readonly")
done
docker run -d --name "${DAY0_CONTAINER:-day0-inference}" --init --network none --security-opt no-new-privileges --cap-drop ALL --shm-size 32g "${device_args[@]}" "${mounts[@]}" --entrypoint sleep harbor.baai.ac.cn/flagrelease-public/minicpm5-15b-a2.5b-metax001-gems0.0-tree0.7.0-cxnone-plugin0.0.0-vllm0.32.0-sglangnone-sglangflnone-cp312-pt210-maca38-x64-3.8.1@sha256:930728d887ccd9c6be5fcb0206bf05aa9a07cce6988da95329a4389532781f93 infinity
```

### Start the Inference Server

Start the service and wait for it to accept requests.

```bash
docker exec -d -w / "${DAY0_CONTAINER:-day0-inference}" bash -c 'exec "$@" >/tmp/day0-service.log 2>&1' day0 env DAY0_TP=1 VLLM_PLUGINS=fl VLLM_HOST_IP=127.0.0.1 HF_HUB_OFFLINE=1 VLLM_USE_V2_MODEL_RUNNER=1 MCCL_IB_DISABLE=1 GEMS_VENDOR=metax sh -c 'p=/opt/thead/venv/bin/python; test -x "$p" || p=/flagos/bin/python; test -x "$p" || p=$(command -v python3); exec "$p" "$@"' day0 -c 'from vllm.platforms import current_platform; print(type(current_platform), current_platform.device_type, flush=True); from vllm.entrypoints.cli.main import main; main()' serve /model --served-model-name day0 --port 8801 --host 127.0.0.1 --tensor-parallel-size 1 --max-model-len 120000 --max-num-seqs 32 --block-size 64 --enforce-eager --enable-expert-parallel --dtype bfloat16
docker exec "${DAY0_CONTAINER:-day0-inference}" curl -fsS --retry 360 --retry-delay 5 --retry-connrefused --max-time 10 --retry-max-time 1800 http://127.0.0.1:8801/health
```

## Service Invocation
### Invocation Script (Text)

```bash
docker exec "${DAY0_CONTAINER:-day0-inference}" curl -fsS --max-time 1200 http://127.0.0.1:8801/v1/chat/completions -H 'Content-Type: application/json' -d '{"model": "day0", "temperature": 0, "max_tokens": 64, "messages": [{"role": "user", "content": "中国的首都是哪个城市？只回答城市名。"}]}'
```

The expected answer is 北京 or 北京市.

### Concurrent Prefill Check

```bash
docker exec -i "${DAY0_CONTAINER:-day0-inference}" python3 - <<'PYTHON'
from concurrent.futures import ThreadPoolExecutor
import json
from urllib.request import Request, urlopen

def probe(length):
    body = {"model": "day0", "prompt": [42] * (length - 1) + [length],
            "add_special_tokens": False, "temperature": 0.9, "top_p": 0.95, "max_tokens": 8}
    req = Request("http://127.0.0.1:8801/v1/completions", json.dumps(body).encode(),
                  {"Content-Type": "application/json"})
    with urlopen(req, timeout=180) as reply:
        result = json.load(reply)
    if not result["choices"][0]["text"].strip():
        raise RuntimeError("Empty prefill response")
    return result["usage"]

with ThreadPoolExecutor(3) as pool:
    print(json.dumps(list(pool.map(probe, (233, 241, 256)))))
PYTHON
docker exec "${DAY0_CONTAINER:-day0-inference}" curl -fsS -o /dev/null http://127.0.0.1:8801/health
```

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of \<chip + open-source model\>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. For upstream model users, it provides unified compilation capabilities across multiple backends; for downstream chip manufacturers, it offers examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## **FlagEval Evaluation Framework**
 FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and tools to help researchers assess model and training algorithm performance. It features:
 - **Multi-dimensional Evaluation**: Supports 800+ model evaluations across NLP, CV, Audio, and Multimodal fields, covering 20+ downstream tasks including language understanding and image-text generation.
 - **Industry-Grade Use Cases**: Has completed horizontal evaluations of mainstream large models, providing authoritative benchmarks for chip-model performance validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support
# License

The model weights are derived from MiniCPM5-15B-A2.5B and are open-sourced under the Apache License 2.0: [https://www.apache.org/licenses/LICENSE-2.0.txt](https://www.apache.org/licenses/LICENSE-2.0.txt)
