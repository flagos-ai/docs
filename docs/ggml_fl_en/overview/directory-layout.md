# Repository layout

ggml-fl is laid out as an out-of-tree superbuild: the top-level build file integrates the unmodified `llama.cpp` submodule, the shared FlagOS core, one directory per hardware provider, and the provider-neutral tests — everything lives outside the upstream `llama.cpp` tree.

| Directory | Contents |
| --- | --- |
| [`CMakeLists.txt`](https://github.com/flagos-ai/ggml-fl/blob/main/CMakeLists.txt) | Out-of-tree superbuild integrating the `llama.cpp/` submodule and `ggml-fl/` |
| [`ggml-fl/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl) | Public FlagOS registry, provider/target descriptors, and shared unit tests |
| [`ggml-fl/core/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/core) | Provider-neutral L0 runtime layer (backend vtables, plan cache, diagnostics, `dlopen` loader) — see the [core README](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md) |
| [`ggml-fl/providers/spacemit/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/providers/spacemit) | SpacemiT K3 thin adapter, `spine-runtime` + RVV/IME2 plugin (ABI v4), unit checks, and K3 acceptance/TTFT/op-bench tools |
| [`ggml-fl/providers/iluvatar/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/providers/iluvatar) | Iluvatar BI-V150 thin adapter, CoreX Driver (`libcuda`) plugin, FlagGems AOT kernel compiler (`triton.compile` + autotune), `PROT_NONE` mock driver, and acceptance harness |
| [`ggml-fl/tests/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-fl/tests) | Provider-neutral tests (`flagos-check-{provider,target,registry,core}`) |
| `llama.cpp/` | Unmodified upstream `llama.cpp` git submodule pinned to release tag `v1.2.0` (`b13368`) |
