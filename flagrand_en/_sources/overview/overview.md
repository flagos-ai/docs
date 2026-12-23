# FlagRAND Overview

FlagRAND provides Triton host APIs for four pseudo-random number generator
families: Philox4x32-10, XORWOW, MRG32K3A and MTGP32. The public surface covers
raw 32-bit words, float32 and float64 uniform values, normal and log-normal
values, and integer Poisson counts. The host API uses cuRAND's operation names
as a functional reference, so a call sequence that reads like cuRAND code can be
run on several accelerators without changing the surrounding program.

FlagRAND is part of FlagOS, the unified open-source AI system software stack that
integrates models, systems and chips. It follows the FlagGems organization for
operators, backends, correctness tests and performance tests, and reaches each
vendor through a backend adapter rather than through vendor-specific code in the
public API.

## What the API produces

| Output | Host API (cuRAND name) | Storage dtype | Notes |
| --- | --- | --- | --- |
| Raw words | `generate` | `int32` | Interpret the bits as unsigned 32-bit |
| Uniform | `generate_uniform` | `float32` | Mapped to the `(0, 1]` interval |
| Uniform double | `generate_uniform_double` | `float64` | Platform binary64 contract |
| Normal | `generate_normal` | `float32` | `mean` and `stddev` keyword arguments |
| Normal double | `generate_normal_double` | `float64` | Platform binary64 contract |
| Log-normal | `generate_lognormal` | `float32` | `mean` and `stddev` describe the underlying normal variable |
| Log-normal double | `generate_lognormal_double` | `float64` | Platform binary64 contract |
| Poisson | `generate_poisson` | `int32` | Scalar `lam` parameter, integer counts |

A generator handle carries the state. You create it once, seed it, and pass a
preallocated output tensor to each call:

```{code-block} python
import torch
from flagrand import curand

generator = curand.create_generator("philox", seed=20261020)
out = torch.empty(1024, dtype=torch.float32, device="cuda")
curand.generate_uniform(generator, out)
```

Normal and log-normal calls require an even number of outputs because they consume
generator values in pairs. Raw, uniform and Poisson calls accept any non-negative
element count.

## Generators and maturity

The seven Philox distribution APIs are the stable surface, registered at stage
`stable: '0.1'` in `conf/operators.yaml`. XORWOW, MRG32K3A and MTGP32 expose the
same seven distribution calls through the same generator handle, plus a Poisson
path for all four families; those entries are registered at stage `alpha: '0.2'`
and are still being iterated per device.

- [RNG families](rng-families.md) documents each generator's state semantics,
  supported outputs, Poisson conversion, and the measured evidence behind the
  current status.
- [Design](design.md) walks through the source layout: the operator facade, the
  shared `rng`, `fused` and `runtime` packages, the per-vendor adapters, the
  operator registry and the benchmark matrices.

## What "correct" and "fast" mean here

Correctness for random operators is not an elementwise comparison against a CPU
float reference. FlagRAND validates generator recurrences, state continuation,
seed replay, output ranges, distribution moments and sampled CDF values, and it
keeps the native library's own contract separate from FlagRAND's portable
sequence contract. Two libraries need not return the same ordered values for the
same seed, and the acceptance manifests record that rather than hide it.

Performance is measured as end-to-end host API time: persistent generator,
preallocated output, synchronized `total_ms_median` per shape. Each API's score
is the arithmetic mean of its per-shape ratios against the native library on the
same device, and every API must reach at least `0.95x`. There is no cross-API
mean and no upper bound.

## About this documentation site

This site stays curated. The general pages are complete and faithful to the
repository; the per-chip acceptance material is summarized as tables of the chip,
SDK version, generators covered, comparison baseline and verdict, with a deep
link to the repository file that holds the full matrix. Numbers on these pages
are copied from the repository documents, never estimated.

```{toctree}
:maxdepth: 2

rng-families.md
design.md
```
