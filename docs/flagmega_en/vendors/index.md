# Integrate a hardware backend

Start with a target for one architecture and one executable model. The
[live target and extension matrix](matrix.md) shows the built-in targets, registration
sites, source locations, placement rules, and recipes for this checkout, and the
[live schedules & decision trees](schedules/index.md) show each target's resolved schedule
rules, decision trees, and fusion policy. The
[feature & backend support matrix](../features/index.md) compares capability
dependencies and feature coverage across all built-in backends.

## Shared compiler and runtime boundaries

Both backend routes reuse the checkpoint importers, typed Python IR (L1), fusion and e-graph
rewrites, and static buffer and synchronization planning (L2–L3). The compiler describes
the result in the common `abi.package/v1` execution package. The L5
`BaseCallGraphRuntime` provides memory pools, argument checking, and call scheduling.

| Boundary | Vendor integration |
| --- | --- |
| L4 target | A machine and capability model, legal placements, and policies for packing, vectorization, distribution, TIR, and bufferization. |
| L4 codegen | Backend-specific catalogs of legal kernels, launch facts, source rendering, and any artifact sections required by the backend. |
| L5 device HAL | Runtime device properties and compatibility, JIT options, launch/resource validation, and platform preparation. |
| L5 package adapter | Resolves the artifact's package kind and target and prepares launches using the verified ABI. |
| L6 hosts | `CompilerHost` composes target and codegen registrations. `RuntimeHost` composes the adapter and HAL. |

The [layering guide](../design/00-architecture.md) defines permitted imports. The
[ABI and runtime guide](../design/04-abi-artifacts-and-runtime.md) describes what must
survive the compiler-to-runtime boundary.

## Choose a backend route

### Triton and TLE

Use this route for devices supported by a FlagTree Triton backend. Place target policies in
`compiler/targets/<vendor>/<arch>/` and a platform catalog in `compiler/core/codegen/triton/families/platforms/<vendor>/`.
Register supported implementations in that catalog. Place kernels and renderers under their
[operator category](../design/03-targets-and-codegen.md#kernel-families), and describe the
memory, workspace, synchronization, and launch requirements before lowering.

Implement or reuse the vendor `DeviceHal` in `runtime/hal/<vendor>/`. Its resource and
compilation contracts cover device-specific preparation such as cooperative launches
and graph replay. The built-in path emits generated Python and independently compiled
program sources.

The ListenAI Nebula adapter follows this layout at `listenai/nebula`. Its compiler target
and portable TIR catalog are registered in FlagMega. Runtime execution requires the matching
FlagTree ListenAI build and simulator runtime. See [ListenAI Nebula](listenai.md) for the
supported boundary and current validation status.

```sh
flagmega query where --role microkernel --platform nvidia/sm120 --category matmul --json
flagmega query where --role template --platform nvidia/sm120 --category attention --json
flagmega query recipe add-microkernel --json
```

### C++ and FTT

Use this route for a vendor C++ device compiler or a custom C++ runtime. Reuse the same
target and shared ABI. Provide architecture headers in
`src/ftt/include/ftt/arch/<vendor>/` and kernel templates in
`compiler/ops/<category>/codegen/cpp/templates/kernels/<family>/`. The shared FTT interface supplies
static-shape vector and tensor operations over caller-owned memory.

The backend builds a shared library ahead of time. Integrate library loading and dispatch in
`runtime/backends/cpp/`, and place device operations in `runtime/hal/<vendor>/`. Request this
route with `--codegen-backend cpp`. See the [FTT design](../design/03-targets-and-codegen.md#ftt)
for the supported expression grammar and launch ABI.

## Device topology

Use `--target` to select a compiler target explicitly. The target's architecture capability
sets legal instructions and resource limits. A `DeviceTopologyProfile` controls the
default cooperative placement and the distribution cost model for a specific device.

| Platform | Presets |
| --- | --- |
| NVIDIA | `nvidia-h20-sxm`, `nvidia-h800-sxm`, `nvidia-rtx4090`, `nvidia-rtx5060ti`, `nvidia-rtx5090` |
| Ascend | `ascend-910b-20aic`, `ascend-910b-24aic`, `ascend-910c-24aic` (default for `ascend-910`) |

`--topology auto` probes the first visible device on these platforms. NVIDIA detection
requires an exact compute capability match. The NVIDIA Python targets accept a
`DeviceTopologyProfile` or its registered ID.

Use `--placement` to override the topology's default mesh on targets that implement
`with_placement`. Placement takes effect before distribution proposal and contributes to
candidate identities.

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --target nvidia-sm120 --placement cyx=4x8x16/cbb \
  --emit-executable --output "$WORK_DIR/artifact"
```

The [distributed workflow](../guides/distributed.md) describes placement and inter-chip
collectives. Use the matrix or `flagmega query target --json` to find registered target names.

## Register and verify an integration

1. Add a quantitative hardware profile at `src/flagmega/compiler/targets/<vendor>/<arch>.toml`
   declaring `[compute]` (`max_blocks_per_unit`, optional `max_warps_per_block`),
   `[[memory]]`, `[calibration]`, `[fusion]`, and any measured `[[schedule_rules]]` /
   `[[fusion_rules]]`. Validate it with
   `flagmega opt tuning validate --file src/flagmega/compiler/targets/<vendor>/<arch>.toml`.
2. Implement the machine and capability and register a target with its policy version.
   Use the built-in targets as a reference for resource contracts and stage hooks.
3. Register the backend catalog and each supported implementation. Use the placement query
   for each role, including the HAL and any target-specific passes.
4. Register the runtime adapter and HAL as needed. Add a CPU-constructible compile test and
   a device verification test in the owning subsystem.
5. Verify the edited checkpoint at its stage and dialect. Verify the resulting executable,
   then run the workload and check reference agreement under its declared
   [numerical contract](../design/05-numerics-and-gates.md).
6. Evaluate the optimization gate once the numerical measurements and baseline have been
   recorded in an initialized `flagmega opt` run. Record the device, FlagTree revision,
   baseline, measurement boundary, and every timed run.

```sh
flagmega query recipe add-target --json
flagmega query where --role hal --platform nvidia/sm120 --json
flagmega query ext DeviceHal --json
flagmega lint --json
python scripts/generate_op_stubs.py --check
python -m pytest src/flagmega/compiler/core/targets/tests tests/architecture/test_devices.py -q
flagmega artifact verify "$ARTIFACT" --json
flagmega opt gate --work-dir "$RUN" --stage s2 --json
```
