# Compiler stages

Compile starts at the `imported` checkpoint. Each IR stage produces a Python
checkpoint that you can inspect, verify, edit and resume. Run
`python -m flagmega query stage --json` to see the stage graph and source locations.

| Stage | Output dialect | Work |
| --- | --- | --- |
| `canonicalize` | `high_level` | Remove unused functions and deduplicate constant expressions. |
| `refine-buckets` | `high_level` | Refine symbolic dimensions to the selected shape-bucket bounds. |
| `rewrite-graph` | `high_level` | Decompose complex operators and run the target's registered graph rewrites. |
| `plan-layout` | `high_level` | Propose and apply vectorization and weight packing. |
| `distribute` | `high_level` | Propagate layouts through function boundaries, freeze constants and solve placement and sharding. |
| `fuse-regions` | `high_level` | Fuse distributed operators and epilogues, finalize readonly recipes and propose TIR variants. |
| `lower-tir` | `semantic_tir` | Lower selected variants to typed TIR and canonicalize packed weights. |
| `schedule-kernels` | `semantic_tir` | Plan storage alignment, lower subspans, select microkernels and plan execution programs. |
| `bufferize` | `bufferized_tir` | Plan memory placement and allocate buffers. |
| `schedule-sync` | `bufferized_tir` | Materialize execution functions, schedule synchronization and lower transfer pipelines. The checkpoint stage is `bufferized_tir`. |
| `emit-code` | `artifact` | Emit executable code through the selected backend and write the artifact sections. |
| `package` | `artifact` | Verify the manifest, ABI and payloads using the artifact reader. |

## Reviewing selections

The four review stages are `plan-layout`, `distribute`, `fuse-regions` and
`schedule-kernels`. Use `--stop-after` to obtain a candidate checkpoint and
`flagmega candidates` to inspect it. Use `flagmega select` to write a hash-bound
selection plan. Pass that plan with `flagmega stage --decisions`.

For layout, reenter `plan-layout` to apply vectorization and see the packing
choices. Reenter `distribute` or `schedule-kernels` to materialize a pending
choice at the same boundary. Apply fusion selections when running `lower-tir`.
Resuming a pending checkpoint applies its recorded choices.

`flagmega compile --emit-executable` runs the two artifact stages after
synchronization. You can also run `flagmega stage emit-code` with a synchronized
Python checkpoint and `flagmega stage package` with the emitted artifact directory.

See [CLI reference](cli.md) and [Edit and resume](../guides/edit-and-resume.md).
