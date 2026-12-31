# ListenAI typed pool design

## Status

The typed pool path is implemented in FlagMega. It keeps runtime pools in the existing byte
allocation format and exposes dtype-specific zero-copy tensor views as Triton pointer roots.
Static and dynamic offsets are expressed in element units after alignment checks.

ListenAI owns root collection and tensor-view materialization in
`src/flagmega/abi/platforms/listenai/typed_pool_views.py`. The package-level source-root
contract in `src/flagmega/abi/memory/source_roots.py` carries signature annotation and nested
call offset conversion. Runtime materialization is selected through the ListenAI HAL.

The shared consumers read the single `source_root_views` descriptor, and the two integration
points are now registered rather than branched on a platform name:

- Adapter selection. `SourcePackageServices.collect_source_roots` is the registration point;
  `builtin_source_services()` binds it to the ListenAI collector. Source packaging calls
  whatever collector the services expose and does not test `platform == "listenai"`.
- Supported dtypes. `DeviceHal.source_root_dtypes` declares the element types a backend can
  expose (`{"bfloat16": 2, "float32": 4, "int32": 4}` for ListenAI) and the runtime validates
  emitted views against the HAL, so the byte widths live with the backend instead of the
  shared runtime.

A new backend therefore supplies one collector, one HAL dtype table, and one materializer;
no shared path needs editing.

## Typed views

The Qwen3-0.6B artifact uses these aliases.

| Physical pool | Triton root | Dtype |
| --- | --- | --- |
| `rdata` | `_flagmega_listenai_rdata_bfloat16` | BF16 |
| `workspace` | `_flagmega_listenai_workspace_bfloat16` | BF16 |
| `workspace` | `_flagmega_listenai_workspace_float32` | FP32 |
| `workspace` | `_flagmega_listenai_workspace_int32` | INT32 |

Each alias covers a whole number of elements and has the same data pointer as its byte pool.
Pool allocation, artifact storage, ownership, zeroing, and lifetime continue to use the physical
pool records. Nested function calls preserve typed roots and convert byte offsets and strides
to element offsets after alignment validation.

## Validation

The typed pool regression tests cover dtype-specific roots, zero-copy storage identity,
misaligned nested frames, and dynamic byte strides. The rebuilt artifact at
`build/listenai/qwen3-0.6b/artifact-typed4` passes `flagmega artifact verify`. Its 20 program
sources contain no `triton_ext.bitcast`, `triton_ext.ptr_to_int`, or `triton_ext.int_to_ptr`
operations.

The original BF16 one-step Qwen3 run reaches FlagTree's Triton-to-NPU lowering and fails on the
BF16 masked load in the first norm-stats kernel. The diagnostic reports a mismatch between
`bf16` and `i16` on an `scf.if` control-flow edge. FlagTree's `TritonToNpuPass.cpp` explicitly
rejects BF16 element types at the tested Nebula LLVM revision.

The latest FP32-weight and FP16-cache experiment compiles and verifies. It uses ListenAI-specific
scalar NormApply, GEMV, attention, and argmax implementations. The checkpoint conversion
round-trips all original BF16 values exactly, and the local `1 / sqrt` comparison is documented
in `listenai.md`. These kernel-level results do not establish model-level numerical accuracy.

The typed-pool path resolves the original pooled-pointer conversion issue. In the latest FP32
artifact, all 17 programs passed the individual FlagTree NPU lowering gate and artifact
verification passed. Full artifact execution then failed before simulator launch because the
2,384,204,288-byte rdata allocation exceeds the 3 MiB simulator driver's address window. The
pinned FlagTree host runtime has no external rdata backing or model-weight paging interface, so
there is no full-model decode or reference-logit result. See [the ListenAI validation report](listenai.md)
for the runtime paths, exact failure, numerical experiment boundary, and current gate results.

## Shared FlagMega seams

ListenAI typed roots are a source ABI extension layered over the existing byte-pool runtime ABI.
Shared source packaging, program projection, ABI validation, artifact reading, and call-graph
runtime paths consume `source_root_views` for root signatures, nested caller-to-callee mapping,
and zero-copy aliases. ListenAI owns dtype mapping, root names, and alias materialization in
`abi/platforms/listenai/typed_pool_views.py`. The extension does not change physical pool records
or artifact storage schema.

The singleton distribution and entrypoint template changes are capability-scoped. The default
for `singleton_axes_are_replicated` is false, and the default for static singleton coordinates is
false. Device barriers remain enabled by default. ListenAI opts in through its capability
snapshot. Tests cover the default distribution behavior and compare the generic `decode_t16`
source and generic mesh/barrier rendering against hashes captured from the base revision.

Several narrow shared call-context seams are used by this Qwen path. `function_programs.py`
remaps a dynamic linear offset's source to its generated function-signature index for the
ListenAI typed-root descriptor. Typed nested pool frames use that source when calculating
element-unit addresses. Generic descriptors retain their base-revision mapping behavior, with a
regression test covering both descriptors. The shared embedding
renderer and template forward the inferred output dtype because the Qwen embedding output is
FP32 in this artifact. The `log2_theta` renderer field is consumed by the ListenAI rotary
template to lower the host-known constant with `tl.exp2`. `prepared.py` skips accelerator device
contexts when the selected device is CPU, as required by the simulator execution path. These
seams preserve their prior default behavior for other platforms. They remain candidates for a
future provider/service interface if that interface can retain the existing typed-pool and
runtime contracts with fewer shared call sites.
