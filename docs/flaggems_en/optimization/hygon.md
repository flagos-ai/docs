# Hygon DCU Backend Optimization Guide

Triton kernels execute on Hygon DCU accelerators through the HIP compiler pipeline. Tiling size, active warp count, software pipelining depth, and program grid ordering collectively dictate the utilization efficiency of physical vector registers, on-chip shared memory (LDS), and the L2 cache.

This guide uses the representative Hygon BW / `gfx936` architecture to detail core hardware limits and optimization strategies.

## 1. Hardware Resources & Tuning Boundaries

| Resource Category | Physical Specification | Tuning Recommendation |
| :---------------- | :--------------------- | :-------------------- |
| **Compute Units (CUs)** | 80 CUs, 4 SIMD units per CU | Launch sufficient programs to keep all CUs occupied, especially for smaller matrix shapes. |
| **Wavefront Width** | 64 Lanes | Size `num_warps` in conjunction with tile dimensions. AMD/Hygon Wavefront width (64) is double that of NVIDIA warps (32). |
| **Resident Waves Limit** | Up to 10 resident waves per SIMD unit | Theoretical maximum of 40 waves per CU; actual occupancy is often lower due to register pressure and LDS constraints. |
| **Vector Registers (VGPR)** | 192 KB register file per SIMD unit | Oversized tiles and prolonged live ranges increase register spills, reducing concurrent resident waves. |
| **Local Data Share (LDS)** | 64 KiB per CU | Shared within a workgroup. Pipeline staging buffers must strictly fit within this 64 KiB budget. |

> [!NOTE]
> This device also supports **Packed FP32** vector operations, allowing two FP32 operations to execute concurrently within a single instruction. The limits above reflect the `gfx936` profile; refer to the respective hardware manual for other DCU architectures.

## 2. DUMMA Hardware Matrix Instruction Shapes

The table below lists the `16 × 16 × K` single-instruction hardware execution shapes from the *DTK 26.04.1 DUMMA User Manual*, Section 3, Table 3.1:

| A/B Input Dtype | Accumulator Dtype | Instruction Tile M × N × K | Supported Architectures |
| :-------------- | :---------------- | :------------------------- | :---------------------- |
| FP32 | FP32 | `16 × 16 × 4` | `gfx926 / 928 / 936 / 938` |
| FP32 / TF32 | FP32 | `16 × 16 × 8` | `gfx928 / 936 / 938` |
| FP16 / BF16 | FP32 | `16 × 16 × 16` | `gfx928 / 936 / 938` |
| Signed / Unsigned INT8 | INT32 | `16 × 16 × 32` | `gfx928 / 936 / 938` |
| Signed / Unsigned INT4 | INT32 | `16 × 16 × 64` | `gfx936 / 938` |
| FP64 | FP64 | `16 × 16 × 4` | `gfx926 / 936 / 938` |
| FP8 (E4M3 or E5M2) | FP32 | `16 × 16 × 32` | `gfx938` |

Lower input bitwidths permit processing more elements along the K dimension within a single instruction.

## 3. Software Pipelining: Balancing Overlap and Resource Consumption

For GEMM kernels looping over the K dimension, tuning `num_stages` allows the compiler to construct multi-stage asynchronous software pipelines, masking global memory latency with computation.

- **Input Volume Estimation**: For FP16 matrix multiplication, the raw input data size for a single pair of A and B tiles is approximately $(BLOCK\_M + BLOCK\_N) \times BLOCK\_K \times 2$ bytes. For example, `64 × 64 × 32` corresponds to 8 KiB of data.
- **LDS Capacity Constraint**: Each CU provides 64 KiB of LDS. If a single workgroup requires 32 KiB for pipelining buffers, at most 2 workgroups can reside simultaneously on that CU. If allocation exceeds 32 KiB, occupancy drops to 1 workgroup per CU.

## 4. Grouped Scheduling: Maximizing L2 Cache Data Reuse

Introducing `GROUP_M` groups consecutive programs along the M dimension, allowing multiple M tiles to reuse the corresponding K × N matrix B slice loaded into L2 cache:

```python
pid = tl.program_id(0)
num_pid_m = tl.cdiv(M, BLOCK_M)
num_pid_n = tl.cdiv(N, BLOCK_N)
num_pid_in_group = GROUP_M * num_pid_n
group_id = pid // num_pid_in_group
first_pid_m = group_id * GROUP_M
group_size_m = min(num_pid_m - first_pid_m, GROUP_M)
pid_m = first_pid_m + ((pid % num_pid_in_group) % group_size_m)
pid_n = (pid % num_pid_in_group) // group_size_m
```

> [!TIP]
> Treat `GROUP_M` (typical candidate values: 4, 8, 16) as a tunable parameter alongside `BLOCK_M/N/K`.

## 5. References

- 《DCU 编程实战》 (2026 Edition), Section 6.8.4
- *DTK 26.04.1 DUMMA User Manual*, Section 3, Table 3.1
- DTK 26.04 `du_mma.h` and `du_mma.hpp` (installed under `/opt/dtk/include/`)
