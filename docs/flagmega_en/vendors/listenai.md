# ListenAI Nebula

FlagMega's `listenai-nebula` target integrates the ListenAI backend supplied by the FlagTree
Nebula repository. The adapter keeps vendor code in the FlagMega ListenAI directories and
consumes FlagTree's Triton compiler and runtime interfaces.

## Source locations

| Concern | FlagMega path |
| --- | --- |
| Target, capability, and machine policy | `src/flagmega/compiler/targets/listenai/nebula/` |
| Declarative hardware profile & TIR catalog | `src/flagmega/compiler/targets/listenai/nebula.toml`, `src/flagmega/compiler/ops/sampling/codegen/platforms/listenai/nebula.toml` |
| Runtime device contract | `src/flagmega/runtime/hal/listenai/` |
| Typed source-root adapter and pool views | `src/flagmega/abi/platforms/listenai/` |
| ListenAI Triton templates | `src/flagmega/compiler/ops/{attention,embedding,matmul,sampling}/codegen/triton/templates/*/platforms/listenai/nebula/` |
| Target tests | `src/flagmega/compiler/core/targets/tests/test_listenai_target.py` |
| Runtime tests | `src/flagmega/runtime/hal/listenai/tests/test_listenai_hal.py` |
| Operator smoke harness and its vendor checks | `tests/integration/listenai/simulator_smoke.py`, `tests/integration/listenai/test_simulator_smoke.py` |

FlagTree sources remain in the FlagTree checkout. The FlagMega target uses the `listenai`
Triton platform and the `listenai-nebula` target identity. The current catalog starts from
FlagMega's portable Triton implementations and removes entries whose declared hardware
requirements are not present in the ListenAI capability profile.

## Revisions and build used for this integration

The existing Qwen artifact record identifies FlagMega base commit
`84cd47fd16a9b017019a0d3189815001d587c50c`. It predates the PR integration commit
`3373568334f272bb15230bdf5a0c69982ba86999`, so the exact ListenAI working-tree source used
to produce that artifact has no immutable FlagMega revision. The artifact has not been
regenerated from the PR integration or the source-root refactor described here. The FlagTree
environment checkout used for the run is pinned to
`4887d791d9ac00176f9b035ae58c713ae9539814`.
Its nested `third_party/flagtree` and `third_party/nebula_llvm` repositories are at
`ff968be2554bd48f6de18011fd4d7fd53b2e0338` and
`4a483f74dbc92d7e1da889935d9779f6dbd5d242` respectively. The staged FlagTree Python package
and simulator runtime came from that checkout's ListenAI build.

Set up a compatible FlagTree checkout and expose its runtime through the documented variable.

```sh
export FLAGOS_ROOT=/path/to/flagos_nebula
source "$FLAGOS_ROOT/tools/flagos_env.sh"
export LISTENAI_RUNTIME_LIBRARY="$FLAGOS_ROOT/release/listenai_runtime/out/nebula/x86/liblistenai_runtime.so"
export PYTHONPATH="$PWD/src${PYTHONPATH:+:$PYTHONPATH}"
export LISTENAI_USE_FLIR=0
export LISTENAI_FRONTEND_MODE=dsa
```

The target is intentionally conservative while the backend is being brought up. It models
one core, one owner, warp size one, and a 2 MiB SRAM budget. Tensors are staged through the
CPU runtime path. There is no performance claim for this configuration.

## Runtime boundary

The ListenAI FlagTree driver stages PyTorch tensors through host memory for its simulator.
Use `--device cpu` with `LISTENAI_RUNTIME_LIBRARY` and `NPU_SIMULATOR` configured. The
runtime contract rejects
CUDA graph capture and cooperative-grid launches. The NPU compiler owns native SRAM planning
and target lowering.

## Reproducible simulator smoke tests

Two FP32 workloads exercise the simulator. Both compile an editable IR checkpoint, verify the
emitted artifact, run it through the simulator, and compare the output with a PyTorch reference.

The fixed test harness is `tests/integration/listenai/simulator_smoke.py`.
`tests/integration/listenai/test_simulator_smoke.py` covers its reference generation and comparison so the
harness itself is exercised without a simulator.
The comparison checks the output shape before the values, so a transposed or otherwise
reshaped output fails instead of passing through a reshape.

| Workload | Shape | What it exercises |
| --- | --- | --- |
| `add` | two `[16]` vectors | Compile, artifact verification, simulator run, output transfer; the artifact has an empty pool list. |
| `layer_norm` | `[2, 16]`, `use_mean=True` | Everything above plus a typed workspace pool: the artifact carries a non-empty `source_root_views` table, so the run exercises typed source-root materialization. |

### Setting up from a clean checkout

The simulator needs a pinned FlagTree build, its runtime shared library, and the RISC-V
toolchain. Every path below comes from the FlagTree/FlagOS environment; nothing points into a
specific working copy of the FlagMega tree.

```sh
# 1. Pinned FlagTree checkout (see the revision table above for the integration revision).
git clone https://github.com/flagos-ai/FlagTree.git "$FLAGTREE_SRC"
git -C "$FLAGTREE_SRC" checkout 4887d791d9ac00176f9b035ae58c713ae9539814
git -C "$FLAGTREE_SRC" submodule update --init --recursive

# 2. Build the ListenAI backend. This produces the staged Python package and libtriton.so.
cmake -S "$FLAGTREE_SRC" -B "$FLAGTREE_BUILD" -DLISTENAI_USE_FLIR=OFF
cmake --build "$FLAGTREE_BUILD" --target triton -j16

# 3. Point FlagMega at that build and at the simulator assets.
export PYTHONPATH="$PWD/src:$FLAGTREE_BUILD/staged-python:$FLAGTREE_SRC:${PYTHONPATH:-}"
export FLAGTREE_BACKEND=listenai
export TRITON_BACKENDS_IN_TREE=1
```

Three further variables select the runtime, not a checkout path:

- `LISTENAI_RUNTIME_LIBRARY` — the simulator's `liblistenai_runtime.so`. It is supplied by the
  FlagOS release tree (`release/listenai_runtime/out/nebula/x86/`), not by FlagMega.
- `NPU_SIMULATOR` — the SystemC core model binary (`release/nebula_simulators/<date>/npu_core_sim`).
- `NPU_TOOLCHAIN` — the RISC-V/AIFF assembler toolchain (`release/nebula_tools/riscv64-unknown-elf-toolsuite-*/`).

All three are normally exported by the FlagOS environment script
(`tools/flagos_env.sh` in the FlagOS/Nebula tree); set them by hand only when sourcing that
script is not an option. `flagmega artifact run` reports which variable is missing if one is
unset.

### The add workload

```sh
WORK_DIR=$(mktemp -d)
python tests/integration/listenai/simulator_smoke.py prepare "$WORK_DIR" --workload add
flagmega verify "$WORK_DIR/smoke.py" --expect-stage imported --expect-dialect high_level
flagmega compile --input "$WORK_DIR/smoke.py" --target listenai-nebula \
  --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"
flagmega artifact run "$WORK_DIR/artifact" \
  --input "$WORK_DIR/lhs.pt" --input "$WORK_DIR/rhs.pt" \
  --device cpu --output "$WORK_DIR/output.pt"
python tests/integration/listenai/simulator_smoke.py check "$WORK_DIR" --workload add
```

The final command prints `ListenAI simulator FP32 add matches the reference exactly` on
success. This comparison is bit-exact (`rtol=0`, `atol=0`).

### The typed-pool LayerNorm workload

```sh
WORK_DIR=$(mktemp -d)
python tests/integration/listenai/simulator_smoke.py prepare "$WORK_DIR" --workload layer_norm
flagmega verify "$WORK_DIR/smoke.py" --expect-stage imported --expect-dialect nn
flagmega compile --input "$WORK_DIR/smoke.py" --target listenai-nebula \
  --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"
flagmega artifact run "$WORK_DIR/artifact" \
  --input "$WORK_DIR/value.pt" --input "$WORK_DIR/scale.pt" --input "$WORK_DIR/bias.pt" \
  --device cpu --output "$WORK_DIR/output.pt"
python tests/integration/listenai/simulator_smoke.py check "$WORK_DIR" --workload layer_norm --tolerance 1e-5
```

The compiled artifact's `codegen.source_root_views` is non-empty:

```json
[{"name": "_flagmega_listenai_workspace_float32", "storage": "workspace",
  "pool_name": "workspace", "dtype": "float32", "itemsize": 4, "nbytes": 16}]
```

so a successful run exercises the typed workspace root on the simulator. Unlike the add
workload this comparison is not bit-exact: the kernel and the PyTorch reference differ in
reduction order, and the observed maximum absolute difference is 4.8e-7. The documented
tolerance is `1e-5`; a bit-exact comparison would report spurious failures.

Both smoke tests check simulator execution and output transfer. Neither is a Qwen model
numerical gate.

## Current validation scope

The current Qwen3-0.6B experiment artifact is
`build/listenai/qwen3-0.6b/artifact-fp32-t1-argmaxscalar`. Its compile and artifact verification
passed for target `listenai-nebula`, stage `bufferized_tir`, with executable status. ListenAI
programs 0 through 16 passed the individual NPU lowering gate. The scalar argmax program 16
generated 774 assembly lines in 3.24 seconds with a measured peak RSS of 306,192 KB. This is
kernel lowering evidence and does not establish full-model execution.

The full artifact run did not reach simulator execution. It returned
`[Errno 12] lsrt_malloc: Cannot allocate memory` after 285.24 seconds with a measured peak RSS
of 5,190,304 KB. The artifact's packed `rdata` image is 2,384,204,288 bytes. The runtime selected
through `LISTENAI_RUNTIME_LIBRARY` is the x86 `liblistenai_runtime.so` under the FlagOS release
tree. Its
simulator driver defines `SIM_DATA_BASE` as `0x1200100000` and `SIM_MO_BASE` as `0x1200400000`,
leaving a 3,145,728-byte allocation window. `simulator_malloc` returns `-ENOMEM` when an
allocation exceeds the remaining range. The rdata image is about 758 times larger than this
window.

The FlagTree runtime API inspected at the pinned checkout exposes `malloc`, host-to-device copy,
and `from_torch`. `from_torch` allocates the complete contiguous tensor and then copies it. The
driver's generated simulator configuration uses `load_ddr_bins` for the parameter image, kernel
image, and runtime-allocated blocks. The pinned host runtime does not expose a method for mapping
an external artifact weight file into the simulator DDR address space or paging model weights by
layer. Although the simulator configuration format supports DDR preload files, the current
FlagTree host driver only emits entries for its allocated blocks. Resolving this requires a
supported external-DDR backing or weight-paging interface in the runtime path. No FlagTree code
was changed. Full Qwen runtime execution and model-level logits comparison remain unverified.

The original BF16 checkpoint path previously failed in FlagTree BF16 lowering. The current
experiment converts all 311 checkpoint tensors to FP32 and retains FP16 KV cache storage. A BF16
round-trip check of converted weights found zero differing elements, but FP32 intermediate
arithmetic and FP16 cache storage change the model execution path. The primitive `rsqrt`
comparison and kernel fixtures do not replace a model-level reference comparison. Standard BF16
Qwen3-0.6B support is not established.

The original ListenAI selection recorded 42 targeted tests. Current review-fix tests and
repository gates are run against the PR worktree and should be read from the corresponding
validation report. This existing Qwen artifact predates the current source-root refactor.

The typed pool ABI and implementation details are recorded in
[the typed-pool design](listenai-typed-pool-design.md). A production FP32 profile would still
need a supported simulator weight-backing path and end-to-end logit comparison against an
explicit reference model.

## Shared diff review

The source-root integration uses a shared, vendor-neutral descriptor contract. Shared package,
ABI, program-projection, and runtime paths consume one `source_root_views` descriptor. ListenAI
keeps dtype mapping, root collection, SRAM admission, and zero-copy materialization under its ABI
and HAL directories. This is the minimal shared seam needed to make the emitted source ABI and
its consumers agree.

The PR establishes target integration, code generation, and a small simulator smoke test. It
does not establish full Qwen model execution because the simulator cannot stage the artifact's
2.38 GB rdata image.
