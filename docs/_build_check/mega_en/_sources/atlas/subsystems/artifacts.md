# Artifacts (L4)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L0"]
  n1["L1"]
  n2["L2"]
  n3["L5"]
  n4["L6"]
  n5["flagmega.artifacts"]
  n6["flagmega.artifacts.cache_admission"]
  n7["flagmega.artifacts.host_q8_0"]
  n8["flagmega.artifacts.host_staging"]
  n9["flagmega.artifacts.manifest"]
  n10["flagmega.artifacts.materialized_source"]
  n11["flagmega.artifacts.module"]
  n12["flagmega.artifacts.multi_bucket"]
  n13["flagmega.artifacts.program_sources"]
  n14["flagmega.artifacts.rdata"]
  n15["flagmega.artifacts.reader"]
  n16["flagmega.artifacts.readonly_layout"]
  n17["flagmega.artifacts.serve_package"]
  n18["flagmega.artifacts.source_layout"]
  n19["flagmega.artifacts.source_verification"]
  n20["flagmega.artifacts.speculative"]
  n21["flagmega.artifacts.triton_source"]
  n3 -->|1| n8
  n3 -->|9| n9
  n3 -->|3| n13
  n3 -->|2| n14
  n3 -->|1| n15
  n3 -->|2| n18
  n4 -->|5| n5
  n4 -->|7| n9
  n4 -->|1| n12
  n4 -->|1| n13
  n4 -->|1| n14
  n4 -->|6| n15
  n4 -->|5| n17
  n4 -->|2| n18
  n5 -->|1| n6
  n5 -->|1| n9
  n5 -->|1| n11
  n5 -->|1| n14
  n5 -->|1| n15
  n5 -->|1| n17
  n6 -->|1| n0
  n6 -->|1| n9
  n6 -->|1| n14
  n6 -->|1| n18
  n6 -->|1| n19
  n7 -->|1| n0
  n7 -->|1| n2
  n7 -->|1| n9
  n7 -->|1| n19
  n8 -->|3| n0
  n8 -->|6| n1
  n8 -->|1| n2
  n8 -->|1| n7
  n8 -->|1| n9
  n8 -->|1| n19
  n9 -->|3| n0
  n9 -->|1| n1
  n9 -->|1| n14
  n9 -->|1| n18
  n10 -->|1| n0
  n10 -->|6| n1
  n10 -->|1| n2
  n10 -->|1| n14
  n10 -->|1| n19
  n11 -->|2| n0
  n11 -->|6| n1
  n11 -->|3| n2
  n11 -->|1| n8
  n11 -->|1| n9
  n11 -->|1| n12
  n11 -->|1| n14
  n11 -->|1| n15
  n11 -->|1| n18
  n12 -->|1| n0
  n12 -->|7| n1
  n12 -->|1| n2
  n13 -->|1| n2
  n14 -->|3| n0
  n14 -->|11| n1
  n14 -->|4| n2
  n14 -->|1| n10
  n14 -->|1| n18
  n14 -->|1| n19
  n15 -->|1| n0
  n15 -->|6| n1
  n15 -->|9| n2
  n15 -->|1| n8
  n15 -->|1| n9
  n15 -->|1| n12
  n15 -->|1| n13
  n15 -->|1| n14
  n15 -->|1| n17
  n15 -->|1| n18
  n15 -->|1| n21
  n16 -->|1| n0
  n16 -->|1| n1
  n16 -->|1| n14
  n17 -->|1| n0
  n17 -->|6| n1
  n17 -->|1| n2
  n17 -->|1| n8
  n17 -->|1| n9
  n17 -->|1| n14
  n17 -->|1| n15
  n17 -->|1| n18
  n17 -->|1| n20
  n18 -->|2| n0
  n18 -->|10| n1
  n18 -->|1| n9
  n18 -->|1| n10
  n18 -->|1| n14
  n18 -->|1| n19
  n19 -->|2| n0
  n20 -->|2| n0
  n20 -->|1| n9
  n21 -->|1| n0
  n21 -->|3| n2
  n21 -->|1| n9
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_ArtifactSection["ArtifactSection"]
  C0_ArtifactSection : +name
  C0_ArtifactSection : +kind
  C0_ArtifactSection : +path
  C0_ArtifactSection : +nbytes
  C0_ArtifactSection : +sha256
  C0_ArtifactSection : +to_data()
  C0_ArtifactSection : +from_data()
  class C1_VerifiedBucket["VerifiedBucket"]
  C1_VerifiedBucket : +spec
  C1_VerifiedBucket : +manifest
  C1_VerifiedBucket : +module
  C1_VerifiedBucket : +package
  class C2_VerifiedCppProgram["VerifiedCppProgram"]
  C2_VerifiedCppProgram : +id
  C2_VerifiedCppProgram : +tokens
  C2_VerifiedCppProgram : +manifest
  C2_VerifiedCppProgram : +module
  class C3_VerifiedCppProgramBundle["VerifiedCppProgramBundle"]
  C3_VerifiedCppProgramBundle : +decode_id
  C3_VerifiedCppProgramBundle : +programs
  class C4_VerifiedMultiBucketPackage["VerifiedMultiBucketPackage"]
  C4_VerifiedMultiBucketPackage : +abi
  C4_VerifiedMultiBucketPackage : +buckets
  class C5_ServeExportResult["ServeExportResult"]
  C5_ServeExportResult : +source_dir
  C5_ServeExportResult : +output_dir
  C5_ServeExportResult : +file_count
  C5_ServeExportResult : +total_bytes
  C5_ServeExportResult : +manifest_bytes
  C5_ServeExportResult : +rdata_bytes
  C5_ServeExportResult : +to_dict()
  class C6__FrozenDict["_FrozenDict"]
  C6__FrozenDict : +__setitem__
  C6__FrozenDict : +__delitem__
  C6__FrozenDict : +clear
  C6__FrozenDict : +pop
  C6__FrozenDict : +popitem
  C6__FrozenDict : +setdefault
  class C7__FrozenList["_FrozenList"]
  C7__FrozenList : +__setitem__
  C7__FrozenList : +__delitem__
  C7__FrozenList : +append
  C7__FrozenList : +clear
  C7__FrozenList : +extend
  C7__FrozenList : +insert
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/artifacts/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1) | `flagmega.artifacts` | 50 | 0 | 1 | 5 | 6 | 2 |
| [`src/flagmega/artifacts/cache_admission.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L1) | `flagmega.artifacts.cache_admission` | 148 | 0 | 3 | 1 | 5 | 18 |
| [`src/flagmega/artifacts/host_q8_0.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_q8_0.py#L1) | `flagmega.artifacts.host_q8_0` | 99 | 0 | 2 | 1 | 4 | 8 |
| [`src/flagmega/artifacts/host_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1) | `flagmega.artifacts.host_staging` | 483 | 0 | 14 | 4 | 13 | 15 |
| [`src/flagmega/artifacts/manifest.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1) | `flagmega.artifacts.manifest` | 228 | 1 | 10 | 26 | 6 | 8 |
| [`src/flagmega/artifacts/materialized_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L1) | `flagmega.artifacts.materialized_source` | 790 | 4 | 25 | 2 | 10 | 12 |
| [`src/flagmega/artifacts/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L1) | `flagmega.artifacts.module` | 670 | 0 | 15 | 1 | 17 | 16 |
| [`src/flagmega/artifacts/multi_bucket.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L1) | `flagmega.artifacts.multi_bucket` | 205 | 0 | 8 | 3 | 9 | 11 |
| [`src/flagmega/artifacts/program_sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1) | `flagmega.artifacts.program_sources` | 11 | 0 | 0 | 5 | 1 | 0 |
| [`src/flagmega/artifacts/rdata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1) | `flagmega.artifacts.rdata` | 1798 | 5 | 59 | 12 | 21 | 17 |
| [`src/flagmega/artifacts/reader.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1) | `flagmega.artifacts.reader` | 687 | 4 | 20 | 10 | 24 | 16 |
| [`src/flagmega/artifacts/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/readonly_layout.py#L1) | `flagmega.artifacts.readonly_layout` | 44 | 0 | 1 | 0 | 3 | 8 |
| [`src/flagmega/artifacts/serve_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1) | `flagmega.artifacts.serve_package` | 1959 | 3 | 40 | 7 | 14 | 18 |
| [`src/flagmega/artifacts/source_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1) | `flagmega.artifacts.source_layout` | 1136 | 0 | 47 | 10 | 16 | 16 |
| [`src/flagmega/artifacts/source_verification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1) | `flagmega.artifacts.source_verification` | 113 | 0 | 7 | 6 | 2 | 5 |
| [`src/flagmega/artifacts/speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/speculative.py#L1) | `flagmega.artifacts.speculative` | 70 | 0 | 2 | 1 | 3 | 7 |
| [`src/flagmega/artifacts/triton_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L1) | `flagmega.artifacts.triton_source` | 174 | 0 | 10 | 1 | 5 | 15 |

## Module inventory

??? note "src/flagmega/artifacts/__init__.py"

    [`src/flagmega/artifacts/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)

    **Functions and methods**

    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L43) · C901 2

    **Internal imports**

    - [`flagmega.artifacts.cache_admission`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.module`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)

??? note "src/flagmega/artifacts/cache_admission.py"

    [`src/flagmega/artifacts/cache_admission.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L1)

    Explicit proof-based admission of immutable cache inputs after remounts.

    **Functions and methods**

    - [`_key(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L24) · C901 1
    - [`rebind_rdata_cache_entry(module, checkpoint, cache_dir, historical_key_data) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L28) · C901 18 · Publish a cache identity using verified, unchanged checkpoint content.
    - [`_verify_admission_source_digests(old_checkpoint, new_checkpoint, index, checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/cache_admission.py#L118) · C901 8

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/artifacts/host_q8_0.py"

    [`src/flagmega/artifacts/host_q8_0.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_q8_0.py#L1)

    Cache checkpoint host tables as interleaved ggml Q8_0 blocks.

    **Functions and methods**

    - [`_convert(target, paths, records, width, *, fp8)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_q8_0.py#L17) · C901 5
    - [`snapshot_q8_0_table(checkpoint, paths, records, width, nbytes, name, target, *, fp8=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_q8_0.py#L52) · C901 8 · Publish a hard link to a verified, checkpoint-keyed Q8_0 conversion.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator.providers.nn.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/nn/quantized.py#L1)

??? note "src/flagmega/artifacts/host_staging.py"

    [`src/flagmega/artifacts/host_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1)

    Package and verify the byte ranges needed for host-staged n-gram lookup.

    **Functions and methods**

    - [`_object_list(value, label)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L35) · C901 2
    - [`_generic_tables(metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L41) · C901 6 · Read the descriptor-shaped IR metadata, with paths to checkpoint sources.
    - [`_descriptor(config, sources, tables, embedding=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L65) · C901 1
    - [`_pack_q8_0_host_staging(module, checkpoint, destination, directory, config, paths, tables, embedding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L70) · C901 6
    - [`_pack_gguf_host_staging(module, destination, directory, config, paths, tables, embedding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L108) · C901 11 · Extract only the referenced GGUF embedding/PLE byte slices into self-contained host_tables/*.bin.
    - [`pack_host_staging(module, checkpoint: CheckpointStorage, destination, *, require_reflink=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L169) · C901 15
    - [`_integers(values, count, *, minimum=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L241) · C901 1
    - [`_validate_descriptor(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L246) · C901 13
    - [`_validate_token_embedding(embedding, sources, vocab, table_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L305) · C901 3
    - [`_validate_table_shards(table, sources, used_sources, row_bytes, fp8, q8_0, sizes, offsets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L330) · C901 8
    - [`_verify_host_staging_entry_shape(module, entry, parameters, tables, embedding, descriptor, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L359) · C901 7
    - [`verify_host_staging_abi(module, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L391) · C901 13
    - [`verify_host_staging_payload(artifact, sources)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L455) · C901 4
    - [`verify_host_staging(artifact, descriptor, sections_by_name, *, verify_payload=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L464) · C901 7

    **Internal imports**

    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.artifacts.host_q8_0`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_q8_0.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.schemas.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/host_staging.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/artifacts/manifest.py"

    [`src/flagmega/artifacts/manifest.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)

    Versioned, content-addressed sections in a FlagMega artifact.

    **Classes**

    - [`ArtifactSection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L27) · One immutable file and its kind-specific SHA-256 content identity.
        - Fields `name: str`, `kind: str`, `path: str`, `nbytes: int`, `sha256: str`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L36) · C901 4
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L45) · C901 1
        - [`from_data(cls, data: object) -> ArtifactSection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L55) · C901 3

    **Functions and methods**

    - [`record_section(root: str | Path, path: str | Path, *, name: str, kind: str, known_sha256: str | None=None, known_nbytes: int | None=None) -> ArtifactSection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L70) · C901 6 · Record one immutable artifact section.
    - [`parse_sections(data: object, *, allow_shared_programs: bool=False) -> tuple[ArtifactSection, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L111) · C901 6
    - [`verify_sections(root: str | Path, sections: tuple[ArtifactSection, ...], *, defer_hashes: frozenset[str]=frozenset()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L130) · C901 8 · Verify manifest sections, optionally delegating named hashes downstream.
    - [`section_map(sections: tuple[ArtifactSection, ...]) -> dict[str, ArtifactSection]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L169) · C901 1
    - [`require_sections(sections: Mapping[str, ArtifactSection], required: Mapping[str, str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L173) · C901 4
    - [`module_abi(module: IRModule) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L187) · C901 2 · Return the runtime-visible function/type contract, independent of codegen.
    - [`write_json_atomic(path: str | Path, value: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L211) · C901 1

    **Internal imports**

    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/artifacts/materialized_source.py"

    [`src/flagmega/artifacts/materialized_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L1)

    Verified reuse of complete, previously materialized readonly outputs.

    **Classes**

    - [`_FrozenDict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L74) · Bases `dict`
        - Fields `__setitem__ = _deny`, `__delitem__ = _deny`, `clear = _deny`, `pop = _deny`, `popitem = _deny`, `setdefault = _deny`, `update = _deny`, `__ior__ = _deny`
        - [`_deny(self, *args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L75) · C901 1
        - [`__deepcopy__(self, memo)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L78) · C901 1
    - [`_FrozenList`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L83) · Bases `list`
        - Fields `__setitem__ = _deny`, `__delitem__ = _deny`, `append = _deny`, `clear = _deny`, `extend = _deny`, `insert = _deny`, `pop = _deny`, `remove = _deny`, `reverse = _deny`, `sort = _deny`, `__iadd__ = _deny`, `__imul__ = _deny`
        - [`_deny(self, *args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L84) · C901 1
        - [`__deepcopy__(self, memo)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L91) · C901 1
    - [`RecipeGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L196) · One typed/effect/signature pass over the shared recipe DAG.
        - [`__init__(self, recipes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L198) · C901 12
        - [`__setattr__(self, name, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L277) · C901 1
    - [`VerifiedMaterializedSource`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L329) · Created only after verifying lineage, typed closure, and source identity.
        - [`__init__(self, token, *, path, identity, table, graph, owners, checkpoint_identity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L331) · C901 1
        - [`__setattr__(self, name, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L342) · C901 1
        - [`source_file_digest(self, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L346) · C901 1

    **Functions and methods**

    - [`_freeze(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L96) · C901 3
    - [`require(condition, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L104) · C901 2
    - [`digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L109) · C901 1
    - [`read_pinned_json(pin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L115) · C901 1
    - [`numerical_contract(root=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L126) · C901 5
    - [`_verify_numerical_contract(recorded: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L158) · C901 1
    - [`_literal(node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L169) · C901 2
    - [`_dense_type(t)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L184) · C901 2
    - [`physical(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L282) · C901 2
    - [`module_owners(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L312) · C901 2
    - [`verify_materialized_source(prior_module, checkpoint, *, lineage_pin, prior_manifest_pin)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L356) · C901 2 · Admit existing qualified normal-writer lineage, never (path,digest) trust.
    - [`build_materialized_program(buffer, old)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L497) · C901 1
    - [`_prove(module, table, old_graph)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L517) · C901 3
    - [`prove_output_reuse(current_module, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L556) · C901 2
    - [`_validate_embedded_lineage(table)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L566) · C901 2 · Recheck every factory evidence edge after serialization and relocation.
    - [`validate_materialized_source_table(index, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L659) · C901 5

    **Internal imports**

    - [`flagmega.abi.package.materialization_contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/materialization_contract.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/artifacts/module.py"

    [`src/flagmega/artifacts/module.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L1)

    Stable FlagMega compiler artifact with a strict section/ABI manifest.

    **Functions and methods**

    - [`_registered_codegen_backend(name: str, backend: CodegenBackend | None=None) -> CodegenBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L90) · C901 4
    - [`write_artifact(module: IRModule, output_dir: str | Path, *, target: str, checkpoint: CheckpointStorage | None=None, emit_executable: bool=False, emit_source: bool=False, codegen_backend: str='triton', backend: CodegenBackend | None=None, backend_options: Mapping[str, object] | None=None, cpp_max_registers: int | None=None, cpp_operator_profile: str | None=None, cpp_build_library: bool=True, triton_trace=None, readonly_layout_policy=None, dumper: Dumper | None=None, rdata_cache_dir: str | Path | None=None, readonly_source=None, require_reflink: bool=False, expert_bank_manifest: str | Path | None=None, expert_bank_grid: str | Path | None=None, expert_bank_pins: Mapping[str, object] | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L101) · C901 16 · Write an artifact, optionally requiring payload clones to share extents.
    - [`_readonly_sections(destination, rdata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L264) · C901 4
    - [`write_multi_bucket_artifact(result, output_dir: str | Path, *, target: str, checkpoint: CheckpointStorage | None=None, codegen_backend: str='triton', backend: CodegenBackend | None=None, backend_options: Mapping[str, object] | None=None, rdata_cache_dir: str | Path | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L282) · C901 15 · Emit executable bucket packages over one verified readonly byte layout.
    - [`_write_bucket_package(destination, bucket, backend, target, options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L391) · C901 1
    - [`_publish_bucket_sources(destination, bucket_dir, relative, backend, codegen, extra)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L421) · C901 3
    - [`_share_program(destination, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L438) · C901 3
    - [`_pack_expert_assets(module, bank, checkpoint, destination, emit_executable, target, backend, expert_bank_manifest, expert_bank_grid, expert_bank_pins, require_reflink)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L452) · C901 6
    - [`_write_package_abi(destination, module, backend, *, relative='package_abi.json')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L479) · C901 2
    - [`_write_launch_abi(destination, module, codegen, *, relative='program_abi.json')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L489) · C901 3
    - [`_record_codegen_sections(destination, backend, codegen, extra_sections)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L503) · C901 3
    - [`refresh_artifact_codegen(path: str | Path, *, dumper: Dumper | None=None, backend: CodegenBackend | None=None, kernel_rewrite: Callable[[IRModule], Sequence[KernelDefinition]] | None=None, target: str | None=None, input_ir: str | Path | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L511) · C901 16 · Re-render kernels while retaining the artifact's closed readonly snapshot.
    - [`_rewrite_refresh_kernels(module, kernel_rewrite)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L603) · C901 5
    - [`_refresh_triton_buckets(artifact, manifest, package, backend, dumper, before, *, input_ir, kernel_rewrite)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L622) · C901 5
    - [`_verify_refresh_readonly(artifact, manifest, original, replacement)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/module.py#L656) · C901 6

    **Internal imports**

    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)
    - [`flagmega.artifacts.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.multi_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/artifacts/multi_bucket.py"

    [`src/flagmega/artifacts/multi_bucket.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L1)

    Shared writer and reader checks for the multi-bucket executable ABI.

    **Functions and methods**

    - [`bucket_path(bucket_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L21) · C901 2
    - [`bucket_abi_facts(spec, module, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L28) · C901 5
    - [`workspace_layout(module, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L68) · C901 11
    - [`verify_shared_staging_requests(anchor, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L115) · C901 3
    - [`external_shape_contract(source, module, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L126) · C901 5 · Bind source-level symbols to the actual positional entry tensor ABI.
    - [`bucket_external_arguments(module, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L145) · C901 3
    - [`external_dim_bounds(arguments)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L164) · C901 1
    - [`verify_external_shape_contract(arguments, spec, module, codegen)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L172) · C901 9

    **Internal imports**

    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.leaves`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/leaves.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)

??? note "src/flagmega/artifacts/program_sources.py"

    [`src/flagmega/artifacts/program_sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)

    Validate the source files and exported entries of a Triton package.

    **Internal imports**

    - [`flagmega.abi.programs.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/contracts.py#L1)

??? note "src/flagmega/artifacts/rdata.py"

    [`src/flagmega/artifacts/rdata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)

    Deterministic readonly-data image packing for bufferized FlagMega IR.

    **Classes**

    - [`_MaterializationBudget`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L604) · Bound concurrent recipe storage, even when one recipe exceeds the budget.
        - [`__init__(self, nbytes=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L607) · C901 8
        - [`reserve(self, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L651) · C901 1
    - [`_MappedChunkWriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1206) · Hash the same bounded, immutable bytes passed to positioned writes.
        - [`__init__(self, image, segment_base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1209) · C901 1
        - [`seek(self, position)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1215) · C901 1
        - [`write(self, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1218) · C901 2
    - [`_StripedImage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1232) · Construct disjoint physical extents without one inode's allocation lock.
        - [`__init__(self, stream, nbytes, *, preallocate=True, require_reflink=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1239) · C901 1
        - [`__enter__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1250) · C901 1
        - [`__exit__(self, *args)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1253) · C901 2
        - [`write_at(self, position, raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1259) · C901 5
        - [`assemble(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1287) · C901 2
    - [`_FileWindow`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1523) · Expose a byte range of a file as if it were the complete file.
        - [`__init__(self, path: Path, offset: int, nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1531) · C901 1
        - [`open(self, mode: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1537) · C901 2
    - [`_BoundedStream`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1547) · A read-only stream that stops at a fixed number of bytes.
        - [`__init__(self, stream, nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1550) · C901 1
        - [`read(self, size: int=-1) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1554) · C901 2
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1562) · C901 1
        - [`__enter__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1565) · C901 1
        - [`__exit__(self, *exc_info) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1568) · C901 1

    **Functions and methods**

    - [`write_json_atomic(path: str | Path, value: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L96) · C901 1
    - [`iter_numpy_materialized_constant_assets(*args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L100) · C901 1
    - [`materialize_numpy_recipe(*args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L106) · C901 1
    - [`_source_tensor(checkpoint, buffer, module=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L112) · C901 3 · Load a readonly buffer's contents from its checkpoint source(s).
    - [`_replay_bank_field(checkpoint, buffer, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L136) · C901 3 · Assemble a fused buffer by replaying its bank field's own program.
    - [`pack_rdata(module: IRModule, checkpoint: CheckpointStorage, output_dir: str | Path, *, cache_dir: str | Path | None=None, readonly_source=None, require_reflink: bool=False, source_layout: bool=True) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L189) · C901 5 · Pack readonly data, optionally reusing a trusted local build cache.
    - [`_pack_rdata_uncached(module: IRModule, checkpoint: CheckpointStorage, output_dir: str | Path, *, readonly_source=None, require_reflink=False, source_layout=True, source_snapshot_dir=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L232) · C901 16
    - [`_direct_buffer_ranges(checkpoint, readonly_source, recipe_output_order, requested_outputs, module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L406) · C901 7
    - [`_pack_chip_segments(stream, module, checkpoint, buffers, direct_ranges, evaluated_outputs, recipe_outputs, segment_nbytes, chip_count, *, virtual_outputs=frozenset(), virtual_ranges=None, require_reflink=False, int8_keys=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L427) · C901 13 · Write one chip-local image segment per launch chip.
    - [`_write_chip_segment_buffers(module, evaluated_outputs, image, chip_count, workers, failed, buffer_by_key, budget, checkpoint, storage_reader, write_source, buffers, entries_by_key, virtual_outputs, direct_ranges, recipe_outputs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L533) · C901 13
    - [`_recipe_storage_budget(recipe, buffers, chip_count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L664) · C901 4
    - [`_write_chip_sharded_buffer(stream, buffer, array, chip, segment_base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L683) · C901 6
    - [`_extract_local_shard(array, descriptor, component_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L712) · C901 6
    - [`_as_numpy_array(value, buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L751) · C901 1
    - [`_range_numpy_array(buffer, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L771) · C901 1
    - [`_rdata_cache_key(module: IRModule, checkpoint: CheckpointStorage, *, source_layout=True) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L790) · C901 2
    - [`_rdata_cache_key_data(module: IRModule, checkpoint: CheckpointStorage, *, source_layout=True) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L798) · C901 6
    - [`_pack_rdata_cached(module: IRModule, checkpoint: CheckpointStorage, output_dir: str | Path, cache_root: Path, cache_key: str, *, readonly_source=None, require_reflink=False, source_layout=True) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L873) · C901 17
    - [`_verified_snapshot_identity(path: Path, expected: str, *, require_existing=False) -> tuple[int, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L967) · C901 4 · Use an unchanged-file receipt, auditing unknown cache versions once.
    - [`_load_rdata_cache_entry(entry: Path, cache_key: str) -> dict[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L979) · C901 6
    - [`_pack_in_offset_order(stream, module, checkpoint, buffers, direct_ranges, evaluated_outputs, recipe_outputs, image_nbytes, int8_keys=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1013) · C901 10
    - [`_pack_with_post_hash(stream, module, checkpoint, by_key, direct_ranges, evaluated_outputs, recipe_outputs, int8_keys=frozenset())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1075) · C901 6
    - [`_buffer_pieces(buffer, raw: memoryview, int8: bool) -> tuple[tuple[int, memoryview], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1111) · C901 3 · Return (buffer-relative offset, bytes) runs covering one readonly buffer.
    - [`_write_rdata_entry(stream, buffer, tensor, *, image_hasher=None, int8=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1126) · C901 5
    - [`_write_rdata_range(stream, buffer, source: TensorByteRange, *, image_hasher=None) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1148) · C901 7
    - [`_hash_zeros(hasher, nbytes: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1189) · C901 2
    - [`_write_all(stream, raw: memoryview) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1197) · C901 3
    - [`_zero_chunks(offset, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1305) · C901 2
    - [`_rdata_entry(buffer, *, int8=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1312) · C901 1
    - [`_checkpoint_storage_key(module: IRModule, output: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1325) · C901 8 · Trace a frozen byte-preserving view to one checkpoint tensor.
    - [`read_rdata_index(path: str | Path) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1361) · C901 5 · Read an rdata index's metadata without hashing the image.
    - [`verify_rdata(path: str | Path, *, module: IRModule | None=None, segment: int | None=None, verify_image_bytes: bool=True, reuse_source_proofs: bool=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1382) · C901 14 · Verify a packed rdata image, optionally only the caller's chip segment.
    - [`_verify_rdata_index_entries(index, segment_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1453) · C901 10
    - [`_verify_segment_hashes(image: Path, index: Mapping[str, object], ranges: list[tuple[int, int, str, str]], segment: int, segment_nbytes: int, chip_count: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1487) · C901 3 · Verify one chip segment's digest and the entries it contains.
    - [`_segment_content_digest(index: Mapping[str, object]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1572) · C901 7 · Identify payload content from its complete ordered segment coverage.
    - [`_chunk_segment_digest(chunks, segment_nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1606) · C901 7
    - [`_verify_chunk_hashes(image, index, segment)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1627) · C901 5
    - [`_stream_digest(image) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1647) · C901 2
    - [`_segment_digests(image: Path, segment_nbytes: int, chip_count: int) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1655) · C901 2 · Hash disjoint chip windows once, with bounded memory per worker.
    - [`_verify_image_hashes(image: Path, expected_image_hash: str, ranges: list[tuple[int, int, str, str]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1669) · C901 8 · Hash a potentially multi-gigabyte rdata image without materializing it.
    - [`_verify_module_contract(module: IRModule, index: Mapping[str, object], entries: list[object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1724) · C901 9
    - [`_tensor_buffer(tensor) -> memoryview`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1778) · C901 5

    **Internal imports**

    - [`flagmega.artifacts.materialized_source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.evaluator`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/__init__.py#L1)
    - [`flagmega.evaluator.backends.numpy_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/numpy_backend.py#L1)
    - [`flagmega.evaluator.backends.torch_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/backends/torch_backend.py#L1)
    - [`flagmega.evaluator.core.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/core/context.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.builtin.parameter_bank`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/builtin/parameter_bank.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/artifacts/reader.py"

    [`src/flagmega/artifacts/reader.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)

    Read and verify packaged IR, source and storage without bootstrapping a compiler.

    **Classes**

    - [`VerifiedBucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L352)
        - Fields `spec: ShapeBucketSpec`, `manifest: dict`, `module: IRModule`, `package: VerifiedExecutionPackage`
    - [`VerifiedMultiBucketPackage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L360)
        - Fields `abi: dict`, `buckets: tuple[VerifiedBucket, ...]`
    - [`VerifiedCppProgram`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L366)
        - Fields `id: str`, `tokens: int`, `manifest: dict`, `module: object`
    - [`VerifiedCppProgramBundle`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L374)
        - Fields `decode_id: str`, `programs: tuple[VerifiedCppProgram, ...]`

    **Functions and methods**

    - [`load_artifact(path: str | Path, *, verify_rdata_payload: bool=True, backend: CodegenBackend | None=None, expert_bank_pins: Mapping[str, object] | None=None) -> tuple[dict[str, object], IRModule]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L80) · C901 1 · Read verified artifact metadata and its trusted Python IR checkpoint.
    - [`_supports_expert_bank(backend_name, target, backend)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L91) · C901 2
    - [`_verify_launch_section(artifact, manifest, module, sections, records, *, required)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L97) · C901 11
    - [`_image_kind(digest_kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L133) · C901 2
    - [`_verify_codegen_artifact(artifact, manifest, module, backend_name, sections)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L139) · C901 12
    - [`verify_executable(artifact, manifest, module, backend_name, sections, backend=None, *, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L170) · C901 3
    - [`_verify_executable_abi(artifact, manifest, module, backend_name, sections, records, *, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L183) · C901 16
    - [`read_artifact_manifest(artifact: Path) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L233) · C901 4
    - [`_read_artifact(path: str | Path, *, verify_rdata_payload: bool=True, backend: CodegenBackend | None=None, expert_bank_pins: Mapping[str, object] | None=None, trust_verified: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L246) · C901 15 · Load and verify an artifact's manifest, sections and IR.
    - [`verify_artifact(path, *, backend=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L379) · C901 1 · Verify all sections and executable contracts of a v2 or v3 artifact.
    - [`verify_multi_bucket_artifact(path, *, backend=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L384) · C901 1
    - [`_read_multi_bucket(artifact, manifest, *, verify_rdata_payload, backend, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L390) · C901 2
    - [`_verify_multi_bucket(artifact, manifest, verify_rdata_payload, backend, *, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L399) · C901 16
    - [`_verify_shared_staging(artifact, manifest, anchor, buckets, by_name, bank_sections, verify_rdata_payload, backend)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L488) · C901 8
    - [`_verify_bucket(artifact, parent, declaration, spec, descriptor, abi, backend, *, trust_verified=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L508) · C901 13
    - [`_verify_artifact_section_contract(rdata_descriptor, manifest, backend, by_name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L556) · C901 15
    - [`_readonly_required_sections(descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L594) · C901 1
    - [`_verify_readonly_artifact_sections(rdata, by_name, artifact, module, verify_rdata_payload)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L598) · C901 12
    - [`_load_ir(path: Path, *, verify: bool=True) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L640) · C901 3
    - [`_verify_manifest_module_contract(manifest: Mapping[str, object], module: IRModule, *, trust_verified: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L649) · C901 14

    **Internal imports**

    - [`flagmega.abi.formats.q8_0.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/q8_0/schedule.py#L1)
    - [`flagmega.abi.memory.readonly_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/memory/readonly_layout.py#L1)
    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.abi.native.program_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_validation.py#L1)
    - [`flagmega.abi.package.launch_attestation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/launch_attestation.py#L1)
    - [`flagmega.abi.package.package_descriptor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_descriptor.py#L1)
    - [`flagmega.abi.package.package_plan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/package_plan.py#L1)
    - [`flagmega.abi.programs.sequence_launch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/sequence_launch.py#L1)
    - [`flagmega.abi.programs.validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/validation.py#L1)
    - [`flagmega.artifacts.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.multi_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L1)
    - [`flagmega.artifacts.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.artifacts.triton_source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.types.distributed_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_storage.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/artifacts/readonly_layout.py"

    [`src/flagmega/artifacts/readonly_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/readonly_layout.py#L1)

    Relocate readonly allocations while preserving typed views and bank rows.

    **Functions and methods**

    - [`relocate_readonly(module, offsets, *, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/readonly_layout.py#L13) · C901 8

    **Internal imports**

    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/artifacts/serve_package.py"

    [`src/flagmega/artifacts/serve_package.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)

    Minimal serve-only binary artifact format (flagmega.serve-artifact/v1).

    **Classes**

    - [`ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L142) · Summary of exporting a minimal serve-only binary artifact.
        - Fields `source_dir: Path`, `output_dir: Path`, `file_count: int`, `total_bytes: int`, `manifest_bytes: int`, `rdata_bytes: int`, `artifact_schema: str = SERVE_ARTIFACT_SCHEMA`
        - [`to_dict(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L153) · C901 1
    - [`ServeBufferPlanProxy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L165) · Minimal buffer-plan object reconstructed in &lt;1 ms from serve manifest JSON.
        - [`__init__(self, data: Mapping[str, Any], *, expert_bank_data: Mapping[str, Any] | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L168) · C901 6
    - [`ServeIRModuleProxy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L273) · Minimal IR module proxy reconstructed from serve manifest JSON (zero IR Python exec).
        - Fields `is_serve_artifact = True`
        - [`__init__(self, data: Mapping[str, Any], plan_data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L278) · C901 1

    **Functions and methods**

    - [`_ir_type_from_data(data: Mapping[str, Any]) -> IRType`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L232) · C901 8
    - [`_byte_addresses(program: Mapping[str, Any], shape: Sequence[int], maps: Sequence[Any], start: int, count: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L313) · C901 5
    - [`materialize_dense_rdata(src_assets: Path, dst_rdata_path: Path, module: Any, *, chip: int=0, trust_verified: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L348) · C901 15 · Bake rdata physical chunks and all assets/sources/ programs into one flat dense rdata.bin.
    - [`_plain_json(value: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L457) · C901 4
    - [`_link_or_copy(src: Path, dst: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L468) · C901 3
    - [`_sanitize_host_staging_tables(raw: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L478) · C901 3 · Strip build-host absolute file paths from host_staging_tables before export/comparison.
    - [`_validate_prog_id(prog_id: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L489) · C901 2
    - [`_extract_serve_ir_and_plan(module: Any, *, zeroed_views: Mapping[str, Sequence[Sequence[int]]] | None=None) -> tuple[dict[str, Any], dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L501) · C901 9
    - [`_strip_codegen_for_serve(codegen: Mapping[str, Any], runtime_facts: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L612) · C901 11
    - [`_common_leading_rdata_bytes(indices: Sequence[Mapping[str, Any]], *, granularity: int=2 << 20) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L681) · C901 3
    - [`_copy_slice_and_hash(src: Path, dst: Path, start: int, nbytes: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L691) · C901 3
    - [`_hash_slice(src: Path, start: int, nbytes: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L707) · C901 3
    - [`_is_riscv_elf_header(header: bytes) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L721) · C901 1
    - [`_copy_binary_assets(src_root: Path, dst_root: Path, manifest: Mapping[str, Any], *, multi_bucket_package: Any | None=None, skip_primary_library: bool=False) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L731) · C901 18
    - [`_program_token_count(module: Any) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L804) · C901 2
    - [`_assert_disjoint_paths(dst_root: Path, sources: Sequence[Path]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L815) · C901 3 · Reject equal or nested output/input paths before touching any files.
    - [`_replace_directory_atomically(stage_dir: Path, dst_root: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L825) · C901 6 · Commit a verified staging directory into ``dst_root``, restoring any prior path on failure.
    - [`_dflash2_export_sources(checkpoint, vocab, dst_root, source_manifest, anchor_module, package)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L844) · C901 4
    - [`write_serve_artifact(source_dir: str | Path, output_dir: str | Path, *, source_manifest: Mapping[str, Any], anchor_module: Any, multi_bucket_package: Any | None, bucket_runtime_facts: Mapping[str, Mapping[str, Any]], artifact_semantic_hash: str, extra_cpp_programs: Sequence[tuple[str, Path, Mapping[str, Any], Any, Mapping[str, Any]]]=(), dflash2_checkpoint: Path | None=None, dflash2_vocab: Path | None=None, verify: bool=True, trust_verified: bool=False) -> ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L860) · C901 17 · Write a minimal verified serve-only binary artifact (flagmega.serve-artifact/v1).
    - [`_verify_source_rdata_for_split(prog_id: str, prog_src: Path, *, trust_verified: bool) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1063) · C901 4
    - [`_extract_program_state_signature(module: Any, tokens: int, prog_id: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1087) · C901 8
    - [`_validate_cpp_bundle_compatibility(decode_module: Any, prog_module: Any, prog_id: str, prog_tokens: int, *, decode_manifest: Mapping[str, Any] | None=None, prog_manifest: Mapping[str, Any] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1124) · C901 9
    - [`_write_cpp_bundle_serve_artifact(decode_src_root: Path, dst_root: Path, *, source_manifest: Mapping[str, Any], decode_module: Any, decode_facts: Mapping[str, Any], extra_cpp_programs: Sequence[tuple[str, Path, Mapping[str, Any], Any, Mapping[str, Any]]], files: dict[str, dict[str, Any]], artifact_semantic_hash: str, verify: bool, trust_verified: bool=False) -> ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1173) · C901 17
    - [`extend_cpp_serve_bundle(source_bundle_dir: str | Path, output_dir: str | Path, *, existing_manifest: Mapping[str, Any], extra_cpp_programs: Sequence[tuple[str, Path, Mapping[str, Any], Any, Mapping[str, Any]]], verify: bool=True, trust_verified: bool=False) -> ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1351) · C901 16 · Append additional fixed-T C++ prefill programs to an existing C++ serve bundle.
    - [`verify_serve_file_entries(root: Path, files: Mapping[str, Any], *, verify_payloads: bool, trust_verified: bool, always_hash: frozenset[str]=frozenset(), required_files: Sequence[str]=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1515) · C901 10 · Verify every file record in a serve artifact manifest against disk size and SHA-256.
    - [`_verify_serve_cpp_libraries(root: Path, manifest: Mapping[str, Any], files: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1559) · C901 5
    - [`_build_serve_buckets(manifest: Mapping[str, Any], cubin_buckets: Mapping[str, Any] | None) -> tuple[ServeIRModuleProxy, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1574) · C901 8
    - [`_verify_cpp_codegen_descriptor(codegen: Any, files: Mapping[str, Any], context: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1611) · C901 10
    - [`_verify_cpp_program_entry(p_data: Mapping[str, Any], files: Mapping[str, Any], *, target: str, leading_rel: str, leading_nbytes: int, leading_sha: str, seen_tokens: set[int], seen_ids: set[str]) -> tuple[VerifiedCppProgram, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1647) · C901 8
    - [`_verify_cpp_zeroed_views(module: ServeIRModuleProxy, codegen: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1700) · C901 6
    - [`_require_cpp_bundle_staging(manifest: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1722) · C901 2
    - [`_verify_cpp_host_staging(manifest: Mapping[str, Any], files: Mapping[str, Any], modules: Sequence[ServeIRModuleProxy]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1727) · C901 8
    - [`_verify_single_cpp_serve_artifact(manifest: Mapping[str, Any], files: Mapping[str, Any]) -> tuple[dict[str, Any], ServeIRModuleProxy, None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1758) · C901 4
    - [`_verify_cpp_serve_artifact(manifest: Mapping[str, Any], files: Mapping[str, Any]) -> tuple[dict[str, Any], ServeIRModuleProxy, Any | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1780) · C901 12
    - [`_verify_cpp_serve_layout(root, manifest, files)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1849) · C901 3
    - [`_cpp_always_hash_libraries(manifest: Mapping[str, Any]) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1865) · C901 5
    - [`verify_serve_artifact(artifact_dir: str | Path, *, verify_payloads: bool=True, trust_verified: bool=False) -> tuple[dict[str, Any], ServeIRModuleProxy, Any | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1879) · C901 14 · Verify a flagmega.serve-artifact/v1 binary artifact and build lightweight runtime proxies.

    **Internal imports**

    - [`flagmega.abi.native.program_abi`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/program_abi.py#L1)
    - [`flagmega.artifacts.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/host_staging.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.artifacts.speculative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/speculative.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)

??? note "src/flagmega/artifacts/source_layout.py"

    [`src/flagmega/artifacts/source_layout.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)

    Source snapshots and byte-address programs for readonly tensor views.

    **Functions and methods**

    - [`canonical_json(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L82) · C901 1
    - [`json_sha256(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L86) · C901 1
    - [`strict_json_loads(raw)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L90) · C901 5
    - [`select_ranked_experts(counts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L105) · C901 4 · Reproduce the selection and the physical swap schedule from dense counts.
    - [`expert_pack_identity(manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L123) · C901 1
    - [`placement_binding_sha256(manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L129) · C901 1
    - [`expert_pack_pins(manifest, manifest_sha256)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L137) · C901 1 · Fields independently pinned in a ranked run receipt before export.
    - [`verify_expert_pack_pins(manifest, manifest_sha256, pins)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L146) · C901 5
    - [`_validate_ranked_files(files)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L161) · C901 5
    - [`_validate_pack_placement(manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L173) · C901 11
    - [`nvfp4_bank_tables(layout)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L219) · C901 4
    - [`pack_modelopt_expert_bank(artifact, bank, checkpoint, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L242) · C901 16 · Copy the per-expert code and scale ranges into immutable packed tiers.
    - [`expert_bank_request(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L312) · C901 1 · Build the compiler metadata from the original D1a packing manifest.
    - [`_read_expert_pack(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L318) · C901 11
    - [`validate_expert_bank_tables(manifest, layer_desc, expert_offsets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L355) · C901 4 · Verify every descriptor and offset against the packed placement.
    - [`_validate_expert_bank_tables(manifest, layer_desc, expert_offsets, block_bytes, encoding_ids, slot_bytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L371) · C901 9
    - [`_verify_expert_bank_layers(layer_desc, block_bytes, encoding_ids, by_key, slot_bytes, resident, ends, sizes, manifest, ranked, prefix_pairs, placement, pairs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L432) · C901 14
    - [`_verify_expert_pack_sources(manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L498) · C901 6
    - [`_verify_ranked_expert_offsets(expected, prefix_pairs, placement, layer, pairs, tiers, size, resident)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L524) · C901 8
    - [`_bank_asset_records(bank, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L553) · C901 3
    - [`_bank_sections(artifact, bank, descriptor, packing_schema)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L567) · C901 3
    - [`_verified_bank_tables(paths, descriptor, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L580) · C901 4
    - [`read_expert_bank_assets(artifact, descriptor, bank)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L595) · C901 1 · Resolve relocatable paths and read a verified, immutable table snapshot.
    - [`_read_bound_expert_bank(artifact, descriptor, bank, *, pins=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L601) · C901 6
    - [`verify_expert_bank_assets(artifact, descriptor, bank, sections, *, verify_images, pins=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L621) · C901 3
    - [`_verify_bank_images(paths, descriptor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L630) · C901 4
    - [`snapshot_expert_bank(artifact, bank, manifest_path, grid_path, *, require_reflink, pins=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L642) · C901 11 · Publish the verified bank roots as one immutable, relative generation.
    - [`_physical_byte_shape(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L687) · C901 1
    - [`_strip_views(nodes, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L695) · C901 6
    - [`_strides(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L713) · C901 1
    - [`_output_source(nodes, node)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L717) · C901 10 · Compose byte views and dense permutations without evaluating values.
    - [`build_program(buffer, nodes, output, range_getter)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L765) · C901 9 · Prove that the complete output is an address-only source composition.
    - [`prepare_programs(module, checkpoint, buffers, destination, *, readonly_source=None, require_reflink=False, source_snapshot_dir=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L801) · C901 8
    - [`_number_sources(programs, paths)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L833) · C901 3
    - [`_reference_programs(programs, checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L840) · C901 3 · Record the checkpoint files by absolute path and digest instead of snapshotting them into the artifact.
    - [`_snapshot_programs(programs, checkpoint, destination, *, require_reflink=False, source_snapshot_dir=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L857) · C901 12
    - [`source_file(root, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L914) · C901 7 · Path of one rdata source. A source is a snapshot inside the artifact ("path", relative to its assets) or, for a
    - [`source_name(source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L937) · C901 1
    - [`component_layouts(buffer, chip)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L941) · C901 7 · Yield dense byte-coordinate maps, in physical block-owner order.
    - [`program_ranges(buffer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L981) · C901 1
    - [`content_digest(index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L985) · C901 1
    - [`validate_source_layout(root, index, module, *, segment, verify_bytes, reuse_source_proofs=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L991) · C901 10 · Validate source/program geometry even when payload auditing is deferred.
    - [`_verify_layout_programs(programs, seen, sources, size, ranges)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1032) · C901 15
    - [`_verify_segment_chunks(chunks, ranges, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1085) · C901 7
    - [`_verify_materialized_sources(index, module, programs, paths)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1103) · C901 8
    - [`_valid_digest(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1131) · C901 1
    - [`_valid_shape(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1135) · C901 1

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.materialized_source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/materialized_source.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.source_verification`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.modelopt_ranges`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.contracts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/contracts.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.fusion.op_fusion`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/fusion/op_fusion.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_experts.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)
    - [`flagmega.ir.types.distributed_type`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_type.py#L1)
    - [`flagmega.ir.types.local_shard`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/local_shard.py#L1)

??? note "src/flagmega/artifacts/source_verification.py"

    [`src/flagmega/artifacts/source_verification.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L1)

    Host-local proof reuse for unchanged, already verified source snapshots.

    **Functions and methods**

    - [`_locked_receipt(identity, digest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L34) · C901 3
    - [`_proof(identity, digest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L54) · C901 1
    - [`_write_receipt(path, proof)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L58) · C901 1
    - [`_require_unchanged(path, identity)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L62) · C901 2
    - [`_wait_past_ctime(ctime_ns: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L67) · C901 3
    - [`remember_snapshot_digest(path: Path, digest: str, identity: FileIdentity) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L82) · C901 2 · Register the publisher's copy proof, bound to its observed file version.
    - [`verified_source_digest(path: Path, expected: str, hash_file) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_verification.py#L95) · C901 5 · Audit an unknown version once, sharing the proof with concurrent ranks.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/artifacts/speculative.py"

    [`src/flagmega/artifacts/speculative.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/speculative.py#L1)

    Manifest and asset contract for speculative decoding in a serve bundle.

    **Functions and methods**

    - [`speculative_files(manifest: Mapping[str, Any]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/speculative.py#L21) · C901 7 · Validate a declared provider and return the files its loader requires.
    - [`add_dflash2_assets(root: Path, manifest: dict[str, Any], metadata: Mapping[str, Any], checkpoint: Path, vocab: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/speculative.py#L41) · C901 7 · Package a local drafter and the target's BF16 head in the verified file table.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)

??? note "src/flagmega/artifacts/triton_source.py"

    [`src/flagmega/artifacts/triton_source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L1)

    Read generated launch literals without importing the device compiler.

    **Functions and methods**

    - [`_assignments(tree)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L16) · C901 1
    - [`_literal(assignments, name, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L24) · C901 3
    - [`_entry_definitions(tree)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L33) · C901 4
    - [`_entry(symbol, assignments, definitions)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L46) · C901 4
    - [`_verify_signature(entry, expected)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L61) · C901 2
    - [`_verify_runtime_parameters(entry, names)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L69) · C901 6
    - [`_verify_q8_literals(codegen, tree, launches)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L87) · C901 3
    - [`_read_source(artifact, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L99) · C901 2
    - [`_verify_source(tree, codegen, launches, *, local=None, shared=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L106) · C901 15
    - [`verify_triton_source(artifact, codegen, records, module, abi)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/triton_source.py#L163) · C901 3

    **Internal imports**

    - [`flagmega.abi.package.dim_format`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/dim_format.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.shared_validation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/shared_validation.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
