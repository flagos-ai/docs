# API

FlagRAND exposes a cuRAND-shaped host API. A generator handle carries state, each
distribution call writes into a tensor you allocate, and the same call sequence
works on every supported backend.

The surface below is read from `src/flagrand/curand.py`,
`src/flagrand/_curand_handle.py` and `src/flagrand/ops/philox.py`. Anything not
documented here is an internal launch detail rather than a public contract.

## Generator handle

| Function | Signature |
| --- | --- |
| Create | `create_generator(rng_type=CURAND_RNG_PSEUDO_PHILOX4_32_10, *, seed=0, offset=0) -> CurandGenerator` |
| Reseed | `set_pseudo_random_generator_seed(generator, seed) -> CurandGenerator` |
| Set offset | `set_generator_offset(generator, offset) -> CurandGenerator` |
| Read state | `generator.seed`, `generator.offset` |

`rng_type` accepts the exported constants and the short aliases:

| Constant | String value | Aliases |
| --- | --- | --- |
| `CURAND_RNG_PSEUDO_PHILOX4_32_10` | `pseudo_philox4_32_10` | `philox`, `philox4_32_10` |
| `CURAND_RNG_PSEUDO_XORWOW` | `pseudo_xorwow` | `xorwow` |
| `CURAND_RNG_PSEUDO_MRG32K3A` | `pseudo_mrg32k3a` | `mrg32k3a` |
| `CURAND_RNG_PSEUDO_MTGP32` | `pseudo_mtgp32` | `mtgp32` |

Seeds are validated to `[0, 2^64 - 1]` and offsets must be non-negative. The two
setters return the generator they were given, so calls can be chained. Reseeding
or setting an offset on a non-Philox family resets that family's engine state,
which means the previous stream is discarded rather than rewound.

All of these names are re-exported from the top-level package, so
`flagrand.create_generator` and `flagrand.curand.create_generator` are the same
function.

## Distribution calls

| Function | Signature | Output |
| --- | --- | --- |
| `generate` | `generate(generator, out, **kwargs)` | raw 32-bit words in `int32` storage |
| `generate_uniform` | `generate_uniform(generator, out, **kwargs)` | `float32` uniform |
| `generate_uniform_double` | `generate_uniform_double(generator, out, **kwargs)` | `float64` uniform |
| `generate_normal` | `generate_normal(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float32` normal |
| `generate_normal_double` | `generate_normal_double(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float64` normal |
| `generate_lognormal` | `generate_lognormal(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float32` log-normal |
| `generate_lognormal_double` | `generate_lognormal_double(generator, out, *, mean=0.0, stddev=1.0, **kwargs)` | `float64` log-normal |
| `generate_poisson` | `generate_poisson(generator, out, lam, **kwargs)` | `int32` Poisson counts |

Notes that apply to every call:

- `out` is a preallocated tensor on the target device. The call fills it; it does
  not allocate or resize it.
- Raw words are uint32 values stored as `int32`. Interpret the bits as unsigned
  when you consume them.
- `mean` and `stddev` are keyword-only. For log-normal they describe the
  underlying normal variable, so the output is `exp(normal(mean, stddev))`.
- Normal and log-normal consume generator values in pairs, so the element count
  must be even. Raw, uniform and Poisson calls accept any non-negative count.
- `lam` is a scalar for the whole call. Lambda zero is a supported degenerate
  distribution.
- Keyword options beyond the documented arguments are backend launch options.
  They are not part of the portable contract; use them for diagnostics.

## Operator names

`src/flagrand/ops/philox.py` is the canonical operator facade used by the
registry. The short names bind to the same host API functions:

```{code-block} python
import torch
from flagrand import curand
from flagrand.ops import philox

generator = curand.create_generator("philox", seed=7)
out = torch.empty(4096, dtype=torch.int32, device="cuda")

philox.raw32(generator, out)        # same as curand.generate(generator, out)
philox.uniform_f32(generator, out)  # same as curand.generate_uniform
```

| Facade name | Host API function |
| --- | --- |
| `raw32` | `generate` |
| `uniform_f32` / `uniform_f64` | `generate_uniform` / `generate_uniform_double` |
| `normal_f32` / `normal_f64` | `generate_normal` / `generate_normal_double` |
| `lognormal_f32` / `lognormal_f64` | `generate_lognormal` / `generate_lognormal_double` |

Poisson has no Philox-facade alias; call `curand.generate_poisson` directly.

## Examples

Uniform values on the current stream:

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("philox", seed=20261020)
values = torch.empty(1 << 20, dtype=torch.float32, device="cuda")
curand.generate_uniform(generator, values)
```

A non-standard normal distribution, then its log-normal counterpart:

```{code-block} python
normal = torch.empty(65536, dtype=torch.float32, device="cuda")
curand.generate_normal(generator, normal, mean=0.2, stddev=0.7)

lognormal = torch.empty(65536, dtype=torch.float64, device="cuda")
curand.generate_lognormal_double(generator, lognormal, mean=0.2, stddev=0.7)
```

Seed replay for a Poisson call:

```{code-block} python
counts = torch.empty(65536, dtype=torch.int32, device="cuda")
curand.generate_poisson(generator, counts, lam=10.0)

curand.set_pseudo_random_generator_seed(generator, 20261020)
curand.generate_poisson(generator, counts, lam=10.0)  # repeats the first call
```

Raw words, with the unsigned interpretation spelled out:

```{code-block} python
raw = torch.empty(4096, dtype=torch.int32, device="cuda")
curand.generate(generator, raw)
unsigned = raw.to(torch.int64) & 0xFFFFFFFF
```

## Engine classes

Each family has an engine class that the handle wraps as `generator.engine`:
`PhiloxGenerator`, `XorwowGenerator`, `Mrg32k3aGenerator` and
`Mtgp32Generator`, all exported from `flagrand.rng` and from the top-level
package. The engine owns the state and the family-specific realization methods;
the `flagrand.curand` functions select between the Philox fast path and the
engine path for you.

Two practical consequences of that split, both documented in
[RNG families](../overview/rng-families.md):

- MTGP32 rejects a nonzero initial offset and a `reset` with a nonzero offset,
  matching cuRAND's host MTGP32 restriction.
- Continuation state is family-specific. For XORWOW and MTGP32 the device state,
  cursor and raw cache matter, so `seed` plus the Python offset counter is not a
  complete restore.

## Compatibility notes

- The host API mirrors cuRAND's operation names as a functional reference. It
  does not promise bit-identical output with cuRAND: each native library is
  validated against its own contract, and the acceptance manifests record that
  separation.
- Compatible binaries may present the same API with different numeric contracts.
  On Ascend 910C, for example, the FP64 APIs store binary64 values but the
  random resolution of the underlying normal input stays at float32, and the
  FP64 `exp` produces nonzero low bits without adding randomness.
- The public API and the tests behind it live in the repository under
  `src/flagrand` and `tests/accuracy`; see
  [Design](../overview/design.md) for the call path.
