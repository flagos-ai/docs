# Weight quantization (L1)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L2"]
  n1["L4"]
  n2["L6"]
  n3["flagmega.weight_quantization"]
  n0 -->|1| n3
  n1 -->|4| n3
  n2 -->|2| n3
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

No matching entries.

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/weight_quantization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1) | `flagmega.weight_quantization` | 110 | 0 | 6 | 7 | 0 | 3 |

## Module inventory

??? note "src/flagmega/weight_quantization.py"

    [`src/flagmega/weight_quantization.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

    Weight-only int8 storage for the C++ cpu-worker/v1 route.

    **Functions and methods**

    - [`validate_weight_quantization(value: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L17) · C901 2
    - [`uses_int8_weights(module) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L24) · C901 1
    - [`packed_k_major_tiles(buffer) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L28) · C901 3 · Return (k_groups, n_groups) when a buffer holds k_major_n8_k16 weights.
    - [`int8_weight_buffers(module, buffers) -> tuple[object, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L45) · C901 2 · Packed k-major readonly buffers consumed by a TIR kernel call.
    - [`quantize_rows(weights)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L59) · C901 1 · Symmetric per-row int8: scale = max|row| / 127, round half to even.
    - [`encode_packed_weight_int8(raw: memoryview, k_groups: int, n_groups: int) -> tuple[bytes, bytes]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L73) · C901 2 · Encode a packed BF16 weight buffer as int8 tiles plus FP32 row scales.
