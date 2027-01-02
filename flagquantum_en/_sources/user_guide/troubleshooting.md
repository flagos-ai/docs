# Troubleshooting and FAQ

Start from the environment report below rather than from the failing cell: most installation, device and result problems are identified by the interpreter, the wheel and the device string, and those three values answer a large share of the reports on their own.

## Collect an environment report and run a CPU smoke test

Run the report with the same interpreter as the application or notebook kernel:

```python
import importlib.metadata as metadata, platform, sys
print("Python:", sys.version.split()[0], "|", platform.system(), platform.machine())
print("Interpreter:", sys.executable)
for package in ("flagquantum", "torch"):
    try:
        print(package, metadata.version(package))
    except metadata.PackageNotFoundError:
        print(package, "NOT INSTALLED in this interpreter")

import torch, flagquantum as fq
print("CUDA build:", torch.version.cuda, "| available:", torch.cuda.is_available())
options = fq.ExecutionOptions(method="statevector", backend="pytorch", device="cpu")
result = fq.run(fq.Circuit(2).h(0).cx(0, 1), outputs=fq.probabilities(), options=options)
print("Bell probabilities:", result.probabilities.tolist())
```

A passing smoke test on CPU separates "the install is broken" from "this device path is not provisioned", which is the first branch to settle.

## Installation and import problems

**`pip` reports "No matching distribution found".** 0.4.0 declares Python `>=3.10,<3.13` and publishes wheels for Apple Silicon macOS, Linux x86-64 and Windows x64. Check the interpreter version and architecture first:

```bash
python --version
python -c "import platform, sys; print(sys.executable, platform.system(), platform.machine())"
```

A published source archive does not establish that an unsupported platform builds or runs. On Apple Silicon, use an ARM64 interpreter for the ARM64 wheel.

**Import fails after a successful install.** Installation and execution are using different interpreters. Compare `python -m pip show flagquantum torch` with the `sys.executable` of the failing process; in a notebook, select the intended kernel and restart it after changing binary dependencies.

**The resolver rejects the PyTorch version.** The core release requires `torch>=2.10,<2.15`, while the `invertible` extra narrows it to `>=2.13,<2.14`, so a 2.14.x environment cannot satisfy that extra. Run `python -m pip check` after installing, and preview resolution with `--dry-run` inside vendor-managed environments.

## Device and accelerator problems

**CUDA is unavailable.** A CPU-only PyTorch build does not become CUDA-enabled by installing a system CUDA toolkit. Check `torch.version.cuda`, `torch.cuda.is_available()` and the visible device count, then install a CUDA-enabled PyTorch build with a compatible driver.

**A device string is rejected, or tensors land on different devices.** Start from the explicit CPU path `ExecutionOptions(method="statevector", backend="pytorch", device="cpu")` and the smoke test, then move to an explicitly supported accelerator path and place circuit parameters on that device. For domestic accelerators the logical `flagos` path needs a matching Torch-FL runtime; do not invent a device string. Apple's `mps` device name and the matrix product state method are unrelated.

## Results look unexpected

**`x(0)` lands at an unexpected index.** Qubit 0 is the most-significant bit: with two qubits, `x(0)` on the zero state gives index 2 and `x(1)` gives index 1. See [Result conventions](result-conventions.md).

**Probability tensors carry an extra dimension.** A single circuit keeps the batch dimension, so two qubits return shape `(1, 4)`.

**"Tensor object is not callable".** `result.statevector()` and `result.expectation()` are methods while `result.probabilities` and `result.counts` are accessed as attributes.

**Counts vary between runs.** Counts come from a finite number of shots; probabilities are exact for the simulated state.

## Autograd and training problems

A minimal trainability check answers most training reports: one `ry` rotation with `requires_grad=True`, the expectation `fq.expectation(fq.Z(0))` as the prediction, the loss `(prediction - target).square().mean()`, and one `optimizer.step()`.

- The loss must be a real scalar with `loss.ndim == 0` and `loss.requires_grad`.
- `theta.grad` must be populated after `backward()` and match the analytic derivative `-2 * (cos(theta) - target) * sin(theta)`.
- The post-update loss must decrease for this bounded example; printing a pre-update loss hides the result.

If the loss is not scalar, the gradient is empty, or the update does not move the loss, the problem is in the objective graph rather than in the simulator.
