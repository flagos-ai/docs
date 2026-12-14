---

---
# Introduction
GLM‑5.3‑Flash is the first natively multimodal model in the GLM‑5 series. It has 320B total parameters with 18B activated per token. It outperforms GLM‑5.2 and scores 57 points on the globally‑recognized Artificial Analysis Composite Intelligence Index (AA Composite Intelligence Index), ranking among the world’s frontier models and matching the score of Claude Opus 4.8. In Z.ai’s internal Code‑Bench experiential evaluation, its coding performance is on par with Claude Opus 4.8.

### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

## Operation Steps

### Download FlagOS Image
```bash
docker pull harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-w8a8-mtp-flagos-express:2026-1202-opt
```

### Download Open-source Model Weights
```bash
pip install modelscope
modelscope download --model FlagRelease/GLM-5.3-Flash-W8A8-ascend-FlagOS-W8A8-ascend-FlagOS-Express
```


# GLM-5.3-Flash W8A8 MTP FlagOS Express｜910B 镜像卡

发布：2026-12-03（北京时间）。适用于单机 IFB 和 1P1D。本文命令无需其他部署文档；请替换示例 IP 和宿主机路径，并在分配给你的专用节点执行。

## 镜像与参数

| 项目 | 值 |
|---|---|
| 公开 Harbor tag | `harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-w8a8-mtp-flagos-express:2026-1202-opt` |
| 公开 manifest digest（免登录核验） | `sha256:fcf3a6e40b0f40770a2fee2fca23c1aa9f963b99f9b69f9aa7b56bb674132f24` |
| Docker image ID / config digest | `sha256:6f07934b72b5a0af90f29bde7a3b754ee6097128e4d467625c0fc53b90d0cd3a` |
| 计算平台 | 每实例一台 8× Ascend 910B，TP8/EP8，无 DP attention |
| 权重与缓存 | GLM-5.3-Flash W8A8（ModelSlim），主 KV 与草稿 KV 都是 INT8；MTP 3 draft / 4 verify，top-k 1 |
| IFB | context 131,072，常规 chunk / max-prefill 均 8,192；三级 prefix cache |
| 1P1D | P/D context 均 1,048,576；P 普通和长请求 chunk 上限均 8,192；P 三级 prefix cache，D Radix + Decode/Verify Graph |
| 三级缓存预算 | IFB Host 参数 16 GB、SSD 上限 256 GiB/rank；1P1D P Host 96 GB/rank（十进制）、SSD 上限 512 GiB/rank |
| PD 通信 | Ascend device RDMA / MemFabric；SMG 用 cache-aware 策略 |

IFB 和 PD 的 Prefill 分块上限均为 8,192。完整上下文预算包含输入、输出和 MTP 预留位置；IFB 的默认 131,072 **不**能同时容纳严格 131,072 输入＋1,024 输出。

## 准备

- Worker 节点各有 8 张健康、空闲的 910B，已安装匹配版本的 Ascend 驱动和 Docker，设备节点与互联正常。镜像内置的 P/D 网络配置使用 `eno0`，确认其可达对端；不要在网卡名或 HCCL 拓扑不同的节点直接套用。
- 模型挂载只读。SSD 必须是节点本地卷，容量按上限预留：PD 每 P 最高约 4 TiB，IFB 每机最高约 2 TiB。检查 `df -h`、`df -i` 和 Host 锁页余量。P 的 96 GB × 8 是约 768 GB，不是整机 96 GB。
- 在受控网段开放需要的端口。P/IFB HTTP 19610，D HTTP 19611，SMG HTTP 19612 / metrics 19613，P bootstrap 19618，MemFabric store 19619。用专用节点和新实例目录，避免碰现有同端口服务。
- 在每个相关节点拉取同一个固定 digest。需有宿主机 Docker 权限并能访问 Harbor；该公开镜像无需 Harbor 登录。

将下面公共设置粘贴到要启动进程的节点，填 `LOCAL`（该节点 IP）、`MODEL`（权重目录）和 `RUN`（节点本地独占目录）：

```bash
set -euo pipefail
REPO=harbor.baai.ac.cn/flagrelease-public/glm-5.3-flash-w8a8-mtp-flagos-express
IMAGE="$REPO@sha256:fcf3a6e40b0f40770a2fee2fca23c1aa9f963b99f9b69f9aa7b56bb674132f24"
LOCAL=192.0.2.21                          # 替换为该节点的真实地址
MODEL=/path/to/GLM-5.3-Flash-w8a8        # 替换为宿主机权重目录
RUN=/path/to/local-ssd/glm53-instance     # 替换为节点本地 SSD 上的独占目录
docker pull "$IMAGE"
test -r "$MODEL/config.json"
mount_ro() { printf 'type=bind,source=%s,target=%s,readonly' "$1" "$2"; }
base=(--runtime=runc --security-opt seccomp=unconfined --security-opt label=disable --network host)
model_mount=(--mount "$(mount_ro "$MODEL" /models/GLM-5.3-Flash)")
worker_args() {
  mkdir -p "$RUN/receipt"
  npu-smi info
  worker=(--privileged --shm-size 16g -e "GLM_IMAGE_ID=$IMAGE" -e GLM_RUN_ID=glm53-example)
  for file in /etc/hccn.conf /etc/ascend_install.info /usr/local/sbin /usr/local/dcmi /usr/local/Ascend/driver /usr/local/Ascend/firmware; do
    test -e "$file"
    worker+=(--mount "$(mount_ro "$file" "$file")")
  done
  for device in davinci_manager hisi_hdc davinci{0..7}; do
    test -e "/dev/$device"
    worker+=(--device "/dev/$device")
  done
  worker+=("${model_mount[@]}" --mount "type=bind,source=$RUN/receipt,target=/pd-run")
}
ssd_args() {
  mkdir -p "$RUN/ssd"
  findmnt -T "$RUN/ssd"
  ssd=(--mount "type=bind,source=$RUN/ssd,target=/pd-ssd")
}
```

### 单机 IFB

在专用 IFB 节点执行：

```bash
worker_args
ssd_args
docker run -d --name glm53-ifb "${base[@]}" "${worker[@]}" "${ssd[@]}" \
  -e SGLANG_FL_GLM53_KDA_PADDED_VERIFY_IDS=1 \
  --entrypoint /opt/glm53/launch-ifb.sh "$IMAGE" "$LOCAL"
curl -fsS "http://$LOCAL:19610/v1/models"
```

### 1P1D

在两台专用节点分别执行公共设置。P 和 D 填相同的两台地址，`LOCAL` 按所在节点填写。启动顺序：先在 P 启动 MemFabric store，等 19619 可达，再启动 P 和 D，最后在 P 启动 SMG。

```bash
P=192.0.2.21    # 配对的 Prefill 节点
D=192.0.2.22    # 配对的 Decode 节点
```

在 P 节点：

```bash
test "$LOCAL" = "$P"
docker run -d --name glm53-store "${base[@]}" \
  --mount "$(mount_ro /usr/local/Ascend/driver /usr/local/Ascend/driver)" \
  --mount "$(mount_ro /etc/ascend_install.info /etc/ascend_install.info)" \
  --entrypoint /opt/glm53/launch-pd.sh "$IMAGE" 1p1d "$P" "$D" --service store --local-ip "$P"
for i in {1..30}; do
  if (echo >/dev/tcp/"$P"/19619) 2>/dev/null; then break; fi
  sleep 2
done
(echo >/dev/tcp/"$P"/19619) 2>/dev/null
worker_args
ssd_args
docker run -d --name glm53-p "${base[@]}" "${worker[@]}" "${ssd[@]}" \
  -e HCCL_RDMA_PCIE_DIRECT_POST_NOSTRICT=TRUE -e SGLANG_DISAGGREGATION_QUEUE_SIZE=1 \
  -e SGLANG_DISAGGREGATION_THREAD_POOL_SIZE=1 -e SGLANG_FL_ANTHROPIC_PD=1 \
  --entrypoint /opt/glm53/launch-pd.sh "$IMAGE" 1p1d "$P" "$D" --service prefill --local-ip "$P"
```

在 D 节点：

```bash
test "$LOCAL" = "$D"
worker_args
docker run -d --name glm53-d "${base[@]}" "${worker[@]}" \
  -e SGLANG_FL_ANTHROPIC_PD=1 \
  --entrypoint /opt/glm53/launch-pd.sh "$IMAGE" 1p1d "$P" "$D" --service decode --local-ip "$D"
```

然后在 P 启动 SMG 并验收：

```bash
test "$LOCAL" = "$P"
docker run -d --name glm53-smg "${base[@]}" "${model_mount[@]}" \
  -e SGLANG_GATEWAY_PD_CHAT_EARLY_STREAM=1 \
  --entrypoint /opt/glm53/launch-pd.sh "$IMAGE" 1p1d "$P" "$D" --service router --local-ip "$P"
curl -fsS "http://$P:19612/workers"  # 等 P 和 D 都 healthy，P bootstrap_port = 19618
curl -fsS "http://$P:19610/get_server_info"  # chunked_prefill_size / max_prefill_tokens 均应为 8192
```

等权重、Graph 和启动预热完成后，向 IFB 的 `http://$LOCAL:19610` 或 1P1D 的 `http://$P:19612` 发真实生成。单看 HTTP 健康无法证明长请求走 8K：以一次全冷长请求的 P 日志 `#new-token: 8192` 核对，并验证完整输出和 KV 交接。

```bash
BASE="http://$P:19612"         # IFB 改为 BASE="http://$LOCAL:19610"
curl -fsS "$BASE/v1/chat/completions" -H 'Content-Type: application/json' \
  -d '{"model":"glm","messages":[{"role":"user","content":"Reply just with the word Paris."}],"temperature":0,"max_tokens":256}'
```

如需对照 1K 长请求分块，可在启动 Prefill 容器时加入 `-e SGLANG_FL_PD_LONG_PREFILL_CHUNK=1024`。该参数不改变普通 8K 分块、权重或 Decode 配置。

## 8K 实测

### C1 首字延迟

单位秒，P50，每档 3 条。1P1D 的短冷与长热场景均使用 8K 分块上限。短请求小于 8K 时，以实际输入长度为准。

| 部署 | 冷 4K | 冷 16K | 冷 32K | 热 128K，约 95% | 热 128K，约 98% |
|---|---:|---:|---:|---:|---:|
| IFB | 0.561 | 1.865 | 3.672 | 0.995 | 0.536 |
| 1P1D | 0.532 | 2.002 | 3.747 | 1.379 | 1.169 |

1P1D 的 98% 档目标 128,384 token，客户端上报中位 128,000 token（97.66%）。标签是目标档位。

### 128K 输入 / 1K 输出，约 95% 热前缀

每档闭环 32 条，输入 131,072、输出 1,024；目标热前缀 124,416 token（94.921875%）。为严格不截断，两种形态在该离线协议中使用 132,224 context，不等于 IFB 的默认上限。1P1D 为经 SMG 的端到端测试。测试时 Prefill 的 Host 参数为 16 GB/rank，与镜像默认的 96 GB/rank 不同。不同形态物理机器数不同，总吞吐包含逻辑输入中的缓存命中 token。

延迟列为 P50/P90；ITL 是客户端相邻非空 SSE token 事件间隔，不是物理 Draft+Verify 时间。MTP 是接受 / 提议总数的加权比率。结果不是 QPS 保证。

**IFB（单机，8K 分块）**

| 档位 | 完成 | TTFT（s） | SSE ITL（ms） | TPOT（ms） | MTP | 总 tok/s | 输出 tok/s |
|---|---:|---:|---:|---:|---:|---:|---:|
| C1 | 32/32 | 1.00/1.08 | 28.94/83.81 | 7.86/9.76 | 88.51% | 14105.1 | 109.3 |
| C4 | 32/32 | 1.48/8.26 | 36.56/95.18 | 11.97/20.52 | 94.12% | 31208.3 | 241.9 |
| C8 | 32/32 | 3.20/6.51 | 42.03/101.43 | 16.23/27.90 | 91.41% | 44210.0 | 342.7 |
| C16 | 32/32 | 3.68/26.58 | 52.84/116.37 | 30.84/42.74 | 83.53% | 50084.8 | 388.3 |
| C24 | 32/32 | 9.73/30.54 | 60.20/115.81 | 35.34/50.46 | 86.11% | 59608.6 | 462.1 |
| C32 | 32/32 | 17.95/45.23 | 69.34/134.75 | 33.19/44.50 | 89.14% | 65705.0 | 509.3 |

**1P1D（8K 分块）**

| 档位 | 完成 | TTFT（s） | SSE ITL（ms） | TPOT（ms） | MTP | 总 tok/s | 输出 tok/s |
|---|---:|---:|---:|---:|---:|---:|---:|
| C1 | 32/32 | 1.00/1.15 | 24.97/132.87 | 7.58/8.06 | 93.63% | 14868.0 | 115.3 |
| C4 | 32/32 | 1.70/7.54 | 20.09/142.23 | 9.83/12.15 | 81.86% | 38023.4 | 294.8 |
| C8 | 32/32 | 2.52/13.24 | 17.96/154.14 | 11.17/11.82 | 91.90% | 62142.2 | 481.7 |
| C16 | 32/32 | 10.03/18.97 | 21.86/158.80 | 12.49/14.13 | 91.69% | 75374.5 | 584.3 |
| C24 | 32/32 | 11.28/23.03 | 33.13/160.26 | 14.61/17.66 | 84.35% | 90495.8 | 701.5 |
| C32 | 32/32 | 18.67/30.09 | 32.13/171.60 | 14.32/15.83 | 91.63% | 93929.5 | 728.1 |

冷 128K 严格容量探针：IFB 131,072 输入／1,024 输出完成，TTFT 42.161 s（单条，context 132,224）。1P1D 的冷 1M 容量探针：8K Prefill 在 0 缓存命中下完成 1,048,316 输入，P 侧 TTFT 177.853 s，KV 交接后 D 完整输出 8 token，P/D 首 token 一致。这两条容量探针口径不同，不作直接性能比较。

### AnythingLLM Integration Guide

#### 1. Download & Install

- Visit the official site: https://anythingllm.com/
- Choose the appropriate version for your OS (Windows/macOS/Linux)
- Follow the installation wizard to complete the setup

#### 2. Configuration

- Launch AnythingLLM
- Open settings (bottom left, fourth tab)
- Configure core LLM parameters
- Click "Save Settings" to apply changes

#### 3. Model Interaction

- After model loading is complete:
- Click **"New Conversation"**
- Enter your question (e.g., "Explain the basics of quantum computing")
- Click the send button to get a response
# Technical Overview
**FlagOS** is a fully open-source system software stack designed to unify the "model–system–chip" layers and foster an open, collaborative ecosystem. It enables a "develop once, run anywhere" workflow across diverse AI accelerators, unlocking hardware performance, eliminating fragmentation among vendor-specific software stacks, and substantially lowering the cost of porting and maintaining AI workloads. With core technologies such as the **FlagScale**, together with vllm-plugin-fl, distributed training/inference framework, **FlagGems** universal operator library, **FlagCX** communication library, and **FlagTree** unified compiler, the **FlagRelease** platform leverages the **FlagOS** stack to automatically produce and release various combinations of <chip + open-source model>. This enables efficient and automated model migration across diverse chips, opening a new chapter for large model deployment and application.
## FlagGems
FlagGems is a high-performance, generic operator libraryimplemented in [Triton](https://github.com/openai/triton) language. It is built on a collection of backend-neutralkernels that aims to accelerate LLM (Large-Language Models) training and inference across diverse hardware platforms.
## FlagTree
FlagTree is an open source, unified compiler for multipleAI chips project dedicated to developing a diverse ecosystem of AI chip compilers and related tooling platforms, thereby fostering and strengthening the upstream and downstream Triton ecosystem. Currently in its initial phase, the project aims to maintain compatibility with existing adaptation solutions while unifying the codebase to rapidly implement single-repository multi-backend support. Forupstream model users, it provides unified compilation capabilities across multiple backends; for downstream chip manufacturers, it offers examples of Triton ecosystem integration.
## FlagScale and vllm-plugin-fl
Flagscale is a comprehensive toolkit designed to supportthe entire lifecycle of large models. It builds on the strengths of several prominent open-source projects, including [Megatron-LM](https://github.com/NVIDIA/Megatron-LM) and [vLLM](https://github.com/vllm-project/vllm), to provide a robust, end-to-end solution for managing and scaling large models.
vllm-plugin-fl is a vLLM plugin built on the FlagOS unified multi-chip backend, to help flagscale support multi-chip on vllm framework.
## **FlagCX**
FlagCX is a scalable and adaptive cross-chip communication library. It serves as a platform where developers, researchers, and AI engineers can collaborate on various projects, contribute to the development of cutting-edge AI solutions, and share their work with the global community.

## **FlagEval Evaluation Framework**
 FlagEval is a comprehensive evaluation system and open platform for large models launched in 2023. It aims to establish scientific, fair, and open benchmarks, methodologies, and tools to help researchers assess model and training algorithm performance. It features:
 - **Multi-dimensional Evaluation**: Supports 800+ modelevaluations across NLP, CV, Audio, and Multimodal fields,covering 20+ downstream tasks including language understanding and image-text generation.
 - **Industry-Grade Use Cases**: Has completed horizonta1 evaluations of mainstream large models, providing authoritative benchmarks for chip-model performance validation.

# Contributing

We warmly welcome global developers to join us:

1. Submit Issues to report problems
2. Create Pull Requests to contribute code
3. Improve technical documentation
4. Expand hardware adaptation support
# License
The model weights are derived from ZhipuAI/GLM-5.3-Flash-BF16 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
