# Importers (L4)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L0"]
  n1["L1"]
  n2["L6"]
  n3["flagmega.importer"]
  n4["flagmega.importer.core"]
  n5["flagmega.importer.formats"]
  n6["flagmega.importer.ggml_decoder"]
  n7["flagmega.importer.gguf_in_place"]
  n8["flagmega.importer.models"]
  n9["flagmega.importer.numerics"]
  n10["flagmega.importer.qwen4_exp"]
  n2 -->|2| n3
  n2 -->|3| n4
  n3 -->|4| n4
  n3 -->|1| n6
  n3 -->|1| n7
  n3 -->|7| n8
  n3 -->|1| n9
  n3 -->|1| n10
  n4 -->|6| n0
  n4 -->|7| n1
  n4 -->|2| n5
  n4 -->|1| n6
  n4 -->|1| n7
  n4 -->|13| n8
  n4 -->|4| n9
  n4 -->|1| n10
  n5 -->|3| n0
  n5 -->|1| n1
  n5 -->|1| n4
  n6 -->|1| n0
  n6 -->|3| n1
  n6 -->|1| n4
  n6 -->|1| n7
  n6 -->|1| n8
  n6 -->|1| n9
  n7 -->|1| n0
  n7 -->|1| n1
  n7 -->|1| n4
  n8 -->|24| n0
  n8 -->|55| n1
  n8 -->|1| n3
  n8 -->|27| n4
  n8 -->|1| n5
  n9 -->|3| n0
  n9 -->|21| n1
  n10 -->|1| n0
  n10 -->|4| n1
  n10 -->|1| n4
  n10 -->|1| n6
  n10 -->|1| n7
  n10 -->|1| n8
  n10 -->|1| n9
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_Checkpoint["Checkpoint"]
  C0_Checkpoint : +keys()
  C0_Checkpoint : +tensor_info()
  C0_Checkpoint : +quantization_of()
  class C1_LayerImporter["LayerImporter"]
  class C2_ModelImporter["ModelImporter"]
  class C3_Qwen35LayerConfig["Qwen35LayerConfig"]
  C3_Qwen35LayerConfig : +vocab_size
  C3_Qwen35LayerConfig : +num_hidden_layers
  C3_Qwen35LayerConfig : +hidden_size
  C3_Qwen35LayerConfig : +intermediate_size
  C3_Qwen35LayerConfig : +num_key_heads
  C3_Qwen35LayerConfig : +num_value_heads
  C3_Qwen35LayerConfig : +key_dim()
  C3_Qwen35LayerConfig : +value_dim()
  C3_Qwen35LayerConfig : +conv_dim()
  class C4_Qwen35MoeConfig["Qwen35MoeConfig"]
  C4_Qwen35MoeConfig : +hidden_size
  C4_Qwen35MoeConfig : +vocab_size
  C4_Qwen35MoeConfig : +num_hidden_layers
  C4_Qwen35MoeConfig : +num_attention_heads
  C4_Qwen35MoeConfig : +num_key_value_heads
  C4_Qwen35MoeConfig : +head_dim
  C4_Qwen35MoeConfig : +query_size()
  C4_Qwen35MoeConfig : +kv_size()
  C4_Qwen35MoeConfig : +value_dim()
  C4_Qwen35MoeConfig : +conv_dim()
  C4_Qwen35MoeConfig : +parse()
  C4_Qwen35MoeConfig : +weight_types()
  class C5_Qwen4Config["Qwen4Config"]
  C5_Qwen4Config : +hidden_size
  C5_Qwen4Config : +vocab_size
  C5_Qwen4Config : +num_hidden_layers
  C5_Qwen4Config : +num_attention_heads
  C5_Qwen4Config : +num_key_value_heads
  C5_Qwen4Config : +head_dim
  C5_Qwen4Config : +query_size()
  C5_Qwen4Config : +kv_size()
  C5_Qwen4Config : +gdn_value_head_dim()
  C5_Qwen4Config : +value_dim()
  C5_Qwen4Config : +conv_dim()
  C5_Qwen4Config : +ple_heads()
  C5_Qwen4Config : +ple_channels()
  C5_Qwen4Config : +ple_history()
  C5_Qwen4Config : +parse()
  class C6_GGUFCheckpoint["GGUFCheckpoint"]
  C6_GGUFCheckpoint : +_QWEN_PREFIX
  C6_GGUFCheckpoint : +_HYBRID_ARCHITECTURES
  C6_GGUFCheckpoint : +_LAYER_TENSORS
  C6_GGUFCheckpoint : +quantization_of()
  class C7__TypedCheckpoint["_TypedCheckpoint"]
  C7__TypedCheckpoint : +tensor_info()
  class C8_Qwen35DenseImporter["Qwen35DenseImporter"]
  C8_Qwen35DenseImporter : +info()
  C8_Qwen35DenseImporter : +import_module()
  class C9__Component["_Component"]
  C9__Component : +input()
  C9__Component : +parameter()
  C9__Component : +linear()
  C9__Component : +rms()
  C9__Component : +import_module()
  class C10_TensorInfo["TensorInfo"]
  C10_TensorInfo : +key
  C10_TensorInfo : +dtype
  C10_TensorInfo : +shape
  C10_TensorInfo : +source
  C10_TensorInfo : +data_offsets
  C10_TensorInfo : +quant_type
  C10_TensorInfo : +storage_type()
  class C11_RaggedBatch["RaggedBatch"]
  C11_RaggedBatch : +max_batched_tokens
  C11_RaggedBatch : +max_num_seqs
  C11_RaggedBatch : +tokens()
  C11_RaggedBatch : +logits_rows()
  C11_RaggedBatch : +paged_options()
  C11_RaggedBatch : +recurrent_options()
  C11_RaggedBatch : +declaration()
  class C12_ModelImporterSpec["ModelImporterSpec"]
  C12_ModelImporterSpec : +name
  C12_ModelImporterSpec : +architectures
  C12_ModelImporterSpec : +model_types
  C12_ModelImporterSpec : +import_layer
  C12_ModelImporterSpec : +import_model
  C12_ModelImporterSpec : +numerical_profiles
  C12_ModelImporterSpec : +numerical_transform()
  C12_ModelImporterSpec : +matches()
  class C13_ImportSourceLocation["ImportSourceLocation"]
  C13_ImportSourceLocation : +uri
  C13_ImportSourceLocation : +symbol
  C13_ImportSourceLocation : +revision
  C13_ImportSourceLocation : +to_data()
  C13_ImportSourceLocation : +from_data()
  class C14_NVFP4Layout["NVFP4Layout"]
  C14_NVFP4Layout : +block_scale
  C14_NVFP4Layout : +tensor_scale
  C14_NVFP4Layout : +swizzled
  class C15_Initializer["Initializer"]
  C15_Initializer : +dtype
  C15_Initializer : +shape
  C15_Initializer : +path
  C15_Initializer : +offset
  C15_Initializer : +nbytes
  C15_Initializer : +array()
  class C16_GgmlDecoderConfig["GgmlDecoderConfig"]
  C16_GgmlDecoderConfig : +num_attention_heads
  C16_GgmlDecoderConfig : +num_key_value_heads
  C16_GgmlDecoderConfig : +head_dim
  C16_GgmlDecoderConfig : +rotary_dim
  C16_GgmlDecoderConfig : +rope_theta
  C16_GgmlDecoderConfig : +layer_types
  C16_GgmlDecoderConfig : +is_moe_layer()
  C16_GgmlDecoderConfig : +query_size()
  C16_GgmlDecoderConfig : +kv_size()
  C16_GgmlDecoderConfig : +parse()
  C16_GgmlDecoderConfig : +weight_shapes()
  class C17_Glm5MoeConfig["Glm5MoeConfig"]
  C17_Glm5MoeConfig : +hidden_size
  C17_Glm5MoeConfig : +vocab_size
  C17_Glm5MoeConfig : +num_hidden_layers
  C17_Glm5MoeConfig : +num_attention_heads
  C17_Glm5MoeConfig : +q_lora_rank
  C17_Glm5MoeConfig : +kv_lora_rank
  C17_Glm5MoeConfig : +query_size()
  C17_Glm5MoeConfig : +kv_head_size()
  C17_Glm5MoeConfig : +parse()
  C17_Glm5MoeConfig : +state_kinds()
  C17_Glm5MoeConfig : +weight_types()
  class C18_Llama3LayerConfig["Llama3LayerConfig"]
  C18_Llama3LayerConfig : +vocab_size
  C18_Llama3LayerConfig : +num_hidden_layers
  C18_Llama3LayerConfig : +hidden_size
  C18_Llama3LayerConfig : +intermediate_size
  C18_Llama3LayerConfig : +num_attention_heads
  C18_Llama3LayerConfig : +num_key_value_heads
  C18_Llama3LayerConfig : +query_size()
  C18_Llama3LayerConfig : +kv_size()
  class C19_Qwen3LayerConfig["Qwen3LayerConfig"]
  C19_Qwen3LayerConfig : +vocab_size
  C19_Qwen3LayerConfig : +num_hidden_layers
  C19_Qwen3LayerConfig : +hidden_size
  C19_Qwen3LayerConfig : +intermediate_size
  C19_Qwen3LayerConfig : +num_attention_heads
  C19_Qwen3LayerConfig : +num_key_value_heads
  C19_Qwen3LayerConfig : +query_size()
  C19_Qwen3LayerConfig : +kv_size()
  class C20__FixedTokenBatch["_FixedTokenBatch"]
  C20__FixedTokenBatch : +tokens
  C20__FixedTokenBatch : +logits_rows
  C20__FixedTokenBatch : +paged_options()
  C20__FixedTokenBatch : +declaration()
  class C21_Qwen35DenseConfig["Qwen35DenseConfig"]
  C21_Qwen35DenseConfig : +num_attention_heads
  C21_Qwen35DenseConfig : +num_key_value_heads
  C21_Qwen35DenseConfig : +head_dim
  C21_Qwen35DenseConfig : +rotary_dim
  C21_Qwen35DenseConfig : +rope_theta
  C21_Qwen35DenseConfig : +layer_types
  C21_Qwen35DenseConfig : +query_size()
  C21_Qwen35DenseConfig : +kv_size()
  C21_Qwen35DenseConfig : +parse()
  C21_Qwen35DenseConfig : +weight_shapes()
  class C22_Qwen35MoeGgufConfig["Qwen35MoeGgufConfig"]
  C22_Qwen35MoeGgufConfig : +parse()
  class C23_Qwen4GgufConfig["Qwen4GgufConfig"]
  C23_Qwen4GgufConfig : +parse()
  class C24_Qwen4MoeConfig["Qwen4MoeConfig"]
  C24_Qwen4MoeConfig : +hc_count
  C24_Qwen4MoeConfig : +hc_lowrank
  C24_Qwen4MoeConfig : +indexer_n_heads
  C24_Qwen4MoeConfig : +indexer_head_dim
  C24_Qwen4MoeConfig : +indexer_compress_ratio
  C24_Qwen4MoeConfig : +indexer_budget
  C24_Qwen4MoeConfig : +parse()
  C24_Qwen4MoeConfig : +hc_width()
  C24_Qwen4MoeConfig : +ple_history()
  C24_Qwen4MoeConfig : +ngram_heads()
  C24_Qwen4MoeConfig : +hc_types()
  C24_Qwen4MoeConfig : +weight_types()
  C24_Qwen4MoeConfig : +ple_types()
  class C25_DenseDecodeNumerics["DenseDecodeNumerics"]
  C25_DenseDecodeNumerics : +name
  C25_DenseDecodeNumerics : +hidden
  C25_DenseDecodeNumerics : +normalized
  C25_DenseDecodeNumerics : +projection_output
  C25_DenseDecodeNumerics : +activation_quantization
  C25_DenseDecodeNumerics : +gate_activation_quantization
  C25_DenseDecodeNumerics : +gate_quantization()
  C25_DenseDecodeNumerics : +moe_quantization()
  C25_DenseDecodeNumerics : +head_quantization()
  class C26_Qwen4ExpConfig["Qwen4ExpConfig"]
  C26_Qwen4ExpConfig : +vocab_size
  C26_Qwen4ExpConfig : +num_hidden_layers
  C26_Qwen4ExpConfig : +hidden_size
  C26_Qwen4ExpConfig : +hc_count
  C26_Qwen4ExpConfig : +hc_low_rank
  C26_Qwen4ExpConfig : +num_key_heads
  C26_Qwen4ExpConfig : +hc_width()
  C26_Qwen4ExpConfig : +key_dim()
  C26_Qwen4ExpConfig : +value_dim()
  C26_Qwen4ExpConfig : +conv_dim()
  C26_Qwen4ExpConfig : +query_size()
  C26_Qwen4ExpConfig : +kv_size()
  C26_Qwen4ExpConfig : +ple_expanded_kernel()
  C26_Qwen4ExpConfig : +parse()
  C26_Qwen4ExpConfig : +weight_shapes()
  class C27_DirectoryCheckpoint["DirectoryCheckpoint"]
  C27_DirectoryCheckpoint : +quantization_of()
  class C28_MemoryCheckpoint["MemoryCheckpoint"]
  C28_MemoryCheckpoint : +quantization_of()
  class C29_OnnxInt4Checkpoint["OnnxInt4Checkpoint"]
  C29_OnnxInt4Checkpoint : +accepts()
  C29_OnnxInt4Checkpoint : +raw_tensor_meta()
  C29_OnnxInt4Checkpoint : +load_tensor()
  C29_OnnxInt4Checkpoint : +tensor_byte_range()
  C29_OnnxInt4Checkpoint : +ple_scale_range()
  class C30__GgmlDecoderGraph["_GgmlDecoderGraph"]
  C30__GgmlDecoderGraph : +normalize()
  C30__GgmlDecoderGraph : +cast()
  C30__GgmlDecoderGraph : +weight_at()
  C30__GgmlDecoderGraph : +project()
  C30__GgmlDecoderGraph : +linear_attention()
  C30__GgmlDecoderGraph : +full_attention()
  C30__GgmlDecoderGraph : +decoder()
  C30__GgmlDecoderGraph : +forward()
  class C31_InPlaceGGUFCheckpoint["InPlaceGGUFCheckpoint"]
  C31_InPlaceGGUFCheckpoint : +supports_source_layout
  C31_InPlaceGGUFCheckpoint : +references_sources
  C31_InPlaceGGUFCheckpoint : +_HYBRID_ARCHITECTURES
  C31_InPlaceGGUFCheckpoint : +_LAYER_TENSORS
  C31_InPlaceGGUFCheckpoint : +keys()
  C31_InPlaceGGUFCheckpoint : +tensor_path()
  C31_InPlaceGGUFCheckpoint : +raw_tensor_meta()
  C31_InPlaceGGUFCheckpoint : +tensor_info()
  C31_InPlaceGGUFCheckpoint : +load_tensor()
  C31_InPlaceGGUFCheckpoint : +tensor_byte_range()
  class C32__Glm5MoeGraph["_Glm5MoeGraph"]
  C32__Glm5MoeGraph : +weight_at()
  C32__Glm5MoeGraph : +decoder()
  C32__Glm5MoeGraph : +forward()
  class C33__Qwen35DenseGraph["_Qwen35DenseGraph"]
  C33__Qwen35DenseGraph : +weight_at()
  C33__Qwen35DenseGraph : +project()
  C33__Qwen35DenseGraph : +linear_attention()
  C33__Qwen35DenseGraph : +full_attention()
  C33__Qwen35DenseGraph : +decoder()
  C33__Qwen35DenseGraph : +forward()
  class C34__Graph["_Graph"]
  C34__Graph : +weight_at()
  C34__Graph : +project()
  C34__Graph : +linear_attention()
  C34__Graph : +full_attention()
  C34__Graph : +moe()
  C34__Graph : +decoder()
  C34__Graph : +forward()
  class C35__Qwen35MoeGraph["_Qwen35MoeGraph"]
  C35__Qwen35MoeGraph : +weight_at()
  C35__Qwen35MoeGraph : +decoder()
  C35__Qwen35MoeGraph : +forward()
  C7__TypedCheckpoint <|-- C6_GGUFCheckpoint
  C3_Qwen35LayerConfig <|-- C16_GgmlDecoderConfig
  C3_Qwen35LayerConfig <|-- C21_Qwen35DenseConfig
  C4_Qwen35MoeConfig <|-- C22_Qwen35MoeGgufConfig
  C5_Qwen4Config <|-- C23_Qwen4GgufConfig
  C4_Qwen35MoeConfig <|-- C24_Qwen4MoeConfig
  C7__TypedCheckpoint <|-- C27_DirectoryCheckpoint
  C7__TypedCheckpoint <|-- C28_MemoryCheckpoint
  C6_GGUFCheckpoint <|-- C29_OnnxInt4Checkpoint
  C6_GGUFCheckpoint <|-- C31_InPlaceGGUFCheckpoint
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/importer/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/__init__.py#L1) | `flagmega.importer` | 79 | 0 | 0 | 3 | 15 | 0 |
| [`src/flagmega/importer/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/__init__.py#L1) | `flagmega.importer.core` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/core/checkpoint.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1) | `flagmega.importer.core` | 530 | 6 | 24 | 16 | 8 | 11 |
| [`src/flagmega/importer/core/model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L1) | `flagmega.importer.core` | 353 | 0 | 14 | 3 | 23 | 13 |
| [`src/flagmega/importer/core/model_metadata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model_metadata.py#L1) | `flagmega.importer.core` | 5 | 0 | 0 | 1 | 0 | 0 |
| [`src/flagmega/importer/core/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1) | `flagmega.importer.core` | 71 | 1 | 7 | 7 | 3 | 4 |
| [`src/flagmega/importer/core/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L1) | `flagmega.importer.core` | 110 | 4 | 9 | 3 | 4 | 4 |
| [`src/flagmega/importer/core/source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1) | `flagmega.importer.core` | 100 | 1 | 5 | 13 | 2 | 6 |
| [`src/flagmega/importer/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/__init__.py#L1) | `flagmega.importer.formats` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/formats/nvfp4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L1) | `flagmega.importer.formats` | 57 | 1 | 1 | 2 | 2 | 10 |
| [`src/flagmega/importer/formats/onnx_int4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L1) | `flagmega.importer.formats` | 495 | 3 | 21 | 1 | 3 | 17 |
| [`src/flagmega/importer/ggml_decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L1) | `flagmega.importer.ggml_decoder` | 547 | 3 | 18 | 3 | 8 | 14 |
| [`src/flagmega/importer/gguf_in_place.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1) | `flagmega.importer.gguf_in_place` | 481 | 1 | 16 | 4 | 3 | 8 |
| [`src/flagmega/importer/models/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/__init__.py#L1) | `flagmega.importer.models` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/models/glm5_moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/__init__.py#L1) | `flagmega.importer.models` | 8 | 0 | 0 | 1 | 2 | 0 |
| [`src/flagmega/importer/models/glm5_moe/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L1) | `flagmega.importer.models` | 565 | 1 | 12 | 2 | 2 | 15 |
| [`src/flagmega/importer/models/glm5_moe/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L1) | `flagmega.importer.models` | 313 | 0 | 11 | 1 | 1 | 5 |
| [`src/flagmega/importer/models/glm5_moe/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L1) | `flagmega.importer.models` | 838 | 3 | 13 | 1 | 8 | 16 |
| [`src/flagmega/importer/models/glm5_moe/synthetic.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L1) | `flagmega.importer.models` | 368 | 0 | 8 | 0 | 2 | 12 |
| [`src/flagmega/importer/models/llama3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/__init__.py#L1) | `flagmega.importer.models` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/models/llama3/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L1) | `flagmega.importer.models` | 736 | 3 | 12 | 1 | 7 | 7 |
| [`src/flagmega/importer/models/qwen3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/__init__.py#L1) | `flagmega.importer.models` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/models/qwen3/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1) | `flagmega.importer.models` | 1259 | 4 | 25 | 3 | 8 | 18 |
| [`src/flagmega/importer/models/qwen3_5/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/__init__.py#L1) | `flagmega.importer.models` | 2 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/importer/models/qwen3_5/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1) | `flagmega.importer.models` | 470 | 2 | 14 | 5 | 6 | 16 |
| [`src/flagmega/importer/models/qwen3_5/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1) | `flagmega.importer.models` | 174 | 1 | 7 | 4 | 2 | 15 |
| [`src/flagmega/importer/models/qwen3_5/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L1) | `flagmega.importer.models` | 165 | 0 | 7 | 3 | 2 | 3 |
| [`src/flagmega/importer/models/qwen3_5/dense.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1) | `flagmega.importer.models` | 556 | 3 | 19 | 4 | 10 | 14 |
| [`src/flagmega/importer/models/qwen3_5/dflash.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L1) | `flagmega.importer.models` | 92 | 1 | 4 | 2 | 2 | 12 |
| [`src/flagmega/importer/models/qwen3_5/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L1) | `flagmega.importer.models` | 480 | 3 | 17 | 1 | 9 | 11 |
| [`src/flagmega/importer/models/qwen3_5/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L1) | `flagmega.importer.models` | 293 | 2 | 6 | 2 | 10 | 8 |
| [`src/flagmega/importer/models/qwen3_5/mtp.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L1) | `flagmega.importer.models` | 21 | 1 | 2 | 1 | 1 | 1 |
| [`src/flagmega/importer/models/qwen4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/__init__.py#L1) | `flagmega.importer.models` | 8 | 0 | 0 | 0 | 3 | 0 |
| [`src/flagmega/importer/models/qwen4/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L1) | `flagmega.importer.models` | 161 | 1 | 9 | 2 | 1 | 16 |
| [`src/flagmega/importer/models/qwen4/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L1) | `flagmega.importer.models` | 790 | 3 | 30 | 3 | 9 | 10 |
| [`src/flagmega/importer/models/qwen4/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L1) | `flagmega.importer.models` | 27 | 1 | 2 | 1 | 3 | 2 |
| [`src/flagmega/importer/models/qwen4_moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/__init__.py#L1) | `flagmega.importer.models` | 8 | 0 | 0 | 1 | 2 | 0 |
| [`src/flagmega/importer/models/qwen4_moe/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L1) | `flagmega.importer.models` | 120 | 1 | 7 | 2 | 3 | 11 |
| [`src/flagmega/importer/models/qwen4_moe/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L1) | `flagmega.importer.models` | 624 | 0 | 27 | 2 | 8 | 14 |
| [`src/flagmega/importer/models/qwen4_moe/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/gguf.py#L1) | `flagmega.importer.models` | 159 | 0 | 2 | 1 | 1 | 12 |
| [`src/flagmega/importer/models/qwen4_moe/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1) | `flagmega.importer.models` | 1344 | 2 | 43 | 1 | 19 | 18 |
| [`src/flagmega/importer/models/qwen4_moe/modelopt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L1) | `flagmega.importer.models` | 81 | 0 | 3 | 2 | 2 | 8 |
| [`src/flagmega/importer/models/qwen4_moe/ple_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L1) | `flagmega.importer.models` | 208 | 1 | 8 | 1 | 5 | 13 |
| [`src/flagmega/importer/models/qwen4_moe/w4a16.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L1) | `flagmega.importer.models` | 56 | 0 | 3 | 1 | 3 | 8 |
| [`src/flagmega/importer/models/qwen_image_21/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L1) | `flagmega.importer.models` | 262 | 3 | 21 | 3 | 5 | 11 |
| [`src/flagmega/importer/models/qwen_image_21/vae.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L1) | `flagmega.importer.models` | 220 | 1 | 6 | 1 | 2 | 6 |
| [`src/flagmega/importer/numerics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/__init__.py#L1) | `flagmega.importer.numerics` | 8 | 0 | 0 | 3 | 0 | 0 |
| [`src/flagmega/importer/numerics/dense_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L1) | `flagmega.importer.numerics` | 131 | 1 | 5 | 2 | 2 | 7 |
| [`src/flagmega/importer/numerics/gdn_prefill.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/gdn_prefill.py#L1) | `flagmega.importer.numerics` | 94 | 0 | 1 | 1 | 3 | 7 |
| [`src/flagmega/importer/numerics/llama3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/llama3.py#L1) | `flagmega.importer.numerics` | 150 | 0 | 2 | 1 | 4 | 16 |
| [`src/flagmega/importer/numerics/partitioned_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/partitioned_projection.py#L1) | `flagmega.importer.numerics` | 37 | 0 | 2 | 1 | 1 | 4 |
| [`src/flagmega/importer/numerics/qwen3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3.py#L1) | `flagmega.importer.numerics` | 157 | 0 | 2 | 1 | 4 | 14 |
| [`src/flagmega/importer/numerics/qwen3_5_moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L1) | `flagmega.importer.numerics` | 350 | 0 | 6 | 1 | 14 | 13 |
| [`src/flagmega/importer/numerics/rotary_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/rotary_cache.py#L1) | `flagmega.importer.numerics` | 16 | 0 | 1 | 1 | 0 | 1 |
| [`src/flagmega/importer/qwen4_exp.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L1) | `flagmega.importer.qwen4_exp` | 901 | 3 | 27 | 2 | 10 | 12 |

## Module inventory

??? note "src/flagmega/importer/__init__.py"

    [`src/flagmega/importer/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/__init__.py#L1)

    Model importers. Qwen3.5/3.8 support is registered explicitly.

    **Internal imports**

    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L1)
    - [`flagmega.importer.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.ggml_decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L1)
    - [`flagmega.importer.gguf_in_place`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1)
    - [`flagmega.importer.models.qwen3.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1)
    - [`flagmega.importer.models.qwen3_5.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)
    - [`flagmega.importer.models.qwen3_5.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1)
    - [`flagmega.importer.models.qwen3_5.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1)
    - [`flagmega.importer.models.qwen3_5.dflash`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L1)
    - [`flagmega.importer.models.qwen3_5.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L1)
    - [`flagmega.importer.models.qwen3_5.mtp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L1)
    - [`flagmega.importer.numerics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/__init__.py#L1)
    - [`flagmega.importer.qwen4_exp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L1)

??? note "src/flagmega/importer/core/__init__.py"

    [`src/flagmega/importer/core/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/__init__.py#L1)

??? note "src/flagmega/importer/core/checkpoint.py"

    [`src/flagmega/importer/core/checkpoint.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)

    IR-typed checkpoint access and model-specific storage bindings.

    **Classes**

    - [`TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L27)
        - Fields `key: str`, `dtype: DType`, `shape: tuple[int, ...]`, `source: str`, `data_offsets: tuple[int, int] | None = None`, `quant_type: str | None = None`, `physical_shape: tuple[int, ...] | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L36) · C901 3
        - [`_to_raw(self) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L43) · C901 1
        - [`storage_type(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L48) · C901 3 · Exact packed storage type; logical dimensions remain in TensorInfo.
    - [`Checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L57) · Bases `CheckpointStorage`, `Protocol`
        - [`keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L59) · C901 1
        - [`tensor_info(self, key: str) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L61) · C901 1
        - [`quantization_of(self, key: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L63) · C901 1
    - [`_TypedCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L66) · Bases `CheckpointStorage`
        - [`tensor_info(self, key: str) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L67) · C901 1
    - [`DirectoryCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L73) · Bases `SafetensorsStorage`, `_TypedCheckpoint`
        - [`__init__(self, root: str | Path, *, integrity_report: str | Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L74) · C901 3
        - [`quantization_of(self, key: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L83) · C901 2 · Return the encoding while tensor_info describes physical storage.
    - [`MemoryCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L93) · Bases `DictStorage`, `_TypedCheckpoint`
        - [`__init__(self, config: Mapping[str, Any], tensors: Mapping[str, TensorInfo], values: Mapping[str, Any] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L94) · C901 1
        - [`quantization_of(self, key: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L99) · C901 1
    - [`GGUFCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L104) · Bases `GgufStorage`, `_TypedCheckpoint`
        - Fields `_QWEN_PREFIX = 'model.language_model.'`, `_HYBRID_ARCHITECTURES = frozenset({'qwen35', 'qwen3next'})`, `_LAYER_TENSORS = {'attn_norm.weight': 'input_layernorm.weight', 'attn_qkv.weight': 'linear_attn.in_proj_qkv.weight', 'attn_gate.weight': 'linear_attn.in_proj_z.weight', 'attn_q.weight': 'self_attn.q_proj.weight', 'attn_k.weight': 'self_attn.k_proj.weight', 'attn_v.weight': 'self_attn.v_proj.weight', 'attn_q_norm.weight': 'self_attn.q_norm.weight', 'attn_k_norm.weight': 'self_attn.k_norm.weight', 'attn_output.weight': 'self_attn.o_proj.weight', 'ssm_beta.weight': 'linear_attn.in_proj_b.weight', 'ssm_alpha.weight': 'linear_attn.in_proj_a.weight', 'ssm_conv1d.weight': 'linear_attn.conv1d.weight', 'ssm_a': 'linear_attn.A_log', 'ssm_dt.bias': 'linear_attn.dt_bias', 'ssm_norm.weight': 'linear_attn.norm.weight', 'ssm_out.weight': 'linear_attn.out_proj.weight', 'post_attention_norm.weight': 'post_attention_layernorm.weight', 'ffn_norm.weight': 'post_attention_layernorm.weight', 'ffn_gate.weight': 'mlp.gate_proj.weight', 'ffn_up.weight': 'mlp.up_proj.weight', 'ffn_down.weight': 'mlp.down_proj.weight', 'nextn.eh_proj.weight': 'nextn.eh_proj.weight', 'nextn.enorm.weight': 'nextn.enorm.weight', 'nextn.hnorm.weight': 'nextn.hnorm.weight', 'nextn.shared_head_norm.weight': 'nextn.shared_head_norm.weight', 'nextn.embed_tokens.weight': 'nextn.embed_tokens.weight', 'nextn.shared_head_head.weight': 'nextn.shared_head_head.weight', 'ffn_gate_inp.weight': 'mlp.gate.weight', 'ffn_gate_inp_shexp.weight': 'mlp.shared_expert_gate.weight', 'ffn_gate_exps.weight': 'mlp.experts.gate_proj.weight', 'ffn_up_exps.weight': 'mlp.experts.up_proj.weight', 'ffn_down_exps.weight': 'mlp.experts.down_proj.weight', 'ffn_gate_shexp.weight': 'mlp.shared_expert.gate_proj.weight', 'ffn_up_shexp.weight': 'mlp.shared_expert.up_proj.weight', 'ffn_down_shexp.weight': 'mlp.shared_expert.down_proj.weight'}`
        - [`_configure_tensors(self, architecture: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L146) · C901 9
        - [`_tensor_shapes(self, key, shape, physical_shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L169) · C901 3
        - [`_external_transform(self, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L179) · C901 4
        - [`_transform_loaded_values(self, key, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L188) · C901 4
        - [`quantization_of(self, key: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L201) · C901 1
        - [`_build_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L204) · C901 11
        - [`_build_qwen3_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L307) · C901 5
        - [`_build_dflash_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L349) · C901 6
        - [`_build_qwen35moe_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L377) · C901 6
        - [`_build_aliases(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L456) · C901 3
        - [`_layer_aliases(self, prefix: str) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L465) · C901 9

    **Functions and methods**

    - [`checkpoint_from_path(path: str | Path, *, in_place_gguf: bool=False) -> Checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L493) · C901 7 · Open a safetensors directory, safetensors file, GGUF file, or INT4 ONNX directory.
    - [`_gguf_positive_int(value: Any, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L519) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.formats.nvfp4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L1)
    - [`flagmega.importer.formats.onnx_int4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L1)
    - [`flagmega.importer.gguf_in_place`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1)
    - [`flagmega.importer.models.qwen4_moe.gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/gguf.py#L1)
    - [`flagmega.importer.models.qwen_image_21`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/core/model.py"

    [`src/flagmega/importer/core/model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L1)

    Architecture-dispatched model import entry point used by the CLI.

    **Functions and methods**

    - [`_is_in_place_gguf(source: Checkpoint) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L32) · C901 1
    - [`_import_ggml_decoder_layer(source: Checkpoint, layer: int, revision: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L36) · C901 1
    - [`_import_ggml_decoder_model(source: Checkpoint, revision: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L42) · C901 1
    - [`_import_qwen4_exp_layer(source: Checkpoint, layer: int, revision: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L48) · C901 1
    - [`_import_qwen4_exp_model(source: Checkpoint, revision: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L54) · C901 1
    - [`register_builtin_importers(registry: ModelImporterRegistry) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L60) · C901 2
    - [`_import_qwen35_layer(source: Checkpoint, layer: int, revision: str | None, *, batch: RaggedBatch) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L184) · C901 2
    - [`_import_qwen35_moe(source: Checkpoint, layer: int | None, revision: str | None, *, batch: RaggedBatch, **options) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L190) · C901 4
    - [`_import_qwen4(source: Checkpoint, layer: int | None, revision: str | None, **options) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L204) · C901 3
    - [`import_model_layer(checkpoint: Checkpoint | str, *, layer: int=0, revision: str | None=None, numerical_profile: str='nncase', max_batched_tokens: int | None=None, max_num_seqs: int | None=None, shape_bucket: Mapping[str, object] | None=None, buckets: Sequence[tuple[str, int, int]] | None=None, enable_shape_bucket: bool=True, entry: str | None=None, context_tokens: int | None=None, num_tokens: int=1, qsa_query_block: int=1, in_place_gguf: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L217) · C901 1 · Import one layer after resolving the architecture from the checkpoint.
    - [`import_model(checkpoint: Checkpoint | str, *, revision: str | None=None, numerical_profile: str='nncase', max_batched_tokens: int | None=None, max_num_seqs: int | None=None, shape_bucket: Mapping[str, object] | None=None, buckets: Sequence[tuple[str, int, int]] | None=None, enable_shape_bucket: bool=True, entry: str | None=None, context_tokens: int | None=None, num_tokens: int=1, qsa_query_block: int=1, cuda_graph_decode: bool=True, in_place_gguf: bool=False) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L240) · C901 1 · Import a complete supported model after architecture dispatch.
    - [`_import(checkpoint, layer, revision, profile, token_limit, seq_limit, shape_bucket, buckets, enable, entry, cuda_graph_decode=True, in_place_gguf=False, *, context_tokens=None, num_tokens=1, qsa_query_block=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L263) · C901 13
    - [`select_entry(module: IRModule, entry: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L320) · C901 4
    - [`apply_numerical_profile(module: IRModule, profile: str) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L331) · C901 3 · Apply a source-runtime contract to trusted imported Python IR.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L1)
    - [`flagmega.importer.ggml_decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L1)
    - [`flagmega.importer.models.glm5_moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/__init__.py#L1)
    - [`flagmega.importer.models.llama3.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L1)
    - [`flagmega.importer.models.qwen3.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1)
    - [`flagmega.importer.models.qwen3_5.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)
    - [`flagmega.importer.models.qwen3_5.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1)
    - [`flagmega.importer.models.qwen3_5.dflash`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L1)
    - [`flagmega.importer.models.qwen3_5.gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L1)
    - [`flagmega.importer.models.qwen3_5.moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L1)
    - [`flagmega.importer.models.qwen4.gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L1)
    - [`flagmega.importer.models.qwen4_moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/__init__.py#L1)
    - [`flagmega.importer.models.qwen_image_21`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L1)
    - [`flagmega.importer.numerics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/__init__.py#L1)
    - [`flagmega.importer.numerics.llama3`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/llama3.py#L1)
    - [`flagmega.importer.numerics.qwen3`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3.py#L1)
    - [`flagmega.importer.numerics.qwen3_5_moe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L1)
    - [`flagmega.importer.qwen4_exp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)

??? note "src/flagmega/importer/core/model_metadata.py"

    [`src/flagmega/importer/core/model_metadata.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model_metadata.py#L1)

    Model identifiers shared by checkpoint import and IR metadata consumers.

??? note "src/flagmega/importer/core/ragged.py"

    [`src/flagmega/importer/core/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)

    Shared dimensions and default interval declarations for Ragged imports.

    **Classes**

    - [`RaggedBatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L15)
        - Fields `max_batched_tokens: int = 2048`, `max_num_seqs: int = 64`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L19) · C901 2
        - [`tokens(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L24) · C901 1
        - [`logits_rows(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L28) · C901 1
        - [`paged_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L32) · C901 1
        - [`recurrent_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L36) · C901 1
        - [`declaration(self, *, logits=True, sequences=True, token_axis='tokens', ranges=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L39) · C901 4

    **Functions and methods**

    - [`default_llm_shape_bucket(max_batched_tokens: int, max_num_seqs: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L70) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)

??? note "src/flagmega/importer/core/registry.py"

    [`src/flagmega/importer/core/registry.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L1)

    Explicit architecture/model-type importer registry.

    **Classes**

    - [`LayerImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L18) · Bases `Protocol`
        - [`__call__(self, checkpoint: Checkpoint, layer: int, revision: str | None, /, *, batch: RaggedBatch) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L19) · C901 1
    - [`ModelImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L23) · Bases `Protocol`
        - [`__call__(self, checkpoint: Checkpoint, revision: str | None, /, *, batch: RaggedBatch) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L24) · C901 1
    - [`ModelImporterSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L29)
        - Fields `name: str`, `architectures: frozenset[str]`, `model_types: frozenset[str]`, `import_layer: LayerImporter`, `import_model: ModelImporter | None = None`, `numerical_profiles: Mapping[str, Callable[[IRModule], IRModule]] = field(default_factory=dict)`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L37) · C901 4
        - [`numerical_transform(self, profile: str) -> Callable[[IRModule], IRModule]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L55) · C901 3
        - [`matches(self, config: Mapping[str, object]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L64) · C901 2
    - [`ModelImporterRegistry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L72)
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L73) · C901 1
        - [`register(self, spec: ModelImporterSpec) -> ModelImporterSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L76) · C901 2
        - [`resolve(self, config: Mapping[str, object], *, full_model: bool) -> ModelImporterSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L82) · C901 4
        - [`specs(self) -> tuple[ModelImporterSpec, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L101) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/core/source.py"

    [`src/flagmega/importer/core/source.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)

    Serializable importer source locations carried through editable IR.

    **Classes**

    - [`ImportSourceLocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L17)
        - Fields `uri: str`, `symbol: str`, `revision: str | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L22) · C901 2
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L26) · C901 1
        - [`from_data(cls, data: Mapping[str, object]) -> ImportSourceLocation`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L35) · C901 2

    **Functions and methods**

    - [`attach_import_source_locations(module: IRModule, *, architecture: str, revision: str | None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L48) · C901 6 · Attach one canonical source location to every imported node.
    - [`source_location_of(node: Node) -> ImportSourceLocation | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L86) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/formats/__init__.py"

    [`src/flagmega/importer/formats/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/__init__.py#L1)

??? note "src/flagmega/importer/formats/nvfp4.py"

    [`src/flagmega/importer/formats/nvfp4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L1)

    Comfy safetensors metadata for block-scaled E2M1 checkpoint weights.

    **Classes**

    - [`NVFP4Layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L13)
        - Fields `block_scale: str`, `tensor_scale: str`, `swizzled: bool`

    **Functions and methods**

    - [`nvfp4_layout(checkpoint, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L19) · C901 10

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/formats/onnx_int4.py"

    [`src/flagmega/importer/formats/onnx_int4.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L1)

    Read AMD's INT4-gs32 ONNX release of Qwen4-35B-A3B without converting it on disk.

    **Classes**

    - [`Initializer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L41)
        - Fields `dtype: int`, `shape: tuple[int, ...]`, `path: Path`, `offset: int`, `nbytes: int`
        - [`array(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L48) · C901 3
    - [`_Lazy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L162) · Stand in for ``ReaderTensor.data``: the shape is known, the payload is built on demand.
        - [`__init__(self, shape, load)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L165) · C901 1
        - [`__array__(self, dtype=None, copy=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L168) · C901 2
    - [`OnnxInt4Checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L175) · Bases `GGUFCheckpoint`
        - [`__init__(self, path: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L176) · C901 10
        - [`accepts(path: str | Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L240) · C901 3
        - [`_metadata(self, key: str, default: Any=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L250) · C901 1
        - [`_tensor(self, name) -> Initializer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L253) · C901 2
        - [`_codes(self, base) -> tuple[Initializer, Initializer]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L259) · C901 4
        - [`_metadata_fields(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L268) · C901 4
        - [`_add(self, name, encoding, shape, physical, load)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L315) · C901 1
        - [`_q4(self, name, base, *, rows=None, groups=None, expert=None, mix=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L320) · C901 10 · ``rows``/``groups`` select output rows and 32-column groups, ``expert`` the fused gate/up half.
        - [`_f32(self, name, source, transform=None, shape=None, codes=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L356) · C901 4
        - [`_bind_tensors(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L374) · C901 8
        - [`raw_tensor_meta(self, key: str) -> RawTensorMeta`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L468) · C901 2
        - [`load_tensor(self, key: str, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L474) · C901 3
        - [`tensor_byte_range(self, key: str) -> TensorByteRange | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L486) · C901 2 · Only the n-gram table is used in its on-disk layout.
        - [`ple_scale_range(self) -> TensorByteRange`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L493) · C901 1

    **Functions and methods**

    - [`_fields(buffer, position, end)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L59) · C901 9
    - [`read_initializers(path: Path) -> dict[str, Initializer]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L90) · C901 17 · Locate the initializers of an ONNX model; no tensor data is read.
    - [`pack_q4_0(codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L139) · C901 1 · Reorder MatMulNBits nibbles (consecutive pairs) into GGUF Q4_0 blocks (halves).
    - [`_decode(codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/onnx_int4.py#L153) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)

??? note "src/flagmega/importer/ggml_decoder.py"

    [`src/flagmega/importer/ggml_decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L1)

    Decoder parts of the GGUF models that run under ggml: Qwen3, Qwen3.5 (dense and MoE), MiniCPM5 MoE.

    **Classes**

    - [`GgmlDecoderConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L48) · Bases `Qwen35LayerConfig`
        - Fields `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `rotary_dim: int`, `rope_theta: float`, `layer_types: tuple[str, ...]`, `gated_attention: bool = True`, `separate_attention_gate: bool = False`, `qk_norm: bool = True`, `leading_dense_block_count: int = 0`, `num_experts: int = 0`, `num_experts_per_tok: int = 0`, `moe_intermediate_size: int = 0`, `shared_expert_intermediate_size: int = 0`, `shared_expert_gated: bool = True`, `router_scoring: str = 'softmax'`, `router_bias: bool = False`, `norm_topk_prob: bool = True`, `routed_scaling_factor: float = 1.0`
        - [`is_moe_layer(self, layer: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L70) · C901 1
        - [`query_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L74) · C901 1
        - [`kv_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L78) · C901 1
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L82) · C901 9
        - [`weight_shapes(self, kind, *, is_moe=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L143) · C901 8
    - [`GgmlDecoderImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L192) · ``checkpoint``: a GGUF path or an ``InPlaceGGUFCheckpoint``. ``layers``: the layer indices of this part.
        - [`__init__(self, checkpoint, *, revision=None, layers=None, block_size=256, num_blocks=16, numerics=None, part=None, execution_phase='decode', num_tokens=1, last_logits=False, host_embedding=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L196) · C901 8
        - [`info(self, key, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L233) · C901 3
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L241) · C901 4
    - [`_GgmlDecoderGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L272) · Bases `Module`
        - [`__init__(self, importer: GgmlDecoderImporter, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L274) · C901 1
        - [`normalize(self, value, weight, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L287) · C901 1
        - [`cast(self, value, dtype, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L293) · C901 2
        - [`weight_at(self, key, shape, *, group=None, node_id=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L298) · C901 1
        - [`project(self, value, weights, infos, key, *, name, output_dtype=None, activation_quantization=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L304) · C901 2
        - [`linear_attention(self, value, state, layer_id, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L317) · C901 3
        - [`full_attention(self, value, state, layer_id, advance, cosine, sine, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L343) · C901 6
        - [`decoder(self, kind, infos, state_type, rotary_type, index, *, is_moe=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L388) · C901 7
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L462) · C901 14

    **Functions and methods**

    - [`rms_norm(value, weight, epsilon, *, name, output_dtype='bfloat16', add_one=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L36) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.gguf_in_place`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1)
    - [`flagmega.importer.models.qwen3_5.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)
    - [`flagmega.importer.numerics.dense_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/gguf_in_place.py"

    [`src/flagmega/importer/gguf_in_place.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1)

    GGUF checkpoints whose bytes stay where ggml loads them.

    **Classes**

    - [`InPlaceGGUFCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L28) · Bases `GGUFCheckpoint` · A GGUF referenced by absolute path, byte range and SHA-256 instead of copied.
        - Fields `supports_source_layout = True`, `references_sources = True`, `_HYBRID_ARCHITECTURES = GGUFCheckpoint._HYBRID_ARCHITECTURES | {'qwen35moe'}`, `_LAYER_TENSORS = {**GGUFCheckpoint._LAYER_TENSORS, 'hc_attn_norm.weight': 'hc_attn.hc_norm.weight', 'hc_attn_down.weight': 'hc_attn.input_mix_weight_down.weight', 'hc_attn_up.weight': 'hc_attn.input_mix_weight_up.weight', 'hc_attn_inject.weight': 'hc_attn.block_inject_weight.weight', 'hc_ffn_norm.weight': 'hc_ffn.hc_norm.weight', 'hc_ffn_down.weight': 'hc_ffn.input_mix_weight_down.weight', 'hc_ffn_up.weight': 'hc_ffn.input_mix_weight_up.weight', 'hc_ffn_inject.weight': 'hc_ffn.block_inject_weight.weight', 'ple_key.weight': 'ple.key_proj.weight', 'ple_value.weight': 'ple.value_proj.weight', 'ple_norm_key.weight': 'ple.norm_key.weight', 'ple_norm_query.weight': 'ple.norm_query.weight', 'ple_norm_conv.weight': 'ple.norm_conv.weight', 'ple_conv1d.weight': 'ple.conv1d.weight', 'indexer.q_proj.weight': 'self_attn.indexer.q_proj.weight', 'indexer.k_proj.weight': 'self_attn.indexer.k_proj.weight', 'indexer.q_norm.weight': 'self_attn.indexer.q_layernorm.weight', 'indexer.k_norm.weight': 'self_attn.indexer.k_layernorm.weight', 'ffn_gate_inp.weight': 'mlp.gate.weight', 'exp_probs_b.bias': 'mlp.gate.e_score_correction_bias', 'ffn_gate_exps.weight': 'mlp.experts.gate_proj', 'ffn_up_exps.weight': 'mlp.experts.up_proj', 'ffn_down_exps.weight': 'mlp.experts.down_proj', 'ffn_gate_shexp.weight': 'mlp.shared_expert.gate_proj.weight', 'ffn_up_shexp.weight': 'mlp.shared_expert.up_proj.weight', 'ffn_down_shexp.weight': 'mlp.shared_expert.down_proj.weight', 'ffn_gate_inp_shexp.weight': 'mlp.shared_expert_gate.weight'}`
        - [`__init__(self, path: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L67) · C901 1
        - [`keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L80) · C901 1
        - [`_architecture(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L84) · C901 1
        - [`_raw_key(self, key: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L87) · C901 1
        - [`tensor_path(self, key: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L90) · C901 1 · The file holding a tensor (a split shard or the PLE sidecar).
        - [`_ple_dilation(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L94) · C901 1
        - [`raw_tensor_meta(self, key: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L97) · C901 2
        - [`tensor_info(self, key: str) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L103) · C901 8
        - [`load_tensor(self, key: str, *, device: str='cpu')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L129) · C901 8
        - [`_semantic_transform(self, key: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L157) · C901 5 · The value transform load_tensor applies to a scalar tensor, None if it returns the GGUF values.
        - [`tensor_byte_range(self, key: str) -> TensorByteRange | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L175) · C901 6 · The GGUF bytes of a tensor whose value is exactly those bytes.
        - [`_build_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L201) · C901 5
        - [`_build_minicpm5_moe_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L226) · C901 5
        - [`_build_qwen4exp_config(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L292) · C901 6
        - [`_build_aliases(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L434) · C901 5
        - [`_slice_fused_qwen4_tensors(self, prefix: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L455) · C901 7

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.ir.types`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/__init__.py#L1)

??? note "src/flagmega/importer/models/__init__.py"

    [`src/flagmega/importer/models/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/__init__.py#L1)

??? note "src/flagmega/importer/models/glm5_moe/__init__.py"

    [`src/flagmega/importer/models/glm5_moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/__init__.py#L1)

    GLM-5.3-Flash importer package.

    **Internal imports**

    - [`flagmega.importer.models.glm5_moe.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L1)
    - [`flagmega.importer.models.glm5_moe.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L1)

??? note "src/flagmega/importer/models/glm5_moe/config.py"

    [`src/flagmega/importer/models/glm5_moe/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L1)

    Validated contracts for the supported GLM-5.3-Flash decoder subset.

    **Classes**

    - [`Glm5MoeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L239)
        - Fields `hidden_size: int`, `vocab_size: int`, `num_hidden_layers: int`, `num_attention_heads: int`, `q_lora_rank: int`, `kv_lora_rank: int`, `qk_nope_head_dim: int`, `v_head_dim: int`, `intermediate_size: int`, `moe_intermediate_size: int`, `shared_intermediate_size: int`, `num_experts: int`, `num_experts_per_tok: int`, `n_shared_experts: int`, `routed_scaling_factor: float`, `first_k_dense_replace: int`, `layer_types: tuple[str, ...]`, `mlp_layer_types: tuple[str, ...]`, `epsilon: float`, `swiglu_limit: float`, `kda_num_heads: int`, `kda_head_dim: int`, `kda_conv_kernel_size: int`, `kda_gate_lower_bound: float | None`, `tie_word_embeddings: bool`, `padding_idx: int | None`, `mhc: bool`, `hc_mult: int`, `hc_sinkhorn_iters: int`, `hc_eps: float`, `index_topk: int`, `index_head_dim: int`, `index_n_heads: int`, `index_kpool: int`, `index_kpool_always_select_tail: bool`, `indexer_types: tuple[str, ...]`, `quantized: bool`, `weight_block_n: int`, `weight_block_k: int`
        - [`query_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L281) · C901 1
        - [`kv_head_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L285) · C901 1
        - [`parse(cls, source, *, allow_mhc=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L289) · C901 11
        - [`state_kinds(self, layers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L366) · C901 1 · Paged-attention and GDN layer counts exercised by ``layers``.
        - [`weight_types(self, kind, mlp_kind='sparse', indexer_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L373) · C901 15 · Checkpoint keys for one decoder of ``kind`` with BF16 storage.

    **Functions and methods**

    - [`_parse_fp8_config(source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L19) · C901 7
    - [`_parse_hyper_connections(text, allow_mhc)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L46) · C901 7
    - [`_parse_sparse_indexer(text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L76) · C901 7
    - [`_parse_model_dimensions(text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L112) · C901 5
    - [`_parse_moe_numerics(text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L149) · C901 3
    - [`_parse_kda_config(text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L168) · C901 11
    - [`_parse_layer_schedule(text, linear, values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L206) · C901 7

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/glm5_moe/decoder.py"

    [`src/flagmega/importer/models/glm5_moe/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L1)

    GLM-5.3-Flash decoder construction: nope MLA, noaux_tc routing, clamped SwiGLU MoE.

    **Functions and methods**

    - [`linear(value, weight, *, weight_scale=None, config=None, name=None, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L8) · C901 4
    - [`projection(value, weights, key, config, *, prefix, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L21) · C901 1
    - [`rms_norm(value, weight, epsilon, *, name, output_dtype='bfloat16')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L28) · C901 1
    - [`gated_rms_norm(value, gate, weight, epsilon, *, name, activation='sigmoid', output_dtype='bfloat16')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L37) · C901 1 · ``FusedRMSNormGated``: one FP32 interior, one rounding at ``output_dtype``.
    - [`build_hyper_connection(streams, weights, config, *, stage, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L53) · C901 1 · Build one GLM-5 mHC projection and collapse its input streams.
    - [`apply_hyper_connection(value, residual, post, comb, config, *, stage, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L71) · C901 1 · Expand a block result and add the doubly-stochastic residual mix.
    - [`build_mla_attention(value, state, layer_id, advance, weights, config, *, prefix, dsa_state=None, dsa_layer_id=None, dsa_advance=None, topk=None, indexer_kind=None, dsa_layer_ids=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L76) · C901 5 · Unabsorbed nope MLA over the paged KV cache.
    - [`build_kda_attention(value, conv_state, recurrent_state, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L164) · C901 2 · GLM-5.3 KDA decode step per the published modeling.
    - [`sigmoid_noaux_tc_routing(value, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L235) · C901 1 · GLM/DeepSeek noaux_tc routing: select on ``sigmoid(x) + bias``, weight on ``sigmoid(x)``.
    - [`build_moe(value, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L250) · C901 1
    - [`build_dense_mlp(value, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L289) · C901 3 · GLM dense SwiGLU block used by the first ``first_k_dense_replace`` layers.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/glm5_moe/importer.py"

    [`src/flagmega/importer/models/glm5_moe/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L1)

    Supported GLM-5.3-Flash single-layer text decode subset.

    **Classes**

    - [`Glm5MoeImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L60) · Import text inference for one GLM-5.3-Flash sparse-MLA MoE layer.
        - Fields `kind = 'mla_attention'`
        - [`__init__(self, checkpoint, *, layer=None, revision=None, block_size=256, num_blocks=16)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L65) · C901 8
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L100) · C901 16
    - [`Glm5MoeModelImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L312) · Import the complete supported BF16 GLM text decoder.
        - [`__init__(self, checkpoint, *, revision=None, block_size=256, num_blocks=16)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L322) · C901 2
        - [`parameter_bank_schema(self, layers, keys, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L346) · C901 6 · Build a verified checkpoint-row schema for one repeated layer family.
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L381) · C901 1
    - [`_Glm5MoeGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L423) · Bases `Module`
        - [`__init__(self, importer, *, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L424) · C901 1
        - [`weight_at(self, key, value_type, *, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L429) · C901 3
        - [`decoder(self, kind, mlp_kind, state_types, indexer_kind=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L445) · C901 13
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L561) · C901 14
        - [`_prepare_decoder_signatures(self, c, importer, kda_states, paged, dsa, decoder_keys)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L725) · C901 6
        - [`_materialize_glm_expert_weights(self, mlp_kind, packed_experts, weights, c, layer, layer_prefix, kind, group_base)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L743) · C901 7

    **Functions and methods**

    - [`_kda_conv_weight(weights, config, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L42) · C901 1 · Assemble the depthwise conv weight as ``&#91;3, heads, head_dim, kernel&#93;``.
    - [`_prepare_glm_layer_weights(kind, c, weights, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/importer.py#L809) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.glm5_moe.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/config.py#L1)
    - [`flagmega.importer.models.glm5_moe.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/decoder.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.dsa_indexer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/dsa_indexer.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/glm5_moe/synthetic.py"

    [`src/flagmega/importer/models/glm5_moe/synthetic.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L1)

    GLM-5.3-Flash synthetic checkpoints at reduced and published scale.

    **Functions and methods**

    - [`_is_fp8_weight(key, shape, config=None, attention_kind=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L46) · C901 8
    - [`_add_fp8_scales(config, shapes, attention_kind=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L67) · C901 4
    - [`configuration(scale=REDUCED)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L81) · C901 5
    - [`_hc_shapes(text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L155) · C901 2
    - [`_weight_shapes(config, layer, mlp_kind='sparse')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L170) · C901 7
    - [`kda_weight_shapes(config, mlp_kind='sparse')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L232) · C901 4 · GLM-5.3 KDA (linear-attention) layer weights, published modeling naming.
    - [`checkpoint_layer(scale=REDUCED, *, requested=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L289) · C901 3 · Index of the sparse MLA layer the importer exercises for ``scale``.
    - [`checkpoint(scale=REDUCED, *, seed=20260916, with_values=True, layer=None, kind='mla', full_model=False, expert_layout='packed')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/glm5_moe/synthetic.py#L306) · C901 12

    **Internal imports**

    - [`flagmega.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/llama3/__init__.py"

    [`src/flagmega/importer/models/llama3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/__init__.py#L1)

??? note "src/flagmega/importer/models/llama3/importer.py"

    [`src/flagmega/importer/models/llama3/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L1)

    Llama 3.x dense decoder importer.

    **Classes**

    - [`Llama3LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L43)
        - Fields `vocab_size: int`, `num_hidden_layers: int`, `hidden_size: int`, `intermediate_size: int`, `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `epsilon: float`, `rope_theta: float`, `max_position_embeddings: int`, `padding_idx: int | None`, `tie_word_embeddings: bool`, `rope_scaling: Mapping[str, Any] | None = None`
        - [`query_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L59) · C901 1
        - [`kv_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L63) · C901 1
    - [`Llama3LayerImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L157) · Import the first dense Llama decoder layer for one-token decode.
        - [`__init__(self, checkpoint: Checkpoint | str, *, layer: int=0, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L164) · C901 2
        - [`import_module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L195) · C901 3
    - [`Llama3ModelImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L318) · Import a complete dense Llama causal-LM decode step.
        - [`__init__(self, checkpoint: Checkpoint | str, *, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L326) · C901 2
        - [`import_module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L357) · C901 6

    **Functions and methods**

    - [`llama3_inverse_frequencies(config: Llama3LayerConfig) -> tuple[float, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L67) · C901 4 · Return the checkpoint's exact FP32 rotary frequency table.
    - [`_parse_config(config: Mapping[str, Any]) -> Llama3LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L106) · C901 7
    - [`_discover_layer_prefix(keys: tuple[str, ...], layer: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L140) · C901 2
    - [`_require_tensor(checkpoint: Checkpoint, key: str, shape: tuple[int, ...], dtype: DType) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L148) · C901 3
    - [`import_llama3_layer(checkpoint: Checkpoint | str, *, layer: int=0, block_size: int=256, num_blocks: int=16, revision: str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L700) · C901 1
    - [`import_llama3_model(checkpoint: Checkpoint | str, *, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/llama3/importer.py#L712) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen3.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/qwen3/__init__.py"

    [`src/flagmega/importer/models/qwen3/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen3/importer.py"

    [`src/flagmega/importer/models/qwen3/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1)

    Qwen3 dense decoder-layer importer aligned with nncase's Qwen3 path.

    **Classes**

    - [`_FixedTokenBatch`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L41) · Fixed-token batch for the non-ragged decode and prefill entries.
        - Fields `tokens: int = 1`, `logits_rows: int = 1`
        - [`paged_options(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L54) · C901 1
        - [`declaration(self, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L57) · C901 1
    - [`Qwen3LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L99)
        - Fields `vocab_size: int`, `num_hidden_layers: int`, `hidden_size: int`, `intermediate_size: int`, `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `epsilon: float`, `rope_theta: float`, `max_position_embeddings: int`, `padding_idx: int | None`, `tie_word_embeddings: bool`
        - [`query_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L114) · C901 1
        - [`kv_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L118) · C901 1
    - [`Qwen3LayerImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L407) · Import the first dense Qwen3 decoder layer for one-token decode.
        - [`__init__(self, checkpoint: Checkpoint | str, *, layer: int=0, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH, native_compute_profile: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L414) · C901 2
        - [`import_module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L447) · C901 3
        - [`_require_tensor(self, key: str, shape: tuple[int, ...], dtype: DType) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L574) · C901 3
        - [`_discover_layer_prefix(keys: tuple[str, ...], layer: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L583) · C901 2
        - [`_parse_config(config: Mapping[str, Any]) -> Qwen3LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L591) · C901 6
    - [`Qwen3ModelImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L620) · Import a complete dense Qwen3 causal-LM decode step.
        - [`__init__(self, checkpoint: Checkpoint | str, *, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH, native_compute_profile: str | None=None, execution_phase: str='ragged', num_tokens: int=1) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L630) · C901 5
        - [`import_module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L681) · C901 18
        - [`_require_tensor(self, key: str, shape: tuple[int, ...], dtype: DType) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1149) · C901 3
        - [`_lm_head_input(self, builder, hidden, output_type, logits_indices)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1157) · C901 3
        - [`_finish_entry(self, builder, input_ids, positions, logits_indices, entry_state, state, logits, token_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1171) · C901 2
        - [`_weight_info(self, key: str, shape: tuple[int, ...]) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1180) · C901 5

    **Functions and methods**

    - [`_native_attrs(encoding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L61) · C901 1
    - [`_placeholder_scale(builder, n, k, *, node_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L65) · C901 1
    - [`_linear(builder, value, weight, encoding, *, node_id, output_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L75) · C901 2 · Project ``value`` by ``weight``; native GGUF rows keep their packed storage.
    - [`_build_rotary_embedding(builder, *, prefix, value, config, positions=None, state=None, inverse_frequencies=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L122) · C901 3 · Token-step position embeddings shared by all decoder invocations.
    - [`_build_attention_dataflow(builder: IRBuilder, *, prefix: str, value, state, q_weight, k_weight, v_weight, q_norm_weight, k_norm_weight, output_weight, layer_id, config: Qwen3LayerConfig, output_id: str | None=None, updated_state_id: str | None=None, position_embeddings=None, positions=None, advance_sequence=None, inverse_frequencies=(), encodings: Mapping[str, str | None] | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L170) · C901 10 · Build nncase's QKV/RoPE/cache/PagedAttention/O-projection boundaries.
    - [`_reject_native_profile(profile)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L401) · C901 2
    - [`import_qwen3_layer(checkpoint: Checkpoint | str, *, layer: int=0, block_size: int=256, num_blocks: int=16, revision: str | None=None, native_compute_profile: str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1195) · C901 1
    - [`import_qwen3_model(checkpoint: Checkpoint | str, *, block_size: int=256, num_blocks: int=16, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH, native_compute_profile: str | None=None, execution_phase: str='ragged', num_tokens: int=1) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1209) · C901 1
    - [`_positive_int(config: Mapping[str, Any], key: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1232) · C901 3
    - [`_optional_int(value: object) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3/importer.py#L1242) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.tensors.pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/pack.py#L1)
    - [`flagmega.ir.ops.tensors.unpack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/tensors/unpack.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/__init__.py"

    [`src/flagmega/importer/models/qwen3_5/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/common.py"

    [`src/flagmega/importer/models/qwen3_5/common.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)

    Qwen3.5 architecture importer, including Qwen3.8 layer 0.

    **Classes**

    - [`Qwen35LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L30)
        - Fields `vocab_size: int`, `num_hidden_layers: int`, `hidden_size: int`, `intermediate_size: int`, `num_key_heads: int`, `num_value_heads: int`, `key_head_dim: int`, `value_head_dim: int`, `conv_kernel_size: int`, `epsilon: float`, `weight_block_n: int`, `weight_block_k: int`, `padding_idx: int | None`
        - [`key_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L46) · C901 1
        - [`value_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L50) · C901 1
        - [`conv_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L54) · C901 1
    - [`Qwen35Layer0Importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L58) · Import only the first Qwen3.5/Qwen3.8 linear-attention decoder block.
        - [`__init__(self, checkpoint: Checkpoint | str, *, revision: str | None=None, batch: RaggedBatch=DEFAULT_RAGGED_BATCH) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L61) · C901 1
        - [`import_module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L70) · C901 5
        - [`_require_tensor(self, key: str, expected_shape: tuple[int, ...], expected_dtype: DType | tuple[DType, ...] | None=None) -> TensorInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L329) · C901 3
        - [`_discover_layer_prefix(keys: tuple[str, ...]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L351) · C901 4
        - [`_model_prefix(layer_prefix: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L373) · C901 2
        - [`_parse_config(config: Mapping[str, Any], *, allow_unquantized=False) -> Qwen35LayerConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L380) · C901 16

    **Functions and methods**

    - [`import_qwen3_8_layer0(checkpoint: Checkpoint | str, *, revision: str | None=None) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L440) · C901 1
    - [`_positive_int(config: Mapping[str, Any], key: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L444) · C901 3
    - [`_optional_int(value: object, key: str) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L454) · C901 4
    - [`_ceil_div(value: int, divisor: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L465) · C901 1
    - [`_weight_id(relative_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L469) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/config.py"

    [`src/flagmega/importer/models/qwen3_5/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1)

    Validated text-decoder configuration and checkpoint weight contracts.

    **Classes**

    - [`Qwen35MoeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L14)
        - Fields `hidden_size: int`, `vocab_size: int`, `num_hidden_layers: int`, `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `num_key_heads: int`, `num_value_heads: int`, `key_head_dim: int`, `value_head_dim: int`, `conv_kernel_size: int`, `num_experts: int`, `num_experts_per_tok: int`, `intermediate_size: int`, `shared_intermediate_size: int`, `layer_types: tuple[str, ...]`, `epsilon: float`, `rotary_dim: int`, `rope_theta: float`, `tie_word_embeddings: bool`, `padding_idx: int | None`
        - [`query_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L38) · C901 1
        - [`kv_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L42) · C901 1
        - [`value_dim(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L46) · C901 1
        - [`conv_dim(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L50) · C901 1
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L54) · C901 15
        - [`weight_types(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L117) · C901 3

    **Functions and methods**

    - [`_parse_dense_dimensions_and_layers(mapping, text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L160) · C901 5

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/decoder.py"

    [`src/flagmega/importer/models/qwen3_5/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L1)

    Editable decoder construction; no model-specific behavior in codegen.

    **Functions and methods**

    - [`linear(value, weight, *, name=None, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L9) · C901 1
    - [`rms_norm(value, weight, epsilon, *, name, output_dtype='bfloat16')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L13) · C901 1
    - [`gdn_output_projection(value, weight, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L25) · C901 2
    - [`build_linear_attention(value, state, layer_id, weights, config, *, prefix, value_head_order='grouped')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L37) · C901 2
    - [`partial_rope(value, cosine, sine, config, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L59) · C901 1
    - [`build_full_attention(value, state, layer_id, advance, cosine, sine, weights, config, *, prefix, fused_projection=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L63) · C901 3
    - [`build_moe(value, weights, config, *, prefix, build_shared_expert=None, router_output_dtype='float32')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L124) · C901 3

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/dense.py"

    [`src/flagmega/importer/models/qwen3_5/dense.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1)

    Dense Qwen3.5 text decode with native packed GGUF projection weights.

    **Classes**

    - [`Qwen35DenseConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L33) · Bases `Qwen35LayerConfig`
        - Fields `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `rotary_dim: int`, `rope_theta: float`, `layer_types: tuple[str, ...]`
        - [`query_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L42) · C901 1
        - [`kv_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L46) · C901 1
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L50) · C901 5
        - [`weight_shapes(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L72) · C901 2
    - [`Qwen35DenseImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L96)
        - [`__init__(self, checkpoint, *, revision=None, layers=None, block_size=256, num_blocks=16, batch: RaggedBatch=DEFAULT_RAGGED_BATCH, _fixed_tokens=None, _mtp=False, _mtp_kv_sync=False, _mtp_hidden_lanes=1, _expose_hidden=False, _expose_gdn_trace=False, _gdn_out_of_place=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L98) · C901 10
        - [`info(self, key, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L155) · C901 3
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L163) · C901 8
    - [`_Qwen35DenseGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L227) · Bases `Module`
        - [`__init__(self, importer, tokens, leading, *, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L228) · C901 1
        - [`weight_at(self, key, shape, *, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L235) · C901 1
        - [`project(self, value, weights, infos, key, *, name, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L241) · C901 2
        - [`linear_attention(self, value, state, layer_id, weights, infos, name, state_out=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L251) · C901 2
        - [`full_attention(self, value, state, layer_id, advance, cosine, sine, weights, infos, name, key_bias=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L297) · C901 7
        - [`decoder(self, kind, infos, state_type, rotary_type, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L339) · C901 7
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L400) · C901 14
        - [`_output_head(self, token_parameters, logits_indices, hidden, embedding, emb_key, mtp_prefix, entry_gdn, entry_gdn_out, entry_paged, gdn, gdn_out, paged, traces, h_input)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L496) · C901 6
        - [`_build_mtp_input_state(self, importer, tokens, c, mtp_prefix, hidden)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L526) · C901 3

    **Functions and methods**

    - [`rms_norm(value, weight, epsilon, *, name, zero_bias=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L22) · C901 1
    - [`_attach_mtp_entry(module, draft)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L200) · C901 4 · Add the NextN graph while retaining one node per shared weight.
    - [`supports_sm120_ordinary_decode(metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L554) · C901 1 · Compatibility helper for ordinary decode geometry checks.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.model_metadata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model_metadata.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen3_5.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.decode_geometry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/decode_geometry.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/dflash.py"

    [`src/flagmega/importer/models/qwen3_5/dflash.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L1)

    DFlash GGUF metadata and tensor import plan.

    **Classes**

    - [`DFlashImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L14)
        - [`__init__(self, checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L15) · C901 3
        - [`import_plan(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L24) · C901 12
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L85) · C901 1

    **Functions and methods**

    - [`import_dflash(checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dflash.py#L91) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/gguf.py"

    [`src/flagmega/importer/models/qwen3_5/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L1)

    Qwen3.5 MoE text decode-1 and N-token prefill with native packed GGUF expert banks.

    **Classes**

    - [`Qwen35MoeGgufConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L26) · Bases `Qwen35MoeConfig`
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L29) · C901 1
    - [`_Graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L36) · Bases `Module`
        - [`__init__(self, importer, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L37) · C901 1
        - [`weight_at(self, key, shape, *, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L44) · C901 1
        - [`project(self, value, weights, infos, key, *, name, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L50) · C901 2
        - [`linear_attention(self, value, state, layer_id, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L60) · C901 2
        - [`full_attention(self, value, state, layer_id, advance, cosine, sine, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L82) · C901 2
        - [`moe(self, value, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L112) · C901 5
        - [`decoder(self, kind, infos, state_type, rotary_type, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L185) · C901 4
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L219) · C901 11
    - [`Qwen35MoeGgufImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L323) · Import text inference only; vision and speculative MTP stay out of scope.
        - Fields `EXPERT_KEYS = ('mlp.experts.gate_proj.weight', 'mlp.experts.up_proj.weight', 'mlp.experts.down_proj.weight')`, `PACKED_EXPERT_KEY = 'mlp.experts.packed'`
        - [`__init__(self, checkpoint, *, layer=None, revision=None, block_size=256, num_blocks=16, fused_shared_expert=True, packed_experts=True, execution_phase='decode', num_tokens=1, all_logits=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L326) · C901 7
        - [`weight_shapes(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L367) · C901 2
        - [`info(self, key, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L397) · C901 3
        - [`_shared_gate_info(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L405) · C901 2 · The F32 &#91;h&#93; sigmoid-gate vector imported as a BF16 &#91;1, h&#93; row.
        - [`_packed_expert_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L417) · C901 2 · Replace the three expert banks with one per-expert packed bank.
        - [`_split_query_gate_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L441) · C901 2 · Per-head &#91;query, gate&#93; row split, expressed on the packed weight.
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L460) · C901 1

    **Functions and methods**

    - [`linear(value, weight, *, name=None, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/gguf.py#L21) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen3_5.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1)
    - [`flagmega.importer.models.qwen3_5.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.quantized_moe_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/quantized_moe_decode.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/moe.py"

    [`src/flagmega/importer/models/qwen3_5/moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L1)

    Complete BF16 hybrid text decode with one reusable function per layer kind.

    **Classes**

    - [`Qwen35MoeImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L28) · Import text inference only; vision and speculative MTP are separate models.
        - [`__init__(self, checkpoint, *, layer=None, revision=None, block_size=256, num_blocks=16, batch: RaggedBatch=DEFAULT_RAGGED_BATCH, fused_qkvg_projection=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L31) · C901 3
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L57) · C901 3
    - [`_Qwen35MoeGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L97) · Bases `Module`
        - [`__init__(self, importer, native_gdn_output, packed_output_type, value_head_order, *, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L98) · C901 1
        - [`weight_at(self, key, value_type, *, group=None, native_output=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L106) · C901 4
        - [`decoder(self, kind, state_type, rotary_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L125) · C901 7
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/moe.py#L192) · C901 8

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/ragged.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen3_5.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1)
    - [`flagmega.importer.models.qwen3_5.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/importer/models/qwen3_5/mtp.py"

    [`src/flagmega/importer/models/qwen3_5/mtp.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L1)

    One Qwen3.5 NextN step; uses the dense full-attention decoder dataflow.

    **Classes**

    - [`Qwen35MTPImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L12) · Bases `Qwen35DenseImporter`
        - [`__init__(self, checkpoint, *, revision=None, block_size=256, num_blocks=16, hidden_lanes=1, num_tokens=1, kv_sync=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L13) · C901 1

    **Functions and methods**

    - [`import_qwen35_mtp(checkpoint, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/mtp.py#L20) · C901 1

    **Internal imports**

    - [`flagmega.importer.models.qwen3_5.dense`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/dense.py#L1)

??? note "src/flagmega/importer/models/qwen4/__init__.py"

    [`src/flagmega/importer/models/qwen4/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/__init__.py#L1)

    **Internal imports**

    - [`flagmega.importer.models.qwen4.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L1)
    - [`flagmega.importer.models.qwen4.gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L1)
    - [`flagmega.importer.models.qwen4.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L1)

??? note "src/flagmega/importer/models/qwen4/config.py"

    [`src/flagmega/importer/models/qwen4/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L1)

    Validated Qwen4-35B-A3B (llama.cpp qwen4exp) text-decoder configuration.

    **Classes**

    - [`Qwen4Config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L19)
        - Fields `hidden_size: int`, `vocab_size: int`, `num_hidden_layers: int`, `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `value_head_dim: int`, `rotary_dim: int`, `rope_theta: float`, `epsilon: float`, `num_experts: int`, `num_experts_per_tok: int`, `intermediate_size: int`, `shared_intermediate_size: int`, `num_key_heads: int`, `num_value_heads: int`, `key_head_dim: int`, `conv_kernel_size: int`, `hyper_connections: int`, `hyper_connection_rank: int`, `ple_layers: tuple[int, ...]`, `ple_ngram_size: int`, `ple_heads_per_ngram: int`, `ple_conv_kernel: int`, `ple_head_dim: int`, `ple_table_rows: int | None`, `layer_types: tuple[str, ...]`, `tie_word_embeddings: bool`, `padding_idx: int | None = None`, `indexer_top_k: int | None = None`
        - [`query_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L52) · C901 1
        - [`kv_size(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L56) · C901 1
        - [`gdn_value_head_dim(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L60) · C901 1
        - [`value_dim(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L65) · C901 1
        - [`conv_dim(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L69) · C901 1
        - [`ple_heads(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L73) · C901 1
        - [`ple_channels(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L77) · C901 1
        - [`ple_history(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L81) · C901 1
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L85) · C901 16

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/importer/models/qwen4/gguf.py"

    [`src/flagmega/importer/models/qwen4/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L1)

    Qwen4-35B-A3B (llama.cpp qwen4exp) text decode-1 and N-token prefill from GGUF.

    **Classes**

    - [`Qwen4GgufConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L133) · Bases `Qwen4Config`
        - [`parse(cls, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L136) · C901 1
    - [`_Graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L143) · Bases `Module`
        - [`__init__(self, importer, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L144) · C901 1
        - [`weight_at(self, key, shape, *, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L153) · C901 1
        - [`project(self, value, weights, infos, key, *, name, output_dtype=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L166) · C901 2
        - [`runtime_splat(self, target_type, scalar, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L176) · C901 1
        - [`hc_norm(self, value, weight, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L185) · C901 2 · Per-stream RMSNorm over the last axis with a (hc, e) gamma.
        - [`hc_mix(self, streams, norm_w, weights, infos, down_key, up_key, *, with_inject, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L215) · C901 2
        - [`hc_combine(self, streams, value, inject, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L235) · C901 3
        - [`ple_module(self, streams, ple_emb, state_view, weights, infos, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L255) · C901 1
        - [`linear_attention(self, value, state, layer_id, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L283) · C901 1
        - [`full_attention(self, value, state, layer_id, advance, cosine, sine, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L304) · C901 2
        - [`moe(self, value, weights, infos, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L329) · C901 5
        - [`decoder(self, kind, infos, state_type, rotary_type, index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L384) · C901 4
        - [`layer_weights(self, layer, kind, keys, raw_infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L421) · C901 9
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L478) · C901 10
    - [`Qwen4GgufImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L579) · Import text inference only; vision and MTP stay out of scope.
        - Fields `EXPERT_KEYS = ('ffn_gate_exps.weight', 'ffn_up_exps.weight', 'ffn_down_exps.weight')`, `PACKED_EXPERT_KEY = 'ffn_experts_packed'`
        - [`__init__(self, checkpoint, *, layer=None, revision=None, block_size=256, num_blocks=16, fused_shared_expert=True, packed_experts=True, execution_phase='decode', num_tokens=1, all_logits=False, ple_table_input=False, fused_hc_norm=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L588) · C901 8
        - [`weight_shapes(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L647) · C901 2
        - [`ple_weight_shapes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L676) · C901 1
        - [`info(self, key, shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L685) · C901 3
        - [`_shared_gate_info(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L693) · C901 2 · The F32 &#91;h&#93; sigmoid-gate vector imported as a BF16 &#91;1, h&#93; row.
        - [`_packed_expert_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L705) · C901 2
        - [`_split_rows(self, info, key, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L721) · C901 1 · One contiguous row block of a packed projection, as a constant field.
        - [`_split_qkv_gate_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L727) · C901 1
        - [`_split_beta_alpha_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L735) · C901 1
        - [`_split_query_gate_infos(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L743) · C901 1
        - [`_conv1d_info(self, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L751) · C901 1
        - [`_decoder_infos(self, kind, infos)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L756) · C901 2
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L768) · C901 1

    **Functions and methods**

    - [`qwen4_gguf_config(checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L27) · C901 9 · Native ARM Qwen4 (llama.cpp qwen4exp) config in GGUF terms.
    - [`rms_norm(value, weight, epsilon, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L122) · C901 1 · Qwen4 RMSNorm: the GGUF gamma is a direct multiplier (no HF ``1 + w``).

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen4.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/config.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.moe.quantized_moe_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/quantized_moe_decode.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/ple.py#L1)

??? note "src/flagmega/importer/models/qwen4/importer.py"

    [`src/flagmega/importer/models/qwen4/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L1)

    Qwen4 full-model importer entry point (native GGUF checkpoints).

    **Classes**

    - [`Qwen4Importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L12) · Import the complete Qwen4 text decoder; HC/PLE require the full stream.
        - [`__init__(self, checkpoint, *, layer=None, revision=None, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L15) · C901 2
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/importer.py#L22) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.models.qwen4.gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4/gguf.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/__init__.py"

    [`src/flagmega/importer/models/qwen4_moe/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/__init__.py#L1)

    **Internal imports**

    - [`flagmega.importer.models.qwen4_moe.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L1)
    - [`flagmega.importer.models.qwen4_moe.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/config.py"

    [`src/flagmega/importer/models/qwen4_moe/config.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L1)

    Configuration and BF16 checkpoint ABI for Qwen4 text decode.

    **Classes**

    - [`Qwen4MoeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L14) · Bases `Qwen35MoeConfig`
        - Fields `hc_count: int`, `hc_lowrank: int`, `indexer_n_heads: int`, `indexer_head_dim: int`, `indexer_compress_ratio: int`, `indexer_budget: int`, `ple_layer_ids: tuple[int, ...]`, `ple_embed_dim: int`, `ple_conv_kernel_size: int`, `ngram_size: int`, `heads_per_ngram: int`, `split_ngram_parts: int`, `eos_token_id: int`
        - [`parse(cls, source, *, modelopt=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L30) · C901 11
        - [`hc_width(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L71) · C901 1
        - [`ple_history(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L75) · C901 1
        - [`ngram_heads(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L79) · C901 1
        - [`hc_types(self, prefix, *, inject)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L82) · C901 2
        - [`weight_types(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L92) · C901 6
        - [`ple_types(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L111) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.models.qwen3_5.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/config.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/decoder.py"

    [`src/flagmega/importer/models/qwen4_moe/decoder.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L1)

    Qwen4 decoder dataflow, including HC, PLE, GDN, QSA and MoE.

    **Functions and methods**

    - [`_fixed_tokens(value) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L19) · C901 1
    - [`int8_block_k(codes, scales)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L24) · C901 1
    - [`linear(value, weight, *, name=None, output_dtype=None, paired_swiglu=False, float_activation=False, matrix_cores=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L30) · C901 14
    - [`_gguf_activation_quantization(encoding, *, default='dynamic_fp8')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L88) · C901 3
    - [`feature_slice(value, start, stop, *, name=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L96) · C901 1
    - [`weight_rows(weight, start, stop)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L100) · C901 1 · Rows ``start:stop`` of an encoded weight matrix, which each hold whole blocks.
    - [`packed_moe(value, weights, config, *, prefix, routed_bank=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L106) · C901 5 · Select expert matrices by copying packed rows, then run native GEMVs.
    - [`_routes(logits, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L132) · C901 1 · Top-``count`` experts of each router row and their renormalized weights.
    - [`_routed_banks(value, weights, config, logits, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L142) · C901 3 · Every token's routed experts as one gate/up and one down call, or None when the banks do not fit.
    - [`_router_logits(value, weights, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L177) · C901 1
    - [`_shared_expert(value, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L182) · C901 2
    - [`_packed_moe(value, weights, config, *, prefix, logits=None, shared=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L190) · C901 3
    - [`_routed_bank_moe(value, weights, ids, scores)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L201) · C901 2
    - [`_gathered_expert_moe(value, weights, ids, scores, config)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L219) · C901 5
    - [`nvfp4_route_plan(value, router, config, bank, roots, layer, *, fp32_router=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L247) · C901 6
    - [`nvfp4_route_apply(value, plan, layout, layer, *, preactivated=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L279) · C901 2
    - [`dense_shared_expert(value, weights, shared_gate, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L296) · C901 4
    - [`scaled(value, factor)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L321) · C901 2
    - [`grouped_norm(value, weight, config, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L331) · C901 1
    - [`_grouped_norm(value, weight, count, hidden, epsilon, *, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L335) · C901 2
    - [`hyper_mix(streams, weights, config, *, inject, prefix, name=None, use_hc_pre=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L351) · C901 3
    - [`hyper_mix_primitives(streams, norm_weight, down_weight, up_weight, injection_weight, *, hc_count, epsilon, stream_scale, mix_product_cast_dtype, collapsed_dtype, injection_scale, name, down_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L367) · C901 4 · Build the original primitive dataflow from the Qwen4 HC attributes.
    - [`hyper_inject(streams, output, injection, config, *, round_residual_product=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L393) · C901 2
    - [`linear_attention(value, state, layer_id, weights, config, *, prefix, value_head_order='grouped', packed_projection_q8_1=False, token_states=(), updates=None, kept=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L409) · C901 12 · In a verify step, ``token_states`` receive the convolution state after each token but the last and
    - [`full_attention(value, paged, index_cache, layer_id, advance, cosine, sine, weights, config, *, prefix, cache_dtype=DType.BFLOAT16, contiguous_query_gate=False, bf16_norm_boundaries=False, qsa_query_block=1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L497) · C901 9
    - [`ple(streams, embedding, history, weights, config, *, prefix, kept_rows=None, return_steps=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L585) · C901 5
    - [`as_bf16(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L623) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.models.qwen3_5.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.moe.group_routes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/group_routes.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_down`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_down.py#L1)
    - [`flagmega.ir.ops.nn.moe.routed_bank_gate_up`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/routed_bank_gate_up.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/gguf.py"

    [`src/flagmega/importer/models/qwen4_moe/gguf.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/gguf.py#L1)

    Qwen4 GGUF tensor and metadata bindings.

    **Functions and methods**

    - [`tensor_aliases(raw, prefix, ple_layers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/gguf.py#L9) · C901 10
    - [`config_from_gguf(checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/gguf.py#L66) · C901 12

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/importer.py"

    [`src/flagmega/importer/models/qwen4_moe/importer.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1)

    Qwen4 text inference import with independently owned decode state.

    **Classes**

    - [`Qwen4MoeImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L163)
        - Fields `int8_scale_dtype = 'float32'`, `hybrid_q6k_q8 = False`, `pack_dense_q6_k = False`
        - [`_parse_longctx_options(buckets, num_blocks, block_size, modelopt, *, num_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L170) · C901 9
        - [`_configure_modelopt_profile(self, c, layer, use_hc_pre)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L199) · C901 4
        - [`__init__(self, checkpoint, *, layer=None, revision=None, block_size=256, num_blocks=16, use_hc_pre=False, enable_prefill=None, buckets=None, context_tokens=None, num_tokens=1, qsa_query_block=1, cuda_graph_decode=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L212) · C901 17
        - [`_configure_execution_profile(self, c)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L321) · C901 8
        - [`_configure_dense_packing(self, c, use_hc_pre)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L346) · C901 9
        - [`nvfp4_projection(self, name, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L379) · C901 7
        - [`pack_projection(self, name, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L397) · C901 1
        - [`q6_k_projection(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L401) · C901 2
        - [`projection_storage(self, name, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L407) · C901 3
        - [`int8_projection_groups(self, kind)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L416) · C901 3
        - [`modelopt_expert_bank(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L426) · C901 12
        - [`gguf_layer_types(self, kind, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L484) · C901 7
        - [`_numerical_contract(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L515) · C901 2
        - [`_build_shape_bucket_metadata(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L520) · C901 5
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L564) · C901 16
        - [`_describe_expert_overlap(self, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L652) · C901 6
        - [`_describe_expert_bank(self, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L674) · C901 4
    - [`_Qwen4MoeGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L682) · Bases `Module`
        - [`__init__(self, importer, *, metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L683) · C901 1
        - [`weight_abi(self, key, value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L702) · C901 5
        - [`_gguf_encoding_metadata(self, encoding)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L720) · C901 3
        - [`weight_at(self, key, value_type, *, group=None, fp32_gemv=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L729) · C901 3
        - [`projection_at(self, key, value_type, *, name, group=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L744) · C901 7
        - [`decoder(self, kind, rotary_type, *, native_types=None, suffix='', deferred=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L776) · C901 17
        - [`_decoder_mlp(self, streams, weights, states, name, native_types)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L883) · C901 3
        - [`_mlp_weight(key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L899) · C901 1
        - [`_build_shared_mlp(self, mixed, weights, roots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L902) · C901 3
        - [`_staged_mlp_delta(self, mixed, weights, roots, layer, *, prefix, shared=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L931) · C901 2
        - [`_inline_experts(self, mixed, weights, native_types, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L943) · C901 3
        - [`_ple_inputs(self, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L952) · C901 5
        - [`_apply_ple_layer(self, layer, layer_prefix, streams, ple_entry, kept, num_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L979) · C901 2
        - [`_record_dflash_tap(self, taps, layer, streams, num_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L995) · C901 5
        - [`_apply_expert_bank_layer(self, fields, weights, roots, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1018) · C901 2
        - [`_layer_decoder_and_weights(self, decoders, kind, layer_prefix, ordinal, layer, rotary, *, deferred=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1037) · C901 4
        - [`_assemble_dflash_taps(self, taps, tap_layers, num_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1055) · C901 2
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1062) · C901 18
        - [`_layer_mlp(self, fields, weights, roots, layer, mlp_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1186) · C901 5
        - [`_finish(self, params, prefix, streams, state, taps, pending)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1210) · C901 3
        - [`_head_input(self, streams, prefix, *, pending=())`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1223) · C901 2
        - [`_decode_head(self, streams, prefix, *, mixed=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1233) · C901 5
        - [`dense_layer_weights(self, kind, layer_prefix, ordinal, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1258) · C901 11

    **Functions and methods**

    - [`_dflash_tap_layers(layers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L58) · C901 3
    - [`_pack_projection(name, value_type, *, int8_only)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L70) · C901 1
    - [`_checkpoint_dflash_tap_layers(checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/importer.py#L1327) · C901 5 · The target layers a DFlash2 drafter shipped beside the checkpoint reads, or ().

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.checkpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/checkpoint.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.models.qwen3_5.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/decoder.py#L1)
    - [`flagmega.importer.models.qwen4_moe.config`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/config.py#L1)
    - [`flagmega.importer.models.qwen4_moe.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L1)
    - [`flagmega.importer.models.qwen4_moe.modelopt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L1)
    - [`flagmega.importer.models.qwen4_moe.ple_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L1)
    - [`flagmega.importer.models.qwen4_moe.w4a16`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.memory_pool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/memory_pool.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)
    - [`flagmega.ir.formats.quantized`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/quantized.py#L1)
    - [`flagmega.ir.ops.nn.quantized.pack_nvfp4_weight`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/pack_nvfp4_weight.py#L1)
    - [`flagmega.ir.ops.nn.quantized.pack_q6_k_weight`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/quantized/pack_q6_k_weight.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.schemas.states.speculative_verify`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/speculative_verify.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/modelopt.py"

    [`src/flagmega/importer/models/qwen4_moe/modelopt.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L1)

    ModelOpt Qwen4 quantization declarations and raw expert tensor ranges.

    **Functions and methods**

    - [`ranked_resident_experts(path, num_layers, num_experts, count, *, preserve_rank=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L15) · C901 8 · Select the global top slots from a binary v1 expert frequency profile.
    - [`quantized_layers(checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L48) · C901 6
    - [`validate_quantization(checkpoint, config, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L69) · C901 3

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.modelopt_ranges`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/ple_staging.py"

    [`src/flagmega/importer/models/qwen4_moe/ple_staging.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L1)

    Read checkpoint-native n-gram rows into the Qwen4 decode input.

    **Classes**

    - [`PleHostTable`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L153) · Gather rows with byte-range reads from the original checkpoint.
        - [`__init__(self, checkpoint, config, model_prefix, layer, *, pin_memory=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L156) · C901 3
        - [`gather(self, token, context)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L179) · C901 4
        - [`_read(self, source, relative, size)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L197) · C901 3
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L205) · C901 2

    **Functions and methods**

    - [`_read_ple_table(checkpoint, config, model_prefix, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L24) · C901 1
    - [`_ple_source_table(checkpoint, config, model_prefix, layer)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L33) · C901 8
    - [`build_ple_host_staging_metadata(checkpoint, config, model_prefix: str, ple_layer_ids: Sequence[int], *, token_embedding=None, batched=False) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L75) · C901 13 · Describe checkpoint-backed rows in the same order as the decode ABI.
    - [`ngram_rows(token, context, *, eos, multipliers, sizes, offsets, heads_per_ngram)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/ple_staging.py#L136) · C901 3 · Return global row numbers using signed int64 hash arithmetic and EOS padding.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.models.qwen4_moe.modelopt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/modelopt.py#L1)
    - [`flagmega.io.modelopt_ranges`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/modelopt_ranges.py#L1)
    - [`flagmega.ir.formats.host_fp8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/host_fp8.py#L1)
    - [`flagmega.ir.schemas.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/host_staging.py#L1)

??? note "src/flagmega/importer/models/qwen4_moe/w4a16.py"

    [`src/flagmega/importer/models/qwen4_moe/w4a16.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L1)

    Qwen4 W4A16 G32. Both paths retain the same packed Q4_0 banks.

    **Functions and methods**

    - [`check_banks(checkpoint, prefix, layers, ple_layers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L11) · C901 8
    - [`_apply(value, ids, scores, gate, up, down)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L25) · C901 1
    - [`routed_g32(value, weights, config, *, prefix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/w4a16.py#L37) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.models.qwen4_moe.decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen4_moe/decoder.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen_image_21/__init__.py"

    [`src/flagmega/importer/models/qwen_image_21/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L1)

    Batch-one Qwen Image 2.1 text-to-image components.

    **Classes**

    - [`_Component`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L48) · Bases `ir.Module`
        - [`__init__(self, source, kind, rows, revision, *, entry='main', **metadata)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L49) · C901 1
        - [`input(self, name, shape, dtype='bfloat16')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L62) · C901 1
        - [`parameter(self, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L65) · C901 2
        - [`linear(self, value, prefix, *, quantized=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L72) · C901 3
        - [`rms(self, value, path, epsilon, **attrs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L84) · C901 1
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L87) · C901 1
    - [`_Text`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L93) · Bases `_Component`
        - [`__init__(self, source, revision, *, batch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L94) · C901 1
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L105) · C901 4
    - [`_DiT`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L135) · Bases `_Component`
        - [`__init__(self, source, revision, *, batch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L136) · C901 2
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L160) · C901 1
        - [`_build_entry(self, *, conditioning)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L164) · C901 11

    **Functions and methods**

    - [`identify_component(keys)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L16) · C901 4
    - [`_extent(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L27) · C901 1
    - [`_slice(value, start, end, axis=-1)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L31) · C901 1
    - [`_broadcast(value, like)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L35) · C901 1
    - [`_splat(shape, value, dtype='bfloat16')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L39) · C901 1
    - [`_matrix_chunks(value, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L43) · C901 1
    - [`import_text(source, revision, *, batch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L247) · C901 1
    - [`import_dit(source, revision, *, batch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L251) · C901 1
    - [`import_vae(source, revision, *, batch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L255) · C901 1
    - [`reject_layer(source, layer, revision, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L261) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.formats.nvfp4`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/formats/nvfp4.py#L1)
    - [`flagmega.importer.models.qwen_image_21.vae`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/models/qwen_image_21/vae.py"

    [`src/flagmega/importer/models/qwen_image_21/vae.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L1)

    Single-frame residual VAE decoder for Qwen Image 2.1.

    **Classes**

    - [`Decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L145) · Bases `_Component`
        - [`__init__(self, source, revision)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L146) · C901 2
        - [`conv(self, x, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L165) · C901 1
        - [`norm(self, x, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L168) · C901 1
        - [`residual(self, x, key)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L173) · C901 1
        - [`attention(self, x)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L179) · C901 1
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/vae.py#L188) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.models.qwen_image_21`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen_image_21/__init__.py#L1)

??? note "src/flagmega/importer/numerics/__init__.py"

    [`src/flagmega/importer/numerics/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/__init__.py#L1)

    Explicit source-runtime numerical contracts, selected at import, not codegen.

??? note "src/flagmega/importer/numerics/dense_decode.py"

    [`src/flagmega/importer/numerics/dense_decode.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L1)

    Element types of a dense decode graph, chosen per target at import.

    **Classes**

    - [`DenseDecodeNumerics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L22)
        - Fields `name: str`, `hidden: str = 'bfloat16'`, `normalized: str = 'bfloat16'`, `projection_output: str | None = None`, `activation_quantization: str | None = None`, `gate_activation_quantization: str | None = None`, `head_activation_quantization: str | None = None`, `moe_activation_quantization: str | None = None`, `kv_cache: str = 'bfloat16'`, `convolution_state: str = 'bfloat16'`, `attention_probability: str = 'normalized'`, `attention_softmax_block: int = 64`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L47) · C901 7
        - [`gate_quantization(self) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L62) · C901 1
        - [`moe_quantization(self) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L66) · C901 1
        - [`head_quantization(self) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L70) · C901 1

    **Functions and methods**

    - [`dense_decode_numerics(name: str | None) -> DenseDecodeNumerics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L121) · C901 3

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.formats.block_scaled`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/formats/block_scaled.py#L1)

??? note "src/flagmega/importer/numerics/gdn_prefill.py"

    [`src/flagmega/importer/numerics/gdn_prefill.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/gdn_prefill.py#L1)

    Expose the native GDN prefill numerical stages as ordinary editable IR.

    **Functions and methods**

    - [`emit_gdn_prefill(source, inputs, emit)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/gdn_prefill.py#L12) · C901 7 · Replace a recurrent frontend node; emit is a typed node constructor.

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.gdn_recurrent_core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/gdn_recurrent_core.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)

??? note "src/flagmega/importer/numerics/llama3.py"

    [`src/flagmega/importer/numerics/llama3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/llama3.py#L1)

    Llama 3.x import contract for the pinned vLLM/Inductor fusion boundaries.

    **Functions and methods**

    - [`apply_llama3_vllm_profile(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/llama3.py#L23) · C901 16
    - [`_rewrite_llama3_numerics(source, hidden_id, wide_parameters, wide_hidden, wide_carries, inputs, cast, norm, emit, decode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/llama3.py#L99) · C901 12

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/builder.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)

??? note "src/flagmega/importer/numerics/partitioned_projection.py"

    [`src/flagmega/importer/numerics/partitioned_projection.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/partitioned_projection.py#L1)

    Declare ordered FP32 K partials followed by one BF16 publication.

    **Functions and methods**

    - [`ordered_projection_parts(lhs, rhs, emit, *, name, parts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/partitioned_projection.py#L6) · C901 4 · RHS is &#91;N, K&#93;; each partial uses the original BF16 operands.
    - [`qwen35_native_projection_parts(lhs, rhs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/partitioned_projection.py#L30) · C901 1

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)

??? note "src/flagmega/importer/numerics/qwen3.py"

    [`src/flagmega/importer/numerics/qwen3.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3.py#L1)

    Qwen3 import contract for pinned vLLM/Inductor fusion boundaries.

    **Functions and methods**

    - [`apply_qwen3_vllm_profile(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3.py#L23) · C901 14
    - [`_rewrite_qwen3_numerics(source, hidden_id, wide_parameters, wide_hidden, wide_carries, inputs, cast, norm, emit, decode)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3.py#L95) · C901 12

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/builder.py#L1)
    - [`flagmega.ir.core.region`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/region.py#L1)

??? note "src/flagmega/importer/numerics/qwen3_5_moe.py"

    [`src/flagmega/importer/numerics/qwen3_5_moe.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L1)

    Pinned vLLM prefill/decode boundaries for the Qwen3.5 hybrid MoE frontend.

    **Functions and methods**

    - [`apply_qwen35_moe_vllm_profile(module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L34) · C901 13
    - [`_verify_qwen35_shared_expert_topology(decoder_names, original)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L130) · C901 6
    - [`_rewrite_qwen35_state_and_attention(source, inputs, hidden_parameters, rotary_parameters, decoder_names, wide, emit, chunk_scan, cast, qk_stats, module, qk_norms)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L154) · C901 13
    - [`_rewrite_qwen35_routing(source, inputs, decoder_names, emit)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L252) · C901 4
    - [`_rewrite_qwen35_expert_projections(source, inputs, emit, wide, cast, shared_expert_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L274) · C901 7
    - [`_rewrite_qwen35_residual(source, inputs, decoder_names, emit, wide, cast, shared_gate_ids)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/qwen3_5_moe.py#L322) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.numerics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/__init__.py#L1)
    - [`flagmega.importer.numerics.gdn_prefill`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/gdn_prefill.py#L1)
    - [`flagmega.importer.numerics.partitioned_projection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/partitioned_projection.py#L1)
    - [`flagmega.importer.numerics.rotary_cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/rotary_cache.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.core.builder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/builder.py#L1)
    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.ops.nn.moe.sparse_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/moe/sparse_experts.py#L1)
    - [`flagmega.ir.ops.nn.recurrent.gdn_recurrent_core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/nn/recurrent/gdn_recurrent_core.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.ir.types.distributed_inference`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/distributed_inference.py#L1)

??? note "src/flagmega/importer/numerics/rotary_cache.py"

    [`src/flagmega/importer/numerics/rotary_cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/rotary_cache.py#L1)

    FP32 coefficients used to construct the native CPU rotary cache.

    **Functions and methods**

    - [`native_rope_inverse_frequencies(head_dim: int, theta: float) -> tuple[float, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/rotary_cache.py#L9) · C901 1

??? note "src/flagmega/importer/qwen4_exp.py"

    [`src/flagmega/importer/qwen4_exp.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L1)

    Qwen4-35B-A3B (`qwen4exp`) text decoder importer with HC, PLE, GDN, QSA-full and MoE.

    **Classes**

    - [`Qwen4ExpConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L25)
        - Fields `vocab_size: int`, `num_hidden_layers: int`, `hidden_size: int`, `hc_count: int`, `hc_low_rank: int`, `num_key_heads: int`, `num_value_heads: int`, `key_head_dim: int`, `value_head_dim: int`, `conv_kernel_size: int`, `epsilon: float`, `num_attention_heads: int`, `num_key_value_heads: int`, `head_dim: int`, `rotary_dim: int`, `rope_theta: float`, `layer_types: tuple[str, ...]`, `num_experts: int`, `num_experts_per_tok: int`, `moe_intermediate_size: int`, `shared_expert_intermediate_size: int`, `shared_expert_gated: bool = True`, `norm_topk_prob: bool = True`, `padding_idx: int | None = None`, `linear_output_gate: str = 'sigmoid'`, `linear_qk_norm_mode: str = 'add'`, `linear_qk_norm_epsilon: float = 1e-06`, `ple_layers: tuple[int, ...] = ()`, `ple_embed_dim: int = 0`, `ple_ngram_size: int = 3`, `ple_conv_kernel: int = 4`, `indexer_budget: int = 2048`
        - [`hc_width(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L60) · C901 1
        - [`key_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L64) · C901 1
        - [`value_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L68) · C901 1
        - [`conv_dim(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L72) · C901 1
        - [`query_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L76) · C901 1
        - [`kv_size(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L80) · C901 1
        - [`ple_expanded_kernel(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L84) · C901 1
        - [`parse(cls, source) -> Qwen4ExpConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L88) · C901 5
        - [`weight_shapes(self, kind: str, *, has_ple: bool=False) -> dict[str, tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L158) · C901 4
    - [`Qwen4ExpImporter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L218) · Import Qwen4-35B-A3B (`qwen4exp`) GGUF checkpoints as decode or prefill programs of a layer range.
        - [`__init__(self, checkpoint, *, revision: str='qwen4exp-gguf', block_size: int=16, num_blocks: int=128, layers=None, part: str | None=None, numerics: str | DenseDecodeNumerics='flagmega-bf16', num_tokens: int=1, execution_phase: str | None=None, last_logits: bool=False, host_embedding: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L221) · C901 8
        - [`info(self, key: str, shape: tuple[int, ...])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L307) · C901 3
        - [`import_module(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L315) · C901 6
    - [`_Qwen4ExpGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L363) · Bases `Module`
        - [`__init__(self, importer: Qwen4ExpImporter, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L365) · C901 1
        - [`cast(self, value, dtype: str, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L380) · C901 1
        - [`scaled(self, value, factor: float, *, name: str | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L387) · C901 1
        - [`grouped_norm(self, value, weight, *, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L390) · C901 1
        - [`weight_at(self, key: str, shape: tuple[int, ...], *, group=None, node_id=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L412) · C901 1
        - [`project(self, value, weights, infos, key, *, name, output_dtype=None, activation_quantization=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L423) · C901 2
        - [`hyper_mix(self, streams, weights, infos, *, key_prefix: str, inject: bool, name: str, rows_extent=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L449) · C901 2
        - [`hyper_inject(self, streams, block_out, injection, *, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L488) · C901 1
        - [`apply_ple(self, streams, ple_rows, ple_state, ple_layer_idx, weights, infos, *, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L499) · C901 1
        - [`linear_attention(self, value, state, layer_id, weights, infos, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L532) · C901 3
        - [`full_attention(self, value, state, layer_id, advance, cosine, sine, weights, infos, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L581) · C901 2
        - [`moe_block(self, value, weights, infos, name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L638) · C901 2
        - [`decoder(self, kind: str, infos, state_type, cosine_type, variant: int, *, has_ple: bool, ple_state_type=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L688) · C901 5
        - [`_entry_inputs(self, emb_key, emb_info)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L737) · C901 7
        - [`forward(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/qwen4_exp.py#L780) · C901 12

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.importer.core.source`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/source.py#L1)
    - [`flagmega.importer.ggml_decoder`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/ggml_decoder.py#L1)
    - [`flagmega.importer.gguf_in_place`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/gguf_in_place.py#L1)
    - [`flagmega.importer.models.qwen3_5.common`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/models/qwen3_5/common.py#L1)
    - [`flagmega.importer.numerics.dense_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/numerics/dense_decode.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.constant_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/constant_recipe.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
