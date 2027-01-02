# Features

## PyTorch-native quantum training

- **Trainable circuits as PyTorch modules**: `fq.Module` exposes the quantum
  model to PyTorch, so `loss.backward()` and ordinary optimizers train quantum
  and classical layers in one loop.
- **Flat or named parameter groups**: positional parameters and named groups
  such as `{"encoder": (4,), "readout": ()}` are both supported, with
  reproducible initialization and a module-local seed.
- **Stable training results**: `fq.train` returns `fq.TrainingResult` with
  versioned summaries, and checkpoint and resume stay on `fq.Module`.

## Several simulation representations, one program

- **Statevector**: the exact local path, on CPU or one GPU, with automatic
  dense reference reporting for small systems.
- **Matrix product state (MPS)**: low-entanglement systems at far larger wire
  counts than a dense statevector allows, including constrained TEBD.
- **Tensor networks**: slicing and contraction for circuit structures where
  neither dense statevector nor MPS fits.
- **Optional JAX kernels** behind the same PyTorch interface, with first-order
  gradient support across the bridge.
- **One command to switch**: `python examples/quick_start.py --mode sv|mps|tn`
  runs the same hybrid model on three representations without editing code.

## Compilation and export

- **Target-independent optimization**: `flagquantum.compiler.optimize` applies
  canonical rewrites to a fixed point and returns new IR.
- **Target-aware compilation**: `fq.compile(..., coupling_map=..., routing_strategy=...)`
  emits only topology-valid two-qubit operations and records the routing
  decision.
- **Compiler plugins**: independently installed packages may register a
  compiler through the extension registry, for example the QSteed plugin used
  for Quafu submission.
- **OpenQASM and framework export**: circuit export to OpenQASM 3.0 and
  adapters for Qiskit, PennyLane, Cirq, Braket and CUDA-Q.

## Measurement, noise and error correction

- **Observables and outputs**: `fq.X`, `fq.Y`, `fq.Z` with `@` products and
  ordinary arithmetic build Hamiltonians; `fq.expectation`,
  `fq.probabilities`, `fq.samples` and `fq.counts` request results.
- **Backend-neutral noise**: one `NoiseModel` drives exact density-matrix
  evolution, batched statevector trajectories and MPS quantum trajectories,
  with thermal relaxation, depolarizing, bit/phase flip and readout errors.
- **Hardware Pauli measurement planning**: qubit-wise-commuting grouping with
  one sealed deployment package per group.
- **Dynamic circuits**: mid-circuit measurement and classical feedback, with a
  read-only backend preflight.
- **Quantum error correction**: a repetition-code memory experiment connecting
  syndrome extraction, decoding and correction.

## Distributed and accelerator execution

- **Sharded statevector training**: one logical statevector across ranks, with
  distributed forward, backward and optimizer state.
- **Rank-owned MPS**: distributed MPS forward, backward and optimizer state for
  workloads that do not fit one device.
- **PyTorch-native under a process group**: the same module and result surface
  uses the sharded runtime once a multi-rank process group is initialized.
- **FlagOS accelerators through Torch-FL**: the logical `flagos:0` device is
  reached through Torch-FL, which owns vendor detection and dispatch.

## Deployment, interop and ecosystem

- **Sealed deployment packages**: bind trained parameters, compile for a
  target and produce an auditable package before submission.
- **QPU digital twins**: calibration-conditioned models that predict a device's
  measurement distribution and carry explicit evidence boundaries.
- **Algorithm units**: Grover search, amplitude estimation, quantum PCA,
  quantum k-medians, quantum kernel estimation and kernel ridge
  classification, feature selection as a QUBO, and QUBO-to-Ising mapping.
- **Circuit visualization**: a text drawer for terminals and a Matplotlib
  drawer for publication figures.

## Gradients, optimization and dynamic programs (0.4.0)

- **Analytic gradients**: `fq.gradient` accepts a static CPU `Circuit` and an
  `Observable` with `method="adjoint"` for a completed reversible sweep;
  `GradientResult` reports an optional `fallback_reason` and `evidence`.
- **Forward-mode differentiation**: `fq.jvp` returns `(value, Jv)` and runs
  across PyTorch statevector, MPS and tensor-network routes, the selected JAX
  route and selected Triton CUDA routes.
- **Quantum natural gradient**: `QNG`, `QNGOptimizer`, `QNGOptimizerResult` and
  `quantum_natural_gradient` under `flagquantum.algorithms.optimization`.
- **Local dynamic circuits**: `fq.Circuit` gains `measure()`, `reset()` and
  `conditional()`; `DynamicCircuit` programs run on local CPU through `fq.plan`
  and `fq.run`.
- **Experiment archives**: `fq.save` and `fq.load` read and write version 1.0
  `.fqx` archives holding a static `CircuitIR` and optional recorded results.
- **Mixed-dimensional circuits**: `fq.Register`, dimension-aware `Circuit`
  construction and addressing, mixed-dimensional gates, and the root spin
  observables `fq.Sx`, `fq.Sy` and `fq.Sz`.
- **Scoped distributed execution**: `with fq.distributed(...)` binds the process
  group, world size, rank and device policy used by `fq.run`, `fq.train` and
  planning.

## Research capability services

- **Bounded research capabilities**: the research capability surface
  (`flagquantum.runtime.capabilities`, `flagquantum.runtime.planner.preflight`
  and `flagquantum.algorithms.optimization._research_*`) discovers and
  describes bounded research capabilities, validates and estimates typed
  requests, executes the supported local CPU operations and validates the
  structured evidence. The former `flagquantum.services` package is removed in
  0.4.0 without an alias.
- **Ground-state path**: the supplied two-qubit Pauli-sum ground-state VQE path
  ships with a versioned evidence bundle, reachable through
  `flagquantum.algorithms.optimization.ground_state`.
- **Stable ABI wheels**: the 0.4.0 release publishes `cp310-abi3` wheels for Python 3.10–3.12 on macOS Apple Silicon (`macosx_11_0_arm64`), Linux x86-64 (`manylinux_2_24_x86_64.manylinux_2_28_x86_64`) and Windows x64 (`win_amd64`); macOS Intel, Linux ARM64, Windows ARM64, 32-bit and musl-based Linux have no matching wheel in this release.
- **Recoverable remote jobs**: `fq.submit` returns a job that can be saved and
  resumed later, Jiuding and Quafu jobs support opt-in receipts, and Quafu
  multi-circuit results come back in order.
- **Workshop material**: the six-lesson FlagOS 2026 workshop is available in
  English and Chinese.
- **Boundary**: the services layer does not construct molecular Hamiltonians
  from chemical specifications, does not run on quantum hardware, and does not
  include an MCP server or agent runtime; the MCP adapter is a separate package.
