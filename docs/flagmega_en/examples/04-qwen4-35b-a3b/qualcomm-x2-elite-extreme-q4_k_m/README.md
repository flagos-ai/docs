# Qwen4-35B-A3B Q4_K_M on Snapdragon X2 Elite Extreme (Hexagon v81 NPU)

Run `Qwen4-35B-A3B-Q4_K_M.gguf` with unmodified llama.cpp on Windows on Arm. All 40 decoder layers run on the
Hexagon NPU, for prefill and for decode, in a library that FlagMega compiles. llama.cpp loads that library
through the `ggml-flagos` backend.

```
llama-server / llama-completion / llama-bench   unmodified llama.cpp
  ├─ ggml-cpu.dll        token embedding, per-layer embedding (PLE), hc_head, output
  └─ ggml-flagos.dll     device FlagOS:Hexagon:0, 40 layers
       ├─ flagmega_rt.dll, flagmega_hexagon_host.dll     prefill planner, FastRPC transport
       └─ libqwen4_35b_ggml.so                           compiled by FlagMega, runs on the NPU
            15 subparts x 3 programs: decode (1 token), prefill 1024, prefill 512
```

llama.cpp owns the weights and the KV cache. The compiled library holds code only, so the GGUF file is needed at
run time too.

Qwen4-35B-A3B is the cataloged example in this directory. Two additional Q4_K_M model recipes live under
[`models/`](models) and reuse the same scripts:

| `-Model` | File in `out\models` | Bytes | SHA-256 |
| --- | --- | ---: | --- |
| `qwen4-35b-a3b` (default) | `Qwen4-35B-A3B-Q4_K_M.gguf` | 37,308,182,816 | `e460b427a02773d2efb8f7c267460763333991ef46fb7e6db632894f7a2da3e7` |
| `minicpm5-15b-a2.5b` | `MiniCPM5-15B-A2.5B-Q4_K_M.gguf` | 9,115,883,936 | `658e7b698a9ad0a7bd061b9a676a48c5c6acc0cf8bb98e327d6b3c8b306cf523` |
| `minicpm-v-4.7-35b-a3b` (text only) | `MiniCPM-V-4_7-35B-A3B-Q4_K_M.gguf` | 21,166,255,008 | `9ecf91e814d7e9adc64325b1b65f8628a9b1bb8da4f61a92869ca7489bfd888e` |

The steps below are written for Qwen4. For another model, put its file in place and give `-Model` to `setup.ps1`,
`run.ps1` and `env.ps1`.

## Requirements

Checked on this machine; other configurations are untested.

| | |
| --- | --- |
| SoC | Snapdragon X2 Elite Extreme X2E94100 (Hexagon v81, 8 MiB VTCM) |
| Memory | 48 GB. The model does not fit the NPU's memory limit on a 32 GB machine with these settings. |
| Free disk | 35 GB for the GGUF file and about 5 GB during the build |
| OS | Windows 11 ARM64, with the Hexagon NPU driver (`qcnspmcdm*` in the driver store) |

Install:

- [Hexagon SDK](https://www.qualcomm.com/developer/software/hexagon-npu-sdk) 6.7.0.0 with Hexagon Tools 21.0.04
- Visual Studio 2022 Build Tools with the C++ ARM64 tools
- Windows SDK and WDK 10.0.26100 (for `signtool.exe` and `Inf2Cat.exe`)
- LLVM (`clang-cl`; 22.1.8 was used), CMake, Ninja, Git
- **x64** Python 3.10 or 3.11. The compiler needs `ortools`, which has no Windows ARM64 wheel; x64 Python runs
  under emulation. Nothing at run time uses Python.

All commands below are for Windows PowerShell. `D:\fm` stands for any directory on an NVMe drive.

## 1. Test signing (once, as administrator)

Windows loads a library onto the NPU only with a trusted signature. For a library you compile yourself, that means
test-signing mode and a certificate of your own.

> Test-signing mode lets Windows load drivers signed with test certificates, and the commands below make this
> machine trust a new certificate. Use a development machine. Secure Boot must be off for
> `bcdedit` to accept the setting. If BitLocker is on, have the recovery key ready before changing Secure Boot.

```powershell
bcdedit /set testsigning on
$cert = New-SelfSignedCertificate -Type CodeSigningCert -Subject "CN=FlagMega Hexagon Test" `
    -CertStoreLocation Cert:\CurrentUser\My -NotAfter (Get-Date).AddYears(5)
Export-Certificate -Cert $cert -FilePath "$env:TEMP\flagmega.cer"
Import-Certificate "$env:TEMP\flagmega.cer" -CertStoreLocation Cert:\LocalMachine\Root
Import-Certificate "$env:TEMP\flagmega.cer" -CertStoreLocation Cert:\LocalMachine\TrustedPublisher
Restart-Computer
```

Run it as the user that will build: `build.py` finds the certificate in that user's store by its name.
To undo it later, run `bcdedit /set testsigning off` and delete the certificate from the three stores.

## 2. Get the sources

```powershell
$Root = "D:\fm"; mkdir $Root; cd $Root
git clone -b hexagon-qwen4 https://github.com/kevinzs2048/FlagMega.git
git clone -b x2ee https://github.com/kevinzs2048/ggml-flagos.git
git -C ggml-flagos checkout 0b06e9a
git clone https://github.com/ggml-org/llama.cpp.git
git -C llama.cpp checkout d264076
mkdir out\models
```

Pinned revisions used for the measurements below:

- `FlagMega`: PR #34 (`hexagon-qwen4`; compiled `libqwen4_35b_ggml.so` built on `520c7bc`, native chunked C++ codegen, measured 2026-12-24 within the `<= 2048` QSA budget)
- `ggml-flagos`: `0b06e9a` (includes the `hexagon` provider)
- `llama.cpp`: `d264076` (baseline comparison: upstream `llama.cpp` `18e1bd7` / `b13548`, 2026-12-20)

llama.cpp changes its backend interface often; `d264076` is the revision this was checked with. The NPU device comes
from the `hexagon` provider of ggml-flagos; `setup.ps1` stops if your clone does not have it.

Put `Qwen4-35B-A3B-Q4_K_M.gguf` (34.7 GiB) into `D:\fm\out\models`, or pass `-Gguf <path>` to both scripts below.
The compiled library fits the tensor types of one file, the one in the table above.

## 3. Build

```powershell
Set-ExecutionPolicy -Scope Process Bypass
cd D:\fm\FlagMega\examples\04-qwen4-35b-a3b\qualcomm-x2-elite-extreme-q4_k_m
.\setup.ps1 -Python C:\path\to\x64\python.exe
```

Give the path of your x64 Python. Add `-Sdk <path>` if the Hexagon SDK is not in `C:\Qualcomm\Hexagon_SDK\6.7.0.0`.
[`setup.ps1`](setup.ps1) first checks test signing, the certificate, the SDK, the NPU driver, the sources and the
model file, and stops with the reason if one is missing. Then it:

1. creates `D:\fm\venv-x64` and installs [`requirements-hexagon.txt`](requirements-hexagon.txt);
2. builds the FastRPC transport and FlagMega's native runtime into `D:\fm\out`;
3. builds llama.cpp with the ggml-flagos backend into `D:\fm\ggml-flagos\build\bin`;
4. compiles the model: 15 subparts x 3 programs, linked into `libqwen4_35b_ggml.so` and signed into
   `D:\fm\out\qwen4-35b-a3b\stage`.

The first run took 59 minutes, almost all of it step 4 (2026-12-18; MiniCPM-V-4.7: 27 minutes, Qwen4: 40 minutes on 2026-12-21). If it stops halfway, run `.\setup.ps1` again: finished work
is kept.

To update, run `git pull` in `FlagMega` and `ggml-flagos`, then `.\setup.ps1`. Both `build.py` and the shared
package builder (`flagmega artifact build-hexagon` / `flagmega.hosting.hexagon_build`) record and validate the build
inputs (`build_inputs.json`: GGUF SHA-256 and size, target, context length, prefill sizes, model spec, and
`libhexagon_buffer_runner_skel.so` SHA-256), so changing any input invalidates cached parts and triggers a rebuild.
Pass `.\setup.ps1 -Force` after changing FlagMega's C++ kernel headers.

`flagmega.hosting.hexagon_build` verifies every freshly rendered part artifact (`decode-s*` and `prefill*-s*`) with
FlagMega's artifact verifier before cleaning up the temporary `assets\rdata.bin` copies (if you pass
`--keep-weights` to `flagmega artifact build-hexagon`, you can also re-run `& $PY -m flagmega artifact verify` on
individual part directories afterward). After step 4 finishes, verify the signed NPU library catalog:

```powershell
. .\env.ps1 -Root D:\fm
(Get-AuthenticodeSignature -LiteralPath "$stage\flagmega.cat").Status   # expect Valid
```

To verify the final linked serving bundle end to end with `flagmega artifact verify`, assemble and export it as
shown in [Package and verify a serving bundle](#package-and-verify-a-serving-bundle) below.

## 4. Run

```powershell
.\run.ps1                                  # complete "The capital of France is"; expect "Paris"
.\run.ps1 -Prompt "Why is the sky blue?" -Tokens 200
.\run.ps1 server                           # OpenAI-compatible server on http://127.0.0.1:8080/v1
.\run.ps1 bench                            # llama-bench: prompt lengths within the library's context + tg128
```

Loading takes about 3 minutes; the server is ready when `http://127.0.0.1:8080/health` returns `ok`. Run one NPU
process at a time. After one exits, Windows can take several minutes to return its memory: wait before the next.

### Finite-logits decode check

With `.\run.ps1 server` running (or via `check\check_text.py` below), verify that a single-step decode returns
finite log-probabilities:

```powershell
python -c "import json, math, urllib.request; req = urllib.request.Request('http://127.0.0.1:8080/completion', data=json.dumps({'prompt': 'The capital of France is', 'n_predict': 1, 'temperature': 0, 'n_probs': 20}).encode(), headers={'Content-Type': 'application/json'}); resp = json.loads(urllib.request.urlopen(req, timeout=120).read()); probs = resp['completion_probabilities'][0]['top_logprobs']; assert probs and all(math.isfinite(p['logprob']) for p in probs), probs; print('ok top1:', probs[0])"
```

### Package and verify a serving bundle

To turn the local build (`D:\fm\out` and `D:\fm\ggml-flagos\build\bin`) into the unpacked runtime bundle expected
by `flagmega artifact export-serve`, assemble `bin/`, `npu/`, `parts/`, `licenses/`, `flagmega-test.cer`,
`enable-npu.ps1`, `run.ps1`, and `release.json`, then export and verify:

```powershell
. .\env.ps1 -Root D:\fm
$BUNDLE = "$OUT\runtime-bundle"
New-Item -ItemType Directory -Force -Path "$BUNDLE\bin", "$BUNDLE\npu", "$BUNDLE\parts", "$BUNDLE\licenses" | Out-Null
Copy-Item "$BIN\llama-server.exe", "$BIN\*.dll", `
    "$OUT\flagmega_rt.dll", "$OUT\flagmega_hexagon_host.dll" "$BUNDLE\bin\"
Copy-Item "$stage\$($spec.library)", "$stage\libhexagon_buffer_runner_skel.so", "$stage\flagmega.cat" "$BUNDLE\npu\"
foreach ($i in 0..($spec.parts.Count - 1)) {
    $dst = "$BUNDLE\parts\decode-s$i\assets\ggml"
    New-Item -ItemType Directory -Force -Path $dst | Out-Null
    Copy-Item "$MODEL_OUT\decode-s$i\assets\ggml\manifest.txt", `
        "$MODEL_OUT\decode-s$i\assets\ggml\derived.bin", `
        "$MODEL_OUT\decode-s$i\assets\ggml\init.bin" $dst
}
Copy-Item "$FM\LICENSE" "$BUNDLE\licenses\FlagMega-LICENSE.txt"
$cert = Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.Subject -like "CN=FlagMega*" } | Select-Object -First 1
Export-Certificate -Cert $cert -FilePath "$BUNDLE\flagmega-test.cer" | Out-Null
$ctx = [int](((Get-Content "$MODEL_OUT\decode-s0\assets\ggml\manifest.txt" | Where-Object { $_ -like "capacity *" }) -split " ")[1])
@{
    name        = "flagos-qwen4-35b-a3b-q4_k_m-x2ee-win-arm64"
    model       = "Qwen4-35B-A3B"
    quantization = "q4_k_m"
    library     = $spec.library
    subparts    = $spec.parts.Count
    context     = $ctx
    cpu_tensors = $spec.cpu_tensors
    versions    = @{ FlagMega = (git -C $FM rev-parse --short HEAD); ggml_flagos = (git -C $FLAGOS rev-parse --short HEAD); llama_cpp = (git -C $LLAMA rev-parse --short HEAD) }
    gguf        = @{ file = (Split-Path -Leaf $MODEL_GGUF); bytes = (Get-Item $MODEL_GGUF).Length; source = "bartowski/Qwen4-35B-A3B-GGUF" }
} | ConvertTo-Json -Depth 4 | Set-Content -Encoding UTF8 "$BUNDLE\release.json"

& $PY -m flagmega artifact export-serve "$BUNDLE" `
    --output "$OUT\serve-qwen4-x2ee" `
    --hardware qualcomm-x2-elite-extreme `
    --quantization q4_k_m `
    --gguf "$MODEL_GGUF" --json
& $PY -m flagmega artifact verify "$OUT\serve-qwen4-x2ee" --json
& $PY -m flagmega artifact publish "$OUT\serve-qwen4-x2ee" `
    --repo FlagRelease/Qwen4-35B-A3B-FlagMega `
    --hardware qualcomm-x2-elite-extreme `
    --quantization q4_k_m `
    --branch qualcomm-x2-elite-extreme-q4_k_m --dry-run --json
```

Smoke-test the exported bundle end to end by launching it with `flagmega serve` using a fresh temporary
`--models-dir` (so `flagmega serve` registers and serves the newly exported bundle instead of reusing a previously
registered `qwen4-x2ee` entry) and sending one request:

```powershell
$SMOKE_MODELS = "$OUT\smoke-models"
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $SMOKE_MODELS
New-Item -ItemType Directory -Force -Path $SMOKE_MODELS | Out-Null
$srv = Start-Process -PassThru -FilePath $PY `
    -ArgumentList "-m", "flagmega", "serve", "$OUT\serve-qwen4-x2ee", "--name", "qwen4-x2ee", `
                  "--models-dir", $SMOKE_MODELS, "--hardware", "qualcomm-x2-elite-extreme", `
                  "--host", "127.0.0.1", "--port", "11434"
try {
    while ($true) {
        if ($srv.HasExited) { throw "flagmega serve exited early with code $($srv.ExitCode)" }
        try {
            $tags = Invoke-RestMethod "http://127.0.0.1:11434/api/tags"
            if ($tags.models | Where-Object { $_.name -like "qwen4-x2ee*" }) { break }
        } catch {}
        Start-Sleep -Seconds 2
    }
    $body = @{
        model       = "qwen4-x2ee"
        messages    = @(@{ role = "user"; content = "The capital of France is" })
        max_tokens  = 16
        temperature = 0
    } | ConvertTo-Json -Depth 4
    $resp = Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:11434/v1/chat/completions" `
        -ContentType "application/json" -Body $body
    $resp.choices[0].message
} finally {
    # Terminate the process tree so both `flagmega serve` and its child `llama-server.exe` release the NPU.
    cmd /c "taskkill /PID $($srv.Id) /T /F >nul 2>&1"
}
```

[`run.ps1`](run.ps1) passes `-Extra` on to llama.cpp:

| Option | Effect |
| --- | --- |
| `-Extra '--ctx-checkpoints','0'` (`server`) | A 41-token chat prompt takes 0.38 s instead of 0.94 s (2026-12-20). Later turns may have to process the whole history again. |

The server returns the model's reasoning in `reasoning_content`. It counts towards `max_tokens`: with a small limit,
`content` is empty.

## Results

Each table says when it was measured. All on the machine above, on AC power, llama-bench with `-r 2` repetitions,
in tokens/s. "llama.cpp" is llama.cpp b13548 (2026-12-20) with its own Hexagon backend (`-dev HTP0`, default `-lzm`,
which is faster for it than `-lzm on`).

Exact benchmark commands (both sides on the same machine, AC power, `-r 2`, `-t 12 -b 1024 -ub 1024 -fa 1`):

```powershell
# FlagMega / ggml-flagos (Qwen4-35B-A3B, <= 2048 QSA budget; outputs per-run samples_ts JSON):
llama-bench.exe -m Qwen4-35B-A3B-Q4_K_M.gguf -dev FlagOS:Hexagon:0 -ngl 99 -t 12 -b 1024 -ub 1024 -lzm on -fa 1 -r 2 `
    -ot "^token_embd\.weight=CPU;^per_layer_token_embd.*=CPU;^hc_head.*=CPU;^output.*=CPU" `
    -p 512,1024 -n 128 -pg 1024,128 -o json

# llama.cpp Hexagon baseline (build 18e1bd7 / b13548, default -lzm):
llama-bench.exe -m Qwen4-35B-A3B-Q4_K_M.gguf -dev HTP0 -ngl 99 -t 12 -b 1024 -ub 1024 -fa 1 -r 2 `
    -p 512,1024 -n 128 -pg 1024,128 -o json

# Or via run.ps1 (auto-filters prompts to the compiled manifest context):
.\run.ps1 bench
.\run.ps1 bench -Extra '-pg','1024,128'
.\run.ps1 bench -Model minicpm5-15b-a2.5b
.\run.ps1 bench -Model minicpm-v-4.7-35b-a3b
```

### Qwen4-35B-A3B per-run results (measured 2026-12-24, `<= 2048` QSA budget)

Measurement boundary: `llama-bench -r 2 -t 12 -b 1024 -ub 1024 -fa 1 on AC power, excluding model load, within the 2,048-token QSA budget`.
Each cell shows mean throughput in tokens/s followed by the two samples, rounded for display. The JSON preserves the full precision from both commands above
(`FlagOS:Hexagon:0` using the compiled `FlagMega 520c7bc` library with `llama.cpp d264076` / `ggml-flagos 0b06e9a`
vs upstream `llama.cpp 18e1bd7` `HTP0`; raw JSON in [`benchmark/qwen4-x2ee-bench.json`](benchmark/qwen4-x2ee-bench.json)):

| Test | FlagMega (`FlagOS:Hexagon:0`, `-lzm on`) | llama.cpp (`HTP0`, default `-lzm`) | Speedup |
| --- | ---: | ---: | ---: |
| `pp512` | 884.1 (`909.0`, `859.1`) | 635.8 (`642.4`, `629.2`) | **1.39x** |
| `pp1024` | 1006.9 (`990.1`, `1023.7`) | 840.1 (`843.8`, `836.5`) | **1.20x** |
| `tg128` | 28.46 (`28.62`, `28.30`) | 20.48 (`20.51`, `20.46`) | **1.39x** |
| `pp1024+tg128` | 206.6 (`208.4`, `204.9`) | 153.1 (`153.3`, `152.9`) | **1.35x** |

Each raw run retains every measurement. The local GGUF path is reduced to the filename.
The measured provider used `e182e04` with the `last_row` fix. Its source matches `0b06e9a`.
The benchmark JSON records the provider DLL and compiled library SHA-256 digests. It preserves the earlier
2026-12-23 run under `historical_1fe9ab6`.

### Figures and raw benchmark data

The raw `llama-bench -o json` runs for both sides, exact commands, checkpoint identity, software revisions, and
measurement boundary are recorded in [`benchmark/qwen4-x2ee-bench.json`](benchmark/qwen4-x2ee-bench.json)
(SHA-256: `34ed7b4fe437081f4654cdb2d3bc1348415adc22ff0107430449638cb67a378b`). To regenerate the provenance-bound
figure inputs (`figures/sources/*.json`) and SVGs via `flagmega.optimize.render.workspace` from the repository root:

```sh
python examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/render_figures.py
# Or re-render a generated source directly:
flagmega opt figures render \
  --source examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/figures/sources/qwen4-x2ee-prefill-mixed.json \
  --output examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/figures/qwen4-x2ee-prefill-mixed.svg
flagmega opt figures render \
  --source examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/figures/sources/qwen4-x2ee-decode.json \
  --output examples/04-qwen4-35b-a3b/qualcomm-x2-elite-extreme-q4_k_m/figures/qwen4-x2ee-decode.svg
```

*Qwen4-35B-A3B Q4_K_M on Snapdragon X2 Elite Extreme (Hexagon v81, `<= 2,048`-token QSA budget), compiled with FlagMega `520c7bc` (`ggml-flagos 0b06e9a`, `llama.cpp d264076`) vs `llama.cpp 18e1bd7` (`HTP0`), measured 2026-12-24:*

![Qwen4-35B-A3B prefill and mixed throughput on X2 Elite Extreme (FlagMega 520c7bc)](figures/qwen4-x2ee-prefill-mixed.svg)

![Qwen4-35B-A3B tg128 decode throughput on X2 Elite Extreme (FlagMega 520c7bc)](figures/qwen4-x2ee-decode.svg)

### Historical cross-model summary before native chunked codegen (measured 2026-12-21, within validated attention regimes)

FlagMega `1fe9ab6`, ggml-flagos `0b06e9a`. Reported values are the 2-repetition means from `llama-bench -r 2`
(This backend / llama.cpp). Qwen4-35B-A3B is scoped strictly to `<= 2048` tokens because `Qwen4ExpImporter` enforces
the 2048-token QSA budget until QSA top-k selection is implemented on Hexagon; MiniCPM5-15B-A2.5B and
MiniCPM-V-4.7-35B-A3B use dense attention and are shown across their validated context range:

| Test | Qwen4-35B-A3B (`<= 2048` QSA budget) | MiniCPM5-15B-A2.5B | MiniCPM-V-4.7-35B-A3B (text) |
| --- | ---: | ---: | ---: |
| pp512 | 907 / 660 | 1863 / 795 | 1468 / 819 |
| pp1024 | 1040 / 874 | 2083 / 993 | 1769 / 1190 |
| tg128 | 29.9 / 20.9 | 59.2 / 43.8 | 42.6 / 42.5 |
| 1024 + 128 | 216 / 156 | 430 / 281 | 314 / 294 |
| pp4096 | — (gated on QSA) | 1801 / 919 | 1726 / 1158 |
| tg1024 @ 4096 | — (gated on QSA) | 52.5 / 39.1 | 40.7 / 40.2 |
| 4096 + 256 | — (gated on QSA) | 613 / 396 | 499 / 440 |
| 4096 + 1024 | — (gated on QSA) | 235 / 167 | 185 / 175 |
| 4096 + 1024, seconds | — (gated on QSA) | 21.8 / 30.7 | 27.6 / 29.2 |

Most likely next token equal to llama.cpp's on the CPU at 48 places in English, Chinese and Python text (lengths
560 to 1085 tokens, within the 2048-token QSA budget), with the mean KL divergence (`check\check_text.py`):

| | Qwen4-35B-A3B | MiniCPM5-15B-A2.5B | MiniCPM-V-4.7-35B-A3B |
| --- | ---: | ---: | ---: |
| This backend, prefill | 48, 0.013 | 42, 0.048 | 45, 0.020 |
| This backend, decode | 46, 0.009 | 46, 0.012 | 47, 0.004 |
| llama.cpp's Hexagon backend | | 40, 0.130 | 42, 0.079 |

Additional verified measurements:

- The 13.4 GB n-gram (per-layer) embedding stays on the SSD and its rows are read on demand. Loading it into RAM
  (`-lzm off`) gave the same text at the same speed, and left 0.2 GB of memory free while loading (2026-12-20).
- How a prompt is cut into chunks changes the rounding, so checkpoints on and off can give different text.
- [NPU against CPU](#check-the-npu-against-the-cpu), all 15 subparts up to 2048 tokens: median relative error per
  token 0.004 to 0.056, largest 0.21 (one token in subpart 12). Repeated runs gave identical bytes (2026-12-18).

## Limitations

- Qwen4 full-attention layers use top-2048 QSA in the reference model; because this Hexagon path uses dense paged
  attention, `Qwen4ExpImporter` enforces `context <= 2048` (`qwen4-35b-a3b-q4_k_m.json` sets `"context": 2048`) so
  every supported Qwen4 context stays mathematically equivalent to QSA. Contexts above 2048 tokens require
  implementing QSA top-k selection on Hexagon.
- Batch size one, text only.
- The compiled library depends on the GGUF file, the target, the context size and the prefill sizes;
  `flagmega.hosting.hexagon_build` and `build.py` record and validate these inputs before reusing cached parts or
  libraries.

## Troubleshooting

| Symptom | Cause |
| --- | --- |
| `No trusted CN=FlagMega* code-signing certificate` | Step 1 was run as another user, or without administrator rights. |
| The library fails to load on the NPU | Test signing is off (`bcdedit /enum "{current}"`), or the machine was not restarted. |
| `FlagOS:Hexagon:0` is an unknown device | ggml-flagos was built without `-DGGML_FLAGOS_HEXAGON=ON`: run `.\setup.ps1` again. |
| `'vcruntime.h' file not found` | Visual Studio 2022 C++ ARM64 build tools are missing or incomplete. |
| A library built before fails after a Windows or NPU driver update | Open a new PowerShell window: the driver directory changed. |

To change the kernels, add a model or add a chip, see the [Hexagon guide](../../../docs/guides/hexagon.md).

## For developers

### What the scripts run

Both scripts dot-source [`env.ps1`](env.ps1), which finds the Hexagon SDK, the MSVC ARM64 tools and the NPU driver,
and defines the paths (`$OUT`, `$BIN`, `$PY`, `$FM`, `$FLAGOS`, `$LLAMA`, `$CLANG_CL`) and the run-time variables
of ggml-flagos. To run single steps by hand, do the same in a new window:

```powershell
cd D:\fm\FlagMega\examples\04-qwen4-35b-a3b\qualcomm-x2-elite-extreme-q4_k_m
. .\env.ps1 -Root D:\fm
.\build_host.ps1                     # step 2 of setup.ps1
& $PY build.py --gguf $MODEL_GGUF --force   # step 4; build.py --help lists the options, such as --ctx
```

Step 3 is the CMake build in [`setup.ps1`](setup.ps1), with `-DGGML_FLAGOS_HEXAGON=ON` (it is off by default, and
without it the build succeeds but has no NPU device). `run.ps1` reads the context size from the compiled manifests,
because llama.cpp's `-c` must equal the KV capacity the library was built for (2048 by default for Qwen4, matching
the QSA budget; 33792 for MiniCPM5 and MiniCPM-V-4.7).

### Check the NPU against the CPU

Do this after a change to the kernels or the compiler, before measuring speed. A wrong kernel often still gives
fluent text, so a correct answer to a prompt proves little. The check runs one subpart at a time on the NPU and
compares its output, token by token, with llama.cpp on the CPU.

It needs an **ARM64** Python 3.12 (the host library is ARM64, so the x64 Python of `setup.ps1` cannot load it):

```powershell
cd D:\fm\FlagMega\examples\04-qwen4-35b-a3b\qualcomm-x2-elite-extreme-q4_k_m
. .\env.ps1 -Root D:\fm
& "C:\path\to\arm64\python.exe" -m venv "$Root\venv-arm64"
$PYA = "$Root\venv-arm64\Scripts\python.exe"
& $PYA -m pip install numpy pyyaml tqdm
```

Write the CPU reference once. It takes about a minute and 2.6 GB of disk for 2048 tokens of any English text, such
as a long README:

```powershell
.\check\build_dump.ps1
$REF = "$OUT\ref"; mkdir $REF
$names = "model.input_embed,ple_embd," + (((0..39) | % { "l_last-$_" }) -join ",")
$keep = $env:GGML_BACKEND_PATH; $env:GGML_BACKEND_PATH = ""      # CPU only
& "$BIN\dump_ref.exe" $MODEL_GGUF TEXT.txt 2048 1024 $REF $names
$env:GGML_BACKEND_PATH = $keep
```

Then check each subpart and program:

```powershell
foreach ($part in 0..14) {
    & $PYA .\check\check_part.py --gguf $MODEL_GGUF --ref $REF --part $part --program decode --tokens 512 --repeat 1
    & $PYA .\check\check_part.py --gguf $MODEL_GGUF --ref $REF --part $part --program prefill1024 --tokens 2048
    & $PYA .\check\check_part.py --gguf $MODEL_GGUF --ref $REF --part $part --program prefill512 --tokens 1024
}
```

Each line reports the relative error per token, `||npu - cpu|| / ||cpu||` over the subpart's output, and whether
repeated runs gave identical bytes. The output looks like:

```
part 14 prefill1024-s14 (layers to 39), 2048 tokens: 424.2 ms on the NPU, repeats identical ['f17830a5', 'f17830a5']
  vs CPU, relative error per token: median 0.0159, p99 0.0567, max 0.106; worst tokens [(1747, 0.106), ...]
```

What to expect is in [Results](#results). A kernel bug usually shows as a maximum far above that on a few tokens,
or as repeats that differ. The script exits with 1 when repeats differ or a value is not finite.

This does not cover what connects the subparts. `check_text.py` runs the whole model on three texts of at least 1100
tokens each, with prompt lengths that do not fill a chunk, and compares the next token with the CPU:

```powershell
& $PYA .\check\check_text.py --bin $BIN --model $Model --gguf $MODEL_GGUF en.txt zh.txt code.txt
```

Each run of `check_part.py` loads the subpart's weights (up to 4 GB) first, so one run takes one to three minutes. It is one NPU
process: do not run llama.cpp at the same time.

## Files

| File | What |
| --- | --- |
| [`setup.ps1`](setup.ps1) | Checks the machine and builds everything (step 3) |
| [`run.ps1`](run.ps1) | Runs the model with llama.cpp (step 4) |
| [`requirements-hexagon.txt`](requirements-hexagon.txt) | Python packages of the compiler |
| [`env.ps1`](env.ps1) | Paths, compiler environment and run-time variables |
| [`build_host.ps1`](build_host.ps1) | Invokes `src/flagmega/runtime/device/hexagon_host/windows/build.ps1` to build the shared Windows FastRPC transport and native runtime |
| [`build.py`](build.py) | Compiles (via `flagmega.hosting.hexagon_build`), links and signs the model library |
| [`sign.py`](sign.py) | Catalog signing |
| [`models/`](models) | Model recipes (`qwen4-35b-a3b-q4_k_m.json` plus MiniCPM5 / MiniCPM-V-4.7 recipes) |
| [`benchmark/`](benchmark) | Pinned raw `llama-bench -o json` benchmark data (`qwen4-x2ee-bench.json`) |
| [`figures/`](figures) | Reproducible SVGs rendered from `benchmark/qwen4-x2ee-bench.json` |
| [`render_figures.py`](render_figures.py) | Rebuilds `figures/sources/*.json` and SVGs from `benchmark/qwen4-x2ee-bench.json` |
| [`check/`](check) | CPU reference dump, the per-subpart check and the whole-model check (For developers) |
