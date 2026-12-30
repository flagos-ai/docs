# Capability reference

FlagQuantum publishes the maturity of every capability instead of implying it
from an example. This page is a summary; the repository's machine-validated
capability matrix is authoritative.

## Find a capability by goal

The repository indexes every capability by the goal it serves. The generated
matrix [`docs/generated/CAPABILITIES.md`](https://github.com/flagos-ai/FlagQuantum/blob/main/docs/generated/CAPABILITIES.md),
built from `config/capability-maturity.toml`, lists each goal with the
capability that answers it, that capability's maturity and a starting example.
It is the authoritative index; this page groups the same capabilities into three
summaries and does not restate the goal index.

## How to read maturity

| Level | Meaning |
| --- | --- |
| Release certified | Release-gated with audited, reproducible evidence and no unresolved release blocker |
| Production supported | Supported path with compatibility, operational guidance and target-hardware evidence |
| Development evidence | Executable and tested development result; not a production or general scalability claim |
| Experimental | Research surface without compatibility or production guarantees |

Maturity applies only to the scope stated for each capability. A local,
replicated, sliced or planned execution path is not distributed scalability
evidence. A stable public API does not promote an experimental backend.

## Build, simulation and training

| Capability | Maturity | Boundary in short |
| --- | --- | --- |
| Unified circuit API and FlagQuantum IR | Release certified | IR v1; incompatible schema changes require an explicit migration |
| Program optimization and target-aware compilation | Production supported | In-process transformation of one FlagQuantum IR program on CPU: canonical optimization, logical layer scheduling and lowering onto a caller-supplied coupling topology; the compiler never executes a program or certifies hardware behavior |
| Local statevector simulation and training | Production supported | Capacity bounded by one device |
| Sharded statevector training | Production supported | Multi-node release certification depends on promoted audited hardware evidence |
| Differentiable and sharded MPS training | Development evidence | Single-node and dual-node evidence; layer-parallel contraction and capacity soak remain incomplete |
| Tensor-network execution and training | Experimental | General reverse contraction and production distributed transport are not certified; the experimental Triton CUDA route runs complex64/complex128 on one GPU, batch one, full-state output and first-order gradients, and does not support shots, external initial states or noise |
| Constrained local MPS TEBD | Experimental | Static real one- and two-site Pauli terms, batch one, second-order imaginary time only |
| Exact and trajectory-based noisy simulation | Experimental | Pulse overlap, crosstalk, leakage, provider calibration adapters and noisy gradients are unsupported |
| Continuous-time Lindblad evolution | Production supported | Time-independent dense Hamiltonians on CPU, complex64/complex128 only |
| Double-Single FP32 numerical primitives | Experimental | Software-extended precision for FP32 hardware; not equivalent to FP64 |
| Split real/imag FP32 statevector (P0–P5) | Experimental | Explicit forward, expectation and Double-Single paths that the default runtime never selects |
| Quantum state preparation | Experimental | Demonstration scale; input is already exponential in size |
| Oracle building blocks and truth-table synthesis | Experimental | Reversible classical logic; ancillas must enter in the zero state |
| Grover search, amplitude estimation | Experimental | Advantage is in query complexity against a free oracle or state preparation |
| Quantum PCA, k-medians, kernel estimation | Experimental | The advantage premise is the data-access model, which these units do not supply |
| Feature selection and QUBO-to-Ising mapping | Experimental | Polynomial classical transformations; no solver and no advantage of their own |
| QUBO to Ising and singular values by phase estimation | Experimental | Demonstration scale; classical work is explicit |

## Distributed and FlagOS execution

| Capability | Maturity | Boundary in short |
| --- | --- | --- |
| FlagOS local statevector CUDA reference | Development evidence | A CUDA-backed reference that certifies no domestic accelerator |
| FlagOS distributed statevector workloads | Development evidence | One CUDA-backed A800 node at 2, 4 and 8 cards; multi-node behaviour is not established |
| FlagOS statevector capacity expansion | Development evidence | One exact 32-qubit complex128 forward workload on an eight-A800 node |
| FlagOS distributed transport observability | Development evidence | Collectives at 2, 4 and 8 ranks; device activity capture was incomplete |
| Domestic single-card certification harness | Development evidence | Collects a provisioner-attested candidate; it promotes no capability by itself |

## Deployment, interoperability and research surfaces

| Capability | Maturity | Boundary in short |
| --- | --- | --- |
| Circuit packaging and cloud deployment | Development evidence | Provider support and credential behaviour vary; no provider is release-certified |
| Evidence-qualified QPU digital twins | Development evidence | Agreement is total-variation agreement of measurement distributions, for declared circuits only |
| Interoperability adapter contract | Experimental | Candidate-stable protocol, not yet approved by the API owners |
| Qiskit, PennyLane, Cirq and CUDA-Q interoperability | Experimental | Static conversion at versioned boundaries; external objects never enter runtime or accelerator layers |
| PennyLane Lightning, Cirq Simulator and Qiskit Aer bridges | Experimental | One fully bound single-batch circuit, no gradients, noise, dynamic circuits, routing or fallback |
| Evidence-based simulator advisor | Experimental | Advice is bound to a checked-in circuit and environment; it never infers performance from size |
| Dynamic circuits and backend assessment | Experimental | Local dynamic noise is limited to one-wire bit-flip channels plus readout confusion |
| Extension SDK | Experimental | Protocol approved but not frozen; compiler plugins exchange `CircuitIR` only |
| Repetition-code memory experiment | Development evidence | One fixed three-data-qubit profile; no logical suppression or threshold claim |

## Validated public performance claims

Where FlagQuantum publishes a measured performance claim, it names the raw
artifact, its digest, the recorded environment and the exact scope, and it
inherits the maturity of the capability it belongs to. Claims without an
audited artifact are not made here.

## Upstream names for the merged rows

Twenty-one rows above use the upstream capability name verbatim. The remaining
rows merge several upstream capabilities, or carry a name the generated matrix
does not use; their upstream counterparts are:

| Summary row | Upstream capability names |
| --- | --- |
| Continuous-time Lindblad evolution | Continuous-time Lindblad density-matrix evolution |
| Split real/imag FP32 statevector (P0–P5) | Split real/imag FP32 local statevector P0; Split real/imag FP32 observable and parameter-shift P1; Selective Double-Single split statevector precision P2; Full Double-Single split statevector P3; Device-generated Double-Single split statevector P4; CPU PyTorch autograd bridge over Double-Single P5 |
| Oracle building blocks and truth-table synthesis | Oracle building blocks; Truth-table oracle synthesis |
| Grover search, amplitude estimation | Grover search; Quantum amplitude estimation; Frequent-item fractions by amplitude estimation |
| Quantum PCA, k-medians, kernel estimation | Quantum principal component analysis; Quantum k-medians; Quantum kernel estimation and kernel ridge classification |
| Feature selection and QUBO-to-Ising mapping | Feature selection as a QUBO; QUBO to Ising mapping |
| QUBO to Ising and singular values by phase estimation | QUBO to Ising mapping; Singular values by phase estimation over the Hermitian embedding |
| Qiskit, PennyLane, Cirq and CUDA-Q interoperability | Qiskit IR interoperability; PennyLane QuantumScript interoperability; Cirq circuit interoperability; CUDA-Q kernel export |
| PennyLane Lightning, Cirq Simulator and Qiskit Aer bridges | PennyLane Lightning execution bridge; Cirq Simulator execution bridge; Qiskit Aer execution bridge |
| Domestic single-card certification harness | No counterpart in the generated matrix; this row describes our own single-card certification flow |

## Research capability services (0.3.1)

The services layer is **not** part of the generated upstream capability matrix (`docs/generated/CAPABILITIES.md`, 433 rows); it ships as its own package surface in `flagquantum==0.3.1` under `flagquantum/services/`:

- `preflight.py` — `preflight_deployment`, `preflight_execution`, `capabilities`, plus `DeploymentPreflightReport`, `ExecutionPreflightReport` and `ValidationReport`.
- `research_capabilities.py` — `search_research_capabilities`, `describe_research_capability`, `estimate_research_capability`, `validate_research_capability_input`.
- `research_execution.py` — `execute_research_capability`, `validate_research_evidence`, and `ResearchCapabilityEvidenceBundle`.
- `research_options.py` — `ResearchExecutionOptions`.
- `research_schemas.py` — `list_research_schemas`, `describe_research_schema`.
- `ground_state.py` — `run_ground_state_vqe`, `validate_ground_state_vqe_request`, `ground_state_vqe_capability`, `energy_variance_reference`, `exact_sector_reference`.
- `managed_simulator.py` — `managed_quafu_simulator_device`, `run_managed_quafu_simulator`.

Boundaries of this layer: it does not construct molecular Hamiltonians from chemical specifications, it does not execute on quantum hardware, and it does not include an MCP server or an agent runtime; the MCP adapter is a separate package.

The list above covers the public functions and the report and option classes. The remaining exported names in `flagquantum/services/__init__.py`'s `__all__` (requests, evidence and result types) are data types rather than capabilities. The generated stable API table (`docs/generated/STABLE_API.md`) covers only the top-level `fq.*` surface and does not enumerate them; read the package `__all__` for the full set.
