---
license: apache-2.0
language:
- zh
- en
---

# Introduction

**MiniMax-M2.7** has received Day 0 cross-chip adaptation by the Zhongzhi FlagOS Community on the latest **FlagOS 0.32 stack** (`harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-hygon-ci`). This v2 Hygon deployment replaces the earlier vLLM 0.15.1 / old reference image route and ships with minimal vllm-plugin-FL platform patches (listed below).

MiniMax M2.7 is the latest-generation model in the M2 series, as well as the first model in the series to deeply participate in its own iteration. It can autonomously build complex Agent Harnesses and Skills, update its own Memory, and drive self-iteration through reinforcement learning, forming a closed loop of "model-driven model evolution".
In terms of capabilities, M2.7 covers the entire software engineering workflow from code generation and log troubleshooting to end-to-end project delivery, achieving a score of 56.22% on the SWE-Pro benchmark, on par with GPT-5.3-Codex. It also delivers strong performance in professional office scenarios, ranking behind only Opus4.6, Sonnet4.6 and GPT-5.4 on the GDPval-AA metric, while maintaining a 97% instruction-following rate across 40 complex Skills scenarios involving more than 2000 tokens.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured FlagOS hardware and software parameters
- Released **FlagOS-Hygon (0.32 stack)** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public benchmarks.

# Evaluation Results
## Benchmark Result

| Metrics | NVIDIA-H100 基线（FlagEval） | MiniMax-M2.7-Hygon（旧栈 vLLM 0.15.1，已归档） | MiniMax-M2.7-Hygon-FlagOS（v2，0.32 栈，2026-12-23） |
|---|---:|---:|---:|
| Math_500（500） | 96.6 | 94.60 | **94.00（470/500）** |
| MMLU（57×20=1140） | 91.4 | 90.35 | **91.23（1140）** |

> NVIDIA baseline: FlagEval (https://flageval.baai.ac.cn/#/eval/detail?id=3937)
> 旧栈 hygon 结果（vLLM 0.15.1 + 旧参考镜像，2026-12-17）仅作对照，归档于 `archive-20261216/`。
> v2 结果：evalscope 1.11.1；graph 模式服务（TP8，max_model_len 65536）；采样取权重 `generation_config.json`：`temperature=1.0, top_p=0.95, top_k=40, max_tokens=32768, stream=true`；`--eval-batch-size 32`。
> 详细明细与质量核查（数量、分类、0 error / 0 空输出）见 `pr_content.md` 与 `evidence/`。

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware | Hygon DCU BW1100 144G ×8（hygon-z9-30），TP8 单机 |
| Base image | `harbor.baai.ac.cn/plugin/vllm-plugin-fl:v0.32.0-hygon-ci`（digest `sha256:558066eb6677cd33d60bc97010d0b91c991941eb05631c9a9265372c8e319f84`） |
| Delivered image | `harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-hygon-20261223`（manifest digest `sha256:70e743a7e66a76366d8f755a43136c70f497b55f582f3675a3814d1b6f4b7499`；image ID `sha256:d4058cc0cd2a3599958dd504e2917b8ab0c1f45677f8b75b22ed6550bdb47171`） |
| Inference Framework | vLLM `0.32.1.dev0+g5df63a720.d20261223.empty`（releases/v0.32.0 @ `5df63a7203cdb9328d824a27b682e77c7b9928be` + 镜像 `/opt/hygon/patch_vllm_py310.py` 适配 Python 3.10） |
| vllm-plugin-FL | `0.5.0-dev` @ `553159fd561eb0ee39adb7d3c114aadce55e95b4` + 5 个平台 patch（分支 `day0-minimax-m2.7-hygon` @ `ca1a0d46a3b8707942a11930366121c4f71606f1`，见 `patches/`） |
| FlagGems / FlagGems-vllm | `master` @ `29f374ea9dd8876995a29c74b5b4ae655f4a02b2` / `main` @ `607361c0750590d60682ea78414106a53290cb3d` |
| Runtime | Python 3.10.20 / torch 2.9.0 / transformers 5.17.0 / DTK 26.04 |
| Data Format | BF16 |
| FlagOS Components | FlagTree 0.7.0+hcu3.6 / FlagGems 0.0+g29f374ea9 / plugin-FL 0.5.0-dev@553159fd+day0-minimax-m2.7-hygon@ca1a0d4 |

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-hygon-20261223
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/MiniMax-M2.7-hygon-FlagOS --local_dir /public-mixed/models/MiniMax-M2.7
```

### Start the Container
```bash
docker run -dit --name minimax-m27-v2-hygon --network host --ipc host --shm-size 128G \
  --device=/dev/kfd --device=/dev/dri --device=/dev/mkfd \
  --group-add video --cap-add=SYS_PTRACE --security-opt seccomp=unconfined \
  -u root --ulimit stack=-1:-1 --ulimit memlock=-1:-1 \
  -e HIP_VISIBLE_DEVICES=0,1,2,3,4,5,6,7 \
  -v /opt/hyhal:/opt/hyhal:ro -v /etc/hfm:/etc/hfm:ro -v /data:/data \
  -v /public-flash:/public-flash -v /public-mixed:/public-mixed \
  -v /public-flash/models:/models -v /public-flash/models/day0_logs:/logs \
  -v /data/auto-day0-deploy-minimax-m27-v2:/auto-day0 -w /auto-day0 \
  "harbor.baai.ac.cn/flagrelease-public/vllm-plugin-fl:minimax-m2.7-hygon-20261223" sleep infinity
```

### Start the Inference Server

graph 模式（正式评测口径）：
```bash
export VLLM_PLUGINS=fl GEMS_VENDOR=hygon USE_FLAGGEMS=1
export VLLM_FL_FLAGOS_WHITELIST=attention_backend,rms_norm,rotary_embedding,silu_and_mul,moe_align_block_size,invoke_fused_moe_triton_kernel,moe_sum
export HIP_VISIBLE_DEVICES=0,1,2,3,4,5,6,7
export GLOO_SOCKET_IFNAME=bond0 NCCL_SOCKET_IFNAME=bond0 NCCL_IB_DISABLE=1 MCCL_SOCKET_IFNAME=bond0
unset NCCL_NET_PLUGIN NCCL_IB_HCA NCCL_TOPO_FILE
export VLLM_EXECUTE_MODEL_TIMEOUT_SECONDS=7200 VLLM_ENGINE_ITERATION_TIMEOUT_S=7200
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 VLLM_NO_USAGE_STATS=1
vllm serve /public-mixed/models/MiniMax-M2.7 \
  --served-model-name minimax-m2.7 --host 0.0.0.0 --port 8000 \
  --dtype bfloat16 --tensor-parallel-size 8 --trust-remote-code \
  --max-model-len 65536 --gpu-memory-utilization 0.9 \
  --max-num-seqs 32 --max-num-batched-tokens 8192 \
  --compilation-config '{"cudagraph_mode":"PIECEWISE","cudagraph_capture_sizes":[1,2,4,8,16,32],"custom_ops":["all"],"pass_config":{"fuse_norm_quant":false,"fuse_act_quant":false,"fuse_attn_quant":false,"eliminate_noops":false}}'
```
eager 调试模式：去掉 `--compilation-config`，加 `--enforce-eager`（`VLLM_FL_FLAGOS_WHITELIST` 非必需但建议一致）。

### Service Invocation

```bash
curl http://localhost:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minimax-m2.7",
    "messages": [{"role": "user", "content": "中国的首都是哪里?"}],
    "max_tokens": 256,
    "temperature": 0,
    "chat_template_kwargs": {"enable_thinking": false}
  }'
```

# Verification Summary

- 服务：`/health` 200；`/v1/models` id=`minimax-m2.7`，max_model_len=65536；eager `GPU KV cache size: 2,430,960 tokens (37.09x @65536)`；graph `2,347,568 tokens (35.82x)`，`Capturing CUDA graphs (PIECEWISE): 6/6`（8s，0.26 GiB），启动 0 ERROR / 0 Traceback。
- 基础语义（eager 与 graph 均通过，原始输出 `evidence/verify_eager.json` / `evidence/verify_graph.json`）：
  - `中国的首都是哪里?` → 包含「北京」（graph: `中国的首都是 **北京**。北京是中国的政治、文化和国际交往中心。`，3.84s，stop）
  - `1+1=?` → `2`（1.43s，stop）
  - `17+25=?` → `\(17 + 25 = 42\)`（2.69s，stop）
  - 采样（T=0.8, top_p=0.95, top_k=40, max_tokens=128）→ 连贯中文（finish=length）
  - 长生成（T=0.7, max_tokens=1024）→ 1024 tokens 连贯（finish=length）
- 注：模型在 content 中保留 thinking 文本（与旧栈一致），`enable_thinking=false` 未剥离思考段，但语义正确、无复读/乱码/空串。
- 干净复测（交付镜像 `:minimax-m2.7-hygon-20261223` 新建容器 `minimax-m27-v2-clean`，hygon-z9-30 HCU0-7，graph 模式）：`Application startup complete`（冷加载 1163.8–1175.6s，prefetch 1066.66s）；`GPU KV cache size: 2,350,400 tokens (35.86x @65536)`；`Capturing CUDA graphs (PIECEWISE): 6/6`，`Graph capturing finished in 13 secs, took 0.26 GiB`；0 ERROR / 0 Traceback；3 条语义（北京 6.15s / 2 1.41s / 42 2.69s）+ 采样 128 tok（3.24s）+ 长生成 1024 tok（26.0s）全部通过（`evidence/clean_verify_results.json`、`evidence/clean_serve_startup_key.log`）；复测后容器已停止，z9-30 HCU0-7 回落 2 MiB、port 8000 空闲。

# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator library implemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutral kernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multiple AI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently it is in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. For upstream model users, it provides unified compilation capabilities across different chip manufacturers; for downstream chip manufacturers, it provides examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
FlagScale is a comprehensive toolkit designed to support the entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM), [vLLM](https://github.com/vllm-project/vllm), and [Transformer Engine](https://github.com/NVIDIA/TransformerEngine) to provide a robust, end-to-end framework for managing the lifecycle of large models. Together with vllm-plugin-fl, it enables efficient deployment and high-performance inference for large models across diverse hardware platforms.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, model researchers, and system engineers come together to address challenges in heterogeneous computing, facilitating efficient and seamless communication across different AI accelerators.
## **FlagEval Evaluation Framework**
FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open evaluation methodologies and tools to help researchers assess the performance of large models and improve algorithm robustness. It features:
- **Multi-dimensional Evaluation**: Over 800 model evaluations across NLP, CV, Audio, and Multimodal tasks, covering 20+ downstream tasks including language understanding, knowledge, reasoning, coding, and safety.
- **Industry-Grade Use Cases**: Has completed horizontal evaluations of mainstream models and industry-specific evaluations, providing authoritative benchmarks and industry insights.
- **Expert Support**: A board of experts from top universities and research institutions ensures the scientific rigor and fairness of evaluations.
- **Scalable Framework**: Supports evaluation of models ranging from billions to trillions of parameters and enables rapid adaptation of new tasks and models.

# Contributing

We warmly welcome global developers to join us:

- Submit Issues to report bugs and issues
- Create Pull Requests to contribute code
- Improve technical documentation
- Expand hardware adaptation support

# License
The model weights are derived from MiniMax/MiniMax-M2.7 and are open-sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt

---

# Legacy Evaluation Results

The following evaluation metrics are preserved from the previous README version and are not present in the updated evaluation results above.

## Benchmark Result
|Metrics|MiniMax-M2.7-Nvidia-Origin|MiniMax-M2.7-Hygon-FlagOS|
|-------|---------------|---------------|
|GPQA_Diamond |0.7071 |0.5758|
|Aime24  | 0.9  | 0.9667|
