# FlagOS Developer Tools — Integration and Adaptation

This chapter covers adaptation requirements for the two FlagOS developer tools: FlagOS-Compressor (model quantization) and FlagPrism (kernel debugging and profiling).

## FlagOS-Compressor

FlagOS-Compressor is an open-source model compression and quantization tool. It supports flexible layer selection, calibration algorithms (GPTQ, AWQ, AutoRound), and low-bit quantization (FP4, FP8, INT8, and others) via CLI or YAML recipes, providing a complete quantization pipeline from model inspection to artifact verification.

To enable FlagOS-Compressor on your chip, follow the adaptation guide in the FlagOS-Compressor documentation:

- [FlagOS-Compressor documentation (EN)](https://docs.flagos.io/projects/FlagOS-Compressor/en/latest/)
- [FlagOS-Compressor how-to guide (ZH)](https://docs.flagos.io/projects/FlagOS-Compressor/zh-cn/latest/how-to/)

## FlagPrism

FlagPrism helps developers debug and profile Triton kernels across different AI chips. It is built alongside FlagTree and ships two tools.

**Debugger** — associates intermediate tensor values and memory access addresses with source statements, enabling precise localization of numerical or memory access errors. See the [Debugger README](https://github.com/flagos-ai/FlagPrism/blob/main/Debugger/README.md).

**Profiler** — records kernel activity. The Detail view maps from Triton source to actually executed operations and lets you inspect the same trace by execution unit or by producer/consumer role. See the [Profiler README](https://github.com/flagos-ai/FlagPrism/blob/main/Profiler/README.md).

For chip-vendor-specific adaptation requirements for both tools, refer to the [FlagPrism chip adaptation requirements](https://github.com/flagos-ai/FlagPrism/blob/main/docs/CHIP_VENDOR_ADAPTATION_REQUIREMENTS.md).
