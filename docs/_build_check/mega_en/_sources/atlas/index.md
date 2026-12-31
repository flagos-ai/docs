# Code Atlas

Dependencies between layers, counted from Python source imports.

[Architecture Review Radar](radar.md)

## Layer dependencies

```{mermaid}
flowchart LR
  n0["L0 (7 Modules, 4 internal edges)"]
  n1["L1 (349 Modules, 1675 internal edges)"]
  n2["L2 (173 Modules, 231 internal edges)"]
  n3["L3 (181 Modules, 303 internal edges)"]
  n4["L4 (719 Modules, 1522 internal edges)"]
  n5["L5 (176 Modules, 353 internal edges)"]
  n6["L6 (99 Modules, 298 internal edges)"]
  n1 -->|245| n0
  n2 -->|75| n0
  n2 -->|364| n1
  n3 -->|73| n0
  n3 -->|476| n1
  n3 -->|65| n2
  n4 -->|312| n0
  n4 -->|1154| n1
  n4 -->|260| n2
  n4 -->|73| n3
  n5 -->|63| n0
  n5 -->|75| n1
  n5 -->|42| n2
  n5 -->|18| n4
  n6 -->|44| n0
  n6 -->|51| n1
  n6 -->|24| n2
  n6 -->|15| n3
  n6 -->|55| n4
  n6 -->|32| n5
```

## Subsystems

| Subsystem | Layer | Modules | Classes | Functions and methods | LOC | Max C901 | Fan-in | Fan-out |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [I/O and errors](subsystems/io.md) | L0 | 7 | 20 | 84 | 1439 | 17 | 812 | 0 |
| [Pattern matching and contracts](subsystems/contracts.md) | L1 | 22 | 38 | 171 | 1412 | 16 | 100 | 27 |
| [Core IR](subsystems/ir.md) | L1 | 326 | 414 | 2393 | 48730 | 18 | 2040 | 245 |
| [Weight quantization](subsystems/weight_quantization.md) | L1 | 1 | 0 | 6 | 110 | 3 | 7 | 0 |
| [ABI](subsystems/abi.md) | L2 | 78 | 35 | 439 | 11173 | 18 | 254 | 153 |
| [Evaluation, rewrites, e-graphs, and diagnostics](subsystems/engines.md) | L2 | 95 | 52 | 521 | 11886 | 18 | 147 | 296 |
| [Passes and stages](subsystems/passes.md) | L3 | 181 | 143 | 1082 | 39158 | 18 | 88 | 614 |
| [Artifacts](subsystems/artifacts.md) | L4 | 17 | 17 | 264 | 8665 | 18 | 46 | 110 |
| [Shared code generation](subsystems/codegen.md) | L4 | 11 | 3 | 50 | 1983 | 17 | 24 | 32 |
| [C++ code generation](subsystems/codegen-cpp.md) | L4 | 27 | 14 | 355 | 10028 | 18 | 7 | 58 |
| [Triton code generation](subsystems/codegen-triton.md) | L4 | 401 | 113 | 1482 | 60474 | 18 | 3 | 815 |
| [Dialects](subsystems/dialects.md) | L4 | 114 | 69 | 522 | 13294 | 18 | 58 | 487 |
| [Importers](subsystems/importer.md) | L4 | 55 | 61 | 479 | 15090 | 18 | 5 | 131 |
| [Targets](subsystems/targets.md) | L4 | 94 | 67 | 493 | 9277 | 18 | 5 | 241 |
| [Runtime](subsystems/runtime.md) | L5 | 176 | 247 | 2334 | 56354 | 18 | 32 | 198 |
| [Hosts, CLI, serving, and developer tools](subsystems/tooling.md) | L6 | 99 | 113 | 1710 | 40882 | 18 | 0 | 221 |
