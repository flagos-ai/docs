# Testing

Hardware testing targets cloud SpacemiT K3 with SPERT 0.7.2 and stock `llama.cpp` `b13186`. The Iluvatar CoreX provider is still a work in progress (WIP) and was checked with the host mock driver in this round.

Both providers ship acceptance harnesses that run operator checks, compare perplexity and KLD against CPU results, check multi-slot `llama-server` responses and measure throughput. The scripts use only Python's standard library. The K3 script checks the loaded plugin path; the Iluvatar script also checks library dependencies. Verify exported symbols separately.

## Validation harnesses

The general K3 example below defaults to TG128; the upstream testing guide uses `--bench-gen 32` for TG32:

```bash
# General K3 examples. The script defaults to TG128; the testing guide uses --bench-gen 32 for TG32.
python3 ggml-fl/providers/spacemit/tools/spacemit_check.py \
  --build-dir build-spacemit --model /path/to/model.gguf --ppl-text /path/to/ppl.txt

python3 ggml-fl/providers/spacemit/tools/spacemit_ttft.py \
  --build-dir build-spacemit --model /path/to/model.gguf --cases grid,decode --repeats 3

# Iluvatar BI-V150 acceptance suite (supports --model, --model-q4, --model-q8, --model-moe and --model-qwen35)
python3 ggml-fl/providers/iluvatar/tools/iluvatar_check.py \
  --build-dir build-iluvatar --kernel-dir "$HOME/flagos-iluvatar-kernels" \
  --model /path/to/model.gguf --ppl-text /path/to/wikitext-2.raw
```

Check each exit code: a nonzero exit means failure. For independent cloud K3 testing, follow the commands and pass criteria in the upstream [testing guide](https://github.com/flagos-ai/ggml-fl/blob/main/TESTING.md), and record your observations in a copy of the [results worksheet](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-test-results.csv).

## Acceptance criteria

Numerical accuracy compares the accelerator against the stock CPU backend using the same GGUF and corpus. All `ACCEPTANCE` checks must pass with exit code 0. For default placement, check `model-enabled.err` for all layers and the KV cache on K3 with one graph split per token; disabling an operator deliberately splits the graph. The 4B run also checks context shifts, four-slot consistency and the `Q8_0` KV cache, where attention can run on CPU. Cache and server checks were skipped for both 35B variants.

| Check | Acceptance criteria |
| --- | --- |
| Perplexity (PPL) | Compare `-fa on` and `-fa auto` separately with the final CPU PPL. An increase above 2% and up to 5% triggers a warning. An increase above 5% fails. A decrease does not fail the check |
| Self-consistency and fallback | The absolute relative PPL difference between automatic and forced attention must be ≤ 2%. After disabling `FLASH_ATTN_EXT`, verify that the graph split count increases and that the absolute relative PPL difference over the first two chunks is ≤ 2% |
| Mean KL divergence (KLD) | Values ≤ 0.05 pass. Record any value above the reference target of 0.01 |

`--fast-ppl` requests four 512-token chunks and skips single-token KLD; full mode requests eight. A short corpus can silently reduce the chunk count, so check the actual count in the perplexity logs and mark that coverage `BLOCKED` until you have enough input.

## CI coverage

The automated checks simulate both providers on Ubuntu and macOS, covering the core, plugin ABI, registry, target, dynamic loading and `ADD` on both devices, with only Linux running the full simulated K3 device check. After host CI passes, a K3 quick job runs the core checks, device enumeration and the `--quick` suite on K3 hardware without a model. A separate K3 deep acceptance job covers Qwen3 0.6B and 4B `Q4_0` with default TG128; pushes run both with `--fast-ppl`, while manual dispatch allows model selection and runs the full accuracy checks, and an approved baseline enables regression checks. The full job list and triggers are in the upstream [testing guide](https://github.com/flagos-ai/ggml-fl/blob/main/TESTING.md), and independent results are recorded in the [results worksheet](https://github.com/flagos-ai/ggml-fl/blob/main/docs/spacemit-k3-test-results.csv).
