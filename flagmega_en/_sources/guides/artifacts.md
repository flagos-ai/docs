# Artifacts

An artifact is a directory that contains everything needed to load and run the compiled model:
the final IR, generated source, a manifest of hashed sections, and the packed read-only
weights. It is the hand-off point between compile and run.

## Layout

```text
artifact/
├── artifact.json            # manifest: schema, target, stage, sections, hashes
├── ir/
│   ├── final.py             # executable Python IR checkpoint
│   └── final.script         # readable text IR companion
├── program_sources/         # independent Triton program files (default backend)
├── assets/
│   ├── rdata.bin            # packed read-only weights
│   └── rdata.index.json     # image layout and digests
└── ...                      # program sources, C++ library, expert-bank files
```

The exact section set depends on the codegen backend and the model. The manifest is the
authority; do not assume a file exists because another artifact had it.

| Status | Meaning |
| --- | --- |
| `compiler_ir` | A stopped or non-executable compile. Contains IR and manifest, no kernels, no packed weights. |
| `executable` | Full compile. Contains generated source and, when the model has read-only weights, the packed image. |

`artifact.json` records `target`, `entry`, `dialect`, `stage`, `semantic_hash`, `abi`,
`selections`, `metadata`, `codegen_backend`, and every section with its kind, size, and
SHA-256. A **section** is any file the runtime may read; verification covers all of them.

## Verify before you run

```sh
flagmega artifact verify "$ARTIFACT"
```

Verification loads the manifest and final IR, checks the artifact version and schema, and
confirms that each recorded section exists and matches its digest. It does not re-run
codegen. Do this:

- after a compile, before the first run;
- after copying an artifact to another machine;
- in CI, as a gate before a benchmark;
- after any toolchain change that should have produced a new artifact.

`--json` gives the machine form:

```sh
flagmega artifact verify "$ARTIFACT" --json
```

A failed verification is a hard stop. Do not "fix" it by editing the manifest; regenerate the
artifact.

## Run

```sh
flagmega artifact run "$ARTIFACT" --input input.pt --device cuda:0 --output output.pt
```

| Flag | Meaning |
| --- | --- |
| `--input PATH` | A `torch.save` tensor file. Repeat for multiple steps. |
| `--device` | `cuda:0` (default) or another device the backend accepts. |
| `--steps N` | Number of decode steps for a stateful artifact. Must be positive. |
| `--output PATH` | Where the output dictionary is saved. |

For a stateful artifact:

- one input with `--steps N` reuses the same tensor for every step;
- N inputs with `--steps N` uses one tensor per step;
- any other count is rejected.

The saved output contains `logits`, `next_token`, and the KV/state tensors for the step
contract the artifact declares. The CLI synchronizes the device before serializing.

## What the runtime checks

The runtime does not trust the directory. On load it:

- checks the artifact and schema versions;
- reconstructs the entry binding from the manifest and the IR;
- verifies the sections it maps;
- rejects a stale or hand-edited generated source or C++ library (both are hashed sections);
- dispatches on the recorded codegen backend, not on the calling process.

Read-only data has its own integrity layers. The image index records digests over bounded
chunks as they are written, including alignment gaps and owner padding; audits verify all
chunks, while runtime mapping verifies the segment it reads. Directory checkpoints can use a
source-layout index that stores byte-address maps plus source snapshots; the artifact keeps
working after the original checkpoint is removed.

## Provenance

The artifact is a chain, not a snapshot:

- `semantic_hash` identifies the final module.
- `PARENT_SEMANTIC_HASH` in the IR points at the previous checkpoint.
- `provenance` records each stage's output state and producer.
- `selections` records chosen candidates and rationales.
- `metadata` records the import mode, token extent, and numerical contract.

This is why an edited artifact is auditable: the change is visible in the IR, the hash chain,
and the selection records. It is also why you should regenerate rather than patch: a patched
file breaks the chain and the section digests.

## Adapter-free builds

```sh
flagmega compile ... --require-adapter-free
```

This checks that packing and distribution leave no runtime representation adapters. If a
model needs an adapter, the compile fails at the adapter checkpoint instead of silently
shipping one. Use it when the artifact must be free of runtime layout conversion.

## Moving and caching

- **Moving:** artifacts contain their own source snapshots and packed weights. Moving the
  directory is enough; the original checkpoint is not required at run time.
- **Caching:** `--rdata-cache-dir` reuses a packed image across builds. The cache key covers
  source identity, distribution, layout, strides, and the materialization ABI; equal-sized
  but differently shaped shards do not share an entry.
- **Rebuilding:** change codegen and regenerate. `refresh_artifact_codegen` exists for
  re-rendering kernels while retaining a closed readonly snapshot, but it is an advanced
  entry point with its own contract; the normal path is a fresh compile.

## Next

- [Artifact format reference](../reference/artifact-format.md) — manifest fields and section kinds.
- [Serving](serving.md) — run the artifact as a chat session.
- [Benchmarking](benchmarking.md) — measure it without contaminating the result.
