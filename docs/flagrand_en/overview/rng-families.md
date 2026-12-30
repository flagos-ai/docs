# RNG Families

FlagRAND exposes four generator families behind one host API shape. The host API
uses cuRAND's operation names as a functional reference, and validation covers
generator recurrences, state continuation, seed repeatability and distribution
mathematics.

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("xorwow", seed=20261020)
counts = torch.empty(65536, dtype=torch.int32, device="cuda")
curand.generate_poisson(generator, counts, lam=10.0)
curand.set_pseudo_random_generator_seed(generator, 20261020)
curand.generate_poisson(generator, counts, lam=10.0)  # repeat the first call
```

Available names are `philox`, `xorwow`, `mrg32k3a` and `mtgp32`, with exported
`CURAND_RNG_PSEUDO_*` constants; `philox` and `philox4_32_10` are aliases of the
same generator. Raw uint32 words use `torch.int32` storage; interpret their
bits as unsigned. Poisson also uses integer storage, with a scalar lambda
parameter for the distribution. Normal and log-normal accept `mean` and
`stddev`; for log-normal, these are the parameters of the underlying normal
variable.

## Supported outputs and count constraints

| Host API | Output dtype | Element count | Philox | XORWOW | MRG32K3A | MTGP32 |
| --- | --- | --- | --- | --- | --- | --- |
| `generate` | `int32` | any non-negative | stable | alpha | alpha | alpha |
| `generate_uniform` | `float32` | any non-negative | stable | alpha | alpha | alpha |
| `generate_uniform_double` | `float64` | any non-negative | stable | alpha | alpha | alpha |
| `generate_normal` | `float32` | even | stable | alpha | alpha | alpha |
| `generate_normal_double` | `float64` | multiple of 2 | stable | alpha | alpha | alpha |
| `generate_lognormal` | `float32` | even | stable | alpha | alpha | alpha |
| `generate_lognormal_double` | `float64` | multiple of 2 | stable | alpha | alpha | alpha |
| `generate_poisson` | `int32` | any non-negative | alpha | alpha | alpha | alpha |

`stable` and `alpha` are the registry stages in `conf/operators.yaml`: the seven
Philox distribution APIs are `stable: '0.1'`, while the new generator families
and the Poisson entries are `alpha: '0.2'` and remain under device-specific
performance iteration. Selecting an alpha operator requires an explicit list on
the runner, for example `--ops` or `--distributions`; the default stable set is
unchanged.

## State and sequence conventions

Each family keeps its own continuation model. The differences matter when you
resume a stream, split a call, or compare two libraries.

### Philox4x32-10

Philox retains scalar raw-word offset semantics: the counter words are
`(0, 0, counter_low, counter_high)`, and the offset advances in raw words. The
portable sequence is the same mapping on every backend; vendor adapters may
change kernels, launch policy and math, not the counter contract.

### XORWOW

XORWOW reuses the six-word persistent streams and backend implementations from
the project's existing XORWOW kernels. The seed mapping uses SplitMix64. A fixed
32768 streams are interleaved in each call. Resetting a seed and replaying the
same call sequence reproduces the result. Concatenated calls match one call only
at complete stream rows (two rows for paired normal outputs); arbitrary partial
calls restart interleaving at stream zero. This is not cuRAND's `2^67` jump
initialization.

Because continuation lives in the six-word device state, restoring `seed` plus
the Python `offset` counter does not reconstruct an arbitrary earlier call
pattern, and graph replay advances device state without updating that counter.

### MRG32K3A

MRG32K3A uses the two third-order modular recurrences and `2^76` stream spacing.
The default 131072 streams and a persistent cursor define output ordering, and
same-distribution calls preserve ordering across partial shapes. The earlier
65536-stream layout remains selectable with `nstreams=65536`; changing this count
changes the interleaved output sequence. The new default stores 3 MiB of
generator state, and the measured initialization cost (CPU construction,
transfer and synchronization) rose from about 0.42 to 0.85 seconds on C550,
outside the steady-state timing interval.

Raw values occupy `[1, 4294967087]` rather than all uint32 values. Double uniform
combines two base-modulus digits instead of casting a float32 value; its default
reciprocal multiplication preserves the integer sequence but can change final
floating-point bits relative to the division variant, and the measured
comparison reached a distance of two binary64 representable values. Normal and
log-normal use both outputs of Box–Muller. Each precision keeps one pending
standard normal after an odd tail; other distributions and the other precision
leave it intact, and the next normal or log-normal call applies its current
parameters to that pending value. Include these pending values and their flags
when reasoning about continuation.

### MTGP32

MTGP32 reuses the 192 parameter sets and 256-word update order of the existing
implementation. Unconsumed words in a partial update remain in a raw cache,
including when the next call changes distribution. Arbitrary offset and skipahead
are unsupported, consistent with cuRAND's host MTGP32 restriction: a nonzero
initial offset and a `reset` with a nonzero offset both raise an error.

The physical `engine.state` may lead the consumed `engine.offset`. A restorable
continuation includes the state tensor, the seed, the consumed offset, the
physical frontier, the raw cache and the cache start; the state tensor alone is
not sufficient.

## Poisson conversion

A cached Walker alias table is built from the Poisson PMF recurrence around its
mode. Each omitted tail has a geometric bound below `1e-18` times the
unnormalized mode weight. Integer alias thresholds introduce finite-resolution
rounding at approximately 32-bit resolution. Lambda zero is supported as a
degenerate distribution, and tables plus their device copies are reused for a
fixed lambda.

Philox and XORWOW fuse raw generation and alias sampling, and XORWOW fusion
preserves the preceding raw-then-transform output and final state exactly.
MRG32K3A uses fusion for up to 262144 outputs; larger calls separate generation
from conversion because that path was faster on C550, and both paths preserve the
same output and continuation state. MTGP32 calls that start and end on complete
256-word updates fuse generation and conversion, with adjacent-word pairs sharing
recurrence loads; other calls use a separate conversion kernel. Two raw words are
consumed per Poisson output, and MRG32K3A's smaller residue range is accounted for
in both bucket selection and thresholds.

## Evidence and iteration status

The newest complete measurement of the four families is the C550 delivery run at
source commit `2e9233d912d7cf3536a583217c668947cb28e3fa`: 32 APIs and 1,888 paired
points, 32/32 APIs at or above a shape geometric mean of
`0.95`, accuracy execution counts of 475 passed, 0 failed and 8 skipped, an
equal-generator Poisson geometric mean of `1.588938` and an equal-API MTGP32
geometric mean of `1.614291`. The fixed matrix behind those numbers is 44
raw/uniform/Poisson shapes, 42 normal/log-normal shapes and five Poisson lambdas
(0.1, 1, 10, 30, 1000); `FLAGRAND_PERF_PROFILE=smoke` selects three shapes per new
API instead.

Earlier development measurements were collected per device and are not
interchangeable with the current delivery:

| Device | Recorded stack | Native baseline | Outcome of that round |
| --- | --- | --- | --- |
| MetaX C550 | Torch `2.8.0+metax3.7.0.7`, Triton `3.1.0` | mcRAND `100000` | Poisson 70 paired rows; MTGP32 family geometric mean 0.877, below target |
| Hygon BW1000 | DTK 25.04, Torch `2.4.1`, Triton `3.6.0` | hipRAND `300001` | results kept per device; that list records no family-level conclusion |
| PPU-ZW810E | Torch `2.9.0`, Triton `3.6.0` | ACRAND `1400` | MTGP32 two-warp layout failed in `ppu-llc`; all eight ACRAND MTGP32 APIs returned `Unimplemented API` |
| MTT S5000 | MUSA 4.3.5, Torch `2.5.0`, `torch_musa 2.5.0+f46274a`, Triton `3.1.0` | muRAND `100105` | 336 paired measurements and 48 repeatability/distribution checks, no API error |

Results stay separate by device, generator and API, and each speedup pairs
FlagRAND with the native library version recorded on that device. Re-run the
delivery flow for a new checkout rather than reusing these historical ratios; the
repository keeps the full matrices, shape coverage and timing scope in
[`docs/usage/rng-families.md`](https://github.com/flagos-ai/FlagRAND/blob/main/docs/usage/rng-families.md).

The acceptance harness writes `summary.json`, `api_summary.json` and
`performance_statistics.json`. `performance_statistics.json` reports per-API
geometric means with equal weight per API, and its four result entries are
`XORWOW`, `MRG32K3A`, `MTGP32` and `POISSON`:

```{code-block} python
import json
from pathlib import Path

root = Path("results/c550-full-32")
summary = json.loads((root / "summary.json").read_text())
statistics = json.loads((root / "performance_statistics.json").read_text())
for name, metrics in statistics["result"].items():
    print(name, summary["result"][name]["accuracy"]["status"])
    for api, geometric_mean in metrics["api_geometric_means"].items():
        print(api, geometric_mean, metrics["api_meets_target"][api])
```

`tests/accuracy/test_rng_families.py` compares independent scalar recurrences,
state continuation, seed reset, current streams, tails, distribution moments and
sampled CDF values, and its `accuracy_result.json` observations preserve the
numerical measurements and criteria.
