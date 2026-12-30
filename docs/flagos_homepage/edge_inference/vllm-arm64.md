# vLLM on Arm64

Run quantized large models as a standard OpenAI-compatible HTTP service on Armv9-A CPUs. Validated end-to-end on CIX P1 and Apple Mac M5 with MiniCPM-V-4.7-1B W8A8.

## How it works

Three FlagOS components layer on top of a stock vLLM CPU build:

```
Client  (text / image)
  └── vLLM 0.24 CPU             scheduler / KV cache / HTTP API
        └── vllm-plugin-FL      model registration, W8A8 hookup, thread config
              └── FlagGems      W8A8 Linear, LM Head, GDN, Norm  (FLAGGEMS_VENDOR=arm)
                    └── FlagTree-CPU   Triton → MLIR/LLVM → NEON/SVE2
                          └── CIX P1 / Apple M-series  OpenMP · 8× A720
```

FlagGems has two execution paths that coexist in the same process: a **Triton JIT path** for general operators, and a **TLE Raw path** that calls precompiled NEON/SVE2 C routines directly for the five decode hotspot operators (GDN, W8A8 Linear, RMS Norm, SwiGLU, Flash Attention decode), eliminating per-call JIT overhead on the critical path.

## Verified hardware

| Device | CPU | Validated model |
|--------|-----|----------------|
| CIX P1 (CD8180) | 8× Cortex-A720 + 4× A520 · Armv9-A | MiniCPM-V-4.7-1B W8A8 |
| Apple Mac M5 | Arm64 (Apple Silicon) | W4A8-G128 linear (FlagGems PR #5904) |

## Step 1 — Install components

Install the four components at the fixed versions below. Prebuilt wheels are available; see each component's documentation for the exact install command.

| Component | Version / Commit | Documentation |
|-----------|-----------------|---------------|
| vLLM | 0.24.0+cpu | — |
| **vllm-plugin-FL** | `f0de70233590` | [vllm-plugin-FL docs](https://docs.flagos.io/projects/vllm-plugin-FL/en/latest/) |
| **FlagGems** | `b5f5e110c7c2` | [FlagGems docs](https://docs.flagos.io/projects/FlagGems/en/latest/) |
| **FlagTree-CPU** | 3.7.2 / `36133df9540c` | [FlagTree docs](https://docs.flagos.io/projects/FlagTree/en/latest/) |

```{tip}
The FlagTree docs cover two install paths for Arm64: prebuilt wheel (fastest, ~35 s) and build from source.
```

## Step 2 — Set environment variables

These variables must be exported in the shell that runs inference. The setup and test scripts run in separate Bash processes and do not carry these into your application shell.

```bash
export TRITON_CPU_BACKEND=1    # select CPU execution path in Triton
export FLAGGEMS_VENDOR=arm     # select the FlagGems Arm operator set
export FLAGTREE_BACKEND=cpu    # enable Arm -march flags and OpenMP linkage
                               # (also required at JIT compile time, not just startup)
export GOMP_SPINCOUNT=infinity # OMP threads busy-wait — largest single decode gain
export TORCH_NUM_THREADS=1     # give all cores to OMP; disable torch intra-op threads
```

## Step 3 — Start the service

On a big.LITTLE SoC, pin to big cores only before launching. Little cores in the OMP pool stall at barriers and reduce throughput by up to 2×.

```bash
# CIX P1: big cores are 0,1,6,7,8,9,10,11 — adjust to your SoC topology
taskset -c 0,1,6,7,8,9,10,11 \
  python -m vllm.entrypoints.openai.api_server \
    --model /path/to/MiniCPM-V-4.7-1B-W8A8-FlagOS \
    --dtype auto \
    --max-model-len 4096
```

Wait for the final `READY` log line before sending requests. Cold start (including first JIT compilation) takes a few minutes.

## Step 4 — Send a request

**Text request**

```bash
curl http://127.0.0.1:8000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "minicpm-v47-1b",
    "messages": [{"role":"user","content":"What is 2+3?"}],
    "max_tokens": 128,
    "temperature": 0
  }'
```

**Image request (multimodal)**

```bash
python http_request.py \
  --image example.png \
  --text "What is the main color in this image?" \
  --output response.json
```

```{note}
The first request may include a new-shape JIT compilation; its latency does not represent TG128 throughput. Discard the first request's timing.
```

## Performance tuning

| Tuning knob | What it does | When to apply |
|-------------|-------------|---------------|
| `GOMP_SPINCOUNT=infinity` | OMP threads busy-wait; avoids sleep/wake overhead on decode | Always — largest single gain (+33–39% TG on Qwen 2B/4B) |
| `taskset` big cores only | Keeps little cores out of OMP pool | All big.LITTLE SoCs |
| CPU governor = performance | Prevents frequency scaling during inference | CIX P1 and similar |
| Decode thread count ≤ big core count | Amdahl limit ~3.3× on CIX P1 (serial fraction ~30%); more threads regresses | Tune per model; default 4 threads for 1B decode |
| `LD_PRELOAD` jemalloc | Reduces lock contention in multi-threaded allocation | Optional; measurable on longer sessions |
| `OMP_PLACES=cores OMP_PROC_BIND=close` | Binds OMP threads to physical cores; prevents migration | Optional cache-affinity improvement |

## Performance results (CIX P1 · MiniCPM-V-4.7-1B W8A8)

| Configuration | PP512 (tok/s) | TG128 (tok/s) | Total (tok/s) |
|---------------|-------------|--------------|--------------|
| Minimal adaptation baseline (vLLM native CPU) | 183.88 | 11.71 | 47.57 |
| + FlagOS GDN & W8 Linear | 589.36 | 16.40 | 74.34 |
| + W8A8 LM Head | 604.05 | 18.33 | 82.30 |
| **+ 4-thread decode tuning** | **595.31** | **21.91** | **95.41** |

Final vs. baseline: PP **+223.76%**, TG **+87.12%**. Measurement: 1 warmup + 5 runs, median. PP512 = 512 ÷ (first-token − scheduling time); TG128 = 127 ÷ (last-token − first-token).
