# Qualcomm Hexagon NPU

FlagMega compiles GGUF decoder models to C++ for the Hexagon NPU (the cDSP): HVX vector code, HMX matrix code and
DMA. The result is one library that llama.cpp runs through the
[`ggml-flagos`](https://github.com/flagos-ai/ggml-flagos) backend. This page explains how the pieces fit and how to
add a chip or a model.

The examples document the environment, build, and inference for the earlier Hexagon model pipeline.
The current C++ backend renders supported typed subgraphs, including packed GGUF projections.
The full decoder recipes still require native lowering for operations such as gated-delta recurrence,
expert routing, and the Hexagon prefill attention profile. The model build CLI requires a guaranteed
vector kernel for each selected call by default.

| Example | Chip | Host |
| --- | --- | --- |
| [Qwen4-35B-A3B Q4_K_M](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m) (plus MiniCPM5 / MiniCPM-V-4.7 recipes) | Snapdragon X2 Elite Extreme, `hexagon-v81` | Windows ARM64 |
| [Qwen3.5-4B Q4_K_M / Q8_0](https://github.com/flagos-ai/FlagMega/tree/main/examples/07-qwen3.5-4b/qualcomm-qcs9075-q4_k_m) | QCS9075, `hexagon-v73` | Linux aarch64 |

## What runs where

| Piece | Made by | Job |
| --- | --- | --- |
| llama.cpp, unmodified | its own build | Tokenizer, sampling, server; owns the weights and the KV cache |
| `ggml-flagos`, provider `hexagon` | its own build | Takes whole graphs of layers from llama.cpp and starts the matching program |
| `flagmega_rt` | `runtime/native` | Chooses the prefill programs for a prompt; reads the manifests |
| FastRPC transport | `runtime/hal/hexagon/common` (`transport/` for Linux, `windows/` for Windows ARM64) | Maps buffers and calls the NPU |
| Model library | `flagmega artifact build-hexagon` (`hosting/hexagon_build.py`) | All decode and prefill programs of one model; code only |

A model is cut into **parts**, ranges of decoder layers. Every part is compiled as several **programs**: decode
(one token) and one prefill program per chunk size. All programs of a part read the same weight chunks and the same
KV cache, so switching between prefill and decode copies nothing.

Both kinds of program come from the same importer and compiler pipeline. Prefill uses another numerical profile and
selects the HMX forms of the kernels. FlagMega's compiler decides the graph, the memory plan, kernel selection and
kernel fusion. The inner loops are handwritten headers in `src/ftt/include/ftt/arch/hexagon/`.

## Where the code is

Paths are relative to `src/flagmega/` unless they start with `examples/` or `tests/`.

| Path | Contents |
| --- | --- |
| `compiler/targets/hexagon/{target,machine,capability}.py` | Shared target base class, machine policies, and capability table |
| `compiler/targets/hexagon/v73/target.py`, `compiler/targets/hexagon/v81/target.py` | One target facade per chip generation (with `v73.toml`, `v81.toml`) |
| `compiler/core/passes/`, `compiler/ops/fused/` | IR/TIR operator fusion before bufferization and codegen (enforced by `arch/no-post-codegen-fusion`) |
| `compiler/core/codegen/cpp/build.py` | Compiler flags per architecture; links many programs into one library |
| `compiler/core/codegen/cpp/platforms/hexagon/chunks.py`, `chunk_projection.py`, `dispatch_source.py`, `launch.py` | Native chunked rdata layout table, chunk-lifetime projection, FastRPC dispatch source, and launch capabilities |
| `compiler/ops/<category>/codegen/cpp/templates/kernels/**/platforms/hexagon/` | Kernel templates |
| `src/ftt/include/ftt/arch/hexagon/` | HVX, HMX and DMA kernels |
| `compiler/models/ggml_decoder.py`, `compiler/models/qwen4/partition.py` | Model graphs |
| `compiler/core/importer/gguf_in_place.py` | Reads GGUF tensors without changing their bytes |
| `compiler/core/importer/numerics/dense_decode.py` | Numerical profiles `hexagon-decode`, `hexagon-prefill*` |
| `hosting/hexagon_provider.py`, `hosting/hexagon_build.py` | ggml-flagos manifests and shared multi-part model build orchestration |
| `runtime/hal/hexagon/common/{transport,windows}/` | Linux and Windows ARM64 FastRPC host/DSP transport sources and build scripts |
| `examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/*.json` | Model recipes for X2 Elite Extreme builds |
| `tests/integration/hexagon_oplib/` | v73 ggml `test-backend-ops` operator library harness |

## Add a chip

1. **Capability.** Add a `HexagonCapability` value to `compiler/targets/hexagon/capability.py`: the architecture name, the
   VTCM size and the operand formats of its matrix unit.
2. **Facade.** Copy `compiler/targets/hexagon/v81/target.py` (along with `v81/__init__.py` and `v81.toml`), change the names, and decorate the class with `@register_builtin_target` (auto-discovered by `compiler/targets/__init__.py`).
3. **Build defaults.** Add a row to `_HEXAGON_BUILD_DEFAULTS` in `compiler/core/codegen/cpp/build.py`:

    | Field | Meaning |
    | --- | --- |
    | `native_hmx` | Use the HMX instructions in this repository instead of Qualcomm's HexKL add-on |
    | `w8a8_hmx` | Enable the INT8 matrix projections |
    | `pool_parts` | HVX worker count |

4. **Kernels.** Guard code that needs the new instruction set with `__HEXAGON_ARCH__`. The headers must still compile
   for every registered architecture.
5. **Provider.** Accept the new target name in `ggml-flagos`
   (`ggml-flagos/providers/hexagon/core/flagos-hexagon.cpp`). It refuses names it does not know.
6. **Transport.** Build the FastRPC runner with the chip's `-mvNN` flag. Windows also requires a signed catalog.
7. **Tests.** Add the target to the parametrized cases in `src/flagmega/compiler/core/targets/tests/test_hexagon_target.py`,
   `src/flagmega/compiler/core/codegen/cpp/tests/test_hexagon_program_library.py` and `src/flagmega/hosting/tests/test_hexagon_build.py`.

Measure before choosing defaults. The fastest kernel on one generation can lose on another: v73 keeps its own prefill
attention (`attention_prefill_hmx_v73.h`) for that reason.

## Add a model

If an importer already covers the architecture, a model needs only a JSON recipe file (for example alongside its
example directory, such as `examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/models/`).

| Field | Meaning |
| --- | --- |
| `name`, `library` | Output names |
| `importer` | `ggml_decoder` (Qwen3, Qwen3.5, Qwen3.5-MoE, MiniCPM5-MoE) or `qwen4_exp` |
| `layers`, `parts` | Layer count, and the layer range of each part |
| `host_embedding`, `host_output` | Keep the token embedding, or the final norm and LM head, on the CPU |
| `cpu_tensors` | llama.cpp `-ot` patterns for the tensors those two fields leave on the CPU |
| `context` | KV capacity in tokens, a multiple of 256; llama.cpp must run with the same `-c` |
| `prefill_sizes` | Tokens per prefill program, largest first |
| `numerics` | Numerical profile for `decode` and for `prefill` |
| `max_chunk_mib` | Largest weight chunk |

Build it through the package CLI entry point:

```sh
flagmega artifact build-hexagon --model /path/to/NAME.json \
    --target hexagon-v81 --gguf MODEL.gguf --out OUT
```

The build needs `HEXAGON_SDK_ROOT` and `HEXAGON_TOOLS_ROOT` (the directory that holds `bin/hexagon-clang++`), and
llama.cpp's `gguf-py` on `PYTHONPATH`. It writes the library, one manifest per part, and `OUT/parts.txt`, which
`FLAGOS_HEXAGON_PARTS=@OUT/parts.txt` passes to the provider.

How to choose the split:

- A part is mapped and called as a unit. Larger parts mean fewer calls per token; smaller parts fit tighter mapping
  limits.
- The decode programs of a chained call share a sliding window of weight mappings (`ftt/arch/hexagon/map_window.h`): a
  helper thread unmaps a chunk behind its last reader and maps the next part's chunks meanwhile. A host library must
  send a chain of no segments before it unmaps a buffer, as `unmap_buffer` in the X2 Elite Extreme example does.
- Every prefill size adds one program per part, which costs build time and library size. A prompt remainder that
  matches no size is padded into a chunk or run token by token.

A **new architecture** needs an importer class. `compiler/models/ggml_decoder.py` is the place for a model that differs in
configuration only. Copy the structure of `compiler/models/qwen4/partition.py` for one with its own layer types. Then:

1. Map GGUF tensor names and metadata in `compiler/core/importer/gguf_in_place.py`.
2. Build the graph from existing operations. A new operation needs an IR definition and a kernel template for the
   generic platform before it gets a Hexagon one.
3. Add a small synthetic GGUF to the tests and compile it for every Hexagon target, as
   `src/flagmega/hosting/tests/test_hexagon_build.py` does.

## Kernel rules

Break one of these and the kernel still compiles, and often still looks right on most tokens.

- **Keep qfloat values inside qfloat arithmetic.** From v79, an HVX register that holds a `qf32` or `qf16` result has
  extra bits. Storing it, copying it, or passing it through `vror`, `valign`, `vshuff`, `vdeal` or `vmux` drops them.
  After a cancellation the value can then be wrong by orders of magnitude. Convert to IEEE first
  (`Q6_Vsf_equals_Vqf32`, `Q6_Vhf_equals_Vqf16`, or the `hvx_pack_*` helpers in `math_hvx.h`). This includes
  accumulators in an array indexed by a loop variable, because the compiler keeps those in memory. v73 has no extra
  bits, so a kernel that is correct there can fail on v81.
- **One deep HMX product takes at most 32 tile pairs** (`hmx_deep_tiles`). Split longer ones.
- **Choose the kernel before codegen.** Target catalogs and lowering select every call's kernel family, variant, and
  compile-time layout parameters before C++ rendering, and `compiler/core/codegen/cpp/platforms/hexagon/launch.py` derives the
  program's verified launch capabilities. A template never branches on layout at run time.
- **Fuse in IR/TIR passes before codegen.** All operator fusion happens in `compiler/core/passes/` and `compiler/ops/fused/` before bufferization and C++
  emission, enforced by `arch/no-post-codegen-fusion`. Never reorder or fuse kernel calls in generated C++ after buffer
  liveness has been planned.

## Build settings

The target chooses the defaults. These variables override them for experiments:

| Variable | Effect |
| --- | --- |
| `FLAGMEGA_HEXAGON_NATIVE_HMX`, `FLAGMEGA_HEXAGON_W8A8_HMX` | `1` or `0`: the fields of the same name above. v81 refuses `FLAGMEGA_HEXAGON_W8A8_HMX=0`: those prefill kernels return NaN |
| `FLAGMEGA_HEXAGON_POOL_PARTS` | HVX worker count |
| `FLAGMEGA_HEXAGON_BUILD_JOBS` | Parallel compiler processes |
| `FLAGMEGA_HEXAGON_LONG_CALLS` | `1` forces long calls; they are automatic from 20 programs |
| `FLAGMEGA_HEXAGON_REQUIRE_KERNELS` | `1` stops the build when a call has no vector kernel and would run scalar loops; `flagmega artifact build-hexagon` sets it, `0` accepts them |
| `FLAGMEGA_HEXAGON_KERNEL_PROFILE` | `1` adds per-kernel cycle counters |
| `HEXKL_ROOT` | Use the HexKL add-on at this path for HMX |
| `FLAGMEGA_HEXAGON_Q4K_VRMPY` | `1` enables a faster Q4_K path that changes results; off by default |

## Test a change

```sh
python -m pytest src/flagmega/compiler/core/targets/tests/test_hexagon_target.py src/flagmega/compiler/core/codegen/cpp/tests/test_hexagon_program_library.py \
    src/flagmega/hosting/tests src/flagmega/compiler/core/importer/tests/test_gguf_in_place.py src/flagmega/compiler/core/importer/tests/test_qwen4_partition.py \
    src/flagmega/runtime/hal/hexagon/tests/test_hexagon_runtime.py src/flagmega/runtime/core/tests/test_native_rt.py
```

These need no NPU and no Hexagon SDK. They do not prove that a kernel is correct on the chip, so a kernel change also
needs a run on the device:

1. Tune one operator in isolation first. A model build takes about an hour; an operator build takes seconds.
2. Compare the operator's output bytes with the previous version before comparing speed.
3. Compare with a reference as well, such as llama.cpp on the CPU, per token and with real text. Identical bytes do not
   show an error that both versions share, and an average over tokens hides a few wrong ones. The Qwen4-35B example
   does this per subpart with
   [`check/`](https://github.com/flagos-ai/FlagMega/tree/main/examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/check)
   (its README, "Check the NPU against the CPU").
4. Rebuild the model with `--force`, then compare greedy output and `llama-bench` with the previous build.
5. Run one NPU process at a time, and leave the CPU idle during a benchmark.

To exercise individual Hexagon v73 ggml operators against `llama.cpp`'s `test-backend-ops`, build the hardware
operator test library under `tests/integration/hexagon_oplib/` (see
[`tests/integration/hexagon_oplib/README.md`](https://github.com/flagos-ai/FlagMega/blob/main/tests/integration/hexagon_oplib/README.md)):

```sh
python tests/integration/hexagon_oplib/build_oplib.py /tmp/hexagon-oplib --jobs 8
```

## Limits

- One sequence at a time, text only.
- A library fits one GGUF file's tensor types, one context size and one set of prefill sizes.
- The Hexagon targets use the C++ backend only.

## Next

- [Targets](../design/03-targets-and-codegen.md): what a target decides.
- [Compiler contracts](../design/05-numerics-and-gates.md): the rules a new operation or kernel must keep.
- [Benchmarking](benchmarking.md): how to report a speed.
