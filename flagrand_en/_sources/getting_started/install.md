# Install FlagRAND

Read [Requirements](requirements.md) first. Installation follows the vendor
stack: the accelerator image supplies the hardware runtime, and FlagRAND is
installed from a checkout next to it.

## Steps

1. Clone the repository

   ```{code-block} shell
   git clone https://github.com/flagos-ai/FlagRAND.git
   cd FlagRAND
   git rev-parse HEAD
   ```

   Record the commit. Acceptance results are only meaningful together with the
   source revision that produced them.

2. Install a development checkout with the development tools

   ```{code-block} shell
   python -m pip install -e ".[dev]"
   ```

   For a prepared accelerator environment, install only what the image does not
   provide:

   ```{code-block} shell
   python -m pip install -e ".[test]"
   ```

3. Add the extra for your backend when it carries third-party packages

   ```{code-block} shell
   python -m pip install -e ".[test,thead]"
   ```

   The extras are:

   | Extra | Adds | Notes |
   | --- | --- | --- |
   | `nvidia` | nothing | CUDA image supplies torch and Triton |
   | `ascend` | nothing | CANN image supplies torch, `torch-npu` and Triton |
   | `hygon` | nothing | DTK image supplies torch and the Triton HIP backend |
   | `metax` | nothing | MACA image supplies torch, Triton and mcRAND |
   | `iluvatar` | `ninja>=1.11`, `numpy<2`, `setuptools>=68` | CoreX images |
   | `thead` | `ninja>=1.11`, `setuptools>=68` | PPU SDK |
   | `ppu` | same as `thead` | kept for existing installations that use the device name |
   | `test` | `numpy`, `PyYAML`, `pytest` | acceptance runner |
   | `dev` | `test` plus `black`, `build`, `flake8`, `isort`, `pre-commit`, `twine` | contribution |

   With uv, install into the interpreter that already has the vendor torch:

   ```{code-block} shell
   uv pip install --python "$(command -v python3)" -e '.[test,iluvatar]'
   ```

4. Or let `setup.sh` build the environment described by `conf/backends.yaml`

   ```{code-block} shell
   ./setup.sh thead
   ```

   `setup.sh` takes the backend name: `nvidia`, `hygon`, `metax`, `iluvatar`,
   `thead` or `ascend-cann900`. For `nvidia`, `hygon` and `metax` it creates a
   virtual environment that inherits the system site packages, so the container's
   torch, Triton and native RNG library stay in place. On NVIDIA,
   `FLAGRAND_SYSTEM_PYTHON` selects the interpreter to inherit from.

5. Load the backend environment and validate the device

   ```{code-block} shell
   source scripts/ci/backend_env.sh thead
   bash tools/gpu_check_thead.sh
   ```

   The check script name follows the backend: `tools/gpu_check_nvidia.sh`,
   `tools/gpu_check_iluvatar.sh`, `tools/gpu_check_ascend.sh`,
   `tools/gpu_check_metax.sh`, `tools/gpu_check_hygon.sh`.

6. Verify the import and the selected backend

   ```{code-block} python
   import flagrand
   from flagrand.runtime import current_vendor

   print(flagrand.__version__)
   print(current_vendor())
   ```

7. Run one operator

   ```{code-block} python
   import torch
   from flagrand import curand

   generator = curand.create_generator("philox", seed=20261020)
   out = torch.empty(1024, dtype=torch.int32, device="cuda")
   curand.generate(generator, out)
   print(out[:4])
   ```

   CUDA-style and HIP-style backends use the `cuda` device namespace; other
   backends allocate on the device namespace their torch build exports.

## Offline and source-only installs

A node without network access can run from a complete source copy by putting
`src` on `PYTHONPATH` instead of installing a package:

```{code-block} shell
export PYTHONPATH=/path/to/FlagRAND/src
python -c 'import flagrand; from flagrand.runtime import current_vendor; print(current_vendor())'
```

Offline delivery needs the whole repository, not only `src`, because the runner
also uses `benchmark`, `conf`, `scripts`, `tests` and `tools`.

## Next steps

- [Hardware acceptance](hardware-acceptance.md) runs the correctness and
  performance matrices and verifies `summary.json`.
- [API](../user_guide/api.md) documents the public host API surface.
