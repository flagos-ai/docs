# Installation

**You will get:** a working `flagmega` command, the right FlagTree backend, and the extras needed for your checkpoint format. **Time:** 10–20 minutes, plus FlagTree build time.

FlagMega is two layers:

1. **FlagTree** provides the Triton/TLE toolchain and the backend runtime.
2. **FlagMega** is the compiler and CLI on top of it.

Install FlagTree **first**, FlagMega **second**. If the order is reversed, the `flagmega` console script may resolve to a bundled copy instead of this checkout's package.

## Requirements

| Requirement | Notes |
| --- | --- |
| Linux | x86-64. The examples and CI assume Linux. |
| Python 3.10–3.12 | `requires-python = ">=3.10,<3.13"`. |
| PyTorch | A build matching your GPU and FlagTree backend. Install it separately. |
| FlagTree | A build with TLE at the pinned revision (below). |
| GPU | Needed for compilation to device code and for execution. IR authoring and `verify` do not need one, but the package still imports FlagTree's Triton. |

## Step 1 — FlagTree

The reference revision is pinned in `ci/flagtree-ref.txt`: `ab48b423cc60668e0e8559645947f22a3781be43`. CI builds one wheel for that revision and reuses it from cache.

### NVIDIA

```sh
git clone https://github.com/flagos-ai/FlagTree.git
git -C FlagTree checkout ab48b423cc60668e0e8559645947f22a3781be43
python -m pip install -r FlagTree/python/requirements.txt
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install ./FlagTree
```

`env -u FLAGTREE_BACKEND` makes sure a leftover AMD setting does not leak into the NVIDIA build. `FLAGTREE_TLE=1` enables the Triton Language Extensions that FlagMega's generated kernels use.

If you use a prebuilt wheel from CI, use the wheel built from exactly that revision for your backend. Do not mix revisions: target behavior and generated source can change.

### AMD

Use a ROCm PyTorch build and select the AMD backend when building or installing FlagTree:

```sh
export FLAGTREE_BACKEND=amd
python -m pip install ./FlagTree
```

ROCm's `gfx1100` (RDNA3) and `gfx1201` (RDNA4) are the validated targets. See [Targets](../user_guide/targets.md) for the mapping.

### Distributed (NVIDIA)

NVIDIA multi-GPU execution needs FlagTree built with FlagCX, which in turn needs the NCCL SDK. See the FlagTree setup instructions for backend build requirements.

## Step 2 — FlagMega

From the FlagMega checkout:

```sh
python -m pip install -e .
flagmega --help
```

Install the extra for your checkpoint format, and the test extra if you will run tests:

| Extra | Adds | Use when |
| --- | --- | --- |
| `.[safetensors]` | `safetensors` | Directory checkpoints (Llama, Qwen, GLM) |
| `.[gguf]` | `gguf` | GGUF checkpoints (quantized examples) |
| `.[chat]` | `transformers` | The chat helper's tokenizer |
| `.[test]` | `pytest`, `pytest-xdist`, `safetensors` | Running the test suite |

```sh
python -m pip install -e '.[safetensors]'
# or
python -m pip install -e '.[gguf]'
# or
python -m pip install -e '.[test]'
```

`python -m flagmega ...` is equivalent to `flagmega ...`. Install FlagTree with `FLAGTREE_FLAGMEGA=0` if you want to disable FlagTree's console entry point and its extra installation dependencies and use only this checkout's CLI.

## Step 3 — Verify the install

```sh
flagmega --help
python -m flagmega --help
```

Both should print the same command list. Then run the no-GPU path in [Quickstart](quickstart.md): it builds a small IR module, verifies it, and inspects it.

A successful GPU install also means `flagmega compile --target <your-target>` can reach the target's codegen. The first compile is slower because FlagTree compiles kernels once.

## Backend and target matrix

| Backend | Targets | Typical hardware | PyTorch |
| --- | --- | --- | --- |
| NVIDIA | `nvidia-sm90`, `nvidia-sm89`, `nvidia-sm120` | H100/H800, L40S/RTX 4090, RTX 50 series | CUDA build |
| AMD | `amd-gfx1100`, `amd-gfx1201` | RDNA3 (RX 7900 / W7900), RDNA4 (RX 9070) | ROCm build |
| Iluvatar | `iluvatar-bi-v150` | BI-V150 | Vendor build |

The CLI defaults to `--target nvidia-sm90`. Always pass `--target` explicitly in scripts; the default is a convenience, not a detection mechanism.

## Updating

```sh
git -C FlagTree checkout <new-revision>
env -u FLAGTREE_BACKEND FLAGTREE_TLE=1 python -m pip install --force-reinstall ./FlagTree
python -m pip install -e '.[safetensors]'
```

Reinstall FlagMega after FlagTree so the entry point and dependencies stay consistent. If a target's generated source changed, regenerate artifacts rather than reusing old ones; the manifest records the target and codegen backend, and verification rejects stale sections.

## Common install failures

| Symptom | Cause | Fix |
| --- | --- | --- |
| `GLIBCXX_3.4.30 not found` when importing `triton` | The environment's `libstdc++` is older than FlagTree's wheel expects | Use a newer toolchain or a compatible Conda `libstdcxx-ng`. |
| `flagmega: command not found` | The console script was not installed, or the environment is not active | `python -m pip install -e .`; use `python -m flagmega` as a fallback. |
| `No module named flagmega` | Running outside the checkout without installing | Install from the checkout, or set `PYTHONPATH=src` only for development. |
| FlagTree import errors after an upgrade | Mixed revisions or a stale wheel | Rebuild/reinstall FlagTree at the pinned revision, then reinstall FlagMega. |

## Next

- [Quickstart](quickstart.md) — prove the install with IR, no GPU.
- [Pipeline](../user_guide/pipeline.md) — what the compiler does next.
- [Targets](../user_guide/targets.md) — the registered targets and codegen backends.
