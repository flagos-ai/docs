# Qwen3 1.7B BF16 on AMD RDNA

Compile and run a batch-one decode model on AMD RDNA3 (`gfx1100`) or RDNA4 (`gfx1201`), then
optionally measure steady-state decode latency over several context lengths.

**Hardware:** AMD RDNA3 / RDNA4 with ROCm PyTorch. **Model:** Qwen3 1.7B BF16, safetensors.
**Time:** ~15 minutes including the first compile.

## What you will learn

- How the AMD backend is selected and how `--arch` maps to the FlagMega target.
- How a scripted run wraps import, compile, artifact verification, and one decode.
- How to time decode after populating the KV cache, without counting warmup.

## Prerequisites

- FlagTree built with `FLAGTREE_BACKEND=amd` and the ROCm PyTorch build for your card — see
  [Installation](../../../docs/start/installation.md#amd).
- A local Qwen3 1.7B BF16 safetensors checkpoint containing `config.json` and the weights.
  Obtain it from the publisher under its terms.
- An idle GPU. Set `HIP_VISIBLE_DEVICES` explicitly.

Run the commands from the **repository root**.

## Run

```sh
python examples/02-qwen3-1.7b/amd-rdna-bf16/run.py \
    --checkpoint /path/to/Qwen3-1.7B --arch gfx1100 \
    --work-dir "$(mktemp -d)"
```

`--arch` selects the target:

| `--arch` | Target | Hardware |
| --- | --- | --- |
| `gfx1100` | `amd-gfx1100` | RDNA3 (RX 7900 / W7900) |
| `gfx1201` | `amd-gfx1201` | RDNA4 (RX 9070) |

The default is `gfx1201`. Pass the architecture of the card you are actually using; the script
does not auto-detect it.

The script emits a runtime artifact and prints the greedy next token and whether the logits
are finite. Its default work directory is `/tmp/qwen3-1.7b-amd`; pass `--work-dir` to keep the
artifact somewhere durable.

## Benchmark

```sh
python examples/02-qwen3-1.7b/amd-rdna-bf16/run.py \
    --checkpoint /path/to/Qwen3-1.7B --arch gfx1100 \
    --work-dir "$(mktemp -d)" \
    --benchmark --context-lengths 1024,4096
```

Timing is steady-state decode after the KV cache is populated with generated tokens. The
default is 200 iterations (`--iters`) over context lengths `1024,4096,8192`; the command above
narrows it to two lengths for a quicker run.

Two rules from [Benchmarking](../../../docs/guides/benchmarking.md) apply:

- Warmup is not charged.
- The context length, iteration count, and measurement boundary must be stated with the
  result. A number without them is not comparable.

## What the script does

1. Resolves the Target for `--arch`.
2. Imports Qwen3 1.7B for `decode-1` and verifies the checkpoint.
3. Compiles with `--emit-executable` and verifies the artifact.
4. Creates the runtime state, runs one token, and checks that logits are finite.
5. With `--benchmark`, generates tokens to populate the KV cache, then times decode at each
   requested context length.

If a step fails, the script stops at that step; the error names the stage or the artifact.

## Common issues

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Unknown FlagMega target` or a backend import error | FlagTree was built without `FLAGTREE_BACKEND=amd` | Rebuild FlagTree for AMD, then reinstall FlagMega. |
| ROCm device not found | `HIP_VISIBLE_DEVICES` hides the card, or PyTorch is a CUDA build | Check `torch.version.hip` and the visible device list. |
| `gfx1100` binary rejected on `gfx1201` | Architecture mismatch | Pass the card's actual `--arch`. |
| Benchmark numbers drift | Clocks or thermal state | Repeat runs, report both, and state the boundary. |

## Next

- [Llama 3.2 1B on H800](../../01-llama3.2-1b/nvidia-h800-bf16/README.md) — the NVIDIA path.
- [Targets](../../../docs/design/03-targets-and-codegen.md) — what `gfx1100` and `gfx1201` own.
- [Benchmarking](../../../docs/guides/benchmarking.md) — how to report the result.
