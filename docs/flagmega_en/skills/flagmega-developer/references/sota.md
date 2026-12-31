# SOTA

Stage 1 is "match the best known implementation on this device, operator by
operator and end to end". A SOTA number is a measurement like any other: same
device model, same workload, same boundary, at least two runs, recorded with
`flagmega opt measure --kind sota_e2e` or pinned per operator in the plan.

## Where to look

Network access is allowed. Study these, in roughly this order for decode on a
single GPU, and record the exact revision of what you ran:

| Project | Look at | Typical decode reference |
| --- | --- | --- |
| [vLLM](https://github.com/vllm-project/vllm) | `vllm/attention/`, `vllm/model_executor/layers/` | paged attention, fused MoE, quantized GEMM |
| [SGLang](https://github.com/sgl-project/sglang) | `python/sglang/srt/layers/`, `sgl-kernel/` | radix attention, fused norms, sampling |
| [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM) | `cpp/tensorrt_llm/kernels/` | XQA/MMHA decode attention, weight-only GEMM |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | `ggml/src/ggml-cuda/` | quantized dot products (IQ/K-quants), single-batch decode |
| Strata (edge devices) | the user-supplied repository (`sota.candidates` in the task) | small-memory decode, on-device layouts |

For a quantized format, prefer the project that implements that exact format
(llama.cpp for GGUF IQ/K-quants). Do not compare across precisions.

## Measuring a reference

1. Build or install the reference at a pinned revision; record it with
   `--software <project>@<revision>`.
2. Run it on an idle card of the task's device model, through
   `flagmega opt dispatch` so the run holds a lease.
3. Use the task's boundary. If the reference cannot report that boundary, say
   so in the note and measure the nearest one you can defend — and do not
   compare across them.
4. Record it:

```sh
flagmega opt measure --kind sota_e2e --run 40.1 --run 40.3 \
  --software "llama.cpp@aa631e0" --note "llama-bench -p 0 -n 128, default clocks"
```

## Per-operator references

The graph expert pins one `sota_per_op` per planned kernel inside the plan (see
[the plan file](workflow.md#the-plan-file)). Time the reference kernel at the
same shapes, dtype, and batch as the FlagMega kernel it is compared with,
kernel time only unless the boundary says otherwise. A reference measured on a
different device model is refused by the gate.

When no project has a counterpart, mark the kernel `no_sota` with the projects
searched. It is then excluded from the per-operator ratio but still needs a
verified result in stage 2.

## When SOTA cannot be matched

If the stage-1 gate fails after the budget, `opt decide` reports
`s1_blocked` and the run pauses. Report the measured gap per operator and end
to end, and offer the user: extend stage 1, waive the named failing checks, or
stop. Do not lower the ratio, change the boundary, or swap the reference to
pass the gate.
