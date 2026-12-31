# Model and artifact catalog

Browse runnable examples and their recorded benchmarks. Public FlagRelease downloads appear here as CI publishes them. Each example includes its measurement boundary and reproduction commands.

<div data-model-catalog markdown="block">

<div class="catalog-filters" data-catalog-controls hidden>
<label>Vendor<select data-catalog-filter="vendor"><option value="">All</option><option value="AMD">AMD</option><option value="Ascend">Ascend</option><option value="CIX">CIX</option><option value="Espressif">Espressif</option><option value="Iluvatar">Iluvatar</option><option value="NVIDIA">NVIDIA</option><option value="Qualcomm">Qualcomm</option><option value="SpacemiT">SpacemiT</option></select></label>
<label>Target<select data-catalog-filter="target"><option value="">All</option><option value="amd-gfx1100">amd-gfx1100</option><option value="amd-gfx1151">amd-gfx1151</option><option value="amd-gfx1201">amd-gfx1201</option><option value="ascend-910">ascend-910</option><option value="cpu-aarch64">cpu-aarch64</option><option value="espressif-esp32p4">espressif-esp32p4</option><option value="hexagon-v73">hexagon-v73</option><option value="hexagon-v81">hexagon-v81</option><option value="iluvatar-mr100">iluvatar-mr100</option><option value="nvidia-sm120">nvidia-sm120</option><option value="nvidia-sm90">nvidia-sm90</option><option value="spacemit-k3">spacemit-k3</option></select></label>
<label>Quantization<select data-catalog-filter="quantization"><option value="">All</option><option value="BF16">BF16</option><option value="FP32">FP32</option><option value="IQ4_XS">IQ4_XS</option><option value="NVFP4">NVFP4</option><option value="Q4_0">Q4_0</option><option value="Q4_0X8">Q4_0X8</option><option value="Q4_K_M">Q4_K_M</option><option value="W4A16">W4A16</option></select></label>
<label>Status<select data-catalog-filter="status"><option value="">All</option><option value="source_only">Build from Source</option><option value="available">FlagRelease Prebuilt</option></select></label>
<label>Search<input type="search" data-catalog-filter="search" placeholder="Model, checkpoint, or backend"></label>
<span class="catalog-count" role="status" data-catalog-count></span>
</div>

<div class="catalog-table" markdown="block">

<table markdown="block">
<thead><tr><th scope="col">Model</th><th scope="col">Hardware</th><th scope="col">Quantization</th><th scope="col">Recorded result</th><th scope="col">Artifact</th></tr></thead>
<tbody markdown="block">
<tr data-vendor="NVIDIA" data-target="nvidia-sm90" data-quantization="BF16" data-status="source_only" data-search="Llama 3.2 1B Instruct meta-llama/Llama-3.2-1B-Instruct triton-tle" markdown="block">
<td markdown="span">[Llama 3.2 1B Instruct](llama3.2-1b-nvidia-h800-bf16.md)</td>
<td>NVIDIA H800<br><code>nvidia-sm90</code></td>
<td>BF16</td>
<td>1151.5126 tokens/s<br>g008<br>+19.01% vs HazyResearch/Megakernels@7309cec8</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="AMD" data-target="amd-gfx1100 amd-gfx1201" data-quantization="BF16" data-status="source_only" data-search="Qwen3 1.7B Qwen3 1.7B BF16 safetensors checkpoint triton" markdown="block">
<td markdown="span">[Qwen3 1.7B](qwen3-1.7b-amd-rdna-bf16.md)</td>
<td>RDNA3 / RDNA4<br><code>amd-gfx1100, amd-gfx1201</code></td>
<td>BF16</td>
<td>—</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="AMD" data-target="amd-gfx1201 amd-gfx1100" data-quantization="IQ4_XS" data-status="source_only" data-search="Qwen3.8 27B qwen3.8-27b-IQ4_XS-pure.gguf triton-tle" markdown="block">
<td markdown="span">[Qwen3.8 27B](qwen3.8-27b-amd-rdna-iq4.md)</td>
<td>R9700 / W7900<br><code>amd-gfx1201, amd-gfx1100</code></td>
<td>IQ4_XS</td>
<td>38.25 tok/s<br>Radeon AI PRO R9700 (gfx1201) · Synthetic32<br>1.12x vs llama.cpp (HIP)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="NVIDIA" data-target="nvidia-sm120" data-quantization="IQ4_XS" data-status="source_only" data-search="Qwen3.8 27B /home/sunnycase/.cache/flagtree-gguf-validation/qwen3.8-27b-IQ4_XS-pure.gguf triton-tle" markdown="block">
<td markdown="span">[Qwen3.8 27B](qwen3.8-27b-nvidia-rtx5060ti-iq4.md)</td>
<td>NVIDIA GeForce RTX 5060 Ti<br><code>nvidia-sm120</code></td>
<td>IQ4_XS</td>
<td>73.6387 tok/s<br>mtp=5<br>+53.05% vs llama.cpp@aa631e0</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="AMD" data-target="amd-gfx1151" data-quantization="Q4_0X8" data-status="source_only" data-search="Qwen4-35B-A3B amd/Qwen4-35B-A3B-fp16-ve-fp16-int4-rtn-gs32 cpp-hip" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-amd-ryzen-ai-max-395-int4-gs32.md)</td>
<td>AMD Ryzen AI Max+ 395 (Radeon 8060S, gfx1151)<br><code>amd-gfx1151</code></td>
<td>Q4_0X8</td>
<td>81.67 tokens/s<br>Historical build 471fdba5 · decode 128 tokens (16-tok prompt) and 16K/32K TTFT<br>N/A (different OS/runtime boundary) vs AMD HIP EP v0.5.4 (Windows Day-0 blog reference)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="Ascend" data-target="ascend-910" data-quantization="Q4_0" data-status="source_only" data-search="Qwen4-35B-A3B Qwen4-35B-A3B Q4_0 GGUF checkpoint triton" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-ascend-910-q4_0.md)</td>
<td>Ascend 910<br><code>ascend-910</code></td>
<td>Q4_0</td>
<td>—</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="Iluvatar" data-target="iluvatar-mr100" data-quantization="W4A16" data-status="source_only" data-search="Qwen4-35B-A3B FlagRelease/Qwen4-35B-A3B-W4A16-iluvatar-FlagOS triton" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-iluvatar-mr100-w4a16.md)</td>
<td>Iluvatar MR-V100 32 GiB<br><code>iluvatar-mr100</code></td>
<td>W4A16</td>
<td>74.33 tokens/s<br>4096+1024 (B=1)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="NVIDIA" data-target="nvidia-sm90" data-quantization="IQ4_XS" data-status="source_only" data-search="Qwen4-35B-A3B Qwen4-35B-A3B-IQ4_XS-00001-of-00003.gguf triton-tle" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-nvidia-h800-iq4.md)</td>
<td>NVIDIA H800 SXM 80GB<br><code>nvidia-sm90</code></td>
<td>IQ4_XS</td>
<td>292.0578 tokens/s<br>Prompt 128<br>+70.68% vs llama.cpp@dd3417b</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="NVIDIA" data-target="nvidia-sm120" data-quantization="NVFP4" data-status="source_only" data-search="Qwen4-35B-A3B RadixArk/Qwen4-35B-A3B-NVFP4@b5e5f103d041 triton-tle" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-nvidia-rtx5060ti-nvfp4.md)</td>
<td>NVIDIA GeForce RTX 5060 Ti 16GB<br><code>nvidia-sm120</code></td>
<td>NVFP4</td>
<td>6,863.4 tokens/s<br>Prompt 1024 + DFlash2 13-workload suite (32-256K, 256K INT8 KV)<br>+61.1% vs Basalt@8a71034 (DFlash2, P=1024 prefill)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="Qualcomm" data-target="hexagon-v81" data-quantization="Q4_K_M" data-status="source_only" data-search="Qwen4-35B-A3B Qwen4-35B-A3B-Q4_K_M.gguf cpp-ftt" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-qualcomm-x2-elite-extreme-q4_k_m.md)</td>
<td>Snapdragon X2 Elite Extreme (Hexagon v81)<br><code>hexagon-v81</code></td>
<td>Q4_K_M</td>
<td>28.46 tokens/s<br>Qwen4-35B-A3B Q4_K_M, tg128 (&lt;= 2048 QSA budget)<br>1.39x vs llama.cpp Hexagon (18e1bd7, HTP0)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="CIX" data-target="cpu-aarch64" data-quantization="Q4_0" data-status="source_only" data-search="Qwen4-35B-A3B Qwen4-35B-A3B-Q4_0.gguf (llama.cpp qwen4exp) cpp" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-radxa-orion-o6n-q4_0.md)</td>
<td>Radxa Orion O6N (CIX CD8180, 8x Cortex-A720)<br><code>cpu-aarch64</code></td>
<td>Q4_0</td>
<td>14.33 tokens/s<br>tg128 decode (128 tokens), 3 rounds x 3 reps; pp512 prefill measured alongside<br>N/A (historical summary) vs llama.cpp build-kai (clang-19 + KleidiAI)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="SpacemiT" data-target="spacemit-k3" data-quantization="Q4_K_M" data-status="source_only" data-search="Qwen4-35B-A3B Qwen4-35B-A3B-Q4_K_M cpp-ftt" markdown="block">
<td markdown="span">[Qwen4-35B-A3B](qwen4-35b-a3b-spacemit-k3-q4_k_m.md)</td>
<td>SpacemiT K3 (8x X100 + 8x A100 IME2/TCM, 31.3 GiB LPDDR5 + NVMe SSD)<br><code>spacemit-k3</code></td>
<td>Q4_K_M</td>
<td>8.6289 tokens/s<br>pp64..512 / tg128@d64..512 (64K context, 3 warm runs, no MTP)<br>+24.05% vs llama.cpp + ggml-flagos@fb09cbc (multi-scenario tg128@d512)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="NVIDIA" data-target="nvidia-sm120" data-quantization="NVFP4" data-status="source_only" data-search="Qwen-Image-2.1 BennyDaBall/Qwen-Image-2.1-NVFP4 triton-tle" markdown="block">
<td markdown="span">[Qwen-Image-2.1](qwen-image-2.1-nvidia-rtx5060ti-nvfp4.md)</td>
<td>NVIDIA GeForce RTX 5060 Ti<br><code>nvidia-sm120</code></td>
<td>NVFP4</td>
<td>19,705.824 ms<br>Uncached 1024×1024 40-Step Text-to-Image<br>+15.72% vs LightX2V SM120 CUTLASS C++ + cuDNN SOTA</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="Espressif" data-target="espressif-esp32p4" data-quantization="FP32" data-status="source_only" data-search="DreamWaQ Seeded DreamWaQ FP32 (seed 2023) cpp-ftt" markdown="block">
<td markdown="span">[DreamWaQ](dreamwaq-espressif-esp32p4-fp32.md)</td>
<td>ESP32-P4<br><code>espressif-esp32p4</code></td>
<td>FP32</td>
<td>9.8660 ms/step<br>g002 (candidate-322a97)<br>176.1% vs ESP-DSP ANSI RV32IMAFC (sota_e2e-a654cd, espressif/esp-dsp@84c1e1ab)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
<tr data-vendor="Qualcomm" data-target="hexagon-v73" data-quantization="Q4_K_M" data-status="source_only" data-search="Qwen3.5-4B Qwen3.5-4B-Q4_K_M.gguf cpp-ftt" markdown="block">
<td markdown="span">[Qwen3.5-4B](qwen3.5-4b-qualcomm-qcs9075-q4_k_m.md)</td>
<td>Qualcomm QCS9075 (Hexagon v73)<br><code>hexagon-v73</code></td>
<td>Q4_K_M</td>
<td>67.18 ms/token<br>W4A16 (Q4_K_M), 64 decode steps<br>1.48x vs llama.cpp Hexagon (e8906e6, HTP0-2)</td>
<td><span class="catalog-badge catalog-badge--source_only">Build from Source</span></td>
</tr>
</tbody></table>

<p data-catalog-empty hidden>No examples match these filters.</p>

</div>

</div>
