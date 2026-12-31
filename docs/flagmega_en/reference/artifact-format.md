# Artifact format

An artifact is a directory with a manifest (`artifact.json`), the final IR, generated source,
and packed read-only data. Single-package artifacts use `flagmega.artifact/v2`.
See [multi-bucket executables](#multi-bucket-executables) for `flagmega.artifact/v3`.
The manifest records the files required by the backend and model.

## Directory

```text
artifact/
├── artifact.json
├── package_abi.json              # executable package ABI
├── program_abi.json              # executable launch ABI
├── ir/
│   ├── final.py
│   └── final.script
├── assets/
│   ├── rdata.bin
│   ├── rdata.index.json
│   ├── host_tables/              # optional host lookup snapshots
│   └── <source snapshots>
├── program_sources/              # independent Triton program sources (default backend)
└── ...                           # C++ source + library (cpp backend)
```

A `compiler_ir` artifact may contain only `artifact.json` and `ir/`. An executable C++
artifact contains the C++ source and a compiled shared library, both recorded as sections.

## Manifest fields

| Field | Meaning |
| --- | --- |
| `flagmega_artifact_version` | `2`. Checked on load. |
| `schema` | `flagmega.artifact/v2`. Checked on load. |
| `status` | `executable` or `compiler_ir`. |
| `target` | The target name used for the compile. |
| `entry` | The entry function name. |
| `dialect` | Final IR dialect (normally `bufferized_tir`). |
| `stage` | Final IR stage. |
| `semantic_hash` | Hash of the final module. |
| `abi` | The module's ABI descriptor. |
| `package_abi` | Required `abi.package` section reference for built-in Triton and C++ executables. |
| `sections` | Every runtime-readable file with name, kind, size, and digest. |
| `final_ir` | Relative path to the Python checkpoint. |
| `final_text` | Relative path to the text companion. |
| `selections` | Chosen candidates and rationales. |
| `metadata` | Shape-bucket binding, numerical contract, and stage metadata. |
| `rdata` | Packed image descriptor: index, image, size, digest kind. |
| `host_staging` | `flagmega.host-staging/v1` descriptor required for host-staged decode. |
| `codegen` | Backend descriptor: source, program sources, library, optional trace. |
| `codegen_backend` | `triton` or `cpp`, stated even for `compiler_ir`. |
| `expert_bank` | Optional SM120 expert-bank descriptor. |

## Section kinds

| Kind | Contents |
| --- | --- |
| `ir.python/v1` | `ir/final.py`, the executable checkpoint. |
| `ir.text/v1` | `ir/final.script`, the readable companion. |
| `abi.package/v1` | `package_abi.json`, the shared execution package descriptor. |
| `abi.programs/v1` | `program_abi.json`, the backend launch facts and final IR semantic hash. |
| `codegen.triton-program/v1` | Independent split Triton program source (`program_sources/<symbol>.py` or content-addressed `programs/<sha256>.py`). |
| `codegen.cpp-source/v1` | C++ source. |
| `codegen.cpp-library/v1` | The compiled shared library. |
| `rdata.index/v1` | `assets/rdata.index.json`. |
| `rdata.image/v1` … `v3` | `assets/rdata.bin`, depending on the index/digest scheme. |
| `rdata.source/v1` | Source snapshots used by a byte-address layout. |
| `host_staging.source/v1` | Source snapshots read by host-staged decode. |
| program-source kinds | Embedded kernel/program sources. |
| `flagmega.triton-readonly-layout/v1` | Optional readonly layout descriptor. |
| `diagnostic.trace-*` | Optional trace config/dictionary. |

A section is anything the runtime may read, so verification covers all of them. A stale or
hand-edited generated source, library, or data image is rejected rather than used.

Every v2 artifact declares a nonempty `codegen_backend`. Built-in Triton and C++
executables require `package_abi: "abi.package"`, an `abi.package/v1` section, an
`abi.programs/v1` section, and `codegen.launch_contract_sha256`. External backends
declare their own required sections.

The reader derives the execution package descriptor from `ir/final.py` and
checks it against the persisted copy. The launch digest identifies the canonical
backend launch facts together with the final IR semantic hash. The reader checks
launch geometry, runtime bindings, and program scheduling against the final IR.
Triton also verifies the launch declarations in the generated source. Split
Triton sources use `flagmega.triton-program-sources/v2`.

## Bounded dynamic shapes

An executable with free dimensions records ordered `runtime_dim_symbols`, their
`dim_bounds`, and `external_dim_bindings` in the function runtime ABI. The
external bindings describe the logical axes, capacity, and physical strides.
The runtime obtains symbols from external tensor shapes and checks derived axes
using the same values. A compact tensor with a dynamic leading axis binds
directly when its strides match the compiled layout. The runtime sizes allocated
outputs from the resolved logical shape. Workspace offsets and capacities come
from the compiled buffer plan.

Independent programs with symbolic task counts store `dynamic_grid_expressions`
in the launch ABI. Their host launchers evaluate the grid for each invocation
and pass runtime integer dimensions to the kernel. Triton disables argument
specialization for those dimensions. CUDA Graph capture for runtime steps
requires a fixed-shape entry.

### Ragged state bindings

Ragged references have fixed cache or recurrent state pools and compact scheduler
tensors for the current batch. Allocate a pool once with the state factory, then
call `bind_batch` with the scheduler tensors for each step. The bound state
shares the original pool. For a dynamic call-graph entry, pass named model inputs
and bound state objects to `runtime.bind_inputs(inputs)`, then pass the returned
tuple to `runtime.run(*args)`. The scheduler supplies post-update `seq_lens`
and per-token `slot_mapping` for paged states, and unique `state_slots` for
recurrent states. Each state uses `query_start_loc` to delimit the active token
rows for every sequence.

## Multi-bucket executables

`flagmega compile --emit-executable` emits v3 when the imported declaration has multiple
enabled buckets and the compile selects the full declaration. `--bucket decode` emits the
single-token package. `--no-shape-bucket` emits one bounded dynamic package.

`Compiler.compile_buckets` compiles the intervals declared by `flagmega.shape-bucket/v2`.
Select a subset by bucket ID or index. The compiler refines the original symbolic checkpoint
at the shape-binding boundary, before singleton-specific rewrites. It compiles an anchor
bucket first and uses its chip-level constant sharding and readonly offsets for the other
buckets. Block-level sharded views can vary by bucket. Each interval retains its free
runtime dimensions and plans scratch for its own upper bounds.

`write_multi_bucket_artifact` emits a `flagmega.artifact/v3` executable. Its manifest records
the ordered buckets, the anchor, and the memory envelope. `assets/rdata.bin` and
`assets/rdata.index.json` describe the single readonly image. Each `buckets/<id>/` directory
holds that bucket's final IR and ABI files. Generated source is content-addressed under
`programs/`. `multi_bucket_abi.json` records the shared external shapes.
`flagmega artifact verify` checks every bucket's sections, source and launch ABI, then checks
readonly layouts, offsets, and constant recipe fingerprints against the anchor.

`flagmega.runtime.load` returns a `MultiBucketCallGraphRuntime` for v3. Pass tensors in
entry parameter order to `run(*inputs)`, which returns a tuple of outputs. Use
`run_into(*inputs, *outputs)` to supply output buffers. Shapes select the matching bucket
and set its runtime dimensions. CUDA Graph mode supports static buckets and bounded
dynamic buckets with a single `tokens` dimension whose upper bound is at most 64.
Replay uses the same token count and argument addresses as capture. The children
share one device readonly image and one scratch allocation sized to the largest bucket's
combined workspace pools.

The SM120 DFlash2 profile uses the transactional `small_t` bucket for 1–16 tokens and
eager `prefill` for 17–2048 tokens. A legacy eight-token verification point covered by
another bucket remains available for explicit verification.

## Read-only data

The packed image is described by an index. The index carries the physical layout and digests;
the runtime maps the segment it reads. Over time the format gained stricter coverage:

| Index / digest | Coverage |
| --- | --- |
| v1/v2 | Whole-image and per-entry digests. |
| v3 | Segment digests. |
| v4 (`sha256-chunks/v1`) | Bounded chunks hashed as written, including alignment gaps and owner padding; every table must cover its complete chip segment without gaps or overlap. |
| v5 (`sha256-source-layout/v1`) | Byte-address maps plus independent source snapshots for byte-preserving views/concat/Pack/Permute; numeric operations still materialize. |

Older formats remain readable. New writes choose the strongest applicable form. A single-chip
image keeps v3; multi-chip images use the chunked form; directory checkpoints that can be
expressed as byte-address maps use v5.

### Source snapshots, digest coverage, and caching

The v4 image SHA-256 identifies a domain-separated ordered chunk table and its geometry.
Hashing includes gaps and padding as bytes are written. Artifact audits check all chunks,
while runtime mapping checks the selected chip segment. v5 audits validate source SHA-256,
materialized chunks, byte-address maps, and complete destination coverage against the
constant recipe and buffer plan. CUDA loading gathers from registered read-only host
pages into the device pool. CPU reference loading applies the same verified mapping.

Snapshotting uses reflinks where available and bounded copies otherwise. Linux filesystem
aliases require inode identity before remapping. A trusted `--checkpoint-integrity-report`
must cover the same checkpoint with successful SHA-256 records. Digest reuse checks
device, inode, size, mtime, and ctime. Without a report, each source is hashed once during
its first snapshot. Independent closed recipes can pack concurrently within a bound on
live bytes. Publish the manifest only when emission and packing succeed.

Pack-cache v2 keys include source identity, recipe fingerprints, the materialization
ABI, distribution, backing layout, strides, and owner stride. Immutable cache hits
clone reusable payloads without rereading the model weights. Equal-sized contiguous
and cyclic layouts have distinct cache entries. Each recipe uses its own node/type
namespace.

### Triton program sources

Each independent program has a hashed source section alongside the complete inspection
source. Programs sharing an entry resolve to the same JIT object. Refreshing codegen
keeps the verified read-only data and gives changed program sources new content identities.
A change to one program leaves unrelated source locations and cache keys stable.
Shared helper dependencies still invalidate dependent programs. A namespace is prepared
once, then reused for its standalone source and the full inspection source. When replacing
the descriptor callback, retain the registered preparer and renderer behavior.

## Host-staged decode

The `host_staging` descriptor records the token hashing parameters, row storage types,
table shard byte ranges, and entry ABI positions for lookup rows and history. Source paths
are relative to the artifact and must agree with the source sections in the manifest.
Artifact verification and runtime loading check the source digests. The artifact
contains the source snapshots needed at runtime.

## Verification behavior

`flagmega artifact verify PATH`:

1. Reads and schema-checks `artifact.json`.
2. Loads `final_ir` and verifies the module at its stage/dialect.
3. Checks every section's existence, size, and digest.
4. Cross-checks the executable ABI and runs the registered backend's verification hooks.
5. Reports the manifest and module summary.

The Triton hook re-renders the Q8_0 program sources in memory when a Q8_0 schedule is
present. Verification reads the artifact in place.

## What is not in the manifest

- New executable artifacts bundle the snapshots and packed data required at runtime.
- Compiler decisions that were not selected are not stored. The proposal is gone; the choice
  and its rationale remain.
- Generated source is a section, not an editable source of truth. Edit the IR and regenerate.

## Compatibility

`ARTIFACT_VERSION` and `ARTIFACT_SCHEMA` are checked exactly. A runtime from a different
FlagMega revision may refuse an artifact rather than misread it. When upgrading:

1. Reinstall FlagTree and FlagMega at the pinned revisions.
2. Regenerate artifacts; do not reuse a directory across incompatible versions.
3. Re-run `artifact verify` and the numerical gate.

## Next

- [Artifacts guide](../guides/artifacts.md) — how to use the directory.
- [CLI reference](cli.md) — `artifact verify` and `artifact run`.
- [ABI and runtime design](../design/04-abi-artifacts-and-runtime.md) — storage and execution contracts.
