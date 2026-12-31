# I/O and errors (L0)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L1"]
  n1["L2"]
  n2["L3"]
  n3["L4"]
  n4["L5"]
  n5["L6"]
  n6["flagmega._version"]
  n7["flagmega.errors"]
  n8["flagmega.io"]
  n9["flagmega.io.artifact_paths"]
  n10["flagmega.io.checkpoint_storage"]
  n11["flagmega.io.file_integrity"]
  n12["flagmega.io.modelopt_ranges"]
  n0 -->|244| n7
  n0 -->|1| n10
  n1 -->|72| n7
  n1 -->|1| n9
  n1 -->|2| n10
  n2 -->|73| n7
  n3 -->|296| n7
  n3 -->|2| n9
  n3 -->|6| n10
  n3 -->|5| n11
  n3 -->|3| n12
  n4 -->|59| n7
  n4 -->|1| n10
  n4 -->|3| n11
  n5 -->|3| n6
  n5 -->|31| n7
  n5 -->|3| n9
  n5 -->|1| n10
  n5 -->|6| n11
  n9 -->|1| n7
  n10 -->|1| n7
  n10 -->|1| n11
  n12 -->|1| n7
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_CheckpointStorage["CheckpointStorage"]
  C0_CheckpointStorage : +config()
  C0_CheckpointStorage : +keys()
  C0_CheckpointStorage : +raw_tensor_meta()
  C0_CheckpointStorage : +alignment()
  C0_CheckpointStorage : +metadata()
  C0_CheckpointStorage : +raw_tensor_range()
  C0_CheckpointStorage : +read_raw_bytes()
  C0_CheckpointStorage : +tensor_byte_range()
  C0_CheckpointStorage : +load_tensor()
  C0_CheckpointStorage : +source_file_digest()
  C0_CheckpointStorage : +cache_identity()
  class C1_EvaluationError["EvaluationError"]
  C1_EvaluationError : +code
  class C2_FlagMegaError["FlagMegaError"]
  C2_FlagMegaError : +code
  C2_FlagMegaError : +to_data()
  class C3_RawTensorMeta["RawTensorMeta"]
  C3_RawTensorMeta : +key
  C3_RawTensorMeta : +dtype_name
  C3_RawTensorMeta : +shape
  C3_RawTensorMeta : +source
  C3_RawTensorMeta : +data_offsets
  C3_RawTensorMeta : +quant_type
  class C4_TensorByteRange["TensorByteRange"]
  C4_TensorByteRange : +path
  C4_TensorByteRange : +offset
  C4_TensorByteRange : +nbytes
  C4_TensorByteRange : +quant_type
  C4_TensorByteRange : +read_bytes()
  class C5_ArtifactError["ArtifactError"]
  C5_ArtifactError : +code
  class C6_CheckpointError["CheckpointError"]
  C6_CheckpointError : +code
  class C7_CodegenError["CodegenError"]
  C7_CodegenError : +code
  class C8_IRSchemaError["IRSchemaError"]
  C8_IRSchemaError : +code
  class C9_IRVerificationError["IRVerificationError"]
  C9_IRVerificationError : +code
  class C10_ImporterError["ImporterError"]
  C10_ImporterError : +code
  class C11_LintError["LintError"]
  C11_LintError : +code
  class C12_NumpyMaterializationUnsupported["NumpyMaterializationUnsupported"]
  C12_NumpyMaterializationUnsupported : +code
  class C13_ReviewRequired["ReviewRequired"]
  C13_ReviewRequired : +code
  class C14_RuntimeContractError["RuntimeContractError"]
  C14_RuntimeContractError : +code
  class C15_StageError["StageError"]
  C15_StageError : +code
  class C16_UnsupportedSelectionError["UnsupportedSelectionError"]
  C16_UnsupportedSelectionError : +code
  C2_FlagMegaError <|-- C1_EvaluationError
  C2_FlagMegaError <|-- C5_ArtifactError
  C2_FlagMegaError <|-- C6_CheckpointError
  C2_FlagMegaError <|-- C7_CodegenError
  C2_FlagMegaError <|-- C8_IRSchemaError
  C2_FlagMegaError <|-- C9_IRVerificationError
  C2_FlagMegaError <|-- C10_ImporterError
  C2_FlagMegaError <|-- C11_LintError
  C1_EvaluationError <|-- C12_NumpyMaterializationUnsupported
  C2_FlagMegaError <|-- C13_ReviewRequired
  C2_FlagMegaError <|-- C14_RuntimeContractError
  C2_FlagMegaError <|-- C15_StageError
  C2_FlagMegaError <|-- C16_UnsupportedSelectionError
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/_version.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/_version.py#L1) | `flagmega._version` | 4 | 0 | 0 | 3 | 0 | 0 |
| [`src/flagmega/errors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1) | `flagmega.errors` | 82 | 14 | 3 | 778 | 0 | 1 |
| [`src/flagmega/io/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/__init__.py#L1) | `flagmega.io` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/io/artifact_paths.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1) | `flagmega.io.artifact_paths` | 24 | 0 | 2 | 6 | 1 | 2 |
| [`src/flagmega/io/checkpoint_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1) | `flagmega.io.checkpoint_storage` | 1027 | 6 | 67 | 11 | 2 | 17 |
| [`src/flagmega/io/file_integrity.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1) | `flagmega.io.file_integrity` | 257 | 0 | 9 | 15 | 0 | 14 |
| [`src/flagmega/io/modelopt_ranges.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L1) | `flagmega.io.modelopt_ranges` | 42 | 0 | 3 | 3 | 1 | 3 |

## Module inventory

??? note "src/flagmega/_version.py"

    [`src/flagmega/_version.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/_version.py#L1)

??? note "src/flagmega/errors.py"

    [`src/flagmega/errors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

    Stable error types shared by the FlagMega compiler and CLI.

    **Classes**

    - [`FlagMegaError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L8) · Bases `Exception` · Base class for errors with a stable machine-readable code.
        - Fields `code = 'flagmega_error'`
        - [`__init__(self, message: str, *, stage: str | None=None, node_id: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L13) · C901 1
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L18) · C901 1
    - [`LintError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L27) · Bases `FlagMegaError`
        - Fields `code = 'lint_error'`
        - [`__init__(self, report: dict[str, object]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L30) · C901 1
    - [`IRSchemaError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L35) · Bases `FlagMegaError`
        - Fields `code = 'ir_schema_error'`
    - [`IRVerificationError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L39) · Bases `FlagMegaError`
        - Fields `code = 'ir_verification_error'`
    - [`StageError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L43) · Bases `FlagMegaError`
        - Fields `code = 'stage_error'`
    - [`UnsupportedSelectionError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L47) · Bases `FlagMegaError`
        - Fields `code = 'unsupported_selection'`
    - [`ReviewRequired`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L51) · Bases `FlagMegaError`
        - Fields `code = 'review_required'`
    - [`CheckpointError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L55) · Bases `FlagMegaError`
        - Fields `code = 'checkpoint_error'`
    - [`ArtifactError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L59) · Bases `FlagMegaError`
        - Fields `code = 'artifact_error'`
    - [`CodegenError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L63) · Bases `FlagMegaError`
        - Fields `code = 'codegen_error'`
    - [`RuntimeContractError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L67) · Bases `FlagMegaError`
        - Fields `code = 'runtime_contract_error'`
    - [`ImporterError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L71) · Bases `FlagMegaError`
        - Fields `code = 'importer_error'`
    - [`EvaluationError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L75) · Bases `FlagMegaError`
        - Fields `code = 'evaluation_error'`
    - [`NumpyMaterializationUnsupported`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L79) · Bases `EvaluationError` · One constant recipe requires semantic arithmetic outside raw storage.
        - Fields `code = 'numpy_materialization_unsupported'`

??? note "src/flagmega/io/__init__.py"

    [`src/flagmega/io/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/__init__.py#L1)

    Physical checkpoint storage and file integrity primitives.

??? note "src/flagmega/io/artifact_paths.py"

    [`src/flagmega/io/artifact_paths.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)

    Validate relative paths within a published artifact.

    **Functions and methods**

    - [`resolve_artifact_path(root: str | Path, relative: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L10) · C901 2
    - [`_validate_relative_path(value: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L21) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/io/checkpoint_storage.py"

    [`src/flagmega/io/checkpoint_storage.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)

    Lazy access to safetensors and GGUF storage.

    **Classes**

    - [`RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L41) · Physical checkpoint metadata with a canonical scalar dtype name.
        - Fields `key: str`, `dtype_name: str`, `shape: tuple[int, ...]`, `source: str`, `data_offsets: tuple[int, int] | None = None`, `quant_type: str | None = None`, `physical_shape: tuple[int, ...] | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L52) · C901 9
    - [`TensorByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L76) · Verified contiguous tensor payload inside a local checkpoint shard.
        - Fields `path: Path`, `offset: int`, `nbytes: int`, `quant_type: str | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L90) · C901 1
        - [`_validate_limits(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L94) · C901 2
        - [`read_bytes(self) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L105) · C901 2 · Read precisely the declared range.
        - [`_from_resolved_shard(cls, path: Path, offset: int, nbytes: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L115) · C901 1 · Use SafetensorsStorage's already canonical, verified shard path.
    - [`CheckpointStorage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L130) · Bases `Protocol` · Physical reads shared by importers, evaluators and artifact writers.
        - [`config(self) -> Mapping[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L134) · C901 1
        - [`keys(self) -> Iterable[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L137) · C901 1
        - [`raw_tensor_meta(self, key: str) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L139) · C901 1
        - [`alignment(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L142) · C901 1
        - [`metadata(self, key: str, default: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L145) · C901 1
        - [`raw_tensor_range(self, key: str) -> TensorByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L148) · C901 2 · Return the raw GGUF file byte range for any stored tensor (quantized or scalar).
        - [`read_raw_bytes(self, key: str, offset: int, nbytes: int) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L158) · C901 1 · Read ``nbytes`` starting at ``offset`` bytes inside raw GGUF tensor ``key``.
        - [`tensor_byte_range(self, key: str) -> TensorByteRange | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L165) · C901 1
        - [`load_tensor(self, key: str, *, device: str='cpu') -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L167) · C901 1
        - [`source_file_digest(self, path: str | Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L169) · C901 1
        - [`cache_identity(self, keys: Iterable[str]) -> Mapping[str, object] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L171) · C901 1
    - [`SafetensorsStorage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L208) · A metadata-first checkpoint reader that never instantiates a model.
        - [`__init__(self, root: str | Path, *, integrity_report: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L211) · C901 4
        - [`attach_integrity_report(self, path: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L233) · C901 1
        - [`_source_identity(stat) -> FileIdentity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L237) · C901 1
        - [`verified_source_digest(self, path: str | Path) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L240) · C901 3 · Return an existing digest proof for this unchanged version, without payload I/O.
        - [`source_file_digest(self, path: str | Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L254) · C901 4 · Digest one source file once, or reuse an unchanged audited identity.
        - [`config(self) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L268) · C901 1
        - [`keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L272) · C901 1
        - [`raw_tensor_meta(self, key: str) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L275) · C901 4
        - [`load_tensor(self, key: str, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L300) · C901 5
        - [`tensor_byte_range(self, key: str) -> TensorByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L330) · C901 7 · Return the already-validated raw safetensors payload range.
        - [`cache_identity(self, keys: Iterable[str]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L365) · C901 3 · Return a cheap identity for build-cache invalidation.
        - [`_load_weight_map(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L406) · C901 13
        - [`_header(self, source: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L457) · C901 2
        - [`_resolve_shard(self, source: str, *, require_exists: bool=True) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L463) · C901 7
        - [`_is_huggingface_blob(self, path: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L495) · C901 3 · Accept the canonical HF snapshot-to-blob symlink, and only it.
    - [`DictStorage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L515) · Metadata/tensor checkpoint used by tests and programmatic importers.
        - [`__init__(self, config: Mapping[str, Any], tensors: Mapping[str, RawTensorMeta], values: Mapping[str, Any] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L518) · C901 1
        - [`config(self) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L529) · C901 1
        - [`keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L533) · C901 1
        - [`raw_tensor_meta(self, key: str) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L536) · C901 2
        - [`load_tensor(self, key: str, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L542) · C901 2
        - [`tensor_byte_range(self, key: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L549) · C901 1
        - [`source_file_digest(self, path: str | Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L555) · C901 1
        - [`cache_identity(self, keys: Iterable[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L558) · C901 2
    - [`GgufStorage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L565) · Metadata-first GGUF checkpoint with packed quantized tensor ranges.
        - Fields `supports_source_layout = False`, `_SPLIT_NAME = re.compile('(.+)-(\\d{5})-of-(\\d{5})\\.gguf')`, `_QUANT_SUFFIX = re.compile('-(?:[IT]?Q[0-9]+(?:_[A-Z0-9]+)*|(?:BF|F|MXFP|NVFP)[0-9]+)$', re.IGNORECASE)`, `_QUANTIZED = frozenset({'Q4_0', 'Q4_1', 'Q5_0', 'Q5_1', 'Q8_0', 'Q8_1', 'Q2_K', 'Q3_K', 'Q3_K_S', 'Q3_K_M', 'Q3_K_L', 'Q4_K', 'Q4_K_S', 'Q4_K_M', 'Q5_K', 'Q5_K_S', 'Q5_K_M', 'Q6_K', 'Q8_K', 'IQ2_XXS', 'IQ2_XS', 'IQ3_XXS', 'IQ1_S', 'IQ4_NL', 'IQ3_S', 'IQ2_S', 'IQ4_XS', 'IQ1_M', 'TQ1_0', 'TQ2_0', 'MXFP4', 'NVFP4', 'Q1_0'})`
        - [`__init__(self, path: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L613) · C901 14
        - [`_read_shard(file)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L667) · C901 4
        - [`_initialize_tensor_views(self, arch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L681) · C901 1
        - [`_configure_tensors(self, architecture: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L689) · C901 1 · Allow a typed checkpoint to add aliases and views of storage.
        - [`_ple_sidecar(self, architecture: str, stem: str) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L692) · C901 2
        - [`_find_ple_sidecar(self, stem: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L698) · C901 6
        - [`config(self) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L719) · C901 1
        - [`keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L723) · C901 1
        - [`raw_tensor_meta(self, key: str) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L726) · C901 8
        - [`_tensor_shapes(self, key, shape, physical_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L777) · C901 1
        - [`load_tensor(self, key: str, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L780) · C901 8
        - [`_tensor_data(self, raw_key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L820) · C901 1
        - [`_transform_loaded_values(self, key, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L823) · C901 1
        - [`alignment(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L827) · C901 1
        - [`metadata(self, key: str, default: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L830) · C901 1
        - [`raw_tensor_range(self, key: str) -> TensorByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L833) · C901 2 · Return the raw GGUF file byte range for any stored tensor (quantized or scalar).
        - [`read_raw_bytes(self, key: str, offset: int, nbytes: int) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L843) · C901 1 · Read ``nbytes`` starting at ``offset`` bytes inside raw GGUF tensor ``key``.
        - [`tensor_byte_range(self, key: str) -> TensorByteRange | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L850) · C901 3
        - [`attach_integrity_report(self, path: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L865) · C901 3
        - [`source_file_digest(self, path: str | Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L875) · C901 2
        - [`cache_identity(self, keys: Iterable[str]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L881) · C901 3
        - [`_metadata(self, key: str, default: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L910) · C901 1
        - [`_reader_metadata(reader, key: str, default: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L914) · C901 3
        - [`_build_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L923) · C901 4

    **Functions and methods**

    - [`_source_digest(source, cache)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L174) · C901 3
    - [`_integrity_digests(path, checkpoint, resolve_source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L186) · C901 4 · Reuse local SHA-256 audit evidence only for unchanged source files.
    - [`open_checkpoint_storage(path: str | Path, *, revision: str | None=None) -> CheckpointStorage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L959) · C901 2 · Open local storage. For a versioned snapshot, pass its resolved path.
    - [`_read_safetensors_header(path: Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L967) · C901 17

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/io/file_integrity.py"

    [`src/flagmega/io/file_integrity.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

    File identities, hashes, atomic publication and reflink primitives.

    **Functions and methods**

    - [`stat_identity(stat: os.stat_result) -> FileIdentity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L29) · C901 1
    - [`file_identity(path: str | Path) -> FileIdentity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L33) · C901 1
    - [`hash_file(path: str | Path, *, chunk_bytes: int=_HASH_CHUNK_BYTES) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L37) · C901 3 · Return the SHA-256 digest using bounded reads.
    - [`write_json_atomic(path: str | Path, payload: object, *, indent: int=2) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L48) · C901 1
    - [`write_text_atomic(path: str | Path, content: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L52) · C901 2
    - [`clone_file_range(src_fd: int, src_offset: int, dst_fd: int, dst_offset: int, nbytes: int, *, require_reflink: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L69) · C901 14 · Clone an exact byte range, or copy it in bounded chunks.
    - [`clone_file(source: str | Path, destination: str | Path, *, require_reflink: bool=False) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L124) · C901 7 · Atomically materialize an independent reflink, with copy fallback.
    - [`_overlay_clone_source(source: Path, destination_device: int, *, mountinfo=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L168) · C901 11 · Find an exposed upper inode when OverlayFS obscures a same-FS clone.
    - [`_bind_clone_destination(destination, source, *, mountinfo=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L216) · C901 12 · Open bind-mounted files through the source mount for VFS remap legality.

??? note "src/flagmega/io/modelopt_ranges.py"

    [`src/flagmega/io/modelopt_ranges.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L1)

    Validate byte ranges for ModelOpt NVFP4 checkpoint tensors.

    **Functions and methods**

    - [`tensor_range(checkpoint, key, dtype, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L10) · C901 3
    - [`scalar_range(checkpoint, key, *, rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L22) · C901 2
    - [`expert_ranges(checkpoint, prefix, layer, expert, geometry, keys)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L30) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
