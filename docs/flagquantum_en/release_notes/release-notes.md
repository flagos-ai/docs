# Release Notes

## v0.4.0

FlagQuantum 0.4.0 is a breaking minor release. It adds analytic expectation
gradients, forward-mode differentiation and quantum natural-gradient workflows;
widens simulation route selection and Triton CUDA coverage; and introduces
dynamic, mixed-dimensional and explicitly scoped distributed programs. It also
completes namespace and QEC package migrations that affect saved Python objects.

## New features

- `fq.gradient` accepts a static CPU `Circuit` and an `Observable` with
  `method="adjoint"` for a completed reversible sweep; `GradientResult` gains
  optional `fallback_reason` and `evidence` fields.
- `fq.jvp` uses forward-mode automatic differentiation across PyTorch
  statevector, MPS and tensor-network routes, the selected JAX route and
  selected Triton CUDA routes.
- `QNG`, `QNGOptimizer`, `QNGOptimizerResult` and `quantum_natural_gradient`
  under `flagquantum.algorithms.optimization`.
- One route-selection model across Torch, JAX, Triton CUDA and FlagOS profiles;
  `backend="auto"` uses recorded CPU and A800 CUDA evidence.
- Triton CUDA coverage for statevector, MPS, density-matrix and tensor-network
  workflows in complex64 and complex128 according to route.
- Local dynamic circuits: `fq.Circuit` gains `measure()`, `reset()` and
  `conditional()`; `DynamicCircuit` programs run on local CPU through `fq.plan`
  and `fq.run`.
- Versioned `.fqx` experiment archives through `fq.save` and `fq.load`.
- Mixed-dimensional registers and observables: `fq.Register`, dimension-aware
  `Circuit` construction and addressing, mixed-dimensional gates, and the root
  spin observables `fq.Sx`, `fq.Sy` and `fq.Sz`. Layouts that need register or
  dimension metadata use CircuitIR 2.0.
- Explicitly scoped distributed execution: `with fq.distributed(...)` binds the
  process group, world size, rank and device policy used by `fq.run`, `fq.train`
  and planning.
- New typed gates `ch`, `csx`, `csxdg`, `dcx`, `ecr`, `iswap` and `iswapdg` on
  `Circuit` and `DynamicCircuit`.
- `fq.compile` defaults to `routing_strategy="auto"` when given a topology, and
  qualifying target compilation can resynthesize static numeric CZ blocks;
  accepted collective rewrites emit compiler evidence version 4.
- QEC package uses canonical responsibility modules; all 108 ordered
  `flagquantum.qec` exports and `RotatedSurfaceCode` remain available.
- Training checkpoints written by qualified paths use version 3, including
  parameter freeze flags and ordered optimizer parameter names.
- Static CPU Lindblad workflows accept explicit ordered finite dimensions, dense
  numeric expectation tensors, basis labels and boson operators.
- Bounded `fq.run` inputs add named symbolic scalar angles and explicit
  `initial_state` execution for exact unbatched CPU PyTorch statevector profiles.

## Changed features

- `fq.jvp` now returns `(value, Jv)`; the previous product-only return is
  removed.
- Nine historical top-level packages are removed without aliases:
  `flagquantum.deployment`, `flagquantum.lindblad`, `flagquantum.noise`,
  `flagquantum.observables`, `flagquantum.operators`, `flagquantum.realtime`,
  `flagquantum.remote`, `flagquantum.services` and `flagquantum.testing`. Use
  the replacement modules in the upstream migration table.
- Twenty-three historical QEC flat modules are retired; pickles that name a
  retired module fail lookup.
- `RuntimePolicy(execution_options=...)` becomes `RuntimePolicy(options=...)`;
  `ExecutionOptions(method=...)` and the corresponding plan and runtime-policy
  `mode` fields become `method`.
- `fq.Module` accepts `"torch"` as an alias for `"pytorch"`.
- Supported runtimes are CPython 3.10 through 3.12 and PyTorch `>=2.10,<2.15`;
  the `invertible` extra requires PyTorch `>=2.13,<2.15`.

## v0.3.1

## New features

- Discover and describe bounded research capabilities through `flagquantum.services`.

- Validate and estimate typed requests, execute supported local CPU operations, and validate structured evidence.

- The supplied two-qubit Pauli-sum ground-state VQE path and a versioned evidence bundle.

## Changed features

- The 0.3.0 public API and Python 3.10–3.12 support are preserved.

## v0.3.0

## New features

- Stable ABI wheels for Python 3.10–3.12 on Linux x86_64, macOS arm64 and Windows amd64.

- PyTorch-first quantum simulation, training and remote execution.

- Recoverable Jiuding and Quafu jobs with opt-in receipts, plus ordered Quafu multi-circuit results.

- English and Chinese editions of the six-lesson FlagOS 2026 workshop.

## v0.2.0

## New features

- Unified circuit API: `fq.Circuit` with the `n_qubits` spelling, semantic
  qubit keywords and compatible legacy aliases.

- FlagQuantum IR: one versioned, serializable and validated representation
  shared by compilation, execution and deployment.

- Runtime planning: `fq.plan` and `Circuit.runtime_plan` explain the selected
  representation, execution policy and blockers before anything runs.

- A single execution entry point: `fq.run` returns `fq.ExecutionResult` with a
  stable value, state, samples, plan, accuracy, metrics, provenance, runtime
  and compatibility surface, plus fail-closed handling of unknown keywords.

- PyTorch-native training: `fq.Module` returns autograd tensors, `fq.train`
  runs a caller-owned optimizer loop and returns `fq.TrainingResult`, and
  module checkpoints support save and restore.

- Three simulation representations behind one program: statevector, matrix
  product state and tensor network, with optional JAX kernels behind the same
  PyTorch interface.

- Compilation: target-independent optimization with `compiler.optimize`,
  target-aware compilation with explicit coupling maps and recorded routing,
  and compiler plugins discovered through the extension registry.

- Measurement and noise: Pauli observables with `expectation`,
  `probabilities`, `samples` and `counts` outputs; one backend-neutral
  `NoiseModel` driving exact density-matrix evolution, batched statevector
  trajectories and MPS quantum trajectories.

- Distributed execution: sharded statevector forward, backward, training and
  optimizer state, and rank-owned distributed MPS training.

- Hardware execution paths: explicit `compiler` and `target` selection for
  remote submission, ordered logical-to-physical mapping, qubit-wise-commuting
  grouping for Hamiltonian measurement, and sealed deployment packages.

- Ecosystem and research surfaces: interoperability adapters for Qiskit,
  PennyLane, Cirq, Braket and CUDA-Q; QPU digital twins; a repetition-code
  memory experiment; circuit drawers; and an algorithms package.

- Stable error categories in `flagquantum.errors` with compatibility to the
  corresponding Python built-in exceptions.

- **Removed / replaced**

  - The pre-release device-oriented API — `DistributedQuantumDevice`,
    `GeneralEncoder`, the invertible unitary mode, DTensor interchange helpers,
    and device-oriented gates and measurement — is not part of the v0.2.0
    product and is removed without a compatibility layer.

## v0.1.0

## New features

- Initial release of FlagQuantum as a distributed quantum statevector simulator
  built on PyTorch.
- Distributed statevector simulation using `DTensor` for multi-GPU execution,
  with automatic resharding during gate operations.
- Pauli, Clifford, rotation and controlled gates with parameterized support, and
  custom gate registration.
- Angle, amplitude and basis encoding, plus a general user-defined encoder.
- Invertible backpropagation for memory-efficient gradient computation, and
  measurement post-selection with a depolarizing noise model.
- Text and Matplotlib circuit drawing, and an OpenQASM 2.0/3.0 exporter.

---

The repository development version additionally provides QPU digital-twin
studies, detached remote job submission with receipts, dynamic circuits and
further simulation representations. Install from source to use them.
