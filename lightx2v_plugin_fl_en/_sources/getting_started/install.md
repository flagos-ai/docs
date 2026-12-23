# Install

Four steps: the host framework, the plugin, FlagGems for your chip, and — only for multi-rank runs — FlagCX. Every command below is taken from `README.md` or `Dockerfile_ppu_flagos`.

## 1. Install LightX2V

Follow the upstream instructions for your chip. The revision this plugin was validated against is pinned in the repository's PPU build recipe as `00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a`; a source install at that revision, keeping the vendor torch stack, is:

```{code-block} shell
git clone --recursive https://github.com/ModelTC/LightX2V.git
cd LightX2V
git reset --hard 00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a
git submodule update --init --recursive

# keep the torch stack from the platform image
grep -vE '^(sgl-kernel|torch|torchvision|torchaudio)([<=>].*)?$' requirements.txt \
    > /tmp/requirements.no-torch.txt
pip install --no-cache-dir -r /tmp/requirements.no-torch.txt
pip install --no-cache-dir -e . --no-deps
```

## 2. Install the plugin

From the plugin repository root:

```{code-block} shell
pip install -e .
# or, for a non-editable install
pip install .
```

The install has no runtime dependencies to resolve, so `--no-deps` changes nothing; the reference Dockerfile uses it anyway to guarantee that the LightX2V environment is left untouched.

## 3. Install FlagGems for your chip

FlagGems ships per-chip builds. Select the extra that matches your hardware:

```{code-block} shell
pip install "flag_gems[nvidia]"       # or [ascend], [cambricon], [metax], [musa], ...
```

After this, `import flag_gems` should report a device:

```{code-block} shell
python -c "import flag_gems; print(flag_gems.device, getattr(flag_gems, 'vendor_name', '?'))"
```

```{note}
If your platform image already contains a customized FlagGems build, skip this step.
```

## 4. Optional: install FlagCX from source

FlagCX has no universal pip wheel; the upstream method is a source build:

```{code-block} shell
git clone --recursive --branch main https://github.com/flagos-ai/FlagCX.git
cd FlagCX
pip install -v . --no-build-isolation
```

Skip this on a single card, or if the platform image already registers the `flagcx` torch backend. Without it, the plugin falls back to the vendor-native collective (see [How the plugin works](../overview/how-plugin-works.md)).

## 5. Verify the installation

A quick self-check of the three imports:

```{code-block} shell
python - <<'PY'
import torch
print("torch:", torch.__version__)

try:
    import flag_gems
    print("flag_gems:", getattr(flag_gems, "__version__", "unknown"))
    print("flag_gems.device:", getattr(flag_gems, "device", None))
    print("flag_gems.vendor:", getattr(flag_gems, "vendor", None))
except Exception as e:
    print("flag_gems import failed:", repr(e))

try:
    import flagcx
    print("flagcx import: OK")
except Exception as e:
    print("flagcx import failed:", repr(e))

import lightx2v_fl
print("lightx2v-plugin-FL import: OK")
PY
```

A healthy install prints `flag_gems.device` with a real device name and ends with the plugin's registration line:

```{code-block} text
[lightx2v-fl] FlagOS backend registered (PLATFORM=flagos).
```

If instead you see `flag_gems import failed: …`, the plugin is installed but will run entirely on torch reference implementations.

## Notes on the PPU build recipe

`Dockerfile_ppu_flagos` in the repository root is the reference environment for PPU-ZW810E: pinned LightX2V, the plugin installed in editable mode, the three-import self-check above, and a `CMD` that imports the plugin before LightX2V — the fallback activation path baked into the environment. Read it as the validated combination of versions, not as a required deployment step.
