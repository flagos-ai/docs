# Reviewing changes

Use this guide before reviewing, opening, or updating a pull request. In about ten minutes,
identify the contracts the change touches and the evidence needed to review it. Start with
the [architecture and taxonomy](../design/00-architecture.md) and the PR's exact base and head.
On a re-review, check the changes since the previous review as well as the cases reported there.

## Check ownership and reuse

- Use [`flagmega query where` and `flagmega query deps`](../reference/cli.md#query) to find the
  owning layer and its existing extension points. For a new command, package, or abstraction,
  identify the existing entry point or facility and explain the gap that requires the addition.
- Prefer the existing compiler, target registry, codegen catalogs, typed ABI, artifact codecs,
  runtime HALs, and serving entry points. Keep hardware policy in a target, catalog, or HAL
  with the appropriate contract. Put reusable cross-platform behavior behind a shared contract
  before carrying it across vendors.
- Keep shared product code in `src/flagmega/`, with reusable native code next to its build or
  runtime owner. Keep repository maintenance tools in `scripts/`, model and hardware recipes
  with their examples, and fixed test tools and data with the integration tests they support.
  Check that reusable code works through its normal entry point without a checkout-relative
  example path or an import-path shim.
- Keep build orchestration, code generation, and packaging at their respective boundaries.
  Emit provider launch and layout information from the typed ABI and codegen contracts. Use
  the existing serving export and artifact verification flow to package the provider's required
  files. Preserve declared model identity and checkpoint provenance, and keep the CLI JSON
  envelope and artifact schema accurate.

## Check modular boundaries and prevent shotgun surgery

- **Layered core vs. vertical feature slices.** Keep stable, reusable mechanisms in layered
  core packages and isolate cohesive, fast-evolving feature logic in dedicated vertical-slice
  packages (for example `runtime/offload/`, `runtime/host_staged/`, `runtime/pipelines/`). When
  a change is about to add a second `if <feature/model/vendor>:` branch inside a generic core
  file, stop and introduce an extension hook, template method, or registry entry instead.
- **Mechanism vs. policy.** Push model- or workload-specific decisions (such as compilation
  options or stream/graph capture policies) to the compiler or owning feature slice as typed
  metadata/options; HALs and generic engines must execute general mechanisms rather than
  inspecting op names or model families.
- **No upward imports or compatibility barrels.** Lower layers must not import upward layers,
  and retired re-export forwarding files must not be reintroduced.
- **Colocated module tests and progressive lint enrollment.** Subsystems enrolled in
  `SUBSYSTEM_CONTRACTS` (`src/flagmega/lint/rules/arch/slice_contracts.py`, covering `runtime`,
  `serving`, `lint`, `optimize`, `analyze`, `artifacts`, `compiler`, `ir`, `abi`, `hosting`, and
  `query`) enforce their internal core/slice DAG, token purity, retired barrels, and colocated
  `<module>/tests/` layout automatically through `arch/module-slice-boundaries`. Standalone FTT
  C++ tests live under `src/ftt/tests/`, while top-level `tests/` is reserved for cross-layer
  suites (`integration/`, `features/`, `architecture/`, `examples/`, `generalization/`) and shared
  fixtures.

## Verify the public path

- Exercise the documented CLI or API entry point. Check changed defaults, optional arguments,
  and relevant existing artifacts. If the change adds caching or resumable work, exercise a
  rerun and check that the returned state satisfies the requested options.
- Verify emitted IR at the affected boundaries and run `flagmega artifact verify` before
  executing or reporting an artifact. For an executable format, check that the publisher,
  verifier, and actual consumer agree on required files and the ABI. Include a valid emitted
  artifact and a relevant rejection case such as a missing asset, incompatible target, or
  mismatched part layout. Use a fresh store or explicit artifact identity for a serving smoke
  check to ensure the request reaches the bundle under review.
- Run the affected tests and the repository gates listed in the contribution instructions.
  For hardware execution claims, record the exact command, target and device, software
  revisions, and numerical result. Report lowering, artifact verification, and device
  execution as separate checks, including skips and unavailable hardware.

## Check examples and performance evidence

- Give each model its own unused number and use the
  `<number>-<model>/<hardware>-<precision>/` convention. Put `README.md` and `model.json`
  beside each runnable variant, keep catalog IDs stable, and update index links and test
  paths after a move. Follow the [example and catalog conventions](https://github.com/flagos-ai/FlagMega/tree/main/examples).
- Check that a reader can identify the checkpoint and run prerequisites, compile, verify, and
  run the documented primary variant from the stated directory. Keep README commands and
  catalog entries in sync. Check that the serving or numerical smoke test exercises the
  artifact described in the example.
- For a performance claim, apply the [benchmarking guide](benchmarking.md). Record the exact
  commands, the checkpoint identity, the artifact build revision, the hardware and software
  versions, the timing boundary, and run-level data for both sides. Use a numerical gate,
  a matched baseline, and at least two measured repeats. Retain failed runs, ties, and regressions.
  Label historical or exploratory measurements and keep them out of current headline comparisons.
- For performance results published in the docs or model catalog, provide or link pinned raw
  measurements and register the reproducible SVGs from `figures/` in `model.json`. Record the
  source digest and rendering command. Check that the README, figures, and catalog agree on
  values, units, workload, and scope.

## Record the review

Lead with findings ordered by impact. For each finding, link to the affected lines and state
the observed behavior, its consequence, and the change that would resolve it. Include the
reviewed revision and test results. Before submitting a PR, put the same evidence in the PR
template and explain any remaining gaps.
