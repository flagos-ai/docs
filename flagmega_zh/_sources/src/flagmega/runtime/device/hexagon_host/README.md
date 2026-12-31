# Hexagon host library (AP side)

`libflagmega_hexagon_host.so` is the aarch64 Linux side of the `hexagon`
device family (`runtime/device/hexagon.py`, located through
`FLAGMEGA_HEXAGON_HOST_LIBRARY`). It opens cDSP sessions (session 0 is the
default unsigned PD, sessions 1.. are reserved with
`FASTRPC_RESERVE_NEW_SESSION`), loads a generated FlagMega DSP library into
each, allocates dmabuf buffers from `/dev/dma_heap/system` (a single buffer
may exceed 2 GB), maps them with `fastrpc_mmap(FASTRPC_MAP_FD)` and launches
the library's `hexagon_forward_buffers` entry with (fd, offset) arguments.

It talks to the DSP through the `hexagon_buffer_runner` FastRPC transport in
`transport/`: the IDL, the DSP runner (`hexagon_buffer_runner_dsp.c`, which
dlopens the FlagMega library on a worker thread with its own stack and runs its
entry) and `build.sh`, which builds both sides with the Hexagon SDK:

```sh
export HEXAGON_SDK_ROOT=...      # Hexagon SDK 6.5.0.0
export HEXAGON_TOOLS_ROOT=...    # Hexagon Tools, the directory holding bin/hexagon-clang
transport/build.sh OUT           # also needs aarch64-linux-gnu-gcc
# OUT/libhexagon_buffer_runner_skel.so  -> the board, first on ADSP_LIBRARY_PATH
# OUT/libflagmega_hexagon_host.so       -> the board, FLAGMEGA_HEXAGON_HOST_LIBRARY
```

Windows ARM64 hosts (Snapdragon X2 Elite Extreme, `hexagon-v81`) share the
Windows FastRPC transport sources under `windows/` (`flagmega_hexagon_host_win.c`,
`hexagon_buffer_runner_dsp_win.c`, `hexagon_buffer_runner.idl`,
`arm64_cache_flush.asm`, `libcdsprpc.def`) and `windows/build.ps1`, which builds
`libhexagon_buffer_runner_skel.so`, `flagmega_hexagon_host.dll`, and
`flagmega_rt.dll`:

```powershell
# With HEXAGON_SDK_ROOT, HEXAGON_TOOLS_ROOT, and MSVC ARM64 tools configured:
.\windows\build.ps1 -OutDir D:\fm\out
```

`FLAGMEGA_HEXAGON_CPU_LATENCY_US` (optional, unset by default) holds a CPU PM QoS request
(`/dev/cpu_dma_latency`, the value in microseconds) while any session is open. A decode launch sleeps on
the DSP for ~20 ms and a CPU in a deep idle state answers its completion ~1 ms late (QCS9075: FastRPC time
beyond the DSP entry 2.8-4.5 ms per token of three launches, 1.1 ms with `0`; decode 67.1 -> 64.1 ms/token,
results unchanged). It trades CPU idle power for that latency, hence opt-in. The device needs write access
for the user (on the QCS9075 image it is `root:radxa 0660`).

On the device, `ADSP_LIBRARY_PATH` must reach `libhexagon_buffer_runner_skel.so`.
Measured limits on QCS9075 (v73): one mapping must stay below ~1.9 GB, so a
model whose weights exceed that is split into pipelined parts (importer
`part=prefix|middle|suffix`), one session each.
