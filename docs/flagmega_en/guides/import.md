# Import

Import turns a checkpoint into typed Python IR. It is the only stage that reads model
weights, and the only place where a source-runtime numerical profile is chosen.

## What a checkpoint can be

| Format | How it is passed | Extra |
| --- | --- | --- |
| `safetensors` directory | `--model /path/to/model-dir` (contains `config.json` and weights) | `.[safetensors]` |
| Single `safetensors` component | `--model /path/to/component.safetensors` | `.[safetensors]` |
| GGUF file | `--model /path/to/model.gguf` | `.[gguf]` |

The importer reads `config.json` for directory checkpoints and GGUF metadata for GGUF files.
It resolves the model family from `architectures` and `model_type`; there is no `--arch`
flag. Configless ComfyUI component files are recognized by tensor keys.

For a split Qwen4 checkpoint, pass the first `.gguf` shard as `--model` and keep the
remaining numbered shards in the same directory. FlagMega verifies the split order from GGUF metadata.

For Qwen4 checkpoints with a separate per-layer embedding (PLE) table, FlagMega looks in
the same directory for `ple-<model>.gguf` or `ple-<model>-<quant>.gguf`. `<model>` is the backbone
filename stem with the shard numbering and quantization suffix removed. For example,
`Model-IQ4_XS-00001-of-00003.gguf` prefers `ple-Model-IQ4_NL.gguf`, the legacy pairing.
FlagMega next checks for a sidecar with the same quantization suffix as the backbone.
If neither preferred file exists, FlagMega uses a single matching sidecar and reports an
error when there are multiple matches or no matches. PLE tables support `IQ4_NL`, `Q4_0`,
and `Q8_0` packed rows.

The Qwen4 and Qwen3.5 dense importers accept `Q4_0` and `Q8_0` GGUF weights for
embeddings and projections. Torch evaluation can decode both formats in the imported IR.
Triton code generation rejects `Q4_0` embeddings and matmuls.

The decode graph quantizes activations in 32-element Q8_1 groups for the native IQ4_XS,
Q4_K, Q5_K, and Q6_K projections. The executable stores the weights in their GGUF encodings.
IQ4_XS projections retain FP32 activation scales. Q5_K projections use the DS4 layout,
which stores two independently rounded FP16 fields for the activation scale and group sum.
The decoder activations and recurrent convolution state are FP32. The attention K/V cache is FP16.

## Supported families

FlagMega registers 12 built-in model importers:

| Family | Importer | Config keys (`architectures` / `model_type`) | Entries |
| --- | --- | --- | --- |
| Llama 3.x | `llama3` | `LlamaForCausalLM` / `llama` | Ragged `main` |
| Qwen3 | `qwen3` | `Qwen3ForCausalLM` / `qwen3` | Ragged `main` (and in-place GGUF) |
| Qwen3.5 dense | `qwen3.5` | `Qwen3_5ForConditionalGeneration` / `qwen3_5` | Ragged `main`, optional NextN `mtp_draft` |
| Qwen3.5 / Qwen3.8 MoE | `qwen3.5_moe` | `Qwen3_5MoeForConditionalGeneration`, `Qwen3_5MoeForCausalLM` / `qwen3_5_moe`, `qwen3_5_moe_text` | Ragged `main` |
| Qwen4 dense | `qwen4` | `Qwen4ForConditionalGeneration` / `qwen4` | Full-model `main` (native GGUF) |
| Qwen4 MoE | `qwen4_moe` | `Qwen4MoeForConditionalGeneration`, `Qwen4MoeForCausalLM`, `Qwen4ExpForConditionalGeneration`, `Qwen4ExpForCausalLM` / `qwen4_moe`, `qwen4_moe_text`, `qwen4_exp`, `qwen4_exp_text`, `qwen4exp` | Single-token / fixed-token / multi-bucket `main` |
| GLM5 MoE | `glm5_moe` | `Glm5NextForConditionalGeneration` / `glm5_next_text` | Single-token `main` |
| MiniCPM5 MoE | `minicpm5_moe` | `MiniCPM5MoEForCausalLM` / `minicpm5_moe` | `main` (in-place GGUF via `ggml_decoder`) |
| DFlash | `dflash` | `DFlashForCausalLM` / `dflash` | Checkpoint import plan / draft `main` |
| Qwen3-VL text conditioning | `qwen3_vl` | `Qwen3VLForConditionalGeneration` / `qwen3_vl` | Dynamic `main` (full-model only) |
| Qwen Image 2.1 transformer | `qwen_image_21_dit` | `QwenImage21Transformer2DModel` / `qwen_image_21_dit` | `encode_condition`, `denoise_step` (full-model only) |
| Qwen Image 2.1 RGBA decoder | `qwen_image_21_vae` | `AutoencoderKLQwenImage21` / `qwen_image_21_vae` | `main` (full-model only) |

Dispatch must be unique. Two matching specs raise `Importer dispatch is ambiguous`; no match
raises `FlagMega has no ... importer for architectures=...`.

On `nvidia-sm120`, Qwen Image 2.1 executes all four compiled phases through the generated
Triton programs. Prefill uses native NVFP4 quantization and GEMMs. For up to 128 query tokens,
sequence attention keeps softmax probabilities and value accumulation in FP32.

## Whole model or one layer

```sh
# Layer 0 only: fast bring-up and backend probes
flagmega import --model "$CHECKPOINT" --layer 0 --output layer0.py

# The complete decoder
flagmega import --model "$CHECKPOINT" --full-model --output full.py
```

`--layer` defaults to 0. Use it to inspect or compile one decoder block (note: `qwen4`
and Qwen Image 2.1 components require `--full-model`; non-in-place single-layer import for
`qwen3.5` dense accepts `--layer 0`, while `--full-model` imports the full decoder).

## Dynamic decoder shapes

A Ragged text decoder accepts flat `input_ids[T]`, `positions[T]`, and `logits_indices[L]`
alongside scheduler-managed state. Set `--max-batched-tokens` and `--max-num-seqs` to bound the
batch. The paged state uses one page table per active sequence. The final projection computes
logits only for the rows selected by `logits_indices`.

```sh
flagmega import --model "$CHECKPOINT" --full-model --max-batched-tokens 2048 \
  --max-num-seqs 64 --output imported.py
flagmega verify imported.py --expect-stage imported --expect-dialect high_level
flagmega compile --input imported.py --checkpoint "$CHECKPOINT" --target nvidia-sm120 \
  --emit-executable --output artifact
```

The default declaration has token intervals `1`, `2–16`, `17–64`, and `65–2048`, clipped to
the chosen upper bound. Use `--buckets 1,2-16,17-64` or a ShapeBucket/v2 JSON file to select
different ranges. `--bucket decode` selects the single-token point for an editable compile
or executable. `--no-shape-bucket` compiles the full bounded interval in one package.

## Text-to-image components

Use `--full-model` for each component. The text encoder and VAE expose `main`. The transformer
exposes `encode_condition` and `denoise_step`. Select a function with `--entry`.
The transformer takes a bounded dynamic conditioning prefix and a configured static image grid.
Conditioning K/V uses a leading prefix-token axis followed by layer, head, and head width.

## Numerical profile

```sh
flagmega import --model "$CHECKPOINT" --full-model \
  --numerical-profile vllm-493bd8323-inductor-level3 \
  --output imported.py
```

The default is `nncase`. The profile is recorded and cannot be changed on a later
`compile --input`. See [Numerical contracts](../design/05-numerics-and-gates.md) for what a
profile promises.

## Integrity reports

A directory checkpoint is hashed once per source file during its first snapshot. If you have
already audited a checkpoint, reuse the result:

```sh
flagmega compile --model "$CHECKPOINT" --full-model --bucket decode \
  --checkpoint-integrity-report /path/to/report.json \
  --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
```

The report must name the same checkpoint and contain successful SHA-256 records. Files
changed after the report are rejected. Digest reuse is bound to device, inode, size, mtime,
and ctime; a copied or replaced file is not treated as the audited one.

Integrity reports apply to safetensors **directories**. A GGUF file is covered by its own
hash check where the example requires one.

## What import writes

`flagmega import` writes two files:

| File | Contents |
| --- | --- |
| `imported.py` | The executable Python checkpoint |
| `imported.script` (or the companion suffix for the dialect) | The readable text form |

The pair is the same module. Use the Python file for edits and resume; use the text file for
reading and review.

## Common failures

| Error | Cause | Fix |
| --- | --- | --- |
| `config.json` not found | `--model` points at a parent or a weights file | Point at the directory that contains `config.json`. |
| `has no layer importer` | Unsupported family | Check the table above; file an issue with the config keys if it should be supported. |
| `has no full-model importer` | Importer implements only layer import | Use `--layer` on that family, or choose a family with a full-model importer. |
| `Importer dispatch is ambiguous` | Overlapping registry entries | Report it; this is a compiler bug, not a checkpoint problem. |
| Token bounds rejected with `compile --input` | The imported tensor types already encode the bounds. | Set the bounds when importing the checkpoint. |
| `--numerical-profile does not match the saved IR` | Same, for the profile | Re-import with the intended profile. |

## Next

- [Edit and resume](edit-and-resume.md) — the first thing to do with the imported IR.
- [First model](../start/first-model.md) — the same path with a complete run.
- [Artifacts](artifacts.md) — what the compile produces.
