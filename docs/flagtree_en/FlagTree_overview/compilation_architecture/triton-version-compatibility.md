# Triton 3.6 to 3.7 compatibility

FlagTree 0.8.0 tracks Triton 3.7. This page summarises the differences between the 3.6 and 3.7 release branches that affect code written against Triton, so an existing kernel, plugin or IR tool can be checked before the upgrade. It is a compatibility summary, not a complete change list.

## Scope

The comparison uses the two release snapshots (`v3.6.0` and `v3.7.1`), which diverged from a common baseline; 3.6 added 6 commits after that point and 3.7 added 408. The snapshot difference covers about 706 files, 55,540 inserted and 18,530 deleted lines, so the branches are compared as final source snapshots rather than as a linear commit range.

Main directions of the 3.7 release:

1. The Python stable API grows incrementally: `tl.squeeze`, `tl.unsqueeze`, a public `tl.to_tensor`, a refined `tl.cat`, and explicit TF32 rounding on Tensor Descriptor.
2. Python compatibility risk sits in the experimental Gluon API, the AOT tools, Proton and the separate `triton_kernels` package.
3. A complete out-of-tree TTIR/TTGIR dialect, pass and op plugin system is added.
4. NVIDIA work centres on Blackwell/Thor, TMA im2col, tcgen05 multicast, `ld.red` and Warp Specialization.
5. AMD work centres on gfx1250, TDM scatter/gather, Warp Pipeline and Specialization, multi-CTA WMMA and MIR debugging.
6. TTGIR multi-CTA layout interfaces are renamed from CTA to CGA, which is breaking for downstream code that handles IR or writes passes.
7. LLVM moves to `1f126a6` and the Blackwell CUDA toolchain to 13.1.

## Priority compatibility changes

| Usage | Change in 3.7 |
|---|---|
| `tl.make_block_ptr` | deprecated with a warning on every call; migrate to `tl.make_tensor_descriptor` or `triton.tools.tensor_descriptor.TensorDescriptor` |
| Gluon `thread_barrier()` | removed and renamed to `barrier(*, cluster=False)` |
| `triton.tools.ragged_tma` | `batch_offset` and `batch_size` renamed to `slice_off` and `slice_size`, so keyword calls break |
| AOT | specialization suffix and generated symbol names change, and CUDA and HIP share a link type; 3.6 artifacts cannot be mixed with 3.7 and must be rebuilt and relinked |
| TTGIR and native passes | `CTAEncodingAttr`, `CTALayout` and `getCTALayout()` become `CGAEncodingAttr`, `CGALayout` and `getCGALayout()` |
| `triton_kernels` | the `matmul_ogs` API is restructured into `matmul`, with breaking routing, layout and distributed interfaces |
| JIT preload | specialization data is bound to the compile target; preloading across targets raises `RuntimeError` |
| Custom JIT cache hooks | the specialization JSON gains a target, and the internal call chain gains a `target` parameter |

## Upgrade checklist

Python users:

- Search for `make_block_ptr` and plan the move to Tensor Descriptor.
- Check `tl.cat` tests, especially code that relied on an undefined or reorderable result order.
- Use `round_f32_to_tf32=True` on precision-sensitive TF32 paths.
- Keep preload specialization consistent with the current backend target.
- Delete or isolate the old JIT cache after the upgrade.

Gluon users:

- Replace `thread_barrier` with `barrier`.
- Review `barrier(cluster=True)` and the cluster arrive/wait semantics.
- Review directly constructed AMD/NVIDIA experimental layouts.
- Re-run every kernel compilation test against the new verifier.

AOT users:

- Rebuild everything with the 3.7 compile and link tools.
- Do not reuse 3.6 headers, C files, objects or shared libraries.
- Where HIP is supported, move to the `TT_ResultTy` / `TT_StreamTy` abstractions.

Plugin, backend and IR tool authors:

- Migrate CTA/CTALayout APIs to CGA/CGALayout.
- Replace `ttg.local_barrier` with `ttg.barrier` in hand-written TTGIR.
- Make a custom `add_stages_inspection_hook` accept both the zero-argument cache-key call and the five-argument stage-inspection call.
- Use `PluginInfo` with `TRITON_PLUGIN_API_VERSION == 2`.
- Build the host with `TRITON_EXT_ENABLED=1`.
- Set `TRITON_PLUGIN_PATHS` and handle the version check.
- Rebuild all native extensions against the new LLVM revision.

AMD users:

- Run performance and numerical regressions on gfx1250, TDM and Warp Specialization kernels.
- Do not assume async copy is enabled by default; set it explicitly when needed.
- When debugging with MIR, check `TRITON_DUMP_MIR` and `TRITON_SWAP_MIR`.

NVIDIA and Blackwell users:

- Check how ptxas 13.1 changes register allocation and performance on existing kernels.
- Check the driver capability that TMA descriptors require.
- Test the tcgen05 multicast, 2CTA and `ld.red` paths on the target architecture.

Proton users:

- Evaluate the in-memory and phase APIs under `triton.profiler.data.*`.
- Pass the value explicitly when using `deactivate(flushing=...)` instead of relying on conflicting docstrings.
- Start Blackwell hardware traces before creating the CUDA context.

`triton_kernels` users:

- Rewrite imports, routing and scale parameters for the new `matmul` API.
- Migrate the Tensor, layout instance and dtype APIs.
- Use explicit `Mesh` and `SymmetricMemoryPool`.
- Check the reduce autograd and MX scale paths.
