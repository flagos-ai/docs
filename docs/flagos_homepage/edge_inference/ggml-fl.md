# llama.cpp + ggml-fl

ggml-fl is an out-of-tree ggml backend for llama.cpp, targeting RISC-V SoCs and non-mainstream accelerator cards. It requires no Python runtime and no JIT compilation — all compute kernels are AOT-precompiled FlagGems binaries delivered with the package.

```{note}
ggml-fl has its own documentation site. This page is an entry point; full installation, model support, and tuning details are there.
```

## Architecture

ggml-fl sits between llama.cpp's tensor backend interface and FlagGems' precompiled operator packages:

```
llama.cpp inference engine
  └── ggml-fl  (out-of-tree ggml backend)
        └── FlagGems AOT kernels  (precompiled per ISA)
              └── Target ISA execution (RISC-V RVV / Iluvatar intrinsics)
```

Because kernels are compiled offline, there is no LLVM or Triton toolchain dependency at runtime. The ggml-fl package ships ready-to-run binaries for each supported platform.

## Supported hardware

| Device | ISA | Notes |
|--------|-----|-------|
| SpacemiT K3 (进迭时空) | RISC-V (RVV) | Primary reference platform |
| Iluvatar BI-V150 (天数智芯) | Iluvatar ISA | Accelerator card |

## Installation and usage

Full installation steps, model download, quantization format details, and platform-specific tuning are covered on the ggml-fl documentation site:

```{button-link} https://docs.flagos.io/projects/ggml-fl/en/latest/
:color: success
:outline:
ggml-fl documentation ↗
```

## Related FlagOS components

- **FlagGems** — AOT operator packages that ggml-fl loads at runtime. [FlagGems docs](https://docs.flagos.io/projects/FlagGems/en/latest/)
