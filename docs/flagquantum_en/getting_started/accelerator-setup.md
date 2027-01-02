# Accelerator setup

FlagQuantum runs on a CPU with upstream PyTorch, on an NVIDIA GPU with a CUDA-enabled PyTorch build, or on a domestic accelerator through a provisioned vendor stack. This page covers how to select the path, confirm the requirements, and verify the selected device before running an experiment.

## Select the runtime path

| Target | Environment | Device string | Requirements |
|---|---|---|---|
| CPU | Upstream PyTorch | `cpu` | Compatible Python, PyTorch and FlagQuantum wheel |
| NVIDIA GPU | CUDA-enabled upstream PyTorch and a compatible NVIDIA driver | `cuda:0` | A visible GPU, a matching driver and runtime, and a supported package platform |
| Domestic accelerator | Vendor drivers, SDK and PyTorch stack with a validated integration | `flagos:0` for the optional Torch-FL path | A matching Torch-FL build and the required vendor workloads |

`backend="pytorch"` selects the tensor backend, `device=` selects the execution device, and `method="statevector"` selects the simulation representation. These are three separate choices, and changing one does not change the others. Use explicit indices such as `cuda:0` and `flagos:0`; the index is local to the devices the Python process can see, so container and scheduler visibility settings change the numbering.

## Requirements for 0.4.0

| Component | Requirement |
|---|---|
| Python | `>=3.10,<3.13` |
| Core PyTorch dependency | `>=2.10,<2.15` |
| New upstream CPU/CUDA environment | The release README recommends PyTorch 2.13.x or 2.14.x |
| `invertible` extra | Narrows PyTorch to `>=2.13,<2.14` |
| `cuda` extra | Adds `triton>=3.1,<4`; it installs neither a GPU driver nor a CUDA-enabled PyTorch build |
| Torch-FL | A separately provisioned build matched to the exact PyTorch and runtime environment, not a core dependency |
| Native binary platforms | Published wheels cover Apple Silicon macOS, Linux x86-64 and Windows x64 |

## Detect the runtime and the available platforms

`flagquantum.compute.list_platform_status()` reports the platforms the installed package can use:

```python
import torch
import flagquantum as fq
from flagquantum.compute import list_platform_status

print("FlagQuantum:", fq.__version__)
print("PyTorch:", torch.__version__)
print("torch.version.cuda:", torch.version.cuda)
print("torch.version.hip:", getattr(torch.version, "hip", None))
print("cuda available:", torch.cuda.is_available(), "count:", torch.cuda.device_count())
for entry in list_platform_status():
    print(entry)
```

When the optional Torch-FL runtime is provisioned, import `torch_fl` before PyTorch, as the Torch-FL distribution requires.

## Verify the selected device

Run the two-qubit smoke test on the device you intend to use before a longer experiment: build a Bell circuit, request probabilities and check that the result is `[0.5, 0, 0, 0.5]` within tolerance. Then confirm that the same device carries a gradient step: a single `ry` rotation with `requires_grad=True` must produce a real scalar loss, a populated `.grad` after `backward()`, and a lower loss after one optimizer step.

## Interpretation limits

- Apple's PyTorch device name `mps` and the matrix product state simulation method are different things; an available `mps` backend does not establish FlagQuantum support for that device.
- A result tensor that lives on an accelerator does not by itself prove that no host staging happened inside an operation; check the capability evidence for the specific workload.
- `torch.cuda.is_available() == False` with a system CUDA toolkit installed usually means PyTorch itself is a CPU-only build; install a CUDA-enabled PyTorch build and a compatible driver.
