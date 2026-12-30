# Requirements

FlagRAND is a pure-Python package with Triton kernels. Building it needs no
accelerator; running it needs a supported device with a working vendor stack.

## Base requirements

| Item | Requirement |
| --- | --- |
| Python | 3.10 or newer (`requires-python = ">=3.10"`) |
| Runtime dependencies | `torch` and `triton`, installed by the vendor image or by FlagTree |
| Operating system | Linux with the vendor driver and runtime for the target device |
| Package build | `setuptools>=68` and `wheel` |

The Triton module may come from a vendor SDK or from a FlagTree distribution
instead of a standalone `triton` wheel. The project deliberately excludes `torch`
and `triton` from its uv dependency resolution for that reason, so an accelerator
image keeps the runtime it was validated with.

## Device and library requirements

Running an operator requires a driver and runtime that match the vendor stack in
use, and the acceptance benchmarks additionally require the vendor's native
random-number library because it is the performance baseline:

| Backend | Device | Native library used as baseline |
| --- | --- | --- |
| `nvidia` | NVIDIA H20 | `libcurand.so` |
| `iluvatar` | Iluvatar BI-V150 | CoreX host RNG (`libcurand.so`, version `10102` in the recorded round) |
| `thead` | PPU-ZW810E | `libacrand.so` (ACRAND), with `libcurand.so` available for comparison |
| `ascend-cann900` | Huawei Ascend 910C | CANN random operators |
| `metax` | MetaX C550 | `libmcrand.so`, version value `100000` |
| `hygon` | Hygon BW1000 | `libhiprand.so`, version value `400200` on DTK 26.10 and `300200` on DTK 26.04 |

Library locations can be overridden when they are not on the default search
path: `FLAGRAND_NVIDIA_CURAND_PATH`, `COREX_HOME` (also `FLAGRAND_COREX_SDK_ROOT`
or `COREX_ROOT`), `FLAGRAND_PPU_CURAND_PATH`, `FLAGRAND_PPU_ACRAND_PATH`,
`FLAGRAND_MCRAND_PATH` and `FLAGRAND_HIPRAND_PATH`.

## Prepared environments

`conf/backends.yaml` records the Python, Triton and torch pins that `setup.sh`
uses. These are the combinations the project configures, not a claim that other
versions cannot work:

| Backend | Python | Triton | torch and extras |
| --- | --- | --- | --- |
| `nvidia` | 3.10 | from the node image | system site packages |
| `hygon` | 3.10 | from the DTK image | system site packages |
| `metax` | 3.10 | from the MACA image | system site packages |
| `ascend-cann900` | 3.11 | `triton==3.5.0`, then `triton_ascend==3.2.1` | `torch==2.10.0+cpu`, `torch-npu==2.10.0`, `numpy<2` |
| `iluvatar` | 3.12 | `triton==3.1.0+corex.4.4.0` | `torch==2.7.1+corex.4.4.0`, `numpy<2` |
| `thead` | 3.12 | `triton==3.5.0+ppu2.0.0.oe` | `torch==2.9.0+ppu2.0.0.oe`, `numpy<2` |

`conf/backends.yaml` also carries the CoreX 4.5 wheel pair
(`triton==3.2.0+corex.4.5.0.20260804`, `torch==2.10.0+corex.4.5.0.20260804`), used
when the installed SDK reports that version.

The `hygon` entry lists `3.10` because `setup.sh` creates its virtual environment
from the image interpreter when `system_site_packages` is set. The newest verified
Hygon image is DTK 26.10, which ships Python `3.12.13`, PyTorch
`2.13.0+dtk2610.2610261432.gefb4e1`, HIP `7.2.26365` and Triton `3.6.0` /
FlagTree `0.7.1a1+hcu3.6`; DTK 26.04 with PyTorch `2.10.0` and HIP `6.3.26113`
remains supported.

```{note}
Node-provided drivers and runtimes are never replaced by pip. If an image already
ships a matching torch, Triton or FlagTree build, reuse it and install only
FlagRAND and the test dependencies.
```

## Test and development requirements

- `test` extra: `numpy`, `PyYAML>=6.0,<7`, `pytest>=8.0,<10`.
- `dev` extra: `black>=24.0,<25`, `build>=1.2,<2`, `flake8>=7.1,<8`,
  `isort>=5.13,<7`, `numpy`, `pre-commit>=3.7,<5`, `PyYAML>=6.0,<7`,
  `pytest>=8.0,<10`, `twine>=5.0,<7`.
- The `iluvatar` and `thead` extras add `ninja>=1.11` and `setuptools>=68`; the
  `iluvatar` extra also pins `numpy<2` to match the CoreX images.

Next: [Install FlagRAND](install.md).
