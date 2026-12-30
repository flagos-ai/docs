# Profiler

FlagTree Profiler records GPU kernel activity for Python workloads. Use Detail mode to see where a Triton kernel spends time and which source lines produced the recorded operations; the CLI can also collect vendor hardware counters on supported backends. Records are aggregated into tree, timeline, Hatchet, metadata, vendor-specific outputs, and a source-linked HTML timeline viewer with dual Perfetto traces.

## Capture and read a kernel timeline

Start with **level 1** to see source-linked phases. Use **level 2** to inspect individual observation sites and any additional fields the backend records. From a FlagTree installation with the backend recorder, run:

```bash
flagtree-profiler --name profile-run --mode detail:level=1 workload.py
flagtree-profiler timeline-view profile-run --views both -o timeline-views
```

Choose fresh capture and export paths. To capture only part of the workload, start and finish the session in Python:

```python
from flagtree import profiler

session = profiler.start("kernel-run", mode=profiler.mode.Detail(level=2))
try:
    run_kernel()
finally:
    profiler.finalize(session)
```

Open `timeline-views/index.html` to choose a capture and navigate between source lines and device events. Each capture scope also exports two Perfetto traces so you can inspect the same observations from two complementary perspectives:

| File | What to look for |
| --- | --- |
| `execution.pftrace` | Follow the recorded operations on each observed execution unit. |
| `pipeline.pftrace` | Follow the same observations by pipeline role, such as producer, consumer or wait. |

A wait interval has timestamps at both ends. A gap is time between observations. Compare timestamps across execution units only when the export identifies a shared clock. On NVIDIA, each selected thread block is captured at its compiled size. Omit `--views both` to export a standalone HTML page without the dual Perfetto traces.

## Collect hardware counters

On NVIDIA, Ascend, Hygon (HCU) and Enflame, the CLI can collect device properties, activity samples and available hardware counters. Select the backend (`nvidia`, `cann`, `hcu` or `enflame`) and the device your script uses:

```bash
flagtree-profiler -b nvidia --device 0 --counters --counter-metrics coverage \
  --replay-mode independent -n run workload.py
```

The `coverage` preset reruns the script in fresh processes; use a repeatable workload. Open `run/report/index.html` or read `run/ai/counters.json` for each metric's source, scope and collection status. Device samples cover the whole card. On NVIDIA, SASS counts aggregate invocations of a function, while CUPTI PMU counters describe individual profiled ranges. L2 hit rate uses hits and misses from the same range and is unavailable when their sum is zero. `run/raw/pmu/ranges.json` lists replay passes and range IDs. Launch names require an ordered sequence of direct launches on one thread and stream.

The available metrics depend on the SDK and counter permissions. For NVIDIA, build with the CUPTI SASS and Range Profiler headers and library; set `CUPTI_ROOT` for a nonstandard SDK location. On HCU and Ascend, add `-k instrumentation` for a synchronized host interval and an IR estimate of memory bytes. See `flagtree-profiler --help` for device, timeout and counter options.

## Basic usage

Profile a function:

```python
import flagtree.profiler as profiler

# name: path to the profile data
# context: how each GPU kernel's context is annotated; "shadow" and "python" are supported
session_id = profiler.profile(func, name="profile_name", context="python")(args)
```

Profile a region:

```python
session_id = profiler.start(name="profile_name", context="python")
# ... code to profile ...
profiler.deactivate(session_id)   # skip a region
profiler.activate(session_id)     # restart profiling
# ...
profiler.finalize()               # write profile data and finalize
```

## Scope and metrics

The `python` context reports the file, function, and line where each GPU kernel is invoked. The `shadow` context reports user-annotated regions:

```python
import flagtree.profiler as profiler

session_id = profiler.start(name="profile_name", context="shadow")
with profiler.scope("test0"):
    with profiler.scope("test1"):
        foo[1,](x, y)
with profiler.scope("test2"):
    foo[1,](x, y)
profiler.finalize()
```

`scope` accepts a dictionary of custom metrics (metric name -> int/float), which are aggregated per scope and written to the profile data:

```python
with profiler.scope("test0", {"bytes": 1000}):
    ...
```

`cpu_timed_scope` works like `scope` but additionally records the CPU time of the scope as the `cpu_time` metric:

```python
with profiler.cpu_timed_scope("test"):
    foo[1,](x, y)
```

You can also annotate call paths with `state`. Unlike `scope`, a state is not recursive and the innermost state overwrites the outer one; it is appended as a suffix above each kernel name and works with both contexts:

```python
with profiler.scope("test"):
    with profiler.state("state0"):
        with profiler.scope("test0"):
            foo0[1,](x, y)
        with profiler.scope("test1"):
            foo1[1,](x, y)
```

## Backends and modes

FlagTree Profiler selects a collector from the active Triton device. Use `--backend` on the CLI or `backend=` in Python to select one explicitly. For source-linked timelines, select Detail mode (see [Capture and read a kernel timeline](#capture-and-read-a-kernel-timeline)); for vendor counters collected in separate runs, see [Collect hardware counters](#collect-hardware-counters).

| Backend | Target | Notes |
| --- | --- | --- |
| `nvidia` | NVIDIA GPUs | Default NVIDIA backend; in-process CUPTI activity stream with launch geometry, kernel duration, memory transfer, instruction sampling, and hardware-counter metrics (occupancy, throughput, bandwidth, instruction_count). |
| `cupti` | NVIDIA GPUs | Legacy NVIDIA collector; supports `pcsampling` (instruction sampling) for compatibility with existing traces. |
| `hcu` (alias `hygon`) | Hygon DCU | Native DTK ROCtracer device timing, session attribution, module launch/resource metrics, theoretical occupancy, and memory/API activities; shared IR hooks add operation and logical byte counts. `--rocprof` captures per-dispatch hardware counters. |
| `roctracer` | AMD GPUs (including MI300X) | Collects AMD kernel activity through ROCtracer; Detail uses a separate LLVM recorder on AMD. |
| `instrumentation` | NVIDIA and AMD | Custom metrics and detailed intra-kernel tracing. |
| `cann` | Huawei Ascend | Uses the Ascend vendor adapter and CANN runtime/import path; supports Detail and hardware counters. |
| `mthreads` | Moore Threads | Uses the native MUPTI interface; reports launch geometry, occupancy, resource usage, and peak memory bandwidth. |
| `metax` (alias `maca`) | MetaX | MCPTI activity records provide device kernel times; the adapter can collect supported MCPTI counter ranges; Detail uses the MACA LLVM recorder. |
| `tianshu` | Iluvatar Tianshu/CoreX | Triton IR hook reports operation and memory summaries; Detail records device timestamps; use `--ixkn` for vendor CSV metrics. |
| `enflame` | Enflame GCU300 | TOPSPTI records activity; GCU300 Detail uses the GCU recorder; TCU provides vendor counters. |

By default the profiler auto-selects the backend that matches the active Triton device. Select a backend explicitly:

```python
profiler.start(name="profile_name", context="shadow", backend="cupti_pcsampling")
```

### Instruction sampling

Instruction sampling is supported on NVIDIA GPUs via `cupti_pcsampling` (or by passing `pcsampling` as a mode token together with `vendor_metrics` on the default `nvidia` backend); expect roughly 20x end-to-end overhead (mostly from CPU-side transfer and processing), while the overhead on each individual kernel is negligible. The `flagtree-profiler-viewer` options `-i <regex> -d <depth> -t <threshold>` help filter operators of interest. If the driver denies performance-counter access (for example CUPTI error 35), the base activity profile is still finalized and the reason is recorded in `*.vendor.json`.

### Instrumentation

The `instrumentation` backend provides fine-grained, intra-kernel profiling and generates trace or tree views. By default it profiles kernel cycles, which may require shared memory. For DSL-level instrumentation, only Gluon kernels are enabled by default (Triton DSL kernels are disabled because aggressive higher-level IR rewrites can invalidate naive instrumentation); advanced users can instrument the `ttir` or `ttgir` IR instead using `proton.record start` / `proton.record end`, combined with `TRITON_KERNEL_OVERRIDE=1`.

### Merging profiles

Multiple concurrent sessions using different backends can profile the same region and be merged with Hatchet for postmortem analysis:

```python
profiler.start(name="profile_name0", context="shadow", backend="cupti")
profiler.start(name="profile_name1", context="shadow", backend="instrumentation")
# ...
profiler.finalize()
```

## Launch metadata hook

With `hook="triton"`, the profiler calls a `launch_metadata` function before each kernel launch so you can supply per-kernel metadata:

```python
profiler.start("profile_name", hook="triton")

def metadata_fn(grid, metadata, args):
    return {"name": "<kernel_name>", "flops16": 1.0, "bytes": 0}

@triton.jit(launch_metadata=metadata_fn)
def foo(x, y):
    tl.store(y, tl.load(x))
```

Supported keys are `name`, `flops8`, `flops16`, `flops32`, `flops64`, and `bytes`.

## Command line

```bash
flagtree-profiler [options] script.py [script_args] [script_options]
flagtree-profiler [options] pytest [pytest_args] [script_options]
flagtree-profiler timeline-view <session> --views both -o <outdir>
python -m flagtree.profiler.cli [options] script.py [script_args] [script_options]
```

In command-line mode, `profiler.start` and `profiler.finalize` are called automatically, and only a single session is supported. `profiler.deactivate(session_id=0)` is valid; other session IDs are ignored. For the Tianshu/ixKN workflow, use `flagtree-profiler --ixkn` because ixKN profiles the target process from startup. Use `flagtree-profiler timeline-view` to export the source-linked HTML viewer and dual Perfetto traces from a captured session.

## Visualizing results

By default profiles are written in JSON and can be read by [Hatchet](https://github.com/hatchet/hatchet) (install `llnl-hatchet`; the `hatchet` package is a different API):

```bash
flagtree-profiler-viewer -m time/s <profile.hatchet>
flagtree-profiler-viewer -m time/ns,time/% <profile.hatchet> --print-sorted
flagtree-profiler-viewer -m time/ns,cpu_time/ns <profile.hatchet>
```

For source-linked kernel timelines and dual Perfetto traces, use `flagtree-profiler timeline-view` (see [Capture and read a kernel timeline](#capture-and-read-a-kernel-timeline)).

To dump a raw Chrome trace instead of aggregated data, start the profiler with `data="trace"`. The output is in Chrome trace format and can be viewed with `chrome://tracing` or [Perfetto](https://perfetto.dev).

Run `flagtree-profiler-viewer -h` and `flagtree-profiler timeline-view --help` for all options.

## Environment

Runtime environment variables use the `FLAGTREE_PROFILER_*` prefix. The public Python entry point is `flagtree.profiler`, with the native module `flagtree.profiler._native`; CLI tools are `flagtree-profiler`, `flagtree-profiler timeline-view`, and `flagtree-profiler-viewer`.
