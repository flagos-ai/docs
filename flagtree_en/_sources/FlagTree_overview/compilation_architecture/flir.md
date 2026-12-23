# FLIR: Unified intermediate layer

## Overview

FLIR is a multi-backend unified intermediate layer that serves as the central hub for lowering Triton extensions intermediate representations (for example, Hints, Ops, and TLE) to hardware-specific dialects. When you use Hints and TLE features, FLIR feature is automatically used without any user intervention.

## Position in the compilation pipeline

The following diagram indicates the
position of the FLIR in the compilation pipeline.

![alt text](../../assets/images/flagtree_position.png)

## Core capabilities

| Capability | Description |
|----------|-------------|
| **Language Coverage** | Supports 76 Triton language primitives and 103 operators. |
| **Memory Access** | - Structured Memory Access: Provides a unified lowering path and implementation.<br>- Unstructured Memory Access: Provides a finite number of lowering paths. |
| **Tensor Calculation** | NPU and DSA backend classified specializations, such as different algorithmic implementations of multivariate reductions. |
| **Hardware Ecosystem Support** | - Fully backend-specialized, such as expanding buffer-assisted synchronization and transmitting hardware-specific information.<br>- Officially supports AIPU, Huawei Ascend, and Tsingmicro, with standardized backend registration via `third_party/[backend]/backend/compiler.py`. |

## Platform upgrades in FlagOS 2.3

The 2.3 work on FLIR goes in two directions: deepening the Ascend path, and giving domestic GPGPU platforms the layout and warp-level machinery that used to live only in vendor compilers. Both are dialect and pass additions inside FLIR, so they are used through the existing Hints and TLE front ends and do not change the user-facing kernel source.

### Ascend platform

- **Tensor View dialect and its optimization path**: Tensor View is a dialect for discrete, non-contiguous memory access. It keeps gather/scatter-style indexing as an explicit form in the IR instead of decomposing it element by element, which gives the later passes something to optimize on. This is the piece the key-operator performance work builds on.
- **L1 reuse and on-chip memory management**: data that a kernel reads repeatedly is kept resident in L1 and reused across tiles, which reduces on-chip memory traffic and the allocation and copy overhead around it.
- **Instruction vectorization**: the Ascend lowering widens vector operations so that contiguous element groups become single instructions.
- Release target: 30% or more improvement on key operators over the current FlagGems baseline on Ascend, with the optimization knowledge itself captured as a per-platform template.

### GPGPU platform

- **Layout optimization for domestic GPGPU platforms**: layout inference and propagation is extended so that a kernel's layout is derived from the access pattern rather than fixed by the vendor compiler, which improves memory coalescing and operator performance.
- **Layout cost model**: candidate layouts are scored across swizzle, convert-layout and access-coalescing costs, so the layout plan is chosen by evaluation rather than by a fixed rule.
- **Warp dialect**: a Tile Op to Warp Op to TTGIR chain is built so that fine-grained optimization happens in the Warp dialect before TTGIR generation. The point is to reduce dependence on the vendor's TTGIR optimizer and to get the performance gain from passes that FlagTree controls.
