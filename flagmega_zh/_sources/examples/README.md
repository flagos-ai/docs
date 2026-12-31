# Examples

Each example states its checkpoint, hardware, exact commands, and what
it measures. Every example compiles its model graph, verifies the
artifact, runs it, and reports a result with its method.

Hardware-specific tutorials live under `<number>-<model>/<hardware>-<precision>/`.
The shared Qwen3 performance gate lives in `02-qwen3-1.7b/benchmark/`.

| # | Model | Hardware | Format | What it teaches |
| --- | --- | --- | --- | --- |
| [01](01-llama3.2-1b/nvidia-h800-bf16/README.md) | Llama 3.2 1B Instruct BF16 | NVIDIA H800 (SM90) | safetensors | The end-to-end path: compile, verify, run, read logits and KV state |
| [02](02-qwen3-1.7b/amd-rdna-bf16/README.md) | Qwen3 1.7B BF16 | AMD RDNA3 / RDNA4 | safetensors | The AMD backend, a scripted run, and decode benchmarking |
| [03](03-qwen3.8-27b/nvidia-rtx5060ti-iq4/README.md) | Qwen3.8 27B IQ4_XS | NVIDIA RTX 5060 Ti 16 GB (SM120) | GGUF | Quantized weight streaming, MTP speculation, matched benchmarks, figure provenance |
| [03](03-qwen3.8-27b/amd-rdna-iq4/README.md) | Qwen3.8 27B IQ4_XS | AMD R9700 (RDNA4) / W7900 (RDNA3) | GGUF | A 64-layer IQ4 megakernel on RDNA, platform templates, and a llama.cpp-matched benchmark |
| [04](04-qwen4-35b-a3b/nvidia-h800-iq4/README.md) | Qwen4 35B A3B IQ4_XS | NVIDIA H800 (SM90) | GGUF | Tuned MoE decode, CUDA Graph replay, and a perplexity gate |
| [04](04-qwen4-35b-a3b/nvidia-rtx5060ti-nvfp4/README.md) | Qwen4 35B A3B NVFP4 | NVIDIA RTX 5060 Ti 16 GB (SM120) | safetensors (ModelOpt NVFP4) | Unified 3-bucket `Artifact/v3` (`small_t` CUDA Graph + dynamic prefill), DFlash2 speculative decoding, 256K INT8 KV tail borrowing, tiered MoE/PLE offloading, and `flagmega serve` |
| [04](04-qwen4-35b-a3b/ascend-910-q4_0/README.md) | Qwen4 35B A3B Q4_0 | Ascend 910 | GGUF | Native Q4_0 decode with a Q8_0 PLE companion and verified Triton artifacts |
| [04](04-qwen4-35b-a3b/iluvatar-mr100-w4a16/README.md) | Qwen4 35B A3B W4A16 | Iluvatar MR-V100 (MR100) | GGUF | Dual-bucket prefill, optional MMA kernels and standalone versus paired token parity |
| [04](04-qwen4-35b-a3b/radxa-orion-o6n-q4_0/README.md) | Qwen4 35B A3B Q4_0 | Radxa Orion O6N (CIX CD8180) CPU | GGUF | ARM cpu-aarch64 C++ artifacts run inside unmodified llama.cpp via the ggml-flagos provider, k15 fusion, in-process llama-bench |
| [04](04-qwen4-35b-a3b/amd-ryzen-ai-max-395-int4-gs32/README.md) | Qwen4 35B A3B INT4-gs32 | AMD Ryzen AI Max+ 395 (Radeon 8060S, gfx1151) | ONNX INT4-gs32 (`Q4_0X8`) | Pure C++ HIP FTT backend: WMMA chunked prefill + HIP Graph decode sharing leading weights via `MappedReadonlyPool` and `flagmega serve` |
| [04](04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/README.md) | Qwen4 35B A3B Q4_K_M | Snapdragon X2 Elite Extreme (Hexagon v81 NPU) | GGUF | The Hexagon C++ backend under llama.cpp on Windows: all 40 decoder layers on the NPU, prefill and decode programs over one set of weights |
| [04](04-qwen4-35b-a3b/spacemit-k3-q4_k_m/README.md) | Qwen4 35B A3B Q4_K_M | SpacemiT K3 (RISC-V RVV 1.0 + IME2/TCM) | GGUF | Native C++/FTT dual-bucket 64K prefill + decode over 4 KiB-aligned `rdata.bin` with NVMe SSD offloading, `flagmega serve` + Claude Code tool calling |
| [05](05-qwen-image-2.1-nvfp4/nvidia-rtx5060ti/README.md) | Qwen-Image-2.1 NVFP4 | NVIDIA RTX 5060 Ti (SM120) | safetensors | Text-to-image compilation, numerical parity, and end-to-end comparisons |
| [06](06-dreamwaq/esp32p4/README.md) | DreamWaQ FP32 | Espressif ESP32-P4 | Seeded safetensors | Verified C++ FTT and on-board FP32 parity, latency, and operator traces |
| [07](07-qwen3.5-4b/qualcomm-qcs9075-q4_k_m/README.md) | Qwen3.5 4B Q4_K_M / Q8_0 | Qualcomm QCS9075 (Hexagon v73 cDSP) | GGUF | The Hexagon C++ backend: a whole model on the DSP over FastRPC, prefill chunks, long-context decode on HMX |

## Before you run

1. Install FlagTree for your backend, then FlagMega — [Installation](../docs/start/installation.md).
2. Obtain the checkpoint from its publisher under its terms. Examples do not ship weights.
3. Set the device visibility variable explicitly (`CUDA_VISIBLE_DEVICES` or
   `HIP_VISIBLE_DEVICES` or `ASCEND_RT_VISIBLE_DEVICES`).
4. Use the target named in the example. The CLI default (`nvidia-sm90`) is not a detection
   mechanism.

Each README states the directory its commands run from. Examples 01 and 03 run from the
repository root; example 02 runs a script from the root as well.

## How to choose

- **New to FlagMega?** Start with 01. It is the shortest path from a checkpoint to a verified
  artifact and one decode step.
- **On AMD?** Start with 02. It shows the backend selection and a scripted run. Then 03 on
  RDNA for quantized decode with platform templates.
- **Interested in quantized decode or speculative decoding?** Read 03. It is the most
  demanding example: a 16 GB consumer card, IQ4_XS weight streaming, and an MTP draft built
  from the checkpoint's own layer.
- **Looking for the measurement method?** 03 is the reference; the rules it follows are in
  [Benchmarking](../docs/guides/benchmarking.md).

## What an example contains

| Piece | Purpose |
| --- | --- |
| `README.md` | Prerequisites, commands, result, and limitations |
| Scripts (`run.py`, `compile.py`, `benchmark/`, `mtp/`) | The path the README describes, in runnable form |
| `artifacts/` (03) | Latest real compiler dumps and generated code |
| `figures/` (03) | Figures plus their pinned sources and derived data |

Examples 01 and 02 are intentionally small: a README and, for 02, one script. Example 03 is a
worked engineering record; it keeps the harness, the numerical gates, and the figures that
support its numbers.

## Reporting an example failure

Include the example number, the command, the target, the checkpoint identity (not the
weights), and the full error. If the failure is in the example's harness, open an issue; if it
is a compiler or backend failure, the [troubleshooting guide](../docs/troubleshooting.md) has
the first pass.

## Next

- [First model](../docs/start/first-model.md) — the generic version of example 01.
- [Benchmarking](../docs/guides/benchmarking.md) — how example 03 justifies its numbers.
- [QQ group 1085142103](../docs/community/qq.md) — ask about a target-specific failure.

## GitHub Pages catalog

When adding or updating a runnable example, keep its `model.json` next to its README.
Use schema `flagmega.example-catalog/v1` and a stable example ID and release ID. Copy
the recorded benchmark and reproduction commands exactly. Use `null` for unreported
performance and when there is no tracked `artifacts/published.json`. The `figures`
list selects SVGs for the detail page. The site serves the files from the example's
`figures/` directory.

The checked-in release slot has status `source_only`. CI can provide
`ci/flagrelease-index.json` or set `FLAGMEGA_FLAGRELEASE_INDEX` to an index path. The
index uses schema `flagmega.flagrelease-index/v1` and a `releases` object keyed by
`release_id`. An `available` release supplies a public HTTPS URL to a tar archive,
its SHA-256 digest, and the pinned `flagtree_ref`. Include the executable layout
described in the example README so users can verify and run the extracted artifact.

The [live catalog](https://flagos-ai.github.io/FlagMega/models/) discovers examples
at build time. Run `python scripts/check_docs_links.py` and
`python scripts/build_docs_site.py --strict --output /tmp/flagmega-docs` from the repository root.
