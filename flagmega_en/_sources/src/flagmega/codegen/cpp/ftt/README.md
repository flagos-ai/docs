# FTT infrastructure

FTT is the C++ header library behind FlagMega's C++ codegen. Its dimension, shape, vector,
storage, and operation APIs derive from Canaan Inc.'s Apache-2.0 tensor-template headers.
Adapted files keep Canaan's Apache-2.0 notices in [`THIRD-PARTY-LICENSE`](THIRD-PARTY-LICENSE).

Include `<ftt/ftt.h>`. The common API supports C++17, CUDA host/device compilation, and a
freestanding RISC-V toolchain. Tensor views use caller-owned memory.

Source: [`include/ftt/`](include/ftt/) · Notes: [Kernel families](../../../../../docs/design/03-targets-and-codegen.md#kernel-families)
