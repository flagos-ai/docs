---
base_model:
- ""
license: apache-2.0
---
---
license: apache-2.0
language:
- zh
- en
---

# OpenComplex2.5 BF16 on Ascend 910C with FlagOS

Run structure prediction from local inputs with **Torch-FL, FlagGems and FlagCX**. The container includes the [OpenComplex2-FlagOS inference code](https://github.com/ocx-lab/OpenComplex2-FlagOS/tree/af989c7c12167a84eeb39f4c32e2c381a5e1bce0), nine precompiled AscendC libraries and the benchmark tools. It reads an external BF16 checkpoint and writes mmCIF files. Inference runs offline.

The FlagRelease model identifier is `FlagRelease/OpenComplex2.5-BF16-ascend-FlagOS`.

## Evaluation results

### Throughput

The FlagOS image produced **113.60 predictions per hour** across 115 predictions on one eight-card 910C node. That is **52.73% higher throughput than H100 CUDA eager** and **7.15% higher than the FlagOS team's optimized torch-npu implementation**. H100 led on Short100. The largest gain came from Medium15.

The table reports **predictions per hour per eight-card node** after warmup. Percentages use unrounded wall times.

| Workload | H100 original CUDA eager | 910C optimized torch-npu | 910C FlagOS image | Image vs H100 | Image vs torch-npu |
| --- | ---: | ---: | ---: | ---: | ---: |
| Short100 | 254.97 | 217.50 | **248.16** | -2.67% | +14.10% |
| Medium15 | 13.00 | 24.00 | **24.62** | +89.36% | +2.56% |
| Combined | 74.38 | 106.02 | **113.60** | +52.73% | +7.15% |

- **Workloads.** Short100 covers 20 targets with 134–368 tokens. Medium15 covers 3 targets with 793–1,023 tokens. Each target has five predictions. All runs used the same checkpoint, inputs, seeds and sample indices.
- **Parallelism.** One SP2 group uses four logical devices in a 2 × 2 grid. The original H100 run used two groups on eight GPUs with `torch.compile` disabled. Both 910C runs used four groups on 16 dies. H100 assigned whole targets to groups. The 910C schedule split Medium15 into groups of 5, 3, 4 and 3 predictions. The throughput differences include concurrency and scheduling effects. H100 had lower mean single-prediction latency on both workloads.
- **Timing.** Each implementation ran each workload once. The image took 1,450.65 s for Short100 and 2,193.68 s for Medium15. Combined throughput is 115 × 3,600 divided by the sum of these times. Timing starts after all groups finish warmup and ends after the final synchronized PDB write. It excludes startup, compilation warmup, postprocessing and scoring.

### Prediction accuracy

Each row averages all five samples per target and weights targets equally. Higher lDDT-CA and TM-score and lower Cα RMSD indicate better agreement with the reference structures.

| Workload | Implementation | lDDT-CA ↑ | Cα RMSD (Å) ↓ | TM-score ↑ |
| --- | --- | ---: | ---: | ---: |
| Short100 | H100 original CUDA eager | 0.81734 | 6.75495 | 0.75949 |
| Short100 | 910C optimized torch-npu | 0.81449 | 6.93246 | 0.74752 |
| Short100 | 910C FlagOS image | 0.81449 | 6.93246 | 0.74752 |
| Medium15 | H100 original CUDA eager | 0.76157 | 17.68921 | 0.65016 |
| Medium15 | 910C optimized torch-npu | 0.74419 | 21.33186 | 0.64680 |
| Medium15 | 910C FlagOS image | 0.74419 | 21.33186 | 0.64680 |

All **115 raw PDB files** from the FlagOS image matched the optimized torch-npu outputs byte for byte before postprocessing. All three scores matched per prediction after the same postprocessing and whole-chain assignment. This equality applies to the two 910C runs. CUDA and Ascend use different random number generators and solver stopping rules.

## User guide

### Tested environment

| Component | Tested version or configuration |
| --- | --- |
| Ascend | 8 × 910C (Ascend910_9382), 16 × 64 GiB HBM |
| Host OS · Docker | openEuler 22.03 LTS SP4 · Docker 20.10.8 · Ascend Container Runtime |
| Driver · CANN | 25.5.0 · 9.0.0 |
| Container | Ubuntu 22.04.5 · linux/arm64 · Python 3.11.15 |
| PyTorch · Torch-FL | 2.10.0+cpu · 2.10.0+cann9.0.0 |
| FlagGems · FlagTree | 5.4.0 · 0.7.0+ascend3.5 |
| FlagCX | 0.14.0+cann9.torchfl.b2f4c7e |

Run the following commands in order in **one Bash session** on a 910C compute node. Use a writable working directory. One prediction uses four free logical devices. The full benchmark needs all eight cards.

### 1. Pull and verify the image

Use an account with pull access to the Harbor project `flagos-inner-models-release`. The commands verify the local image ID and print the CLI help.

```bash
set -euo pipefail
export IMAGE='harbor.baai.ac.cn/flagrelease-public/opencomplex2.5-ascend001-gems5.4.0-tree0.7.0-cx0.14.0-pluginnone-vllmnone-sglangnone-sglangflnone-cp311-ptnpunone-cann90-a64-25.5.0:202612151053'
docker login harbor.baai.ac.cn
docker pull --platform linux/arm64 "$IMAGE"
test "$(docker image inspect --format '{{.Id}}' "$IMAGE")" = \
  'sha256:a9917e7e194f678439f1926d2771b3d8d3134988bc0d15674e5ad6e088778c5e'
docker run --rm --pull=never --runtime=runc --network=none "$IMAGE" --help
```

The Harbor manifest digest is `sha256:678e5a6f6a014cde4e4ff9358fad18a7ea97b2ef6cb9e1ea0eea6c327c086ba4`. The tag's `ptnpunone` field records the absence of the torch-npu package. Torch-FL supplies the `flagos` accelerator backend.

### 2. Prepare the weights and device mounts

Obtain the separately distributed BF16 checkpoint `oc2_params.pt`. Place it in `$HOME/oc2`, or set `OC2` to its absolute parent directory before running this block. The image contains no weights and performs no automatic download.

```bash
modelscope download FlagRelease/OpenComplex2.5-FlagOS-Ascend

export OC2="${OC2:-$HOME/oc2}"
export CKPT="$OC2/oc2_params.pt"
test -s "$CKPT"
echo "6ab328216647e38d1370e3d73d7997d3f481657de6a3220a5f9388a1a1f087a3  $CKPT" | sha256sum -c -
```

The tested Day0 launch uses `--privileged` on a trusted host with the Ascend container runtime. Use this configuration only where permitted. The driver, configuration files, checkpoint and input files are mounted read-only.

```bash
ASCEND_ARGS=(
  --rm --pull=never --runtime=ascend --privileged --network=none
  -v /usr/local/Ascend/driver:/usr/local/Ascend/driver:ro
  -v /usr/local/bin/npu-smi:/usr/local/bin/npu-smi:ro
  -v /etc/ascend_install.info:/etc/ascend_install.info:ro
  -v /etc/hccn.conf:/etc/hccn.conf:ro
  --mount "type=bind,src=$CKPT,dst=/weights/oc2_params.pt,readonly"
)
```

### 3. Run a single SP2 prediction

This example writes a short input to a fresh directory, starts four workers on logical devices 0–3 and checks the output. Adjust `ASCEND_RT_VISIBLE_DEVICES` to select another four available dies. The entrypoint supplies `--device flagos --sp-size 2` automatically.

```bash
RUN_DIR=$(mktemp -d "$PWD/oc2-predict.XXXXXXXX")
mkdir "$RUN_DIR/inputs" "$RUN_DIR/outputs"
printf '%s\n' '[{"type":"protein","seq":"ACDEFGHIK"}]' > "$RUN_DIR/inputs/input.json"

docker run "${ASCEND_ARGS[@]}" --shm-size=16g \
  -e ASCEND_RT_VISIBLE_DEVICES=0,1,2,3 \
  --mount "type=bind,src=$RUN_DIR/inputs,dst=/inputs,readonly" \
  --mount "type=bind,src=$RUN_DIR/outputs,dst=/outputs" \
  "$IMAGE" --input-json input.json --seed 42 --spread static --num-samples 1

test -s "$RUN_DIR/outputs/sample_0000.cif"
echo "$RUN_DIR/outputs/sample_0000.cif"
```

For your own case, place `input.json` and its optional A3M files in the directory mounted at `/inputs`. Relative paths resolve there. The first launch may compile some FlagGems operators. The example above produced `sample_0000.cif` on the tested node. Rank zero writes one mmCIF file per sample under `/outputs`. The container exits when the prediction finishes.

### 4. Reproduce the eight-card benchmark

Run steps 1 and 2 first. Provide the evaluation data separately under `$OC2/data/short_bench` and `$OC2/data/medium_bench`. Each split needs `manifest.csv` and target directories containing `input.json`, the referenced A3M files and `gt.npz`. The single-prediction example requires none of these benchmark files.

The following command uses all 16 dies, four SP2 groups and 64 GiB of shared memory. It runs Short100 and Medium15 sequentially. The two workloads had 20 and 6 extra warmups respectively. Allow about 94 minutes on the tested hardware, including warmup and scoring.

```bash
BENCH=$(mktemp -d "$PWD/oc2-benchmark.XXXXXXXX")
for split in short medium; do
  DATA="$OC2/data/${split}_bench"
  test -s "$DATA/manifest.csv"
  mkdir "$BENCH/$split"
  docker run "${ASCEND_ARGS[@]}" --shm-size=64g \
    -e ASCEND_RT_VISIBLE_DEVICES=0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 \
    --mount "type=bind,src=$DATA,dst=/inputs/${split}_bench,readonly" \
    --mount "type=bind,src=$BENCH/$split,dst=/outputs" \
    "$IMAGE" bash -ec '
      cd /opt/opencomplex2
      data="/inputs/${1}_bench"
      schedule=()
      copies=()
      if [[ "$1" == medium ]]; then schedule+=(--split-samples); fi
      if [[ "$1" == short ]]; then copies+=(--assembly-copies 7qr4-assembly1=2); fi
      python tools/benchmark/run.py --data "$data" --ckpt "$OC2_CKPT" \
        --out /outputs/raw --sp-size 2 --samples 5 "${schedule[@]}"
      python tools/benchmark/postprocess.py --data "$data" --pred /outputs/raw \
        --out /outputs/results "${copies[@]}"
      python tools/benchmark/metrics.py --data "$data" --pred /outputs/results \
        --exact --require-samples 5 --check-ascend-opt
      python tools/benchmark/audit.py --data "$data" --ckpt "$OC2_CKPT" \
        --raw /outputs/raw --results /outputs/results
    ' benchmark "$split" 2>&1 | tee "$BENCH/$split/run.log"
done
echo "$BENCH"
```

Read the measured throughput and accuracy from the generated CSV files using Python 3 on the host.

```bash
python3 - "$BENCH" <<'PY'
import csv
import sys
from pathlib import Path

total = 0
elapsed = 0.0
for split in ("short", "medium"):
    folder = Path(sys.argv[1]) / split / "results"
    with (folder / "batch.csv").open() as stream:
        batch, = csv.DictReader(stream)
    with (folder / "summary.csv").open() as stream:
        quality = next(r for r in csv.DictReader(stream) if r["stat"] == "mean")
    count = int(batch["samples"])
    wall = float(batch["wall_s"])
    total += count
    elapsed += wall
    print(split, f"{3600 * count / wall:.2f} predictions/h",
          "lDDT-CA", quality["lddt_ca"], "RMSD-CA", quality["rmsd_ca"],
          "TM-score", quality["tm_score"])
print("combined", total, f"{3600 * total / elapsed:.2f} predictions/h")
PY
```

Each split has `raw/` for the original PDB files and `results/` for scores and timing. Inspect `batch.csv` for wall time, `summary.csv` for accuracy, `execution.csv` for per-rank checks and `flaggems.csv` for the kernels launched by each group. The benchmark uses continuous random streams per target. The ordinary CLI supports independent sample indices.

## Technical overview

Torch-FL registers the Ascend backend for PyTorch. FlagGems and FlagTree provide compiled operators, and FlagCX exchanges tensors on the compute stream. Fused AscendC attention and geometry kernels accelerate the denoiser and reconstruction. The image uses the FlagCX build tested with this model. Its Torch-FL wheel has a local packaging adjustment for that dependency, with the original code and binaries preserved.

## Contributing

[Open an issue](https://github.com/ocx-lab/OpenComplex2-FlagOS/issues) with the image digest, driver version, device layout and a minimal reproducible command. Keep weights and private inputs out of issue reports.

## License

The model release metadata lists [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) for OpenComplex2.5. The checkpoint is distributed separately. Third-party components retain their respective licenses.

