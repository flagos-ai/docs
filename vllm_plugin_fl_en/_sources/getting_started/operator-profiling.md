# Operator profiling

The operator profiling tools measure what a served model actually executes. One
profiling run exports, for a fixed serving workload:

- the operator and kernel inventory of the model,
- the input shape and dtype of each kernel,
- the call count of each operator and kernel,
- the kernel time of each row and its share of total runtime.

The tools live in
[`tools/operator_profile`](https://github.com/flagos-ai/vllm-plugin-FL/tree/v0.5.0/tools/operator_profile)
of the plugin repository. They wrap vLLM's native torch profiler, so a run
compares a plugin deployment with a native vLLM baseline without changing
vLLM's rank policy: every rank profiles normally, and the offline extractor
reads rank 0 only.

## Requirements

- Linux with Bash, `curl`, `flock` and Python 3.10 or later. Offline trace
  extraction uses only the Python standard library.
- For the serving step, the branch's installed vLLM and plugin, and a
  supported accelerator. Model support, kernel availability and serving flags
  depend on the installed branch and hardware.

## Workflow

The workflow has four independent layers:

| Layer | Script | Role |
|-------|--------|------|
| Serve | `serve.sh` | Thin wrapper around `vllm serve` that adds only the native torch profiler configuration and output-directory checks |
| Drive | `profile.sh` | Waits for health, sends one warmup batch, calls `/start_profile`, sends the measured batch, calls `/stop_profile`, then parses rank 0 |
| Extract | `extract_operator_shapes.py` | Streams plain or gzip PyTorch traces, selects runtime rank 0, associates CPU APIs and kernels by `External id`, and checks event and time conservation |
| Compare | `generate_flagos_coverage.py` | Compares a plugin inventory with a native baseline using the evidence rules in `rule/rule_coverage.py` |

```{note}
The tool README records its migration from `main` to `0.4.0-dev` and describes
vLLM 0.28.0 specifics, while the `0.5.0-dev` README links the same workflow for
vLLM 0.32.0. On the branch you use, confirm that the profiler configuration
fields and the `/start_profile` and `/stop_profile` endpoints still behave as
described before relying on a run as release evidence.
```

`run_concurrent_requests.py` creates token-exact requests, reuses the warmup
prompt for measurement, and verifies completion usage. `rule/rule_map.py`
defines operator identities; `eager_reference.py` optionally adds explicitly
identified reference data from an eager run.

The workload is fixed: 64 concurrent requests with 4096 input tokens and 256
output tokens per request. The first batch is warmup; only the second batch
falls inside the profiling window.

## Run a profile

Run all commands from the plugin repository root. Use one directory per
scenario under `/workspace/op_profile` and replace it when rerunning. Directory
names use the normalized model name, implementation, execution mode, input
length and output length, with hyphens replaced by underscores — for example
`qwen3.6_35b_a3b_plugin_graph_4096_256` and
`deepseek_v4_flash_plugin_graph_4096_256`.

1. Start the service. The model and the remaining `vllm serve` arguments stay
   explicit command-line inputs:

```bash
RUN_DIR=/workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256
VLLM_PLUGINS=fl USE_FLAGTUNE=0 bash tools/operator_profile/serve.sh \
  /models/Qwen3.6-35B-A3B qwen "$RUN_DIR" \
  --tensor-parallel-size 2 \
  --max-model-len 32768 \
  --max-num-seqs 64 \
  --no-enable-prefix-caching \
  --trust-remote-code \
  --compilation-config \
    '{"cudagraph_capture_sizes":[1,2,4,8,16,32,64]}'
```

2. Repeat the same scenario as a native vLLM baseline by clearing the plugin
   selection:

```bash
RUN_DIR=/workspace/op_profile/qwen3.6_35b_a3b_native_graph_4096_256
VLLM_PLUGINS="" bash tools/operator_profile/serve.sh \
  /models/Qwen3.6-35B-A3B qwen "$RUN_DIR" \
  --tensor-parallel-size 2 \
  --max-model-len 32768 \
  --max-num-seqs 64 \
  --no-enable-prefix-caching \
  --trust-remote-code \
  --compilation-config \
    '{"cudagraph_capture_sizes":[1,2,4,8,16,32,64]}'
```

3. After the server starts, collect the profile from another terminal:

```bash
bash tools/operator_profile/profile.sh qwen \
  /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256
```

Omit `--enforce-eager` for a graph run and add it only for an eager run. Do not
set `VLLM_USE_BREAKABLE_CUDAGRAPH`; vLLM keeps its native model- and
version-specific selection.

`USE_FLAGTUNE=0` disables the optional remote FlagOSTune cost model while keeping
FlagGems kernels and their local Triton autotuning enabled, so offline runs do
not depend on FlagOSTune model downloads. Remove it when remote FlagOSTune models
are available and intentionally part of the test.

`serve.sh` removes any earlier FlagGems evidence file before startup. Its path
is read from `FLAGGEMS_ENABLE_OPLIST_PATH`, defaulting to
`<run-dir>/flaggems_enable_oplist.txt`; `profile.sh` derives the same default
from the run directory. This keeps concurrent runs from sharing evidence and
keeps stale plugin evidence out of a native baseline. `profile.sh` rejects an
output directory that already contains a trace.

## Output files

| File | Content |
|------|---------|
| `operator_list.csv` | Normalized operator inventory with stable operator IDs and each row's share of total rank-0 runtime kernel time. Columns: `operator_id`, `operator_name`, `operator_kind`, `kernel_name`, `kernel_time_percent(%)` |
| `kernel_time.csv` | API and kernel call counts, durations and runtime time shares. Columns: `operator_name`, `refer`, `kernel_name`, `kernel_call_count`, `kernel_time_us`, `percent` |
| `kernel_shape_dtype.csv` | Kernel, operator, shape and dtype mapping variants |
| `summary.json` | Trace scope, mapping coverage and conservation checks |
| `flaggems_enable_oplist.txt` | Current plugin evidence, when generated |

The time percentage in `operator_list.csv` is a fraction of the summed
profiled GPU kernel durations; CPU time and end-to-end wall time are excluded.
`1.23` means `1.23%`, values below `0.01%` are written as `<0.01`, and the
column header carries the `%` unit.

Missing operator attribution remains `null` unless a unique eager reference API
is supplied. Missing runtime shape or dtype remains `null` with an explicit
mapping status. CUDA Graph replay does not expose every kernel's input tensors,
so graph-mode shape and dtype coverage is best effort; no kernel is dropped.
Every check under `summary.json.conservation` must be `true`.

## Compare against a native baseline

Rerun the coverage command after reparsing either inventory. Neither the
extractor nor `profile.sh` updates coverage CSVs automatically.

```bash
python3 tools/operator_profile/generate_flagos_coverage.py \
  --baseline /workspace/op_profile/qwen3.6_35b_a3b_native_graph_4096_256/results/operator_list.csv \
  --plugin /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results/operator_list.csv \
  --flaggems-oplist /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results/flaggems_enable_oplist.txt \
  --output /workspace/op_profile/qwen3.6_35b_a3b_flagos_coverage/operator_flagos_coverage.csv
```

The command also writes `operator_flagos_coverage_summary.csv` with
`covered_operator_count`, `undetermined_operator_count`,
`total_operator_count` and `coverage_percent(%)`. Operators without enough
evidence keep empty `flagos_covered` and `flagos_type` fields and stay in the
total count. Coverage is counted per operator kind and is not weighted by call
count or execution time.

With `--flaggems-oplist`, the command imports the installed FlagGems
`FULL_CONFIG_BY_FUNC` registry to resolve ATen registrations. Every observed
Triton operation counts as covered; other operations need auditable FlagGems
evidence. An ATen API counts as covered only when a recorded FlagGems callable
maps to it through the installed FlagGems registration table, and without an
enable-op list ATen coverage is reported as undetermined rather than false.
Communication stays in the denominator and needs FlagCX evidence to enter the
numerator.

## Optional eager references for graph results

CUDA Graph replay hides some kernel inputs. To fill them, supply the results of
an eager run of the same model, the same implementation (native or plugin), the
same GPU platform, the same software versions and the relevant serving
configuration — only the execution mode may differ. The extractor checks rank
and runtime scope and records the source CSV checksum, but it does not verify
the environment for you, because historical result files carry no complete
environment manifest.

```bash
python3 tools/operator_profile/extract_operator_shapes.py \
  --trace-dir /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/profile \
  --output-dir /workspace/op_profile/qwen3.6_35b_a3b_plugin_graph_4096_256/results \
  --eager-reference /workspace/op_profile/qwen3.6_35b_a3b_plugin_eager_4096_256/results
```

For a new graph profile, pass the eager results directory as the third
argument to `profile.sh` instead. Matching uses the exact full kernel name
including template parameters; Inductor-generated `triton_poi_*`,
`triton_red_*`, `triton_per_*` and `triton_for_*` kernels are excluded, while
handwritten Triton kernels remain eligible.

References change display and coverage labels only. They do not increase the
direct graph coverage reported in `summary.json`, and the inventory is still
built from raw graph evidence.
