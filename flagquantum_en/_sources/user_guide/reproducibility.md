# Reproducibility and benchmarks

A result is reproducible when another environment can rebuild the same workload from the recorded inputs and get the same outcome within a stated tolerance. This page lists what to record, how to replay a run, and how to read the packaged benchmarks without over-claiming what they measured.

## Decide what must be reproduced

Separate three things before recording anything: the numerical result (state, probabilities, energy, loss), the statistical result (counts and their uncertainty), and the performance result (time, memory, throughput). Each has its own tolerance and its own evidence requirements, and a performance number says nothing about correctness.

## Record the environment and the workload

A shareable artifact records:

- an environment manifest: interpreter and platform, `flagquantum` and `torch` versions, `torch.version.cuda` or `hip`, device availability, and the Torch-FL presence when used;
- the exact commands, the source revision and any dirty changes, and hashes of scripts and data;
- the workload: circuit or serialized IR, initial parameters, seeds, and the execution options (`method`, `backend`, `device`, tolerances);
- the correctness reference, the tolerance, the actual error, and the statistical uncertainty where sampling is involved;
- raw timing and memory samples, output logs, warmup and call grouping, and the hardware and runtime settings;
- a summary naming the measured path, the baseline, absolute results, variability, and the limits of the evidence.

Manifests can contain local paths and hostnames; review them before sharing.

## Replay a run

Run the same script twice with the same seed and compare the outputs before touching anything else. For circuits, serialize the IR and reload it, then confirm that a reloaded circuit reproduces the in-memory result. For training, record the seed, the parameter initialization and the optimizer configuration, and re-run the loop rather than the last printed loss.

## Run the packaged benchmarks

The benchmarking package is run through the module form, which pins the active interpreter:

```bash
python -m flagquantum.benchmarking list
python -m flagquantum.benchmarking info statevector_local
python -m flagquantum.benchmarking run environment_probe --json-output benchmark-artifacts/environment-probe.json
```

`list` prints the available runners, `info` describes a selected runner, and `environment_probe` writes a host and process manifest. Runner options are discovered from the runner module itself, because the dispatcher also consumes `--help`:

```bash
python -m flagquantum.benchmarking.statevector_local --help
```

## Measure the public application path separately

When timing `fq.run`, wrap only the public call in an explicit timing scope, warm up first, and synchronize the device before reading a timestamp. A benchmark runner measures its own documented workload; a hand-written timer measures yours. Do not compare the two as if they were the same measurement.

## Interpret performance results correctly

- Match semantics before comparing engines: different simulation methods answer different questions, and a faster method is not a faster equivalent.
- Separate synchronization, warmup and caching effects from the computation itself; a second call is often faster because of caching, not because of a better kernel.
- A memory or distributed claim needs the configuration that produced it; a single-device timing does not support a multi-node statement.

## Reproduction checklist

- Environment manifest, commands, revision and hashes recorded.
- Workload, parameters, seeds and execution options recorded.
- Correctness reference and tolerance recorded with the measured error.
- Raw timings, memory samples and logs kept, with warmup and call grouping stated.
- The summary names the measured path and the limits of the evidence, and the artifact directory contains no unreviewed local paths.
