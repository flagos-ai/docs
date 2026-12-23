# Release Notes

## v0.1.0

The initial release of FlagRAND, version `0.1.0`.

### Generator families

- **Philox4x32-10** as the stable host API surface.
- **XORWOW**, **MRG32K3A** and **MTGP32** behind the same generator handle, with
  their own stream and continuation semantics.

### Outputs

- Raw 32-bit words (`generate`).
- float32 and float64 uniform values (`generate_uniform`,
  `generate_uniform_double`).
- float32 and float64 normal values (`generate_normal`,
  `generate_normal_double`).
- float32 and float64 log-normal values (`generate_lognormal`,
  `generate_lognormal_double`).
- Integer Poisson counts (`generate_poisson`), with a scalar lambda and support
  for lambda zero.

### Platforms and adapters

- Backend adapters for NVIDIA, Iluvatar CoreX, PPU, Huawei Ascend, MetaX and
  Hygon, dispatched through `runtime/backend/_<vendor>/ops.py`.
- Cached binary launch paths for Ascend, Hygon, Iluvatar, MetaX and PPU, with the
  portable JIT path retained for comparison.
- Per-vendor benchmark matrices and one unified `summary.json` schema across
  chips.

### Ascend 910B CANN 9.0 runtime support

- The MRG32K3A Ascend custom launcher and stream lookup work on the CANN 9.0 and
  CANN 9.1 stacks; `conf/backends.yaml` pins `triton_ascend==3.2.1` for CANN 9.0.
- The first 256 words of the MTGP32 Ascend state ring are mirrored so that
  unaligned `POS_TBL` loads stay contiguous under the CANN 9.0 `bishengir`
  compiler.
- Ascend elementwise FP64 and MTGP32 Poisson stage grids are capped at 4096 with
  grid-stride loops to stay within the CANN 9.0 `rtKernelLaunch` `coreDim`
  limits.

### MRG32K3A FP64 lookahead optimization

- MRG32K3A FP64 lookahead outputs are copied with `aclrtMemcpyAsync`, with
  on-demand state synchronization before external state reads or mode
  transitions.

### Status in this release

The seven Philox distribution APIs are registered at stage `stable: '0.1'`. The
XORWOW, MRG32K3A and MTGP32 distribution entries and the four Poisson entries are
registered at stage `alpha: '0.2'` and remain under device-specific performance
iteration; selecting them requires an explicit operator list on the runner. See
[RNG families](../overview/rng-families.md) for per-generator state semantics and
the evidence behind the current status.
