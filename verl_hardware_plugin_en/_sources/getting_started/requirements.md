# Requirements

## Supported Hardware

| Vendor | Device | Device type | Communication | Status |
|--------|--------|-------------|---------------|--------|
| NVIDIA | CUDA GPUs | `cuda` | NCCL / FlagCX | Supported (FlagOS engine verified) |
| MetaX | MetaX GPUs (CUDA-compatible) | `cuda` | NCCL API / MCCL | Supported |
| Iluvatar | BI-V150 (CUDA-compatible) | `cuda` | IXCCL | Supported |
| Cambricon | MLU | `mlu` | CNCL | Supported |
| Enflame | GCU | `gcu` | ECCL / FlagCX | Supported |
| Moore Threads | MUSA | `musa` | MCCL | Supported |
| Intel | Data Center GPU Max / Arc | `xpu` | xccl (oneCCL) | Supported |
| Google | TPU v6e, v7x | `tpu` | tpu_dist | Supported |
| AWS | Trainium2 | `neuron` | Neuron collectives / NIXL | Experimental |
| Biren | SUPA (CUDA-compatible) | `supa` | BCCL | Example (requires vendor support) |
| AMD | MI300X / MI355X | - | RCCL; MoRI-IO weight sync | Platform built-in (verl core) |
| Huawei | Ascend 910B | `npu` | HCCL | Built-in (verl core) |

Every entry above is a **reference implementation** in the upstream repository: the implementations are examples and templates for vendors, and full production support and maintenance require collaboration with the respective hardware vendors.

## Operating System

Linux (official).

## Software

- Python >= 3.10
- [verl](https://github.com/verl-project/verl) >= 0.9.0
- PyTorch (matching the target device and vendor stack)
- For the FlagOS engine: FlagCX (optional, enabled via `USE_FLAGCX`), FlagGems (optional operator acceleration)

Per-platform software stacks (vendor driver, firmware, `torch` extension such as `torch_mlu`, and communication libraries such as CNCL/MCCL/IXCCL) are provided by the respective hardware vendors. See each platform's installation guide for details.
