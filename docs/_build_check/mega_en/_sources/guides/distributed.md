# Distributed execution

Distribution in FlagMega is a **compiler decision**, not just a runtime wrapper. The pipeline
proposes a distribution (SBP + placement), commits it, and lowers the result to a per-chip
buffer plan. The artifact records the distribution; the runtime executes it.

This page covers the NVIDIA path, which is the validated distributed path.

## Prerequisites

- FlagTree built with **FlagCX**, which requires the NCCL SDK. See the
  [FlagTree setup instructions](https://github.com/flagos-ai/FlagTree/tree/ab48b423cc60668e0e8559645947f22a3781be43#readme)
  for backend build requirements.
- PyTorch on every rank.
- A target that supports the placement you request.

A FlagTree build without FlagCX can still compile a single-chip artifact; it cannot execute a
multi-chip one. The failure is explicit, not a silent fallback.

## What the compiler does

| Stage | Action |
| --- | --- |
| `propose-distribution` | Proposes SBP and placement candidates; each candidate has an identity. |
| `auto-distributed` | Commits the selected candidate (or the default). |
| `propagate-*` boundary stages | Propagates layout and function-boundary contracts after distribution. |
| `plan-function-memory` / `bufferize` | Plans per-chip buffers and offsets. |
| `materialize-execution-functions` / `plan-memory-synchronization` | Materializes execution functions and synchronization. |
| `lower-transfer-pipeline-regions` | Lowers transfer pipelines; the module becomes `bufferized_tir`. |

The rdata image is multi-chip aware: index v4 hashes bounded chunks, identifies the
domain-separated ordered chunk tables and their geometry, and requires every table to cover
its complete chip segment without gaps or overlap. Audits verify all chunks; runtime mapping
verifies the segment it reads.

## Explicit placement

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm90 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

Placement is applied before distribution proposal and participates in candidate identities.
The target must implement `with_placement`, or the compiler rejects the flag. Placement is a
physical contract; it is not a hint for the launcher.

If you do not pass `--placement`, the target's distribution policy proposes placements and
the selected candidate is recorded in the artifact.

## Distributed decisions are reviewable

```sh
flagmega compile ... --stop-after propose-distribution --output "$WORK_DIR/candidates"
flagmega candidates "$WORK_DIR/candidates/ir/final.py"
```

A distribution candidate carries its SBP, placement, and cost identity. Use `select` +
`stage --decisions` to choose one, or edit the candidate attributes and resume. The
[selection workflow](edit-and-resume.md) is the same as for single-chip.

## Tests

The distributed surface is covered by markers rather than assumed:

| Marker | Meaning |
| --- | --- |
| `multi_gpu` | Requires execution across multiple physical GPUs. |
| `gpu_exclusive` | Requires a GPU without another active CUDA context. |
| `requires_flagcx` | Requires a FlagTree build with FlagCX. |
| `gpu` | Needs a physical GPU. |

Run multi-GPU tests serially per GPU set, and do not share a GPU between a `gpu_exclusive`
test and another job:

```sh
python -m pytest -m 'multi_gpu' -q
python -m pytest -m 'requires_flagcx' -q
```

The default CI job runs the CPU suite on a hosted runner and the AMD GPU suite on a
self-hosted runner. A distributed change needs a run on a FlagCX-capable machine; a CPU-only
pass is not evidence for the distributed path.

## What is not claimed

- No universal multi-chip speedup is claimed. The artifact records the distribution; the
  performance result belongs to a measured configuration.
- Cross-chip device rendezvous requires cooperative grid residency and explicit completion
  contracts; a local kernel retirement does not prove another chip finished reading reusable
  storage.
- Peer-access programs require distinct synchronization channels; the initial version rejects
  unordered device rendezvous rather than guessing.

Read [program partitions and completion](../design/04-abi-artifacts-and-runtime.md#program-partitions-and-completion)
before changing a distributed schedule.

## Next

- [Targets](../design/03-targets-and-codegen.md) — what the target owns.
- [Pipeline](../design/02-pipeline-and-selection.md) — where distribution sits.
- [Benchmarking](benchmarking.md) — how to report a multi-chip result.
