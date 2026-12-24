---
license: apache-2.0
language:
- zh
- en
---

# Introduction
The FlagOS Community of Zhongzhi has completed Day 0 cross-chip adaptation for the open-source version of Zhipu GLM-5.4. Built on FlagOS’s unified and open multi-chip AI system software stack, it provides basic optimized images covering nine chip platforms, as well as Token Factory editions for Hygon, Moore Threads and Huawei Ascend, offering diverse options for model development and validation, enterprise private deployment and large-scale inference services. This Day 0 adaptation officially rolls out the FlagOS-based GLM-5.4 Ascend Token Factory edition. Qingmao Intelligence, a vendor focusing on the large-scale commercial operation of domestic computing power and model inference, has taken the lead in finishing the adaptation and deployment of this version and immediately launched the Token Factory based on Ascend 910C supernodes.

GLM-5.4 is Zhipu’s flagship model and its first to adopt the Loop Transformer recurrent architecture. It runs two rounds of recurrent computation on the middle 28 layers of the network to extend the model’s effective computational depth without raising its parameter count. According to Zhipu’s official introduction, GLM-5.4 reaches the intelligence capability of a 2–3T-scale model with a parameter size of 750B. Benefiting from the synergistic enhancement of code generation and visual understanding capabilities, GLM-5.4 further expands the application boundary of generalized coding. It can write code and call professional tools to accomplish sophisticated tasks including video creation, game development, 3D modeling and mechanical design. In Zhipu’s real-scenario coding practical benchmark of 200 cases, GLM-5.4 achieved outstanding results in visual programming, visual recreation and long-horizon tasks.



### Integrated Deployment
- Out-of-the-box inference scripts with pre-configured hardware and software parameters
- Released **FlagOS-Ascend** container image supporting deployment within minutes
### Consistency Validation
- Rigorously evaluated through benchmark testing: Performance and results from the FlagOS software stack are compared against native stacks on multiple public.

# User Guide

## Environment Setup

### Host Environment

| Item | Version / Spec |
|---|---|
| Hardware (NPU) | 2 Ascend 910C hosts, 16 logical NPUs per host, 64 GiB HBM per logical NPU |
| Docker Version | 20.10.8 |
| Operating System | openEuler 22.03 LTS-SP4 (aarch64) |
| Driver | 26.0.rc1 on both hosts, verified with `npu-smi info` and `driver/version.info` |
| SDK | CANN 9.1.0 A3 |
| Container OS | Ubuntu 22.04.5 LTS (linux/arm64) |
| CPython / PyTorch / torch-npu | 3.12.13 / 2.10.0+cpu / 2.10.0.post6 |
| SGLang | `0.5.24.dev1692+gb2cc023f2` |
| FlagOS components | sglang-fl 0.1.0, FlagGems-sglang 0.1.0, FlagGems 0.0+g519ea4f38, and FlagTree 0.7.1+ascend3.5 |
| Communication | HCCL AIV, DeepEP, and FlashComm2 over the `business` interface |

The image lists the base source revisions and installed package versions in `/opt/glm54/metadata`. It also includes a plugin update that detects the precision of the vision and NextN weights at load time.

## Operation Steps

### Download FlagOS Image

Run the following commands in Bash on both hosts. Sign in to `harbor.baai.ac.cn` with an account that can pull from `flagrelease-public`. For an offline installation, set `BUNDLE_DIR` to the directory containing a Docker archive of the same release.

```bash
set -euo pipefail
docker pull harbor.baai.ac.cn/flagrelease-public/glm-5.4-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.5.24-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-26.0.rc1:202612231918
export IMAGE='harbor.baai.ac.cn/flagrelease-public/glm-5.4-ascend001-gems0.0-tree0.7.1-cxnone-pluginnone-vllmnone-sglang0.5.24-sglangfl0.1.0-cp312-ptnpu210-cann91-a64-26.0.rc1:202612231918'
if [[ -n "${BUNDLE_DIR:-}" ]]; then
  docker load -i "$BUNDLE_DIR/glm-5.4-ascend-flagos-${IMAGE##*:}.tar.gz"
else
  docker pull "$IMAGE"
fi
docker image inspect "$IMAGE" >/dev/null
```

### Obtain the Model Weights

Obtain a compatible GLM-5.4 W8A8 checkpoint in compressed-tensors format. The checkpoint must include the vision and NextN weights, tokenizer, image processor configuration, and chat template. The image contains no model weights. On both hosts, replace `/path/to/GLM-5.4` with the local directory containing the same checkpoint. The service loads it offline.

```bash
modelscope download --model FlagRelease/GLM-5.4-INT8-ascend-FlagOS
export MODEL_DIR="/path/to/GLM-5.4"
for file in config.json model.safetensors.index.json tokenizer.json tokenizer_config.json \
            processor_config.json generation_config.json chat_template.jinja; do
  test -s "$MODEL_DIR/$file"
done
```

### Start the Container

Use two authorized, idle A3 hosts with working inter-node HCCL connectivity. Both hosts need Bash, Docker, `npu-smi`, and `ip`. Node 0 also needs `curl` and `jq`. Check that the 32 logical NPUs and both configured ports are free. The evaluation setup uses privileged containers with host networking and host IPC. Run it in a trusted, isolated environment and restrict access to the API, which listens on all interfaces.

**On node 0**, obtain the IPv4 address of the `business` interface. Copy the printed address for node 1.

```bash
export NODE_RANK=0
export RANK0_IP="$(ip -4 -o addr show dev business scope global | awk 'NR==1 {split($4,a,"/"); print a[1]}')"
echo "RANK0_IP=$RANK0_IP"
```

**On node 1**, enter the address printed on node 0.

```bash
export NODE_RANK=1
read -r -p 'Enter the IPv4 address of the business interface on node 0: ' RANK0_IP
export RANK0_IP
```

**On both nodes**, continue in the same shells. Use identical values for `DIST_PORT` and `GLM54_SERVICE_PORT`. Start the two containers in close succession. The hosts supply the driver, communication settings, read-only checkpoint, and writable state directories. All model adaptation code is in the image.

```bash
set -euo pipefail
: "${NODE_RANK:?}" "${RANK0_IP:?}" "${IMAGE:?}" "${MODEL_DIR:?}"
export DIST_PORT="${DIST_PORT:-29755}"
export GLM54_SERVICE_PORT="${GLM54_SERVICE_PORT:-34555}"
export CONTAINER="glm54-ascend-ifb-rank$NODE_RANK"
export STATE_DIR="${STATE_DIR:-$PWD/glm54-ascend-state/rank$NODE_RANK}"
ip -4 addr show dev business
test -r /etc/hccn.conf
npu_smi=$(readlink -f "$(command -v npu-smi)")
devices=(--device /dev/davinci_manager --device /dev/hisi_hdc --device /dev/devmm_svm)
for ((i=0; i<16; i++)); do
  test -c "/dev/davinci$i"
  devices+=(--device "/dev/davinci$i")
done
mkdir -p "$STATE_DIR"/{logs,cache/triton,cache/inductor}
state=$(cd -- "$STATE_DIR" && pwd -P)
model=$(cd -- "$MODEL_DIR" && pwd -P)
docker run --detach --name "$CONTAINER" --network host --ipc host \
  --privileged --security-opt label=disable --ulimit memlock=-1:-1 \
  "${devices[@]}" \
  --mount type=bind,src=/usr/local/Ascend/driver,dst=/usr/local/Ascend/driver,readonly \
  --mount type=bind,src=/etc/ascend_install.info,dst=/etc/ascend_install.info,readonly \
  --mount type=bind,src=/etc/hccn.conf,dst=/etc/hccn.conf,readonly \
  --mount "type=bind,src=$npu_smi,dst=/usr/local/sbin/npu-smi,readonly" \
  --mount "type=bind,src=$model,dst=/models/glm54,readonly" \
  --mount "type=bind,src=$state,dst=/state" \
  -e NODE_RANK -e RANK0_IP -e DIST_PORT -e GLM54_SERVICE_PORT "$IMAGE"
docker logs --tail 30 "$CONTAINER"
```

### Start the Inference Server

The default command runs `/opt/glm54/start.sh` automatically. Start only one container per host. The launcher checks the metadata and shard list, loads the weights, and captures the decode graphs. SGLang splits `--chunked-prefill-size 32768` across two attention DP groups, so `/server_info` reports `16384` per group.

Allow up to 30 minutes for initialization and first-time compilation. On each host, `docker logs "$CONTAINER"` prints the path to the server log inside the container. To follow startup from the host, run `tail -f "$STATE_DIR"/logs/rank*/server.log` in a separate shell with the same `STATE_DIR`. The shard progress bar tracks rank 0. Other ranks can still be loading when it reaches 100%. **Run the readiness check on node 0 only.**

```bash
test "$NODE_RANK" = 0
export BASE_URL="http://127.0.0.1:$GLM54_SERVICE_PORT"
deadline=$((SECONDS + 1800))
until curl --noproxy '*' -fsS --max-time 5 "$BASE_URL/health" >/dev/null 2>&1 &&
      curl --noproxy '*' -fsS --max-time 5 "$BASE_URL/v1/models" 2>/dev/null |
        jq -e '.data | any(.id == "glm54-w8a8" and .max_model_len == 131072)' >/dev/null; do
  if ((SECONDS >= deadline)) || [[ $(docker inspect -f '{{.State.Running}}' "$CONTAINER") != true ]]; then
    docker logs --tail 60 "$CONTAINER" >&2
    tail -n 80 "$STATE_DIR"/logs/rank*/server.log >&2 || true
    exit 1
  fi
  sleep 5
done
curl --noproxy '*' -fsS --max-time 20 "$BASE_URL/server_info" |
  jq -e '.tp_size == 32 and .attn_dp_size == 2 and .ep_size == 32 and
         .chunked_prefill_size == 16384 and .context_length == 131072 and
         .speculative_num_steps == 3 and .speculative_num_draft_tokens == 4 and
         .disable_radix_cache == true and .quantization == "compressed-tensors"'
```

## Service Invocation

### Invocation Script (Text)

Set the OpenAI client base URL to `http://<node-0-address>:34555/v1` and the model name to `glm54-w8a8`. Run both smoke tests on node 0 in the shell that passed the readiness check. Each test uses greedy decoding and the default thinking template, allowing 512 tokens for reasoning and the final answer. The checks extract the answer after `</think>` and reject empty or truncated responses.

The text test asks for the sum of 7 and 5. The expected answer is `12`.

```bash
curl --noproxy '*' -fsS --max-time 240 "$BASE_URL/v1/chat/completions" \
  -H 'Content-Type: application/json' --data-binary '{
    "model": "glm54-w8a8",
    "messages": [{"role":"user","content":"What is 7 + 5? Answer with the number only."}],
    "temperature": 0, "top_p": 1, "max_tokens": 512, "stream": false
  }' | jq -e '
    (.choices[0].message.content // "" | split("</think>") | last) as $a |
    if .model == "glm54-w8a8" and .choices[0].finish_reason == "stop" and
       .usage.completion_tokens > 0 and ($a | test("(^|[^0-9])12([^0-9]|$)"))
    then {answer:$a, usage} else error("Text smoke test failed") end'
```

### Invocation Script (Image)

The request embeds a 224 × 224 PNG showing a red square on a white background. The check requires a positive `image_tokens` count and the word `red` in the final answer. It needs no external image server.

```bash
curl --noproxy '*' -fsS --max-time 240 "$BASE_URL/v1/chat/completions" \
  -H 'Content-Type: application/json' --data-binary '{
    "model": "glm54-w8a8",
    "messages": [{"role":"user","content":[
      {"type":"image_url","image_url":{"url":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADgCAIAAACVT/22AAAFbUlEQVR4nO2S0YkEUAyEXv9N73awcAxoDhT/JwTfJ+Iwzz4g4hcFGqcp0DhNgcZpCjROU6BxmgKN0xRonKZA4zQFGqcp0DhNgcZpCjROU6BxmgKN0xRonKZA4zQFGqcp0DhNgcZpCjROU6BxmgKN0xRonKZA4zQFGqcp0DhNgcZpCjROU6BxmgKN0xRonKZA4zQFGqcp0DhNgcZp8EDfy/8t3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3vP/m6NwL/Ce/98chXuB9/z/5ijcC7zn/zdH4V7gPf+/OQr3Au/5/81RuBd4z/9vjsK9wHv+f3MU7gXe8/+bo3Av8J7/3xyFe4H3/P/mKNwLvOf/N0fhXuA9/785CvcC7/n/zVG4F3jP/2+Owr3Ae/5/cxTuBd7z/5ujcC/wnv/fHIV7gff8/+Yo3Au85/83R+Fe4D3/vzkK9wLv+f/NUbgXeM//b47CvcB7/n9zFO4F3ov4EwUapynQOE2BxmkKNE5ToHGaAo3TFGicpkDjNAUapynQOE2BxmkKNE5ToHGaAo3TFGicpkDjNAUapynQOE2BxmkKNE5ToHGaAo3TFGicpkDjNAUapynQOE2BxmkKNE5ToHGaAo3TFGicpkDjNAUapynQOE2BxmkKNE7zBTsZs8+JNaoLAAAAAElFTkSuQmCC"}},
      {"type":"text","text":"What color is the square in the middle of the image? Answer with one English word."}
    ]}],
    "temperature": 0, "top_p": 1, "max_tokens": 512, "stream": false
  }' | jq -e '
    (.choices[0].message.content // "" | split("</think>") | last) as $a |
    if .model == "glm54-w8a8" and .choices[0].finish_reason == "stop" and
       .usage.completion_tokens > 0 and (.usage.prompt_tokens_details.image_tokens // 0) > 0 and
       ($a | test("\\bred\\b"; "i"))
    then {answer:$a, usage} else error("Image smoke test failed") end'
```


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
The model weights are derived from ZhipuAI/GLM-5.4 and are open‑sourced under the Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0.txt
