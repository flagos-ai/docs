# FlagMega

FlagMega is the model-to-megakernel compiler released with FlagTree as v0.1 in FlagOS 2.3. It imports a model checkpoint, compiles the whole decode step into a single fused kernel (megakernel), and emits an executable artifact: the generated kernels, a manifest, and the packed read-only weights. The kernels it emits are TLE kernels compiled by FlagTree, so every backend that FlagMega targets is a FlagTree backend.

Unlike a black-box graph compiler, every FlagMega stage stops at a checkpoint that is an ordinary Python file. The IR can be read, diffed, edited, and resumed, either by hand, in CI, or by a coding agent.

## Where FlagMega sits

```{code-block} text
checkpoint (safetensors / GGUF)
  -> import    typed Python IR (high-level dialect)
  -> rewrite   decompose, fuse, pack
  -> select    distribution and kernel implementations
  -> lower     TIR and buffer plan
  -> artifact  generated kernels, manifest, rdata
```

The import stage produces a typed Python IR rather than a debug dump, and the rewrite, select, and lower stages each consume and produce the same checkpoint shape. That is what makes `--stop-after`, `resume`, `replay`, `diff`, and `select` possible: a decision can be inspected, overridden, and the compiler continues from where it stopped.

## Supported models

|Model family|Importer|Modes|
|:-----------|:-------|:----|
|Llama 3.x|`llama3`|decode-1, prefill|
|Qwen3|`qwen3`|decode-1, prefill|
|Qwen3.5 dense|`qwen3.5`|decode-1 (layer 0)|
|Qwen3.5 / Qwen3.8 MoE|`qwen3.5_moe`|decode-1, prefill|
|GLM5 MoE|`glm5_moe`|decode-1|
|DFlash|`dflash`|decode-1|

The importer is selected from the checkpoint `config.json` (`architectures` / `model_type`), and the checkpoint is read from a safetensors directory or from a GGUF file. `decode-1` is the batch-one decode path that the 2.3 release targets: one token per step, paged KV cache carried between steps.

## Targets

|Target|Machine|Typical hardware|Codegen platform|
|:-----|:------|:---------------|:---------------|
|`nvidia-sm90`|Hopper, SM90|H100 / H800|NVIDIA|
|`nvidia-sm89`|Ada, SM89|L40S / RTX 4090|NVIDIA|
|`nvidia-sm120`|Blackwell consumer, SM120|RTX 50 series|NVIDIA|
|`amd-gfx1100`|RDNA3|RX 7900 / W7900|AMD|
|`amd-gfx1201`|RDNA4|RX 9070|AMD|
|`iluvatar-bi-v150`|BI-V150|Iluvatar BI-V150|Iluvatar|

The default target is `nvidia-sm90`, so pass `--target` explicitly in scripts. A target name that is not registered in the build is an error, not an alias.

## Codegen backends

The codegen backend is a property of the artifact and is recorded in it:

|Backend|Flag|Output|
|:------|:---|:-----|
|Triton (default)|`--codegen-backend triton`|`generated_kernels.py` plus the embedded program sources; uses TLE for synchronization and shared memory|
|C++|`--codegen-backend cpp`|C++ source and a compiled shared library, built against FTT|

Both backends consume the same package descriptor (buffer plan, call ABI, event schedule, index and predicate algebra), so a kernel family that has no C++ template fails at compile time instead of silently falling back.

## Command line

|Command|Purpose|
|:------|:------|
|`flagmega compile`|Compile a checkpoint into an artifact (`--target`, `--mode`, `--emit-executable`, `--output`)|
|`flagmega stage`|Run one stage of the pipeline on an existing IR checkpoint|
|`flagmega resume` / `replay`|Continue from a checkpoint, or re-run a recorded compilation|
|`flagmega diff`|Diff two IR checkpoints|
|`flagmega candidates` / `select`|List the candidates at each selection point, and record a choice|
|`flagmega verify` / `inspect`|Verify an IR checkpoint's schema and SSA form, or inspect its metadata|
|`flagmega artifact verify` / `run`|Verify an artifact, or execute it on a device|

Every command has a stable JSON envelope (`flagmega.cli/v1`) and typed exit codes, which is what lets an agent drive the compiler without a bespoke API.

## Compile a batch-one decode step

Install FlagTree for the target backend first, then FlagMega:

```{code-block} bash
git clone https://github.com/flagos-ai/FlagMega.git
cd FlagMega
python -m pip install -e '.[safetensors]'
flagmega --help
```

On an NVIDIA H800 node, compile a full model for batch-one decode and run one step:

```{code-block} bash
export CUDA_VISIBLE_DEVICES=0
CHECKPOINT=/path/to/Llama-3.2-1B-Instruct
WORK_DIR="$(mktemp -d)"

flagmega compile --model "$CHECKPOINT" --full-model --mode decode-1 \
    --target nvidia-sm90 --emit-executable --output "$WORK_DIR/artifact"
flagmega artifact verify "$WORK_DIR/artifact"

python - "$WORK_DIR/input.pt" <<'PY'
import sys, torch
torch.save(torch.tensor([128000], dtype=torch.int32), sys.argv[1])
PY

flagmega artifact run "$WORK_DIR/artifact" --input "$WORK_DIR/input.pt" \
    --device cuda:0 --output "$WORK_DIR/output.pt"
```

The saved output contains the logits, the greedy next token, and the paged KV cache after the step.

## vLLM integration

FlagOS 2.3 targets the batch-one decode path of a serving stack, so a FlagMega artifact can be executed as the decode step inside a vLLM worker while the rest of the engine (scheduler, KV cache management, sampling) stays unchanged. The artifact is the unit that is passed to the worker: kernels, manifest, and packed weights are all addressed through it.

On a 4-card H800 node running GLM5.3 Flash decode, the FlagMega decode path is more than 5% faster than vLLM in the 2.3 validation run.

## Relation to FlagTree

FlagMega does not replace the compiler: it is a consumer of it. Selection picks TLE kernel implementations, lowering emits TIR that becomes Triton IR, and the generated kernels are compiled by FlagTree for the target backend. This means a feature added to FlagTree (a TLE primitive, a FLIR lowering, a new backend) becomes available to FlagMega through the normal kernel-compilation path.

For details of FlagMega itself, see the [FlagMega documentation](https://github.com/flagos-ai/FlagMega). For how TLE kernels are written, see [Use TLE-Lite](../user_guide/use-tle-lite.md).
