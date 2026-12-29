# Release notes

## v0.1.0

FlagMega ships as the `v0.1.0` tag. It is the first public release of the staged model compiler and runtime, delivering end-to-end compilation from a model checkpoint to a verified executable artifact with stop/edit/resume at every stage boundary.

### End-to-end megakernel compilation

FlagMega compiles a model checkpoint end to end into a verified executable artifact — generated kernels, a manifest, and packed read-only weights — with a stop/resume point at every registered stage boundary.

- Supported models: Qwen3.8 and GLM-5.3 Flash.
- Execution mode: `bs=1` decode, ready to integrate into the vLLM serving stack.
- The compiler pipeline registers 46 stages. Each stage reads a module at one state, verifies it, and writes a new state; input and output states are part of a stage's identity, so an edit cannot silently skip a boundary.
- An emitted checkpoint at any boundary is editable and resumable: `flagmega stage`, `resume`, `replay`, `diff`, and `select` form a complete edit loop.
- The Python IR is an executable serialization format, not a debug dump; the IR chapter describes its anatomy in detail.

### Targets and codegen backends

- **Target matrix:**

| Target | Machine | Typical hardware |
| --- | --- | --- |
| `nvidia-sm90` | Hopper, SM90 | H100 / H800 |
| `nvidia-sm89` | Ada, SM89 | L40S / RTX 4090 |
| `nvidia-sm120` | Blackwell consumer, SM120 | RTX 50 series (e.g. 5060 Ti) |
| `amd-gfx1100` | RDNA3 | RX 7900 / W7900 |
| `amd-gfx1201` | RDNA4 | RX 9070 |
| `iluvatar-bi-v150` | BI-V150 | Iluvatar BI-V150 (CoreX 5.0) |

- **Codegen backends:** Triton (default, `--codegen-backend triton`) and C++ (`--codegen-backend cpp`, built against the FTT C++20 header library). Both consume the same package descriptor — buffer plan, call ABI, event schedule, and index/predicate algebra. A package is entirely one backend; a kernel family without a C++ template fails at compile time rather than silently falling back.
- **C++ backend validation:** The C++ path is validated on BI-V150: a full 28-layer Qwen3-1.7B decode model produced token-identical output to the Triton path on 9-token and 47-token greedy generations. This is a correctness result, not a cross-backend performance claim.

### Performance

On a single H800 node with 4 GPUs, GLM-5.3 Flash decode shows more than 5% end-to-end speedup over vLLM. Performance numbers are measured; roofline estimates guide selection only — measure the selected artifact on the target device before reporting performance. The 5% figure was measured internally by FlagOS on a 4-card H800 node and is not published in the upstream component repositories.

### Examples

| Example | Model | Hardware | What it teaches |
| --- | --- | --- | --- |
| 01 | Llama 3.2 1B BF16 | NVIDIA H800 (SM90) | The end-to-end path: compile, verify, run, read logits and KV state |
| 02 | Qwen3 1.7B BF16 | AMD RDNA3 / RDNA4 | The AMD backend, a scripted run, decode benchmarking |
| 03 | Qwen3.8 27B IQ4_XS | NVIDIA RTX 5060 Ti (SM120) | Quantized weight streaming, MTP speculation, matched benchmarking |
| 03 | Qwen3.8 27B IQ4_XS | AMD R9700 / W7900 (RDNA4 / RDNA3) | A 64-layer IQ4 megakernel on RDNA at 1.12–1.15× llama.cpp HIP |

### Agent-ready by construction

v0.1.0 is built for agent driving at the API level: every command returns a stable `flagmega.cli/v1` JSON envelope and typed exit codes; `AGENTS.md` and `llms.txt` give an agent a short contract; `flagmega opt` enforces the optimization workflow in code. See the Agent guide chapter for details.

### Known limitations

- v0.1.0 focuses on `bs=1` decode; prefill, denoise-step, and training paths are not covered.
- The C++ backend is validated on BI-V150; coverage on other targets is expanding.
- Automatic fusion on the PyFTT path currently covers unary casts/activations around elementwise and scalar-axis softmax kernels; other families need explicit boundary-emitter support.

- **Release status (release manifest)**
  - Ships the Qwen3.8-27B IQ4_XS examples for NVIDIA and AMD.
- Source: `release/2.3/release-2.3.yaml` and FEP-0163.
- **Known issues**
  - Full-model validation on Iluvatar CoreX 5.0 is missing.
  - The four-H800 GLM5.3 Flash `bs=1` comparison against vLLM, measured against the >5% throughput target, is missing.

## Next

- [Quickstart](../getting_started/quickstart.md) — compile and run your first model.
- [Targets](../user_guide/targets.md) — the supported target matrix and policies.
- [CLI reference](../references/cli.md) — every command and option.
