# ggml-fl v0.1.0 Release

- **Added**
  - ggml-fl as an out-of-tree ggml backend for unmodified `llama.cpp`, pinned to release tag `v1.2.0` (`b13368`) and loaded at runtime through `GGML_BACKEND_PATH`.
  - Plugin boundary: `libggml-fl.so` links no vendor SDK; each vendor runtime, driver and AOT kernel bundle ships as a `libflagos-provider-<vendor>.{so,dylib}` plugin behind a versioned C11 `dlopen` ABI.
  - [SpacemiT K3](../overview/supported-hardware.md) provider (`FlagOS:SpacemiT:0`): 40 operators on A100 AI cores through `spine-runtime` 0.7.2 (`libspert`), RVV 1.0 + IME2 kernels, plugin ABI v4.
  - [Iluvatar BI-V150](../overview/supported-hardware.md) provider (`FlagOS:Iluvatar:0`): 31 operators through the CoreX Driver API (`libcuda.so` only), with FlagGems (`_iluvatar`) kernels compiled offline by FlagTree (`triton.compile` + autotune; 2,812 kernels in the multi-config top-3 bundle) and CoreX graph capture.
  - Host test devices for both providers — a multi-tile K3 simulator and a below-plugin `PROT_NONE` mock CoreX driver — so core, loader and op-dispatch tests run without accelerator hardware.
  - Acceptance harnesses: `spacemit_check.py`, `spacemit_ttft.py` and `iluvatar_check.py`.

- **Known limitations**
  - The Iluvatar CoreX provider for BI-V150 is a work in progress: this round checked CoreX integration with a mock driver on the host, and the BI-V150 measurements come from earlier hardware tests.
  - The 35B quants were measured with two short requests each; concurrent throughput was not measured.
