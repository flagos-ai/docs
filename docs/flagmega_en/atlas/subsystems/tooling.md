# Hosts, CLI, serving, and developer tools (L6)

[Code Atlas](../index.md) · [Architecture Review Radar](../radar.md)

## Subpackage dependencies

Internal edges connect subpackages; other subsystems are grouped by layer.

```{mermaid}
flowchart LR
  n0["L0"]
  n1["L1"]
  n2["L2"]
  n3["L3"]
  n4["L4"]
  n5["L5"]
  n6["flagmega"]
  n7["flagmega.__main__"]
  n8["flagmega.analyze"]
  n9["flagmega.analyze.cubin"]
  n10["flagmega.analyze.diff"]
  n11["flagmega.analyze.engine"]
  n12["flagmega.analyze.facts"]
  n13["flagmega.analyze.model"]
  n14["flagmega.analyze.packs"]
  n15["flagmega.analyze.report"]
  n16["flagmega.analyze.ttgir"]
  n17["flagmega.cli"]
  n18["flagmega.compiler"]
  n19["flagmega.export"]
  n20["flagmega.export.ggml_cpu"]
  n21["flagmega.export.shared_weights"]
  n22["flagmega.hosting"]
  n23["flagmega.hosting.compiler_host"]
  n24["flagmega.hosting.hexagon_build"]
  n25["flagmega.hosting.hexagon_provider"]
  n26["flagmega.hosting.runtime_host"]
  n27["flagmega.hosting.session"]
  n28["flagmega.hosting.verify_head"]
  n29["flagmega.lint"]
  n30["flagmega.lint.architecture"]
  n31["flagmega.lint.cache"]
  n32["flagmega.lint.command"]
  n33["flagmega.lint.hygiene"]
  n34["flagmega.lint.layers"]
  n35["flagmega.lint.op_stubs"]
  n36["flagmega.lint.safety"]
  n37["flagmega.lint.sources"]
  n38["flagmega.lint.static"]
  n39["flagmega.lint.style"]
  n40["flagmega.lint.taxonomy"]
  n41["flagmega.optimize"]
  n42["flagmega.optimize.artifacts"]
  n43["flagmega.optimize.brief"]
  n44["flagmega.optimize.cli"]
  n45["flagmega.optimize.clock"]
  n46["flagmega.optimize.errors"]
  n47["flagmega.optimize.evidence"]
  n48["flagmega.optimize.figures"]
  n49["flagmega.optimize.gates"]
  n50["flagmega.optimize.generalization_gate"]
  n51["flagmega.optimize.hook"]
  n52["flagmega.optimize.jobs"]
  n53["flagmega.optimize.kernel_trace"]
  n54["flagmega.optimize.profile"]
  n55["flagmega.optimize.render"]
  n56["flagmega.optimize.resources"]
  n57["flagmega.optimize.stage_ir"]
  n58["flagmega.optimize.state"]
  n59["flagmega.optimize.task"]
  n60["flagmega.optimize.workflow"]
  n61["flagmega.options"]
  n62["flagmega.query"]
  n63["flagmega.query.artifact"]
  n64["flagmega.query.atlas"]
  n65["flagmega.query.command"]
  n66["flagmega.query.domain"]
  n67["flagmega.query.graph"]
  n68["flagmega.query.placement"]
  n69["flagmega.query.portal"]
  n70["flagmega.query.recipes"]
  n71["flagmega.query.registries"]
  n72["flagmega.serving"]
  n73["flagmega.serving.arm_ggml"]
  n74["flagmega.serving.backend"]
  n75["flagmega.serving.block_manager"]
  n76["flagmega.serving.chat"]
  n77["flagmega.serving.chat_cli"]
  n78["flagmega.serving.continuous_engine"]
  n79["flagmega.serving.engine"]
  n80["flagmega.serving.ggml"]
  n81["flagmega.serving.hardware"]
  n82["flagmega.serving.hexagon_backend"]
  n83["flagmega.serving.hexagon_ggml"]
  n84["flagmega.serving.hub"]
  n85["flagmega.serving.manager"]
  n86["flagmega.serving.metrics"]
  n87["flagmega.serving.protocol"]
  n88["flagmega.serving.publish"]
  n89["flagmega.serving.ragged"]
  n90["flagmega.serving.sampling"]
  n91["flagmega.serving.scheduler"]
  n92["flagmega.serving.serve_export"]
  n93["flagmega.serving.server"]
  n94["flagmega.serving.store"]
  n6 -->|1| n0
  n6 -->|8| n1
  n6 -->|3| n2
  n6 -->|2| n3
  n6 -->|4| n4
  n6 -->|1| n22
  n6 -->|1| n23
  n6 -->|1| n26
  n7 -->|1| n17
  n7 -->|1| n32
  n7 -->|1| n65
  n7 -->|1| n93
  n8 -->|1| n9
  n8 -->|1| n10
  n8 -->|1| n11
  n8 -->|1| n12
  n8 -->|1| n13
  n8 -->|1| n15
  n8 -->|1| n16
  n9 -->|2| n0
  n9 -->|1| n12
  n9 -->|1| n13
  n10 -->|1| n0
  n10 -->|1| n13
  n11 -->|1| n0
  n11 -->|1| n9
  n11 -->|1| n12
  n11 -->|1| n13
  n11 -->|3| n14
  n12 -->|2| n0
  n12 -->|4| n4
  n12 -->|1| n13
  n14 -->|1| n9
  n14 -->|3| n11
  n14 -->|1| n12
  n14 -->|3| n13
  n14 -->|1| n16
  n15 -->|1| n11
  n15 -->|1| n13
  n16 -->|1| n0
  n17 -->|1| n0
  n17 -->|3| n1
  n17 -->|4| n2
  n17 -->|2| n3
  n17 -->|8| n4
  n17 -->|3| n5
  n17 -->|1| n8
  n17 -->|1| n16
  n17 -->|1| n18
  n17 -->|1| n22
  n17 -->|1| n23
  n17 -->|1| n24
  n17 -->|1| n32
  n17 -->|1| n44
  n17 -->|1| n57
  n17 -->|1| n61
  n17 -->|1| n65
  n17 -->|1| n73
  n17 -->|1| n83
  n17 -->|1| n88
  n17 -->|1| n92
  n17 -->|1| n93
  n18 -->|1| n0
  n18 -->|7| n1
  n18 -->|4| n2
  n18 -->|6| n3
  n18 -->|1| n22
  n18 -->|1| n61
  n20 -->|1| n2
  n21 -->|1| n2
  n22 -->|1| n1
  n23 -->|1| n0
  n23 -->|3| n1
  n23 -->|1| n2
  n23 -->|2| n3
  n23 -->|9| n4
  n23 -->|1| n27
  n23 -->|1| n61
  n24 -->|2| n0
  n24 -->|1| n1
  n24 -->|6| n4
  n24 -->|1| n18
  n24 -->|1| n23
  n24 -->|1| n25
  n24 -->|1| n61
  n25 -->|3| n0
  n25 -->|2| n1
  n25 -->|1| n2
  n25 -->|4| n4
  n26 -->|1| n0
  n26 -->|7| n5
  n26 -->|1| n28
  n27 -->|2| n1
  n27 -->|1| n2
  n27 -->|2| n3
  n27 -->|1| n23
  n27 -->|1| n61
  n28 -->|1| n4
  n28 -->|1| n5
  n29 -->|1| n30
  n29 -->|1| n33
  n29 -->|1| n34
  n29 -->|1| n36
  n29 -->|1| n37
  n29 -->|1| n38
  n29 -->|1| n39
  n29 -->|1| n40
  n30 -->|1| n34
  n30 -->|1| n36
  n30 -->|1| n37
  n32 -->|1| n0
  n32 -->|1| n29
  n33 -->|1| n37
  n33 -->|1| n40
  n34 -->|1| n37
  n35 -->|5| n1
  n35 -->|1| n37
  n36 -->|1| n37
  n37 -->|1| n31
  n38 -->|1| n30
  n38 -->|1| n31
  n38 -->|1| n35
  n38 -->|1| n37
  n39 -->|1| n37
  n40 -->|1| n4
  n40 -->|1| n37
  n40 -->|1| n38
  n42 -->|1| n0
  n42 -->|1| n1
  n42 -->|1| n2
  n42 -->|2| n4
  n42 -->|1| n6
  n42 -->|1| n46
  n42 -->|1| n52
  n42 -->|1| n57
  n42 -->|1| n58
  n43 -->|1| n42
  n43 -->|1| n47
  n43 -->|1| n48
  n43 -->|1| n49
  n43 -->|1| n58
  n43 -->|1| n59
  n44 -->|1| n8
  n44 -->|1| n13
  n44 -->|1| n16
  n44 -->|1| n29
  n44 -->|1| n42
  n44 -->|1| n43
  n44 -->|1| n45
  n44 -->|1| n46
  n44 -->|1| n47
  n44 -->|1| n48
  n44 -->|1| n49
  n44 -->|1| n50
  n44 -->|1| n51
  n44 -->|1| n52
  n44 -->|1| n53
  n44 -->|1| n54
  n44 -->|1| n56
  n44 -->|1| n57
  n44 -->|1| n58
  n44 -->|1| n59
  n44 -->|1| n60
  n45 -->|1| n46
  n46 -->|1| n0
  n47 -->|1| n46
  n47 -->|1| n49
  n47 -->|1| n58
  n48 -->|1| n5
  n48 -->|1| n43
  n48 -->|1| n46
  n48 -->|1| n49
  n48 -->|1| n53
  n48 -->|1| n54
  n48 -->|2| n55
  n48 -->|1| n58
  n48 -->|1| n59
  n49 -->|1| n42
  n49 -->|1| n45
  n49 -->|1| n46
  n49 -->|1| n48
  n49 -->|1| n53
  n49 -->|1| n54
  n50 -->|1| n0
  n50 -->|3| n1
  n50 -->|2| n2
  n50 -->|2| n4
  n50 -->|1| n6
  n52 -->|1| n6
  n52 -->|1| n45
  n52 -->|1| n46
  n52 -->|1| n51
  n52 -->|1| n56
  n52 -->|1| n58
  n52 -->|1| n59
  n53 -->|1| n5
  n53 -->|1| n46
  n53 -->|1| n54
  n53 -->|1| n55
  n54 -->|4| n5
  n54 -->|1| n16
  n54 -->|1| n46
  n54 -->|1| n52
  n54 -->|1| n59
  n56 -->|1| n45
  n56 -->|1| n46
  n57 -->|1| n0
  n57 -->|1| n1
  n57 -->|1| n2
  n57 -->|1| n3
  n57 -->|1| n4
  n58 -->|1| n11
  n58 -->|1| n13
  n58 -->|1| n45
  n58 -->|1| n46
  n58 -->|1| n47
  n58 -->|1| n49
  n58 -->|1| n51
  n58 -->|1| n53
  n58 -->|1| n54
  n58 -->|1| n59
  n59 -->|1| n11
  n59 -->|1| n46
  n59 -->|1| n51
  n60 -->|2| n0
  n60 -->|2| n8
  n60 -->|1| n29
  n60 -->|1| n37
  n60 -->|1| n42
  n60 -->|2| n43
  n60 -->|1| n45
  n60 -->|5| n46
  n60 -->|1| n49
  n60 -->|1| n50
  n60 -->|2| n52
  n60 -->|1| n53
  n60 -->|2| n54
  n60 -->|3| n58
  n60 -->|2| n59
  n60 -->|1| n62
  n61 -->|2| n1
  n61 -->|1| n2
  n62 -->|1| n63
  n62 -->|1| n64
  n62 -->|1| n66
  n62 -->|1| n67
  n62 -->|1| n69
  n63 -->|1| n0
  n63 -->|1| n12
  n63 -->|1| n66
  n63 -->|1| n67
  n63 -->|1| n71
  n64 -->|1| n67
  n65 -->|1| n0
  n65 -->|1| n32
  n65 -->|1| n37
  n65 -->|1| n63
  n65 -->|1| n66
  n65 -->|1| n67
  n66 -->|1| n37
  n66 -->|1| n67
  n66 -->|1| n68
  n66 -->|1| n70
  n66 -->|1| n71
  n67 -->|1| n34
  n67 -->|1| n37
  n67 -->|1| n40
  n68 -->|1| n34
  n68 -->|1| n37
  n68 -->|1| n40
  n69 -->|1| n66
  n69 -->|1| n67
  n69 -->|1| n68
  n69 -->|1| n70
  n71 -->|1| n34
  n71 -->|1| n37
  n71 -->|1| n40
  n71 -->|1| n67
  n72 -->|1| n75
  n72 -->|1| n78
  n72 -->|1| n79
  n72 -->|1| n81
  n72 -->|1| n84
  n72 -->|1| n85
  n72 -->|1| n86
  n72 -->|1| n90
  n72 -->|1| n91
  n72 -->|1| n93
  n72 -->|1| n94
  n73 -->|4| n0
  n73 -->|1| n2
  n73 -->|2| n4
  n73 -->|1| n80
  n74 -->|1| n0
  n74 -->|1| n1
  n74 -->|1| n4
  n74 -->|2| n5
  n74 -->|1| n89
  n74 -->|1| n90
  n77 -->|1| n74
  n77 -->|1| n76
  n77 -->|1| n79
  n77 -->|1| n82
  n77 -->|1| n90
  n78 -->|1| n75
  n78 -->|1| n79
  n78 -->|1| n86
  n78 -->|1| n89
  n78 -->|1| n90
  n78 -->|1| n91
  n79 -->|1| n86
  n80 -->|1| n0
  n80 -->|1| n79
  n80 -->|1| n86
  n81 -->|1| n0
  n82 -->|2| n1
  n82 -->|1| n2
  n82 -->|1| n4
  n82 -->|3| n5
  n82 -->|1| n90
  n83 -->|2| n0
  n83 -->|2| n4
  n83 -->|1| n80
  n83 -->|1| n81
  n84 -->|1| n0
  n84 -->|3| n4
  n84 -->|1| n81
  n84 -->|1| n83
  n85 -->|1| n0
  n85 -->|2| n73
  n85 -->|1| n74
  n85 -->|1| n76
  n85 -->|1| n79
  n85 -->|1| n81
  n85 -->|1| n83
  n85 -->|1| n84
  n85 -->|1| n87
  n85 -->|1| n90
  n85 -->|1| n94
  n88 -->|2| n0
  n88 -->|1| n2
  n88 -->|2| n4
  n88 -->|1| n5
  n88 -->|1| n74
  n88 -->|1| n81
  n88 -->|1| n83
  n88 -->|1| n84
  n88 -->|1| n92
  n89 -->|4| n1
  n89 -->|1| n5
  n91 -->|1| n75
  n91 -->|1| n90
  n92 -->|1| n0
  n92 -->|5| n1
  n92 -->|2| n4
  n92 -->|8| n5
  n92 -->|1| n81
  n92 -->|1| n83
  n93 -->|2| n0
  n93 -->|1| n81
  n93 -->|1| n84
  n93 -->|1| n85
  n93 -->|1| n87
  n93 -->|1| n94
  n94 -->|2| n0
  n94 -->|1| n73
  n94 -->|1| n81
  n94 -->|1| n84
```

## Core types

Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.

```{mermaid}
classDiagram
  class C0_CompilerHost["CompilerHost"]
  C0_CompilerHost : +create_default()
  C0_CompilerHost : +register_dialect()
  C0_CompilerHost : +register_importer()
  C0_CompilerHost : +register_stage()
  C0_CompilerHost : +register_target()
  C0_CompilerHost : +register_codegen_backend()
  C0_CompilerHost : +register_topology()
  C0_CompilerHost : +create_session()
  class C1_RuntimeHost["RuntimeHost"]
  C1_RuntimeHost : +create_default()
  C1_RuntimeHost : +register_hal()
  C1_RuntimeHost : +resolve_hal()
  C1_RuntimeHost : +load()
  class C2_OptimizeError["OptimizeError"]
  C2_OptimizeError : +code
  C2_OptimizeError : +exit_code
  class C3_StateError["StateError"]
  C3_StateError : +code
  C3_StateError : +exit_code
  class C4_LlamaServerSession["LlamaServerSession"]
  C4_LlamaServerSession : +is_text_bridge
  C4_LlamaServerSession : +info()
  C4_LlamaServerSession : +close()
  C4_LlamaServerSession : +generate_text()
  C4_LlamaServerSession : +count_chat_tokens()
  C4_LlamaServerSession : +chat_text()
  class C5__BaseHubClient["_BaseHubClient"]
  C5__BaseHubClient : +list_files()
  C5__BaseHubClient : +read_bytes()
  C5__BaseHubClient : +download_file()
  C5__BaseHubClient : +download_snapshot()
  C5__BaseHubClient : +record_download()
  class C6_ServingRequestError["ServingRequestError"]
  class C7_CubinFacts["CubinFacts"]
  C7_CubinFacts : +cache_dir
  C7_CubinFacts : +programs
  C7_CubinFacts : +target
  C7_CubinFacts : +artifact
  C7_CubinFacts : +manifest_sha256
  C7_CubinFacts : +to_data()
  class C8_CubinProgramFacts["CubinProgramFacts"]
  C8_CubinProgramFacts : +symbol
  C8_CubinProgramFacts : +sha256
  C8_CubinProgramFacts : +target
  C8_CubinProgramFacts : +source_files
  C8_CubinProgramFacts : +registers
  C8_CubinProgramFacts : +stack_frame_bytes
  C8_CubinProgramFacts : +to_data()
  class C9_Rule["Rule"]
  C9_Rule : +name
  C9_Rule : +severity
  C9_Rule : +description
  C9_Rule : +remedy
  C9_Rule : +check
  C9_Rule : +to_data()
  class C10_RulePack["RulePack"]
  C10_RulePack : +name
  C10_RulePack : +version
  C10_RulePack : +description
  C10_RulePack : +rules
  C10_RulePack : +subject
  C10_RulePack : +prefix
  C10_RulePack : +to_data()
  class C11_ArtifactFacts["ArtifactFacts"]
  C11_ArtifactFacts : +artifact
  C11_ArtifactFacts : +target
  C11_ArtifactFacts : +entry
  C11_ArtifactFacts : +semantic_hash
  C11_ArtifactFacts : +manifest_sha256
  C11_ArtifactFacts : +codegen_backend
  C11_ArtifactFacts : +to_data()
  class C12_CallFact["CallFact"]
  C12_CallFact : +name
  C12_CallFact : +semantic_op
  C12_CallFact : +semantic_candidate
  C12_CallFact : +kernel
  C12_CallFact : +lowered_from
  C12_CallFact : +resolved()
  C12_CallFact : +to_data()
  class C13_KernelFact["KernelFact"]
  C13_KernelFact : +entry_symbol
  C13_KernelFact : +program_kind
  C13_KernelFact : +invocation_kind
  C13_KernelFact : +grid
  C13_KernelFact : +num_warps
  C13_KernelFact : +maxnreg
  C13_KernelFact : +resolved_calls()
  C13_KernelFact : +semantic_ops()
  C13_KernelFact : +to_data()
  class C14_AnalysisDocument["AnalysisDocument"]
  C14_AnalysisDocument : +subject
  C14_AnalysisDocument : +ruleset
  C14_AnalysisDocument : +facts
  C14_AnalysisDocument : +findings
  C14_AnalysisDocument : +summary()
  C14_AnalysisDocument : +to_data()
  C14_AnalysisDocument : +sha256()
  class C15_Finding["Finding"]
  C15_Finding : +rule
  C15_Finding : +severity
  C15_Finding : +location
  C15_Finding : +evidence
  C15_Finding : +remedy
  C15_Finding : +fingerprint
  C15_Finding : +to_data()
  class C16_ConvertLayoutOp["ConvertLayoutOp"]
  C16_ConvertLayoutOp : +in_layout
  C16_ConvertLayoutOp : +out_layout
  C16_ConvertLayoutOp : +line
  C16_ConvertLayoutOp : +to_data()
  class C17_TtgirDump["TtgirDump"]
  C17_TtgirDump : +symbol
  C17_TtgirDump : +source
  C17_TtgirDump : +sha256
  C17_TtgirDump : +target
  C17_TtgirDump : +num_warps
  C17_TtgirDump : +to_data()
  class C18_TtgirEntry["TtgirEntry"]
  C18_TtgirEntry : +symbol
  C18_TtgirEntry : +source
  C18_TtgirEntry : +sha256
  C18_TtgirEntry : +target
  C18_TtgirEntry : +num_warps
  C18_TtgirEntry : +primary
  C18_TtgirEntry : +to_data()
  class C19_TtgirEvidence["TtgirEvidence"]
  C19_TtgirEvidence : +artifact
  C19_TtgirEvidence : +manifest_sha256
  C19_TtgirEvidence : +target
  C19_TtgirEvidence : +triton_target
  C19_TtgirEvidence : +entries
  C19_TtgirEvidence : +dump_dir
  C19_TtgirEvidence : +to_data()
  class C20_TtgirFacts["TtgirFacts"]
  C20_TtgirFacts : +evidence
  C20_TtgirFacts : +artifact
  C20_TtgirFacts : +manifest_sha256
  C20_TtgirFacts : +target
  C20_TtgirFacts : +triton_target
  C20_TtgirFacts : +programs
  C20_TtgirFacts : +to_data()
  class C21_TtgirProgramFacts["TtgirProgramFacts"]
  C21_TtgirProgramFacts : +symbol
  C21_TtgirProgramFacts : +sha256
  C21_TtgirProgramFacts : +target
  C21_TtgirProgramFacts : +num_warps
  C21_TtgirProgramFacts : +specializations
  C21_TtgirProgramFacts : +convert_layouts
  C21_TtgirProgramFacts : +convert_layout_count()
  C21_TtgirProgramFacts : +transitions()
  C21_TtgirProgramFacts : +to_data()
  class C22__PinnedEntry["_PinnedEntry"]
  C22__PinnedEntry : +symbol
  C22__PinnedEntry : +path
  C22__PinnedEntry : +sha256
  C22__PinnedEntry : +target
  C22__PinnedEntry : +num_warps
  C22__PinnedEntry : +primary
  class C23_CompileResult["CompileResult"]
  C23_CompileResult : +module
  C23_CompileResult : +reports
  C23_CompileResult : +checkpoint
  C23_CompileResult : +diagnostics
  class C24_CompiledBucket["CompiledBucket"]
  C24_CompiledBucket : +spec
  C24_CompiledBucket : +result
  C24_CompiledBucket : +module()
  class C25_MultiBucketCompileResult["MultiBucketCompileResult"]
  C25_MultiBucketCompileResult : +buckets
  C25_MultiBucketCompileResult : +declaration
  C25_MultiBucketCompileResult : +anchor_bucket_id
  C25_MultiBucketCompileResult : +locked_constant_chip_sbps
  C25_MultiBucketCompileResult : +pinned_readonly_plan
  C25_MultiBucketCompileResult : +source_module
  C25_MultiBucketCompileResult : +anchor()
  class C26_GgufTensor["GgufTensor"]
  C26_GgufTensor : +name
  C26_GgufTensor : +ne
  C26_GgufTensor : +offset
  C26_GgufTensor : +nbytes
  class C27_SharedView["SharedView"]
  C27_SharedView : +name
  C27_SharedView : +rdata_offset
  C27_SharedView : +nb1
  C27_SharedView : +nb2
  C27_SharedView : +nb3
  C27_SharedView : +gguf_offset
  class C28_TargetRegistration["TargetRegistration"]
  C28_TargetRegistration : +name
  C28_TargetRegistration : +factory
  class C29_ModelSpec["ModelSpec"]
  C29_ModelSpec : +name
  C29_ModelSpec : +library
  C29_ModelSpec : +importer
  C29_ModelSpec : +layers
  C29_ModelSpec : +parts
  C29_ModelSpec : +host_embedding
  C29_ModelSpec : +load()
  C29_ModelSpec : +parse()
  C29_ModelSpec : +check_context()
  C29_ModelSpec : +role()
  class C30_CompileSession["CompileSession"]
  C30_CompileSession : +host
  C30_CompileSession : +options
  C30_CompileSession : +target
  C30_CompileSession : +codegen_backend
  C30_CompileSession : +diagnostics
  C30_CompileSession : +resolve_stage()
  C30_CompileSession : +expand_group()
  class C31_Finding["Finding"]
  C31_Finding : +rule
  C31_Finding : +path
  C31_Finding : +line
  C31_Finding : +message
  class C32_Import["Import"]
  C32_Import : +line
  C32_Import : +parent
  C32_Import : +name
  C32_Import : +dynamic
  C32_Import : +type_only
  C32_Import : +resolve()
  class C33_PythonSource["PythonSource"]
  C33_PythonSource : +path
  C33_PythonSource : +module
  C33_PythonSource : +text
  C33_PythonSource : +imports
  C33_PythonSource : +is_package
  C33_PythonSource : +tree()
  C33_PythonSource : +read()
  C33_PythonSource : +finding()
  class C34_Requirement["Requirement"]
  C34_Requirement : +subject
  C34_Requirement : +detail
  C34_Requirement : +remedy
  C34_Requirement : +satisfied
  C34_Requirement : +gap
  C34_Requirement : +to_data()
  class C35_CompileOptions["CompileOptions"]
  C35_CompileOptions : +target
  C35_CompileOptions : +emit_every_stage
  C35_CompileOptions : +require_review
  C35_CompileOptions : +work_dir
  C35_CompileOptions : +policy
  C35_CompileOptions : +dump_flags
  C35_CompileOptions : +effective_dump_flags()
  C2_OptimizeError <|-- C3_StateError
```

## File placement

Fan-in and fan-out count distinct internal module edges.

| Path | Subpackage | LOC | Classes | Functions and methods | Fan-in | Fan-out | Max C901 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [`src/flagmega/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L1) | `flagmega` | 202 | 0 | 14 | 3 | 21 | 2 |
| [`src/flagmega/__main__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__main__.py#L1) | `flagmega.__main__` | 43 | 0 | 1 | 0 | 4 | 4 |
| [`src/flagmega/analyze/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1) | `flagmega.analyze` | 99 | 0 | 0 | 4 | 7 | 0 |
| [`src/flagmega/analyze/cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L1) | `flagmega.analyze.cubin` | 395 | 2 | 23 | 3 | 4 | 9 |
| [`src/flagmega/analyze/diff.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L1) | `flagmega.analyze.diff` | 131 | 0 | 8 | 1 | 2 | 5 |
| [`src/flagmega/analyze/engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1) | `flagmega.analyze.engine` | 261 | 2 | 14 | 7 | 7 | 7 |
| [`src/flagmega/analyze/facts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1) | `flagmega.analyze.facts` | 512 | 3 | 20 | 5 | 7 | 17 |
| [`src/flagmega/analyze/model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1) | `flagmega.analyze.model` | 152 | 2 | 10 | 11 | 0 | 4 |
| [`src/flagmega/analyze/packs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/__init__.py#L1) | `flagmega.analyze.packs` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/analyze/packs/cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/cubin.py#L1) | `flagmega.analyze.packs` | 70 | 0 | 1 | 1 | 3 | 3 |
| [`src/flagmega/analyze/packs/kernel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L1) | `flagmega.analyze.packs` | 216 | 0 | 11 | 1 | 3 | 3 |
| [`src/flagmega/analyze/packs/ttgir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/ttgir.py#L1) | `flagmega.analyze.packs` | 76 | 0 | 1 | 1 | 3 | 2 |
| [`src/flagmega/analyze/report.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L1) | `flagmega.analyze.report` | 157 | 0 | 4 | 1 | 2 | 8 |
| [`src/flagmega/analyze/ttgir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1) | `flagmega.analyze.ttgir` | 622 | 7 | 23 | 5 | 1 | 16 |
| [`src/flagmega/cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1) | `flagmega.cli` | 1431 | 0 | 43 | 1 | 37 | 15 |
| [`src/flagmega/compiler.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L1) | `flagmega.compiler` | 494 | 4 | 16 | 2 | 20 | 18 |
| [`src/flagmega/export/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/__init__.py#L1) | `flagmega.export` | 3 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/export/ggml_cpu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L1) | `flagmega.export.ggml_cpu` | 178 | 0 | 5 | 0 | 1 | 13 |
| [`src/flagmega/export/shared_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L1) | `flagmega.export.shared_weights` | 367 | 2 | 15 | 0 | 1 | 9 |
| [`src/flagmega/hosting/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L1) | `flagmega.hosting` | 30 | 0 | 1 | 3 | 1 | 2 |
| [`src/flagmega/hosting/compiler_host.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1) | `flagmega.hosting.compiler_host` | 192 | 2 | 13 | 4 | 18 | 18 |
| [`src/flagmega/hosting/hexagon_build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L1) | `flagmega.hosting.hexagon_build` | 444 | 1 | 19 | 1 | 13 | 7 |
| [`src/flagmega/hosting/hexagon_provider.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L1) | `flagmega.hosting.hexagon_provider` | 550 | 1 | 23 | 1 | 10 | 11 |
| [`src/flagmega/hosting/runtime_host.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L1) | `flagmega.hosting.runtime_host` | 124 | 1 | 7 | 1 | 9 | 9 |
| [`src/flagmega/hosting/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L1) | `flagmega.hosting.session` | 33 | 1 | 2 | 1 | 7 | 1 |
| [`src/flagmega/hosting/verify_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L1) | `flagmega.hosting.verify_head` | 213 | 1 | 5 | 1 | 2 | 3 |
| [`src/flagmega/lint/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L1) | `flagmega.lint` | 137 | 0 | 4 | 3 | 8 | 4 |
| [`src/flagmega/lint/architecture.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L1) | `flagmega.lint.architecture` | 228 | 0 | 13 | 2 | 3 | 12 |
| [`src/flagmega/lint/cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L1) | `flagmega.lint.cache` | 57 | 1 | 4 | 2 | 0 | 4 |
| [`src/flagmega/lint/command.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L1) | `flagmega.lint.command` | 54 | 0 | 3 | 3 | 2 | 7 |
| [`src/flagmega/lint/hygiene.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L1) | `flagmega.lint.hygiene` | 171 | 0 | 6 | 1 | 2 | 11 |
| [`src/flagmega/lint/layers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1) | `flagmega.lint.layers` | 252 | 0 | 9 | 5 | 1 | 12 |
| [`src/flagmega/lint/op_stubs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L1) | `flagmega.lint.op_stubs` | 118 | 0 | 6 | 1 | 6 | 7 |
| [`src/flagmega/lint/safety.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L1) | `flagmega.lint.safety` | 130 | 1 | 11 | 2 | 1 | 8 |
| [`src/flagmega/lint/sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1) | `flagmega.lint.sources` | 203 | 3 | 14 | 15 | 1 | 12 |
| [`src/flagmega/lint/static.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L1) | `flagmega.lint.static` | 182 | 0 | 8 | 2 | 4 | 9 |
| [`src/flagmega/lint/style.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/style.py#L1) | `flagmega.lint.style` | 40 | 0 | 1 | 1 | 1 | 4 |
| [`src/flagmega/lint/taxonomy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1) | `flagmega.lint.taxonomy` | 446 | 0 | 26 | 5 | 3 | 14 |
| [`src/flagmega/optimize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/__init__.py#L1) | `flagmega.optimize` | 14 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/optimize/artifacts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1) | `flagmega.optimize.artifacts` | 601 | 0 | 22 | 4 | 10 | 14 |
| [`src/flagmega/optimize/brief.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1) | `flagmega.optimize.brief` | 387 | 0 | 13 | 4 | 6 | 18 |
| [`src/flagmega/optimize/cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1) | `flagmega.optimize.cli` | 2064 | 0 | 52 | 1 | 21 | 17 |
| [`src/flagmega/optimize/clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1) | `flagmega.optimize.clock` | 41 | 0 | 3 | 6 | 1 | 5 |
| [`src/flagmega/optimize/errors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1) | `flagmega.optimize.errors` | 100 | 9 | 3 | 17 | 1 | 3 |
| [`src/flagmega/optimize/evidence.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L1) | `flagmega.optimize.evidence` | 271 | 1 | 8 | 3 | 3 | 8 |
| [`src/flagmega/optimize/figures.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1) | `flagmega.optimize.figures` | 2070 | 0 | 65 | 3 | 10 | 16 |
| [`src/flagmega/optimize/gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1) | `flagmega.optimize.gates` | 1124 | 0 | 56 | 6 | 6 | 14 |
| [`src/flagmega/optimize/generalization_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L1) | `flagmega.optimize.generalization_gate` | 307 | 0 | 8 | 2 | 9 | 12 |
| [`src/flagmega/optimize/hook.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1) | `flagmega.optimize.hook` | 696 | 0 | 38 | 4 | 0 | 18 |
| [`src/flagmega/optimize/jobs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1) | `flagmega.optimize.jobs` | 1334 | 0 | 60 | 5 | 7 | 18 |
| [`src/flagmega/optimize/kernel_trace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1) | `flagmega.optimize.kernel_trace` | 631 | 0 | 17 | 5 | 4 | 5 |
| [`src/flagmega/optimize/profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1) | `flagmega.optimize.profile` | 1387 | 4 | 59 | 7 | 8 | 14 |
| [`src/flagmega/optimize/render/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/__init__.py#L1) | `flagmega.optimize.render` | 9 | 0 | 0 | 0 | 0 | 0 |
| [`src/flagmega/optimize/render/swimlane.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L1) | `flagmega.optimize.render` | 472 | 0 | 15 | 3 | 0 | 14 |
| [`src/flagmega/optimize/render/workspace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L1) | `flagmega.optimize.render` | 850 | 0 | 26 | 1 | 1 | 16 |
| [`src/flagmega/optimize/resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L1) | `flagmega.optimize.resources` | 360 | 1 | 25 | 2 | 2 | 7 |
| [`src/flagmega/optimize/stage_ir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L1) | `flagmega.optimize.stage_ir` | 132 | 1 | 7 | 3 | 5 | 7 |
| [`src/flagmega/optimize/state.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1) | `flagmega.optimize.state` | 2476 | 0 | 92 | 9 | 10 | 17 |
| [`src/flagmega/optimize/task.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1) | `flagmega.optimize.task` | 594 | 0 | 45 | 8 | 3 | 8 |
| [`src/flagmega/optimize/workflow/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L1) | `flagmega.optimize.workflow` | 100 | 0 | 6 | 1 | 6 | 4 |
| [`src/flagmega/optimize/workflow/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L1) | `flagmega.optimize.workflow` | 191 | 0 | 12 | 1 | 12 | 6 |
| [`src/flagmega/optimize/workflow/eval_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L1) | `flagmega.optimize.workflow` | 172 | 0 | 12 | 1 | 7 | 7 |
| [`src/flagmega/optimize/workflow/schemas.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L1) | `flagmega.optimize.workflow` | 187 | 0 | 9 | 2 | 5 | 5 |
| [`src/flagmega/optimize/workflow/summary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L1) | `flagmega.optimize.workflow` | 148 | 0 | 8 | 3 | 5 | 10 |
| [`src/flagmega/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1) | `flagmega.options` | 108 | 2 | 3 | 5 | 3 | 8 |
| [`src/flagmega/query/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/__init__.py#L1) | `flagmega.query` | 38 | 0 | 0 | 1 | 5 | 0 |
| [`src/flagmega/query/artifact.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L1) | `flagmega.query.artifact` | 270 | 0 | 17 | 2 | 5 | 9 |
| [`src/flagmega/query/atlas.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L1) | `flagmega.query.atlas` | 345 | 1 | 23 | 1 | 1 | 8 |
| [`src/flagmega/query/command.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L1) | `flagmega.query.command` | 118 | 0 | 4 | 2 | 6 | 9 |
| [`src/flagmega/query/domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1) | `flagmega.query.domain` | 428 | 0 | 27 | 4 | 5 | 10 |
| [`src/flagmega/query/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1) | `flagmega.query.graph` | 400 | 9 | 21 | 7 | 3 | 6 |
| [`src/flagmega/query/placement.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L1) | `flagmega.query.placement` | 141 | 1 | 5 | 2 | 3 | 6 |
| [`src/flagmega/query/portal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L1) | `flagmega.query.portal` | 557 | 1 | 34 | 1 | 4 | 5 |
| [`src/flagmega/query/recipes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L1) | `flagmega.query.recipes` | 82 | 0 | 2 | 2 | 0 | 3 |
| [`src/flagmega/query/registries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L1) | `flagmega.query.registries` | 352 | 0 | 24 | 2 | 4 | 7 |
| [`src/flagmega/serving/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/__init__.py#L1) | `flagmega.serving` | 39 | 0 | 0 | 0 | 11 | 0 |
| [`src/flagmega/serving/arm_ggml/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1) | `flagmega.serving.arm_ggml` | 287 | 1 | 14 | 4 | 6 | 11 |
| [`src/flagmega/serving/arm_ggml/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L1) | `flagmega.serving.arm_ggml` | 115 | 1 | 3 | 1 | 3 | 3 |
| [`src/flagmega/serving/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L1) | `flagmega.serving.backend` | 829 | 1 | 39 | 3 | 7 | 16 |
| [`src/flagmega/serving/block_manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L1) | `flagmega.serving.block_manager` | 135 | 2 | 14 | 3 | 0 | 6 |
| [`src/flagmega/serving/chat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L1) | `flagmega.serving.chat` | 124 | 2 | 7 | 2 | 0 | 9 |
| [`src/flagmega/serving/chat_cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L1) | `flagmega.serving.chat_cli` | 267 | 0 | 7 | 0 | 5 | 15 |
| [`src/flagmega/serving/continuous_engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L1) | `flagmega.serving.continuous_engine` | 212 | 1 | 19 | 1 | 6 | 7 |
| [`src/flagmega/serving/engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1) | `flagmega.serving.engine` | 298 | 3 | 16 | 5 | 1 | 15 |
| [`src/flagmega/serving/ggml/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L1) | `flagmega.serving.ggml` | 334 | 2 | 10 | 2 | 3 | 18 |
| [`src/flagmega/serving/hardware.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1) | `flagmega.serving.hardware` | 736 | 1 | 29 | 8 | 1 | 17 |
| [`src/flagmega/serving/hexagon_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1) | `flagmega.serving.hexagon_backend` | 1452 | 3 | 57 | 1 | 8 | 17 |
| [`src/flagmega/serving/hexagon_ggml.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1) | `flagmega.serving.hexagon_ggml` | 1161 | 2 | 41 | 5 | 6 | 16 |
| [`src/flagmega/serving/hub.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1) | `flagmega.serving.hub` | 993 | 7 | 43 | 5 | 6 | 12 |
| [`src/flagmega/serving/manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L1) | `flagmega.serving.manager` | 962 | 8 | 35 | 2 | 12 | 14 |
| [`src/flagmega/serving/metrics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1) | `flagmega.serving.metrics` | 63 | 1 | 3 | 4 | 0 | 2 |
| [`src/flagmega/serving/protocol.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1) | `flagmega.serving.protocol` | 1399 | 3 | 67 | 2 | 0 | 15 |
| [`src/flagmega/serving/publish.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L1) | `flagmega.serving.publish` | 479 | 1 | 9 | 1 | 11 | 18 |
| [`src/flagmega/serving/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L1) | `flagmega.serving.ragged` | 217 | 1 | 12 | 2 | 5 | 7 |
| [`src/flagmega/serving/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1) | `flagmega.serving.sampling` | 42 | 1 | 2 | 7 | 0 | 5 |
| [`src/flagmega/serving/scheduler.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L1) | `flagmega.serving.scheduler` | 231 | 3 | 10 | 2 | 2 | 13 |
| [`src/flagmega/serving/serve_export.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L1) | `flagmega.serving.serve_export` | 349 | 0 | 6 | 2 | 18 | 16 |
| [`src/flagmega/serving/server.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1) | `flagmega.serving.server` | 1142 | 3 | 45 | 3 | 7 | 13 |
| [`src/flagmega/serving/store.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L1) | `flagmega.serving.store` | 443 | 2 | 17 | 3 | 5 | 12 |

## Module inventory

??? note "src/flagmega/__init__.py"

    [`src/flagmega/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L1)

    FlagMega: an editable, staged model compiler for FlagTree.

    **Functions and methods**

    - [`_load_source_package_services()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L8) · C901 1
    - [`_load_codegen_backend_registry()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L14) · C901 1
    - [`_load_capability_snapshot(architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L25) · C901 1
    - [`_load_tir_backend_services()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L36) · C901 1
    - [`_bootstrap_builtin_launch_recipes() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L47) · C901 1
    - [`_bootstrap_builtin_dialect_ops() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L60) · C901 1
    - [`_pack_physical(*args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L74) · C901 1
    - [`_unpack_physical(*args, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L80) · C901 1
    - [`_load_reference_evaluator() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L91) · C901 1
    - [`_load_builtin_ftt_rules()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L103) · C901 1
    - [`_load_default_runtime_host()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L126) · C901 1
    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L149) · C901 2
    - [`_plan_buffers(module, **options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L160) · C901 1
    - [`_lower_native_program(module, function, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L194) · C901 1

    **Internal imports**

    - [`flagmega._version`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/_version.py#L1)
    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.abi.states.tensor_pack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/tensor_pack.py#L1)
    - [`flagmega.codegen.triton.programs.source_services`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/programs/source_services.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.contracts.ftt_rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/ftt_rules.py#L1)
    - [`flagmega.contracts.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/runtime.py#L1)
    - [`flagmega.contracts.tir_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/tir_backend.py#L1)
    - [`flagmega.dialects`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L1)
    - [`flagmega.dialects.ftt.services`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/ftt/services.py#L1)
    - [`flagmega.dialects.hardware.nvidia.sm90.ops.quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/hardware/nvidia/sm90/ops/quantization.py#L1)
    - [`flagmega.evaluator.providers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/evaluator/providers/__init__.py#L1)
    - [`flagmega.hosting`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L1)
    - [`flagmega.hosting.compiler_host`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1)
    - [`flagmega.hosting.runtime_host`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.ir.schemas.launch_recipe`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/launch_recipe.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.passes.tir.bufferize`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/bufferize/__init__.py#L1)
    - [`flagmega.passes.tir.lowering.lower_transfer_pipeline_regions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/tir/lowering/lower_transfer_pipeline_regions.py#L1)

??? note "src/flagmega/__main__.py"

    [`src/flagmega/__main__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__main__.py#L1)

    Run the stable FlagMega command line.

    **Functions and methods**

    - [`main(argv: Sequence[str] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__main__.py#L11) · C901 4

    **Internal imports**

    - [`flagmega.cli`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1)
    - [`flagmega.lint.command`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L1)
    - [`flagmega.query.command`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L1)
    - [`flagmega.serving.server`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1)

??? note "src/flagmega/analyze/__init__.py"

    [`src/flagmega/analyze/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1)

    Deterministic structural analysis of executable artifacts.

    **Internal imports**

    - [`flagmega.analyze.cubin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L1)
    - [`flagmega.analyze.diff`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L1)
    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.facts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.analyze.report`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L1)
    - [`flagmega.analyze.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)

??? note "src/flagmega/analyze/cubin.py"

    [`src/flagmega/analyze/cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L1)

    Collect static program facts from NVIDIA Triton cache entries.

    **Classes**

    - [`CubinProgramFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L37) · Resource use and instruction counts for one cache specialization.
        - Fields `symbol: str`, `sha256: str`, `target: str`, `source_files: Mapping[str, str] = field(default_factory=dict)`, `registers: int | None = None`, `stack_frame_bytes: int = 0`, `local_loads: int = 0`, `local_stores: int = 0`, `shared_memory_bytes: int = 0`, `num_warps: int | None = None`, `threads_per_cta: int | None = None`, `theoretical_occupancy_waves: int | None = None`, `occupancy_limiter: str | None = None`, `instruction_source: str = 'metadata'`, `instruction_count: int = 0`, `ld_global_128: int = 0`, `ld_global_64: int = 0`, `ld_global_32_or_less: int = 0`, `tma_bulk_loads: int = 0`, `bar_sync_count: int = 0`, `mbarrier_count: int = 0`, `pdl_wait_count: int = 0`, `pdl_launch_dependents_count: int = 0`, `pdl_release_position: str = 'none'`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L65) · C901 1
    - [`CubinFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L70) · Normalized evidence from one scan, optionally bound to an artifact.
        - Fields `cache_dir: str`, `programs: tuple[CubinProgramFacts, ...] = ()`, `target: str | None = None`, `artifact: str | None = None`, `manifest_sha256: str | None = None`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L79) · C901 1

    **Functions and methods**

    - [`_number(value: Any) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L90) · C901 1
    - [`_first(*values: int | None) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L94) · C901 1
    - [`_target(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L98) · C901 4
    - [`estimate_occupancy(target: str, registers: int | None, shared_memory_bytes: int, num_warps: int | None) -> tuple[int | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L109) · C901 4 · Estimate resident CTAs per SM under the warp, register and shared-memory limits.
    - [`_ptx_opcodes(text: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L128) · C901 5
    - [`_sass_opcodes(text: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L145) · C901 1
    - [`_load_width(op: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L153) · C901 2
    - [`_instruction_counts(ops: Sequence[str]) -> dict[str, int | str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L162) · C901 7
    - [`_declared_bytes(ptx: str, space: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L193) · C901 1
    - [`_ptx_threads(ptx: str) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L198) · C901 1
    - [`_ptx_function(text: str, symbol: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L203) · C901 4
    - [`_read_metadata(raw: bytes) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L218) · C901 2
    - [`_disassemble(path: Path, runner: Callable | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L226) · C901 4
    - [`_sass_sections(sass: str, symbol: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L241) · C901 2
    - [`_program(symbol: str, target: str, paths: Mapping[str, Path], contents: Mapping[str, bytes], meta: Mapping[str, Any], ptx: str, sass: str, root: Path, fallback_warps: int | None) -> CubinProgramFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L249) · C901 5
    - [`_match_entries(symbol: str, entries: Mapping[str, int | None]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L293) · C901 2
    - [`_scan_entry(root: Path, stem: str, paths: Mapping[str, Path], target: str, entries: Mapping[str, int | None] | None, disassemble: bool, runner: Callable | None) -> CubinProgramFacts | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L299) · C901 9
    - [`collect_cubin_facts(cache_dir: str | Path, *, artifact: str | Path | None=None, target: str | None=None, disassemble: bool=False, runner: Callable | None=None, verify_rdata_payload: bool=True) -> CubinFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L332) · C901 5 · Scan cache specializations deterministically, with optional SASS disassembly.
    - [`_evidence_path(path: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L366) · C901 1
    - [`write_cubin_evidence(facts: CubinFacts, output: str | Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L371) · C901 1 · Write a self-contained snapshot of the normalized evidence and its digest.
    - [`load_cubin_evidence(path: str | Path) -> CubinFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L381) · C901 4 · Load a pinned evidence snapshot without accessing the original cache.

    **Internal imports**

    - [`flagmega.analyze.facts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/analyze/diff.py"

    [`src/flagmega/analyze/diff.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L1)

    Compare two static analysis documents by finding identity and program metrics.

    **Functions and methods**

    - [`_subject(document: Mapping[str, Any], side: str) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L27) · C901 3
    - [`_records(value: Any, key: str) -> Sequence[Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L36) · C901 2
    - [`_programs(document: Mapping[str, Any], kind: str) -> dict[tuple[str, int], Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L44) · C901 3
    - [`_metric_delta(before: Any, after: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L58) · C901 1
    - [`_program_deltas(lhs: Mapping[str, Any], rhs: Mapping[str, Any], kind: str) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L66) · C901 3
    - [`diff_analysis_documents(lhs: Mapping[str, Any], rhs: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L81) · C901 2 · Compare documents for the same analysis subject kind.
    - [`_metric_rows(row: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L101) · C901 1
    - [`render_diff_report(diff: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/diff.py#L110) · C901 5 · Render changed metrics and added or removed findings.

    **Internal imports**

    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/analyze/engine.py"

    [`src/flagmega/analyze/engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)

    Rule packs, selection and document assembly.

    **Classes**

    - [`Rule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L35) · One named structural check.
        - Fields `name: str`, `severity: str`, `description: str`, `remedy: str`, `check: RuleCheck`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L44) · C901 3
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L50) · C901 1
    - [`RulePack`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L60) · A named, versioned group of rules over one kind of subject.
        - Fields `name: str`, `version: str`, `description: str`, `rules: tuple[Rule, ...]`, `subject: str = 'artifact'`, `prefix: str = ''`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L70) · C901 4
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L78) · C901 1

    **Functions and methods**

    - [`registered_packs() -> tuple[RulePack, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L88) · C901 1 · Return every built-in pack in registration order.
    - [`select_packs(*, packs: Sequence[str]=(), rules: Sequence[str]=(), subject: str='artifact') -> tuple[RulePack, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L98) · C901 7 · Resolve requested pack/rule names for one subject kind.
    - [`build_ruleset(packs: Sequence[RulePack]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L160) · C901 1
    - [`analysis_subject(facts: ArtifactFacts) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L167) · C901 1 · Identify the analyzed artifact without duplicating its kernel facts.
    - [`ttgir_subject(facts: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L183) · C901 1 · Identify one pinned TTGIR evidence set without duplicating its programs.
    - [`run_analysis(facts: ArtifactFacts, *, packs: Sequence[str]=(), rules: Sequence[str]=()) -> AnalysisDocument`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L197) · C901 1 · Run every selected rule over every kernel and return the document.
    - [`_run_rules(facts: Any, programs: Sequence[Any], subject: Mapping[str, Any], selected: Sequence[RulePack]) -> AnalysisDocument`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L209) · C901 6
    - [`run_ttgir_analysis(facts: Any, *, packs: Sequence[str]=(), rules: Sequence[str]=()) -> AnalysisDocument`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L231) · C901 1 · Run every selected TTGIR rule over every pinned program.
    - [`run_cubin_analysis(facts: CubinFacts, *, packs: Sequence[str]=(), rules: Sequence[str]=()) -> AnalysisDocument`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L243) · C901 1 · Run the selected static microarchitecture rules over the cache facts.
    - [`finding_data(finding: Finding) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L260) · C901 1

    **Internal imports**

    - [`flagmega.analyze.cubin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L1)
    - [`flagmega.analyze.facts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.analyze.packs.cubin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/cubin.py#L1)
    - [`flagmega.analyze.packs.kernel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L1)
    - [`flagmega.analyze.packs.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/ttgir.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/analyze/facts.py"

    [`src/flagmega/analyze/facts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)

    Structural facts about every kernel of an executable artifact.

    **Classes**

    - [`CallFact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L34) · One kernel call inside a generated program.
        - Fields `name: str`, `semantic_op: str | None = None`, `semantic_candidate: str | None = None`, `kernel: str | None = None`, `lowered_from: str | None = None`
        - [`resolved(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L44) · C901 1
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L47) · C901 1
    - [`KernelFact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L58) · One generated program: a kernel in the artifact's launch graph.
        - Fields `entry_symbol: str`, `program_kind: str`, `invocation_kind: str`, `grid: tuple[int, ...]`, `num_warps: int | None`, `maxnreg: int | None`, `requires_grid_wide_sync: bool`, `launches: int`, `calls: tuple[CallFact, ...]`, `functions: tuple[str, ...]`
        - [`resolved_calls(self) -> tuple[CallFact, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L73) · C901 1
        - [`semantic_ops(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L77) · C901 1
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L80) · C901 1
    - [`ArtifactFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L96) · Everything the analysis rules may know about an artifact.
        - Fields `artifact: str`, `target: str`, `entry: str`, `semantic_hash: str`, `manifest_sha256: str`, `codegen_backend: str`, `functions: tuple[str, ...]`, `kernels: tuple[KernelFact, ...]`, `launches: int`, `semantic_ops: Mapping[str, int]`, `program_execution_schema: str | None`, `source_paths: tuple[str, ...] = ()`, `ir_path: str | None = None`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L113) · C901 1

    **Functions and methods**

    - [`_literal_assignment(path: Path, name: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L129) · C901 6 · Read a literal module-level assignment without executing the module.
    - [`_program_declarations(artifact: Path, records: Any, *, single_program: bool=False) -> tuple[dict[str, Mapping[str, Any]], Mapping[str, Any] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L148) · C901 8
    - [`_optional_int(value: Any) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L174) · C901 3
    - [`_function_index(execution: Mapping[str, Any] | None) -> tuple[tuple[str, ...], dict[str, list[str]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L183) · C901 6
    - [`_single_program_events(codegen: Mapping[str, Any]) -> tuple[Mapping[str, Any], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L203) · C901 11 · Walk the generated schedule of an entry and its device callees.
    - [`_call_identities(module) -> dict[str, tuple[str | None, str | None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L238) · C901 3
    - [`_manifest_analysis_scope(manifest: Mapping[str, Any]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L252) · C901 5
    - [`_assemble_facts(artifact, manifest, dispatches, calls_by_node, manifest_sha256) -> ArtifactFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L264) · C901 17
    - [`_ir_literals(path: Path | None) -> tuple[dict, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L386) · C901 8 · Index dispatches and calls from the generated builder syntax.
    - [`_string_literal(node: ast.AST | None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L415) · C901 1
    - [`_static_manifest(artifact: Path) -> tuple[dict, tuple[str, ...], str | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L419) · C901 5
    - [`_published_manifest(artifact: Path) -> tuple[dict, tuple[str, ...], str | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L441) · C901 5
    - [`_published_entry(root: Path, artifact: Path, entry: Mapping) -> tuple[dict, tuple[str, ...], str | None, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L456) · C901 8
    - [`collect_artifact_facts(path: str | Path, *, verify_rdata_payload: bool=True, static_only: bool=False) -> ArtifactFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L493) · C901 2 · Describe artifact kernels. Static queries validate source bytes and parse literals only.

    **Internal imports**

    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.program_sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/program_sources.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)

??? note "src/flagmega/analyze/model.py"

    [`src/flagmega/analyze/model.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)

    Analysis findings as deterministic, comparable data.

    **Classes**

    - [`Finding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L64) · One structural observation produced by one rule.
        - Fields `rule: str`, `severity: str`, `location: Mapping[str, Any] = field(default_factory=dict)`, `evidence: Mapping[str, Any] = field(default_factory=dict)`, `remedy: str = ''`, `fingerprint: str = ''`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L74) · C901 4
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L88) · C901 1
    - [`AnalysisDocument`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L119) · A complete, self-describing analysis of one artifact.
        - Fields `subject: Mapping[str, Any]`, `ruleset: Mapping[str, Any]`, `facts: Mapping[str, Any]`, `findings: tuple[Finding, ...] = ()`
        - [`summary(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L128) · C901 2
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L140) · C901 1
        - [`sha256(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L151) · C901 1

    **Functions and methods**

    - [`jsonable(value: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L25) · C901 4 · Return the stable JSON representation used by documents and hashes.
    - [`canonical_json(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L37) · C901 1 · Serialize ``value`` so equal facts always produce equal bytes.
    - [`digest(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L49) · C901 1
    - [`finding_fingerprint(rule: str, location: Mapping[str, Any], evidence: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L53) · C901 1 · Identify one finding by its rule and structural evidence only.
    - [`ordered_findings(findings: Sequence[Finding]) -> tuple[Finding, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L99) · C901 2 · Sort findings by severity, rule and location, dropping exact repeats.

??? note "src/flagmega/analyze/packs/__init__.py"

    [`src/flagmega/analyze/packs/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/__init__.py#L1)

    Landing zone for analysis rule packs; each pack is its own module.

??? note "src/flagmega/analyze/packs/cubin.py"

    [`src/flagmega/analyze/packs/cubin.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/cubin.py#L1)

    Static instruction and resource checks for NVIDIA Triton programs.

    **Functions and methods**

    - [`_rule(slug: str, severity: str, description: str, remedy: str, fields: tuple[str, ...], predicate: Callable[[CubinProgramFacts], bool]) -> Rule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/cubin.py#L14) · C901 3

    **Internal imports**

    - [`flagmega.analyze.cubin`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/cubin.py#L1)
    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)

??? note "src/flagmega/analyze/packs/kernel.py"

    [`src/flagmega/analyze/packs/kernel.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L1)

    Kernel-level rules: one artifact program is one operator.

    **Functions and methods**

    - [`_is_pointwise(call: CallFact) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L41) · C901 1
    - [`_is_reduce(call: CallFact) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L51) · C901 1
    - [`_is_concat(call: CallFact) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L61) · C901 1
    - [`_is_slice(call: CallFact) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L67) · C901 1
    - [`_location(kernel: KernelFact) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L73) · C901 1
    - [`_evidence(kernel: KernelFact, calls: Sequence[CallFact], **extra: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L77) · C901 1
    - [`_standalone(kernel: KernelFact, predicate) -> tuple[CallFact, ...] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L88) · C901 3 · Return the kernel's calls when all of them satisfy ``predicate``.
    - [`_concat_findings(facts: ArtifactFacts, kernel: KernelFact) -> Sequence[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L98) · C901 2
    - [`_slice_findings(facts: ArtifactFacts, kernel: KernelFact) -> Sequence[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L117) · C901 2
    - [`_standalone_elementwise_findings(facts: ArtifactFacts, kernel: KernelFact) -> Sequence[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L135) · C901 2
    - [`_standalone_reduce_findings(facts: ArtifactFacts, kernel: KernelFact) -> Sequence[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/kernel.py#L155) · C901 2

    **Internal imports**

    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.facts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)

??? note "src/flagmega/analyze/packs/ttgir.py"

    [`src/flagmega/analyze/packs/ttgir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/ttgir.py#L1)

    TTGIR rules: layout changes the compiler pays for inside one program.

    **Functions and methods**

    - [`_convert_layout_findings(facts: TtgirFacts, program: TtgirProgramFacts) -> Sequence[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/packs/ttgir.py#L31) · C901 2

    **Internal imports**

    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.analyze.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)

??? note "src/flagmega/analyze/report.py"

    [`src/flagmega/analyze/report.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L1)

    Human-readable rendering of an analysis document.

    **Functions and methods**

    - [`_evidence_text(evidence: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L14) · C901 1
    - [`render_cubin_report(document: AnalysisDocument) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L18) · C901 3 · Render program resources, instruction counts and structural findings.
    - [`render_report(document: AnalysisDocument) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L45) · C901 6 · Render a stable Markdown report of one analysis document.
    - [`render_ttgir_report(document: AnalysisDocument) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/report.py#L102) · C901 8 · Render a stable Markdown report of one TTGIR analysis document.

    **Internal imports**

    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)

??? note "src/flagmega/analyze/ttgir.py"

    [`src/flagmega/analyze/ttgir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)

    Collect and pin Triton TTGIR dumps for every program of an artifact.

    **Classes**

    - [`ConvertLayoutOp`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L52) · One ``ttg.convert_layout`` operation in a pinned TTGIR dump.
        - Fields `in_layout: str`, `out_layout: str`, `line: int`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L59) · C901 1
    - [`TtgirProgramFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L158) · One artifact program with the layout changes its TTGIR performs.
        - Fields `symbol: str`, `sha256: str`, `target: str`, `num_warps: int | None`, `specializations: int`, `convert_layouts: tuple[ConvertLayoutOp, ...]`
        - [`convert_layout_count(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L169) · C901 1
        - [`transitions(self) -> tuple[dict[str, Any], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L173) · C901 2
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L183) · C901 1
    - [`TtgirFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L197) · The parsed primary dump of every program in one pinned evidence set.
        - Fields `evidence: str`, `artifact: str`, `manifest_sha256: str`, `target: str`, `triton_target: str | None`, `programs: tuple[TtgirProgramFacts, ...]`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L207) · C901 1
    - [`_PinnedEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L229)
        - Fields `symbol: str`, `path: Path`, `sha256: str`, `target: str`, `num_warps: int | None`, `primary: bool`
    - [`TtgirDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L366) · One TTGIR file discovered in a Triton dump directory.
        - Fields `symbol: str`, `source: str`, `sha256: str`, `target: str`, `num_warps: int | None`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L375) · C901 1
    - [`TtgirEntry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L386) · One pinned specialization of one program entry.
        - Fields `symbol: str`, `source: str`, `sha256: str`, `target: str`, `num_warps: int | None`, `primary: bool = False`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L396) · C901 1
    - [`TtgirEvidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L408) · Every program of one artifact with at least one collected dump.
        - Fields `artifact: str`, `manifest_sha256: str`, `target: str`, `triton_target: str | None`, `entries: tuple[TtgirEntry, ...]`, `dump_dir: str = field(default='', repr=False, compare=False)`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L418) · C901 1

    **Functions and methods**

    - [`triton_target(target: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L29) · C901 4 · Map an artifact target name onto the Triton backend target string.
    - [`supports_ttgir(target: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L42) · C901 1 · Whether this target uses Triton GPU IR for its compiled kernels.
    - [`_balanced(text: str, start: int, opener: str, closer: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L63) · C901 5 · Return the index just past the closer matching ``text&#91;start&#93;``.
    - [`_tensor_layout(type_text: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L81) · C901 5 · Return the layout suffix of a ``tensor&lt;shape x dtype, layout&gt;`` type.
    - [`parse_convert_layouts(text: str) -> tuple[ConvertLayoutOp, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L98) · C901 16 · Parse every ``ttg.convert_layout`` of one TTGIR module, in source order.
    - [`_nonempty(value: Any, name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L222) · C901 2
    - [`_pinned_entries(root: Path, manifest: Mapping[str, Any]) -> dict[str, list[_PinnedEntry]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L238) · C901 10
    - [`collect_ttgir_facts(evidence_dir: str | Path) -> TtgirFacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L277) · C901 15 · Parse the pinned primary dump of every program, verifying its bytes.
    - [`require_matching_artifact(facts: TtgirFacts, artifact_facts: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L355) · C901 2 · Bind pinned evidence to the build's manifest digest.
    - [`_parse_dump(path: Path, dump_dir: Path) -> TtgirDump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L429) · C901 3
    - [`collect_ttgir_dumps(dump_dir: str | Path) -> tuple[TtgirDump, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L447) · C901 4 · Discover every TTGIR file below ``dump_dir`` in a stable order.
    - [`_program_symbols(manifest: Mapping[str, Any]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L462) · C901 13
    - [`_require_ttgir_target(target: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L489) · C901 2
    - [`collect_ttgir_evidence(artifact: str | Path, dump_dir: str | Path, *, symbols: Sequence[str]=()) -> TtgirEvidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L494) · C901 10 · Match dumps to every program the artifact launches, or fail.
    - [`write_ttgir_evidence(evidence: TtgirEvidence, output: str | Path, *, dump_dir: str | Path | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L560) · C901 5 · Copy pinned TTGIR bytes into ``output`` and write their manifest.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/cli.py"

    [`src/flagmega/cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1)

    Stable human/agent command-line interface for FlagMega.

    **Functions and methods**

    - [`_parser() -> argparse.ArgumentParser`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L56) · C901 2
    - [`_json_option(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L370) · C901 1
    - [`_stage_evidence_option(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L374) · C901 1
    - [`_codegen_option(parser: argparse.ArgumentParser, *, default_backend: str | None='triton', include_cpp_executable_options: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L382) · C901 3
    - [`_import_options(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L412) · C901 1
    - [`_bucket_options(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L430) · C901 1
    - [`_compiler_options(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L436) · C901 1
    - [`_options(args: argparse.Namespace, module: IRModule | None=None) -> CompileOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L477) · C901 2
    - [`_summary(module: IRModule) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L501) · C901 1
    - [`_selection_points(module: IRModule) -> list[dict[str, object]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L517) · C901 1
    - [`_handle_verify(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L531) · C901 1
    - [`_handle_inspect(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L536) · C901 1
    - [`_handle_schedule(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L553) · C901 1
    - [`_handle_diff(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L575) · C901 1
    - [`_handle_candidates(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L600) · C901 1
    - [`_handle_select(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L610) · C901 1
    - [`_bucket_index(args: argparse.Namespace, module: IRModule) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L622) · C901 6
    - [`_read_import_buckets(specification: str | None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L639) · C901 5
    - [`_import_from_args(args: argparse.Namespace) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L657) · C901 7
    - [`_handle_import(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L680) · C901 3
    - [`_handle_stage(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L700) · C901 1
    - [`_handle_compile(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L719) · C901 15
    - [`_handle_artifact_verify(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L831) · C901 5
    - [`_handle_artifact_refresh(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L868) · C901 1
    - [`_handle_artifact_run(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L881) · C901 13
    - [`_handle_artifact_precompile_cubins(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L962) · C901 1
    - [`_handle_artifact_export_serve(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L971) · C901 7
    - [`_handle_artifact_build_hexagon(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1006) · C901 5
    - [`_handle_artifact_publish(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1048) · C901 3
    - [`_run(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1079) · C901 2
    - [`_rdata_cache_dir(args: argparse.Namespace, checkpoint: Checkpoint | None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1087) · C901 4 · Resolve an explicit cache, the job cache, or the artifact-local default.
    - [`_artifact_run_rank() -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1106) · C901 3 · Return the torchrun rank when the CLI is launched in distributed mode.
    - [`_run_raw_tir_artifact(runtime, inputs, torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1119) · C901 5
    - [`_initialize_gcu_device(torch)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1142) · C901 2 · Import torch_gcu before ``artifact run`` deserializes inputs to GCU.
    - [`_artifact_run_device(requested: str, torch) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1159) · C901 10 · Resolve the default accelerator device to each torchrun worker's local rank.
    - [`_analysis_output(args: argparse.Namespace, command: str, key: str, data: dict, report: str, **fields)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1201) · C901 2
    - [`_run_analysis_cubin(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1210) · C901 2
    - [`_run_analysis_diff(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1225) · C901 3
    - [`_run_analyze(args: argparse.Namespace) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1238) · C901 12
    - [`_ok(command: str, **fields: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1328) · C901 1
    - [`_json_value(value: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1332) · C901 7 · Convert frozen IR values to the stable, plain CLI JSON boundary.
    - [`_exit_code(error: BaseException) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1374) · C901 8
    - [`main(argv: Sequence[str] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/cli.py#L1392) · C901 10

    **Internal imports**

    - [`flagmega.abi.native.cpu_policy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/cpu_policy.py#L1)
    - [`flagmega.abi.package.runtime_binding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/package/runtime_binding.py#L1)
    - [`flagmega.abi.programs.schedule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/schedule.py#L1)
    - [`flagmega.analyze`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1)
    - [`flagmega.analyze.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)
    - [`flagmega.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)
    - [`flagmega.artifacts.multi_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/multi_bucket.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.codegen.cpp.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1)
    - [`flagmega.codegen.cpp.operator_profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/operator_profile.py#L1)
    - [`flagmega.compiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.hosting`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L1)
    - [`flagmega.hosting.compiler_host`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1)
    - [`flagmega.hosting.hexagon_build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L1)
    - [`flagmega.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/__init__.py#L1)
    - [`flagmega.importer.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.lint.command`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L1)
    - [`flagmega.optimize.cli`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1)
    - [`flagmega.optimize.stage_ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L1)
    - [`flagmega.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)
    - [`flagmega.query.command`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L1)
    - [`flagmega.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.module`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/module.py#L1)
    - [`flagmega.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L1)
    - [`flagmega.serving.arm_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1)
    - [`flagmega.serving.hexagon_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)
    - [`flagmega.serving.publish`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L1)
    - [`flagmega.serving.serve_export`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L1)
    - [`flagmega.serving.server`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1)
    - [`flagmega.stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1)
    - [`flagmega.targets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/compiler.py"

    [`src/flagmega/compiler.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L1)

    Interruptible FlagMega compiler orchestration.

    **Classes**

    - [`CompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L66)
        - Fields `module: IRModule`, `reports: tuple[StageReport, ...]`, `checkpoint: Path | None = None`, `diagnostics: DiagnosticSession | None = None`
    - [`CompiledBucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L74)
        - Fields `spec: ShapeBucketSpec`, `result: CompileResult`
        - [`module(self) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L79) · C901 1
    - [`MultiBucketCompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L84)
        - Fields `buckets: tuple[CompiledBucket, ...]`, `declaration: Mapping[str, object] | None`, `anchor_bucket_id: str`, `locked_constant_chip_sbps: Mapping[str, ChipShardingSignature] | None`, `pinned_readonly_plan: PinnedReadonlyPlan | None`, `source_module: IRModule`
        - [`anchor(self) -> CompiledBucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L93) · C901 1
    - [`Compiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L97)
        - [`__init__(self, options: CompileOptions | None=None, *, host: CompilerHost | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L98) · C901 1
        - [`target(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L104) · C901 1
        - [`_verify_bufferize_level(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L107) · C901 2
        - [`run_stage(self, module: IRModule, stage_name: str, *, plan: SelectionPlan | None=None, output: str | Path | None=None) -> CompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L117) · C901 4
        - [`_select_shape_bucket_segment(self, module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L166) · C901 5 · Apply ``CompileOptions.shape_bucket_segment`` to the declaration.
        - [`compile(self, module: IRModule, *, stop_after: str | None=None, on_boundary: Callable[[IRModule], None] | None=None) -> CompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L193) · C901 1
        - [`compile_buckets(self, module: IRModule, *, buckets: Sequence[int | str] | None=None, stop_after: str | None=None, share_readonly: bool=True, on_boundary: Callable[[IRModule], None] | None=None) -> MultiBucketCompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L199) · C901 16 · Compile interval variants, sharing the anchor layout by default.
        - [`_compile_specialized_buckets(self, module, declaration, specs, anchor, on_boundary)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L309) · C901 5
        - [`_requested_buckets(self, module, specs, buckets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L336) · C901 6
        - [`_compile(self, module, *, stop_after, on_boundary, locked_constant_chip_sbps=None, pinned_readonly_plan=None, preserve_sharded_views=False) -> CompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L351) · C901 18
        - [`_schedule_pipeline_members(self, members, session, pass_manager, stop_stages, simulated_stage, stage_options)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L457) · C901 5
        - [`compile_checkpoint(self, input_path: str | Path, *, output: str | Path | None=None, stop_after: str | None=None) -> CompileResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L483) · C901 2

    **Functions and methods**

    - [`_compile_entry(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L49) · C901 2
    - [`_profile_entry(module: IRModule) -> IRModule`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L57) · C901 2

    **Internal imports**

    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.hosting`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.leaves`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/leaves.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.schemas.pinned_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/pinned_readonly.py#L1)
    - [`flagmega.ir.schemas.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/shape_bucket.py#L1)
    - [`flagmega.ir.types.chip_sharding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/chip_sharding.py#L1)
    - [`flagmega.ir.types.dim_expr`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/types/dim_expr.py#L1)
    - [`flagmega.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)
    - [`flagmega.passes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/__init__.py#L1)
    - [`flagmega.passes.core.bucket_readonly`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/bucket_readonly.py#L1)
    - [`flagmega.passes.core.shape_bucket`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/shape_bucket.py#L1)
    - [`flagmega.passes.distributed.pass_driver`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/pass_driver.py#L1)
    - [`flagmega.passes.distributed.search.proposal_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/distributed/search/proposal_analysis.py#L1)
    - [`flagmega.rules`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/__init__.py#L1)
    - [`flagmega.rules.neutral.algebraic.fold_singleton_gather`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/rules/neutral/algebraic/fold_singleton_gather.py#L1)
    - [`flagmega.selection`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/selection.py#L1)

??? note "src/flagmega/export/__init__.py"

    [`src/flagmega/export/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/__init__.py#L1)

    Exports of FlagMega programs for other runtimes (ggml_cpu: the ggml-flagos cpu-aarch64 provider).

??? note "src/flagmega/export/ggml_cpu.py"

    [`src/flagmega/export/ggml_cpu.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L1)

    Export FlagMega CPU (cpu-worker/v1 C++ package) programs for the ggml-flagos cpu-aarch64 provider.

    **Functions and methods**

    - [`tensor_desc(t)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L47) · C901 5
    - [`artifact_dir(path: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L64) · C901 1
    - [`program_records(art: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L69) · C901 13 · (library, sha256, execution policy, workers, rdata bytes, image sha256,
    - [`export(programs: list[str | Path], share_map: str | Path, out: str | Path) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L118) · C901 10
    - [`main(argv=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/ggml_cpu.py#L165) · C901 1

    **Internal imports**

    - [`flagmega.abi.native.ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/ggml.py#L1)

??? note "src/flagmega/export/shared_weights.py"

    [`src/flagmega/export/shared_weights.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L1)

    One physical copy of the weights between llama.cpp and FlagMega's CPU programs.

    **Classes**

    - [`GgufTensor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L48)
        - Fields `name: str`, `ne: tuple[int, ...]`, `offset: int`, `nbytes: int`
    - [`SharedView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L56)
        - Fields `name: str`, `rdata_offset: int`, `nb1: int`, `nb2: int`, `nb3: int`, `gguf_offset: int`, `gguf_nbytes: int`

    **Functions and methods**

    - [`read_gguf_tensors(path: str | Path) -> list[GgufTensor]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L69) · C901 2
    - [`read_image_index(artifact: str | Path) -> tuple[Path, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L80) · C901 5
    - [`_memmap(path: Path) -> np.ndarray`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L96) · C901 1
    - [`_equal(a: np.ndarray, b: np.ndarray) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L100) · C901 4
    - [`_expert_layers(tensors: list[GgufTensor]) -> dict[str, tuple[GgufTensor, GgufTensor, GgufTensor]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L113) · C901 4
    - [`_match_expert_bank(gate, up, down, image, entries, gguf) -> list[SharedView] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L126) · C901 5 · Locate the packed bank of one layer and verify all its bytes.
    - [`_contiguous_view(t: GgufTensor, rdata_offset: int) -> SharedView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L160) · C901 1
    - [`build_share_map(artifact: str | Path, gguf_path: str | Path, *, log=print) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L167) · C901 9
    - [`write_share_map(result: dict, out: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L225) · C901 3
    - [`meminfo() -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L241) · C901 3 · /proc/meminfo in kB (empty off Linux).
    - [`mount_of(path: str | Path) -> tuple[str, str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L254) · C901 3 · (mount point, fs type, options) of the mount holding ``path``.
    - [`check_huge_tmpfs(path: str | Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L267) · C901 3
    - [`stage_artifact(artifact: str | Path, tmpfs_dir: str | Path, *, log=print) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L279) · C901 4
    - [`_copy_presized(src, dst)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L310) · C901 4 · Copy with the destination sized up front.
    - [`main(argv=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/export/shared_weights.py#L335) · C901 3

    **Internal imports**

    - [`flagmega.abi.native.ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/ggml.py#L1)

??? note "src/flagmega/hosting/__init__.py"

    [`src/flagmega/hosting/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L1)

    Compiler host, registration and per-invocation state.

    **Functions and methods**

    - [`__getattr__(name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/__init__.py#L16) · C901 2

    **Internal imports**

    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)

??? note "src/flagmega/hosting/compiler_host.py"

    [`src/flagmega/hosting/compiler_host.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1)

    Assembly and target construction for compiler sessions.

    **Classes**

    - [`TargetRegistration`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L30)
        - Fields `name: str`, `factory: Callable[[TargetBuildContext], Target]`
    - [`CompilerHost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L35)
        - [`__init__(self, *, pipeline_groups: tuple[PipelineGroup, ...]=PIPELINE_GROUPS) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L36) · C901 1
        - [`create_default(cls) -> CompilerHost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L47) · C901 4
        - [`register_dialect(self, spec: DialectSpec) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L65) · C901 3
        - [`register_importer(self, spec: ModelImporterSpec) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L73) · C901 1
        - [`register_stage(self, stage: Stage) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L76) · C901 1
        - [`register_target(self, name: str, factory: Callable[[TargetBuildContext], Target]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L79) · C901 2
        - [`register_codegen_backend(self, backend: CodegenBackend) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L84) · C901 1
        - [`register_topology(self, name: str, topology: object) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L87) · C901 2
        - [`create_session(self, options: CompileOptions, module: IRModule | None=None) -> CompileSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L92) · C901 5

    **Functions and methods**

    - [`default_compiler_host() -> CompilerHost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L125) · C901 1
    - [`_build_registered_target(context: TargetBuildContext) -> Target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L129) · C901 18
    - [`builtin_tir_backend_services()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L180) · C901 1
    - [`builtin_capability_snapshot(architecture)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L186) · C901 3 · Resolve the physical ABI for legacy IR that predates capability snapshots.

    **Internal imports**

    - [`flagmega.codegen.cpp.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/backend.py#L1)
    - [`flagmega.codegen.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L1)
    - [`flagmega.codegen.triton.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/backend.py#L1)
    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.dialects`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/dialects/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.hosting.session`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L1)
    - [`flagmega.importer.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/model.py#L1)
    - [`flagmega.importer.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/core/registry.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)
    - [`flagmega.passes.core.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L1)
    - [`flagmega.stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1)
    - [`flagmega.targets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1)
    - [`flagmega.targets.core.topology`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/core/topology.py#L1)
    - [`flagmega.targets.ftt.pyftt`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/ftt/pyftt.py#L1)

??? note "src/flagmega/hosting/hexagon_build.py"

    [`src/flagmega/hosting/hexagon_build.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L1)

    Compile a GGUF model into one Hexagon library that the ggml-flagos provider loads.

    **Classes**

    - [`ModelSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L159) · One model file of models/. Unknown and missing fields are errors.
        - Fields `name: str`, `library: str`, `importer: str`, `layers: int`, `parts: tuple[tuple[int, ...], ...]`, `host_embedding: bool`, `host_output: bool`, `cpu_tensors: tuple[str, ...]`, `context: int`, `prefill_sizes: tuple[int, ...]`, `numerics: dict[str, str]`, `max_chunk_mib: int`
        - [`load(cls, path: Path) -> ModelSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L176) · C901 1
        - [`parse(cls, data: dict) -> ModelSpec`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L180) · C901 7
        - [`check_context(context: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L202) · C901 2
        - [`role(self, index: int) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L206) · C901 2 · The importer's ``part``. With the output on the CPU no part computes logits.

    **Functions and methods**

    - [`gguf_fingerprint(gguf_path: Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L40) · C901 2
    - [`_program_build_inputs(spec: ModelSpec, gguf_fp: dict[str, Any], index: int, *, target: str, context: int, phase: str, tokens: int) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L51) · C901 1
    - [`_part_build_inputs(spec: ModelSpec, gguf_fp: dict[str, Any], index: int, *, target: str, context: int, prefill: list[int]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L78) · C901 1
    - [`library_build_inputs(spec: ModelSpec, gguf_path: Path, *, target: str, context: int, prefill: list[int] | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L107) · C901 1
    - [`_read_stamp(path: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L133) · C901 3
    - [`_provider_digests(directory: Path) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L143) · C901 1
    - [`_cached_provider_digests(directory: Path, inputs: dict[str, Any]) -> dict[str, str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L147) · C901 3
    - [`import_part(spec: ModelSpec, checkpoint, index: int, *, phase: str, tokens: int, context: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L214) · C901 1
    - [`_artifact_is_valid(program_dir: Path, *, cpp_backend) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L226) · C901 2 · Return True when ``program_dir`` passes FlagMega's artifact verification.
    - [`_relink_prefill_weights(decode_weights: Path, weights: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L238) · C901 5 · Hardlink ``weights`` to ``decode_weights`` before verifying a cached prefill artifact.
    - [`render(spec: ModelSpec, checkpoint, out: Path, *, target: str, context: int, prefill: list[int], force: bool, parts: list[int] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L254) · C901 5
    - [`load_program_ir_module(program_dir: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L301) · C901 4 · Load and verify the compiled bufferized IR module of a Hexagon part artifact (without requiring rdata.bin).
    - [`split_weights(spec: ModelSpec, gguf, out: Path, prefill: list[int], parts: list[int] | None=None) -> tuple[list[Path], list[Path]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L320) · C901 3 · ``(chunked C++ sources in program order, chunk list of each part)``.
    - [`build(spec: ModelSpec, gguf_path: Path, out: Path, *, target: str, context: int | None=None, force: bool=False, keep_weights: bool=False) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L348) · C901 7 · Build ``out/&lt;library&gt;`` and the manifests beside it; returns the library.
    - [`main(argv: list[str] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_build.py#L423) · C901 2

    **Internal imports**

    - [`flagmega.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.codegen.cpp.build`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/build.py#L1)
    - [`flagmega.codegen.cpp.hexagon_chunks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1)
    - [`flagmega.codegen.cpp.renderer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/renderer.py#L1)
    - [`flagmega.compiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/compiler.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.hosting.compiler_host`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1)
    - [`flagmega.hosting.hexagon_provider`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L1)
    - [`flagmega.importer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/importer/__init__.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)

??? note "src/flagmega/hosting/hexagon_provider.py"

    [`src/flagmega/hosting/hexagon_provider.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L1)

    Export a FlagMega Hexagon build for ggml (the ggml-flagos Hexagon provider): one manifest per part.

    **Classes**

    - [`GgufFile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L63) · GGUF metadata and raw tensor byte ranges backed by ``flagmega.io.checkpoint_storage.GgufStorage``.
        - [`__init__(self, path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L66) · C901 4
        - [`sha256(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L84) · C901 1 · The file's SHA-256 (cached and stat-validated by ``GgufStorage``).
        - [`value(self, key, default=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L88) · C901 1
        - [`read(self, name, off, n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L91) · C901 1

    **Functions and methods**

    - [`sample_crc(read, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L95) · C901 1
    - [`file_crc(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L102) · C901 2
    - [`rdata_entries(artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L111) · C901 1 · (offset, nbytes) of the artifact's rdata entries, sorted; the image path; and the index.
    - [`rdata_identity(artifact, manifest)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L121) · C901 3 · What the programs of a part must share: the rdata pool's bytes. A v3 index's digest is the image's; a v5
    - [`_is_identity_transforms(transforms, nbytes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L142) · C901 6
    - [`_validate_tensor_pieces(gguf, by_tensor, where)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L158) · C901 7
    - [`declared_names(gguf, index, where)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L185) · C901 11 · rdata offset -&gt; GGUF tensor name for every weight the index declares (v5 programs). Each GGUF tensor must be
    - [`coalesce_declared(gguf, entries, declared)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L233) · C901 5 · Combine contiguous virtual-slice rdata entries belonging to the same declared GGUF tensor.
    - [`name_entries(gguf, entries, image)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L257) · C901 7 · Each rdata entry's GGUF tensor (a tensor of that size, within the GGUF's alignment padding, whose bytes equal
    - [`read_chunks(path, total)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L280) · C901 2 · A recorded chunk list (lines "lo hi"): contiguous from 0 to the padded rdata end (total).
    - [`library_chunks(library)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L289) · C901 5 · Return the rdata chunk table compiled into the library (64-bit little-endian words:
    - [`_tensor_raw_bytes(tensor) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L309) · C901 1
    - [`program_args(artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L316) · C901 9 · Launch arguments of an artifact in signature order: ``(name, kind, init_bytes_or_none, nbytes, role)``.
    - [`write_outputs(out, files)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L390) · C901 2 · Write each file to a .tmp and rename it over the old one, never in place: a build copied with hard links
    - [`record_library(manifest, library)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L399) · C901 1 · Write the library's CRC-32 and size into a manifest exported before the library was built.
    - [`_resolve_part_chunks(decode, library, chunks_path, named, total)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L407) · C901 8
    - [`_collect_program_records(decode, artifacts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L430) · C901 9
    - [`export_part(gguf, build, libdir, part, sizes, kv_layout, library_path=None, chunks_path=None, decode_name=None, prefill_names=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L460) · C901 9
    - [`main(argv=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/hexagon_provider.py#L532) · C901 2

    **Internal imports**

    - [`flagmega.abi.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)
    - [`flagmega.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)
    - [`flagmega.artifacts.rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/rdata.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.codegen.cpp.hexagon_chunks`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/cpp/hexagon_chunks.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.checkpoint_storage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/checkpoint_storage.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)

??? note "src/flagmega/hosting/runtime_host.py"

    [`src/flagmega/hosting/runtime_host.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L1)

    Compose device HALs and executable package adapters.

    **Classes**

    - [`RuntimeHost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L22)
        - [`__init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L23) · C901 1
        - [`create_default(cls, *, packages: RuntimePackageRegistry | None=None) -> 'RuntimeHost'`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L28) · C901 4
        - [`register_hal(self, hal: DeviceHal) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L53) · C901 1
        - [`resolve_hal(self, target: str) -> DeviceHal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L56) · C901 3
        - [`load(self, path: str | Path, *, device: str | None=None, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L62) · C901 2

    **Functions and methods**

    - [`_verification_head(runtime)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L70) · C901 9
    - [`default_runtime_host() -> RuntimeHost`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/runtime_host.py#L123) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.hosting.verify_head`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L1)
    - [`flagmega.runtime.backends.cpp.platforms.spacemit.k3.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/platforms/spacemit/k3/runtime.py#L1)
    - [`flagmega.runtime.backends.cpp.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/cpp/runtime.py#L1)
    - [`flagmega.runtime.backends.triton.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/runtime.py#L1)
    - [`flagmega.runtime.core.loader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/loader.py#L1)
    - [`flagmega.runtime.core.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/registry.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)

??? note "src/flagmega/hosting/session.py"

    [`src/flagmega/hosting/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L1)

    One immutable compiler invocation.

    **Classes**

    - [`CompileSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L22)
        - Fields `host: CompilerHost`, `options: CompileOptions`, `target: Target`, `codegen_backend: CodegenBackend | None`, `diagnostics: DiagnosticSession`
        - [`resolve_stage(self, name: str) -> Stage`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L29) · C901 1
        - [`expand_group(self, group: PipelineGroup) -> tuple[PipelinePass, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/session.py#L32) · C901 1

    **Internal imports**

    - [`flagmega.contracts.codegen`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/codegen.py#L1)
    - [`flagmega.contracts.target`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/contracts/target.py#L1)
    - [`flagmega.diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/__init__.py#L1)
    - [`flagmega.hosting.compiler_host`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/compiler_host.py#L1)
    - [`flagmega.options`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)
    - [`flagmega.passes.core.pipeline`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/passes/core/pipeline.py#L1)
    - [`flagmega.stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1)

??? note "src/flagmega/hosting/verify_head.py"

    [`src/flagmega/hosting/verify_head.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L1)

    Triton-free SM120 external verification head launcher backed by precompiled cubins.

    **Classes**

    - [`HeadM8Workspace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L24) · Bases `NamedTuple`
        - Fields `codes: torch.Tensor`, `stats: torch.Tensor`, `threshold: torch.Tensor`, `screened_rows: torch.Tensor`, `screened_count: torch.Tensor`, `upper: torch.Tensor`, `final_count: torch.Tensor`, `result: torch.Tensor`, `screened_upper: torch.Tensor`, `block_best_row: torch.Tensor`, `seed_best_value: torch.Tensor`, `seed_best_row: torch.Tensor`, `partial_value: torch.Tensor`, `partial_row: torch.Tensor`, `partial_count: torch.Tensor`

    **Functions and methods**

    - [`head_plane_views(packed)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L42) · C901 2 · View the existing dp4a_3_3_2 byte stream as its five word planes.
    - [`head_m8_workspace(x, n)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L52) · C901 1 · Allocate graph-capture-safe scratch, with room for every candidate on ties.
    - [`_load_head_kernel(name: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L76) · C901 2
    - [`launch_screened_head_m8(x, planes, weight_scales, seeds, scratch, *, result_out=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L85) · C901 3 · Run the lossless screened head via precompiled direct cubins if bundled, else Triton.
    - [`materialize_verify_logits(x, planes, scales, out)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/hosting/verify_head.py#L194) · C901 1 · Evaluate one row via precompiled direct cubin if bundled, else Triton.

    **Internal imports**

    - [`flagmega.codegen.triton.microkernels.quantized.platforms.nvidia.sm120.verify_dense_m8`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/triton/microkernels/quantized/platforms/nvidia/sm120/verify_dense_m8.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)

??? note "src/flagmega/lint/__init__.py"

    [`src/flagmega/lint/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L1)

    Deterministic source checks shared by the CLI and optimization gates.

    **Functions and methods**

    - [`_selected_rules(packs: Iterable[str], rules: Iterable[str]) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L60) · C901 2
    - [`_read_sources(root: Path) -> tuple[dict[str, PythonSource], list[Finding]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L70) · C901 4
    - [`_check(root: Path, rules: tuple[str, ...], changed: set[Path]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L86) · C901 2
    - [`evaluate_lint_gate(repo_root: Path | None=None, *, packs: Iterable[str]=(), rules: Iterable[str]=(), changed_only: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L113) · C901 3 · Run selected rules and return a stable, JSON-ready gate receipt.

    **Internal imports**

    - [`flagmega.lint.architecture`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L1)
    - [`flagmega.lint.hygiene`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L1)
    - [`flagmega.lint.layers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)
    - [`flagmega.lint.safety`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.static`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L1)
    - [`flagmega.lint.style`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/style.py#L1)
    - [`flagmega.lint.taxonomy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)

??? note "src/flagmega/lint/architecture.py"

    [`src/flagmega/lint/architecture.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L1)

    Purity and plugin checks that go beyond import direction.

    **Functions and methods**

    - [`name_of(node: ast.AST) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L27) · C901 3
    - [`_branch_terms(node: ast.AST) -> Iterator[ast.AST]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L35) · C901 6
    - [`_backend_branch(node: ast.AST) -> Iterator[tuple[int, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L47) · C901 3
    - [`_concrete_method(method: ast.FunctionDef | ast.AsyncFunctionDef) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L54) · C901 3
    - [`check_purity(sources: Mapping[str, PythonSource], source_root: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L71) · C901 4
    - [`_check_pure_source(source: PythonSource) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L83) · C901 12
    - [`_core_declaration(node: ast.AST) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L119) · C901 5
    - [`_evaluation_dispatch(method: ast.FunctionDef | ast.AsyncFunctionDef) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L131) · C901 1
    - [`check_plugins(sources: Mapping[str, PythonSource]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L138) · C901 11
    - [`_declares_member(node: ast.stmt, name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L166) · C901 3
    - [`_legacy_target_call(module: str, node: ast.Call) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L174) · C901 2
    - [`check_runtime(sources: Mapping[str, PythonSource]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L186) · C901 7
    - [`_runtime_structure(source: PythonSource) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L206) · C901 10

    **Internal imports**

    - [`flagmega.lint.layers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)
    - [`flagmega.lint.safety`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

??? note "src/flagmega/lint/cache.py"

    [`src/flagmega/lint/cache.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L1)

    Content-addressed cache for successful source parsing results.

    **Classes**

    - [`ParseCache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L16) · Cache per-file parse facts, so an edit invalidates just its own inputs.
        - [`__init__(self, root: Path, kind: str, version: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L19) · C901 3
        - [`get(self, path: Path, text: str) -> tuple[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L31) · C901 2
        - [`put(self, path: Path, digest: str, value: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L40) · C901 1
        - [`save(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L43) · C901 4

??? note "src/flagmega/lint/command.py"

    [`src/flagmega/lint/command.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L1)

    The lint command can start without loading the compiler or runtime CLI.

    **Functions and methods**

    - [`add_options(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L18) · C901 1
    - [`run(args: argparse.Namespace) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L25) · C901 7
    - [`_describe_error(error: Exception) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L51) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.lint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L1)

??? note "src/flagmega/lint/hygiene.py"

    [`src/flagmega/lint/hygiene.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L1)

    Check module names, import hooks and source layout.

    **Functions and methods**

    - [`_package_bindings(source: PythonSource) -> Iterator[tuple[int, str, str | None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L39) · C901 11
    - [`_check_shadows(sources: Mapping[str, PythonSource]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L64) · C901 6
    - [`_check_meta_path(source: PythonSource) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L84) · C901 8
    - [`_mutates_meta_path(node, sys_module, meta_path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L108) · C901 6
    - [`_check_template_imports(path: Path, source_root: Path, modules: set[str]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L126) · C901 7
    - [`check_hygiene(sources: Mapping[str, PythonSource], source_root: Path, changed: set[Path]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/hygiene.py#L153) · C901 6

    **Internal imports**

    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.taxonomy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)

??? note "src/flagmega/lint/layers.py"

    [`src/flagmega/lint/layers.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)

    Static dependency policy for FlagMega's seven architectural layers.

    **Functions and methods**

    - [`matches_module(name: str, prefix: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L20) · C901 1
    - [`_dialect_root(parts: list[str]) -> tuple[str, bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L86) · C901 1
    - [`classify_module(module_name: str) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L92) · C901 11
    - [`_rule_violation(source: str, target: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L122) · C901 9
    - [`_layer_edge(source: str, target: str, source_layer: str, source_domain: str, target_layer: str, target_domain: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L147) · C901 12
    - [`_runtime_edge(target: str, layer: str, domain: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L177) · C901 4
    - [`_plugin_edge(source: str, target: str, source_domain: str, target_layer: str, target_domain: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L187) · C901 5
    - [`check_layers(sources: Mapping[str, PythonSource]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L215) · C901 12
    - [`_dag_domain(module: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L250) · C901 1

    **Internal imports**

    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

??? note "src/flagmega/lint/op_stubs.py"

    [`src/flagmega/lint/op_stubs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L1)

    Render type stubs from the live operator registry.

    **Functions and methods**

    - [`annotation(value: object) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L40) · C901 3
    - [`stub_signature(name: str, function: Callable) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L52) · C901 6
    - [`write_method(lines: list[str], name: str, function: Callable) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L79) · C901 1
    - [`render(facade: type, namespaces: list[str], imports: str) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L84) · C901 7
    - [`_built_in(definition: type) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L104) · C901 1
    - [`expected_stubs() -> Iterator[tuple[Path, bytes]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L110) · C901 2

    **Internal imports**

    - [`flagmega.ir.core.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/model.py#L1)
    - [`flagmega.ir.functional`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/functional.py#L1)
    - [`flagmega.ir.ops.core`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/ops/core.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.pattern_match.call_pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/call_pattern.py#L1)
    - [`flagmega.pattern_match.functional`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/pattern_match/functional.py#L1)

??? note "src/flagmega/lint/safety.py"

    [`src/flagmega/lint/safety.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L1)

    Static checks for evaluation, process environment, and native sources.

    **Classes**

    - [`_EnvironmentReads`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L40) · Bases `ast.NodeVisitor`
        - [`__init__(self, modules: set[str], names: Mapping[str, str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L41) · C901 1
        - [`visit_FunctionDef(self, node: ast.FunctionDef | ast.AsyncFunctionDef) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L46) · C901 6
        - [`visit_AsyncFunctionDef(self, node: ast.AsyncFunctionDef) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L57) · C901 1
        - [`visit_Lambda(self, node: ast.Lambda) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L60) · C901 3
        - [`visit_Attribute(self, node: ast.Attribute) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L65) · C901 2
        - [`visit_Name(self, node: ast.Name) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L70) · C901 2

    **Functions and methods**

    - [`_aliases(tree: ast.AST, module: str, names: set[str]) -> tuple[set[str], dict[str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L21) · C901 4
    - [`_member(node: ast.AST, modules: set[str], names: Mapping[str, str]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L32) · C901 3
    - [`environment_mutations(tree: ast.AST) -> Iterator[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L75) · C901 8
    - [`_check_python(source: PythonSource) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L96) · C901 6
    - [`check_safety(sources: Mapping[str, PythonSource], repo_root: Path, changed: set[Path]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/safety.py#L112) · C901 7

    **Internal imports**

    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

??? note "src/flagmega/lint/sources.py"

    [`src/flagmega/lint/sources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

    Repository paths and shared Python import inspection.

    **Classes**

    - [`Finding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L23)
        - Fields `rule: str`, `path: str`, `line: int`, `message: str`
    - [`Import`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L31)
        - Fields `line: int`, `parent: str | None`, `name: str`, `dynamic: bool = False`, `type_only: bool = False`
        - [`resolve(self, modules: set[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L38) · C901 1
    - [`PythonSource`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L120)
        - Fields `path: Path`, `module: str`, `text: str`, `imports: tuple[Import, ...]`, `is_package: bool`
        - [`tree(self) -> ast.Module`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L128) · C901 1
        - [`read(cls, path: Path, source_root: Path, cache: ParseCache | None=None) -> PythonSource`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L132) · C901 3
        - [`finding(self, rule: str, line: int, message: str) -> Finding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L149) · C901 1

    **Functions and methods**

    - [`_argument(call: ast.Call, index: int, keyword: str) -> ast.AST | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L42) · C901 2
    - [`_literal(node: ast.AST | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L48) · C901 1
    - [`_dynamic_target(call: ast.Call, package: str, *, builtin: bool) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L52) · C901 5
    - [`_loader_bindings(nodes)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L69) · C901 10
    - [`imports(tree: ast.AST, package: str) -> Iterator[Import]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L91) · C901 12 · Yield imports in every scope, including guarded and dynamic dependencies.
    - [`source_cache(repo_root: Path) -> ParseCache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L153) · C901 1
    - [`git(repo_root: Path, *args: str) -> bytes | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L158) · C901 2
    - [`changed_paths(repo_root: Path) -> set[Path]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L168) · C901 2 · Return existing tracked or untracked edits within this checkout.
    - [`cached_findings(repo_root: Path, rule: str, sources: Iterable[PythonSource], check: Callable[[PythonSource], Iterator[Finding]], implementation: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L181) · C901 3
    - [`find_repo_root(start: Path | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L196) · C901 3

    **Internal imports**

    - [`flagmega.lint.cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L1)

??? note "src/flagmega/lint/static.py"

    [`src/flagmega/lint/static.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L1)

    Validate templates, contracts, generated stubs, and license headers.

    **Functions and methods**

    - [`_template_root(path: Path, codegen: Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L36) · C901 1
    - [`_template_references(expression: nodes.Expr) -> Iterator[tuple[str | None, str | None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L42) · C901 5
    - [`_template_parse(text: str, relative: Path, environment: Environment) -> list[list]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L57) · C901 1
    - [`_check_template(path: Path, root: Path, references: list, codegen: Path, assigned: Mapping[str, set[str]]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L77) · C901 6
    - [`check_jinja(repo_root: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L93) · C901 6
    - [`_untyped_methods(source: PythonSource) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L124) · C901 9
    - [`_untyped_parameters(method: ast.FunctionDef | ast.AsyncFunctionDef) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L148) · C901 3
    - [`check_stubs_and_types(sources: Mapping[str, PythonSource], repo_root: Path, changed: set[Path]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L161) · C901 9

    **Internal imports**

    - [`flagmega.lint.architecture`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/architecture.py#L1)
    - [`flagmega.lint.cache`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/cache.py#L1)
    - [`flagmega.lint.op_stubs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/op_stubs.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

??? note "src/flagmega/lint/style.py"

    [`src/flagmega/lint/style.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/style.py#L1)

    Run Ruff with the unified repository coding style profile.

    **Functions and methods**

    - [`check_style(repo_root: Path, changed: set[Path]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/style.py#L19) · C901 4 · Run Ruff over all compiler and runtime sources with zero legacy baseline.

    **Internal imports**

    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)

??? note "src/flagmega/lint/taxonomy.py"

    [`src/flagmega/lint/taxonomy.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)

    Source taxonomy and operator layout checks.

    **Functions and methods**

    - [`_finding(root: Path, path: Path, message: str) -> Finding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L53) · C901 1
    - [`_live_dirs(path: Path) -> set[Path]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L57) · C901 2
    - [`_catalog_layout(root: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L65) · C901 14
    - [`_kernel_layout(root: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L89) · C901 12
    - [`_renderer_edges(sources: Mapping[str, PythonSource]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L111) · C901 8
    - [`check_taxonomy(sources: Mapping[str, PythonSource], source_root: Path) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L139) · C901 3
    - [`taxonomy_paths(root: Path) -> tuple[Path, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L222) · C901 2 · Collect source-relative paths once for the selected path rules.
    - [`_path_finding(rule: str, path: Path, message: str) -> Finding`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L232) · C901 1
    - [`_stem(path: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L236) · C901 2
    - [`_tokens(name: str) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L242) · C901 1
    - [`_platform_containers(parts: tuple[str, ...]) -> Iterator[tuple[int, frozenset[str]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L247) · C901 5
    - [`_platform_directory_findings(parts: tuple[str, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L256) · C901 7
    - [`check_platform_vocab(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L273) · C901 4
    - [`check_platform_placement(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L288) · C901 4
    - [`_platform_affix(parts: tuple[str, ...], stem: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L298) · C901 3
    - [`_has_redundant_affix(path: Path, stem: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L311) · C901 1
    - [`check_no_redundant_affix(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L322) · C901 3
    - [`check_dtype_vocab(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L328) · C901 8
    - [`_op_enumeration(parts: tuple[str, ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L352) · C901 1
    - [`check_max_flat_files(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L360) · C901 3
    - [`_check_extensions(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L367) · C901 5
    - [`_source_template_root(path: Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L378) · C901 1
    - [`_referenced_templates(root: Path, templates: tuple[Path, ...]) -> set[tuple[Path, Path]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L383) · C901 12
    - [`check_file_extension_and_partials(root: Path, paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L411) · C901 5
    - [`_is_transform(parts: tuple[str, ...]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L426) · C901 1
    - [`check_transform_verb_prefix(paths: tuple[Path, ...]) -> Iterator[Finding]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L440) · C901 4

    **Internal imports**

    - [`flagmega.codegen.categories`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/categories.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.static`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/static.py#L1)

??? note "src/flagmega/optimize/__init__.py"

    [`src/flagmega/optimize/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/__init__.py#L1)

    The staged optimization workflow behind ``flagmega opt``.

??? note "src/flagmega/optimize/artifacts.py"

    [`src/flagmega/optimize/artifacts.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1)

    Publish and verify lightweight, reviewable compiler artifacts without binary weights.

    **Functions and methods**

    - [`_sha256_bytes(data: bytes) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L49) · C901 1
    - [`_sha256_file(path: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L53) · C901 2
    - [`_protected_output(target: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L61) · C901 4
    - [`_atomic_write_bytes(target: Path, payload: bytes) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L75) · C901 2
    - [`resolve_best_artifact(state: Mapping[str, Any]) -> tuple[Path, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L86) · C901 6 · Return ``(path, sha256)`` for the run's verified best executable artifact.
    - [`_parse_stage_checkpoints(items: Sequence[str]) -> list[tuple[str, Path]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L110) · C901 4
    - [`_clean_scope(scope: Path, keep_files: set[Path], *, preserve_subdirs: set[str] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L128) · C901 12
    - [`_verify_superseded_kernels(entry: Any, digest: str, bundle_root: Path, kernels_path: Path, kernels_sha256: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L155) · C901 3
    - [`_verified_cpp_source(artifact_dir, manifest, anchor_bucket=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L181) · C901 7
    - [`_publication_source(artifact_dir, manifest, relative_kernels, anchor_bucket=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L207) · C901 2
    - [`publish(work_dir: str | Path, *, artifact: str | Path | None=None, output: str | Path | None=None, subdir: str | None=None, stage_checkpoints: Sequence[str]=(), clean: bool=True, supersedes_artifact_sha256: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L213) · C901 14 · Export lightweight compiler checkpoints from ``artifact`` into ``output``.
    - [`_v3_anchor_bucket(manifest: Mapping[str, Any]) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L369) · C901 5
    - [`_resolve_artifact_file(artifact_dir: Path, relative: Any) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L381) · C901 2
    - [`_resolve_kernels_source(artifact_dir: Path, anchor_bucket: Mapping[str, Any] | None, relative_kernels: Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L388) · C901 5
    - [`_write_bufferized_scripts(artifact_dir: Path, manifest: Mapping[str, Any], anchor_bucket: Mapping[str, Any] | None, scope: Path, written: list[Path]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L404) · C901 7
    - [`_read_existing_publication(manifest_file)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L444) · C901 4
    - [`_archive_published_job_evidence(jobs_dir, digest, scope, written)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L459) · C901 7
    - [`_prune_unpublished_paths(clean, entry_key, existing_entries, bundle_root, stage_checkpoints, subdir, written, manifest_file, scope)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L481) · C901 7
    - [`verify_published(bundle_root: str | Path, *, expected_best_sha256: str | None=None, allow_superseded: bool=False) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L501) · C901 7 · Verify an export, optionally accepting a historical digest with matching kernel source.
    - [`_verify_published_entries(entries, problems, digests, allow_superseded, tracked_files, root)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L547) · C901 12
    - [`_verify_publication_paths(root, problems, tracked_files)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L585) · C901 6
    - [`_has_flat_binary_magic(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L599) · C901 1

    **Internal imports**

    - [`flagmega`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L1)
    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.codegen.registry`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/codegen/registry.py#L1)
    - [`flagmega.diagnostics.paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.jobs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)
    - [`flagmega.optimize.stage_ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)

??? note "src/flagmega/optimize/brief.py"

    [`src/flagmega/optimize/brief.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1)

    The short workflow brief.

    **Functions and methods**

    - [`_number(value: Any) -> float | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L30) · C901 2
    - [`_kernel_counts(state: Mapping[str, Any]) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L36) · C901 2
    - [`_running_jobs(state: Mapping[str, Any]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L45) · C901 3
    - [`_question(state: Mapping[str, Any]) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L53) · C901 3
    - [`_kernel_action(state: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L64) · C901 4
    - [`_advance_action(state: Mapping[str, Any], target: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L106) · C901 2 · Name the advance, or the requirement that would refuse it.
    - [`_done_action(state: Mapping[str, Any], work_dir: Path | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L122) · C901 10
    - [`next_action(state: Mapping[str, Any], work_dir: Path | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L171) · C901 18 · The one command the orchestrator should run next.
    - [`_next_graph_plan_action(state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L244) · C901 4
    - [`_inactive(draft: bool, next_step: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L262) · C901 1
    - [`build(work_dir: str | Path, now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L274) · C901 6 · Collect the brief for ``work_dir`` without mutating any state.
    - [`_fmt(value: float | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L328) · C901 1
    - [`render(report: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L332) · C901 15 · Render the brief as at most ten short lines.

    **Internal imports**

    - [`flagmega.optimize.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1)
    - [`flagmega.optimize.evidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L1)
    - [`flagmega.optimize.figures`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)

??? note "src/flagmega/optimize/cli.py"

    [`src/flagmega/optimize/cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1)

    The ``flagmega opt`` command surface.

    **Functions and methods**

    - [`_json_option(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L106) · C901 1
    - [`add_parser(parser: argparse.ArgumentParser) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L110) · C901 1 · Register the ``opt`` subcommands on ``parser``.
    - [`_root(args: argparse.Namespace) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L563) · C901 3 · The work directory: explicit, or the nearest active one above the cwd.
    - [`_json_arg(value: str | None, name: str) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L577) · C901 9
    - [`_auto_id(kind: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L603) · C901 1
    - [`_current_state(root: Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L607) · C901 2 · The run state, or a fresh one from the frozen contract; never written to disk.
    - [`_sha256_file(path: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L616) · C901 2
    - [`_measurement(args: argparse.Namespace, frozen: dict[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L624) · C901 8
    - [`_verify_artifact(path: Path, timeout: float) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L675) · C901 8 · Run ``flagmega artifact verify --json`` and return a compact receipt.
    - [`_emit(args: argparse.Namespace, data: dict[str, Any], lines: list[str]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L725) · C901 3
    - [`_init_root(args: argparse.Namespace) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L739) · C901 1
    - [`_cmd_init(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L743) · C901 5
    - [`_layout_root(args: argparse.Namespace) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L778) · C901 1
    - [`_cmd_worktree(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L783) · C901 3
    - [`_cmd_start(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L795) · C901 1
    - [`_cmd_brief(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L805) · C901 4
    - [`_measurement_row(item: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L817) · C901 1
    - [`_cmd_status(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L843) · C901 17
    - [`_cmd_scale(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L925) · C901 1
    - [`_cmd_dispatch(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L935) · C901 7
    - [`_cmd_wait(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L977) · C901 11
    - [`_cmd_devices(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1011) · C901 1
    - [`_cmd_measure(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1036) · C901 1
    - [`_find_measurement(state: dict[str, Any], measurement_id: str) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1052) · C901 4
    - [`_cmd_profile(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1065) · C901 6
    - [`_capture_profile(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1107) · C901 5
    - [`_cmd_kernel(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1149) · C901 6
    - [`_record_kernel(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1195) · C901 4 · Pin a trace file written inside a job that has since succeeded.
    - [`_analysis_selection(ruleset: Mapping[str, Any]) -> tuple[tuple[str, ...], tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1231) · C901 6 · The pack and rule names a frozen ruleset lists, so a re-run reproduces it.
    - [`_require_frozen_ruleset(subject: str, document: Any, frozen: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1248) · C901 2 · Refuse an analysis whose ruleset is not the one frozen at stage 1.
    - [`_analysis_expected_digest(state: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1260) · C901 1 · Use the active loop's verified build once it reaches integration.
    - [`_cmd_analyze(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1266) · C901 17 · Analyze the artifact this loop would ship and record the findings.
    - [`_cmd_plan(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1424) · C901 3
    - [`_cmd_loop(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1437) · C901 8
    - [`_record_artifact(root: Path, args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1490) · C901 14
    - [`_cmd_gate(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1584) · C901 4
    - [`_decision(state: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1601) · C901 2 · The loop's decision, gated on its evidence when the loop reached DECIDE.
    - [`_cmd_decide(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1609) · C901 2
    - [`_cmd_block(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1627) · C901 1
    - [`_cmd_unblock(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1649) · C901 11
    - [`_cmd_waive(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1693) · C901 2
    - [`_cmd_verify(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1707) · C901 1
    - [`_cmd_job(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1725) · C901 9
    - [`_cmd_finish(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1773) · C901 1
    - [`_cmd_report(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1782) · C901 7
    - [`_cmd_figures(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1839) · C901 6
    - [`_cmd_artifact(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1866) · C901 2
    - [`_evidence_refusal(action: str, error: EvidenceMissing) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1887) · C901 3 · A dry run that the evidence gate refuses, with the whole requirement list.
    - [`_cmd_check(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L1909) · C901 7
    - [`_has_next(lines: list[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L2006) · C901 1
    - [`run(args: argparse.Namespace) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L2010) · C901 10
    - [`main(args: argparse.Namespace) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/cli.py#L2043) · C901 5

    **Internal imports**

    - [`flagmega.analyze`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.analyze.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)
    - [`flagmega.lint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L1)
    - [`flagmega.optimize.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1)
    - [`flagmega.optimize.brief`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1)
    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.evidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L1)
    - [`flagmega.optimize.figures`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.generalization_gate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L1)
    - [`flagmega.optimize.hook`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1)
    - [`flagmega.optimize.jobs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)
    - [`flagmega.optimize.kernel_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L1)
    - [`flagmega.optimize.stage_ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)
    - [`flagmega.optimize.workflow`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L1)

??? note "src/flagmega/optimize/clock.py"

    [`src/flagmega/optimize/clock.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)

    UTC timestamps shared by the optimization workflow.

    **Functions and methods**

    - [`utcnow() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L17) · C901 1
    - [`parse_time(text: str) -> datetime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L21) · C901 5
    - [`hours_between(start: str | None, end: str | None) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L36) · C901 2 · Hours from ``start`` to ``end``; 0.0 when either is unknown.

    **Internal imports**

    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)

??? note "src/flagmega/optimize/errors.py"

    [`src/flagmega/optimize/errors.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)

    Errors raised by the optimization workflow.

    **Classes**

    - [`OptimizeError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L16) · Bases `FlagMegaError`
        - Fields `code = 'optimize_error'`, `exit_code = 1`
    - [`TaskError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L21) · Bases `OptimizeError` · The task contract is missing, invalid, or still asks a question.
        - Fields `code = 'optimize_task_error'`, `exit_code = 10`
    - [`StateError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L28) · Bases `OptimizeError` · The requested event is illegal for the recorded phase and stage.
        - Fields `code = 'optimize_state_error'`, `exit_code = 1`
    - [`EvidenceMissing`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L35) · Bases `StateError` · A workflow boundary needs evidence the run has not recorded yet.
        - Fields `code = 'optimize_evidence_missing'`
        - [`__init__(self, boundary: str, requirements) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L46) · C901 3
        - [`to_data(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L61) · C901 1
    - [`DecisionRequired`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L68) · Bases `OptimizeError` · The workflow cannot continue without an answer from the user.
        - Fields `code = 'optimize_decision_required'`, `exit_code = 30`
    - [`JobError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L75) · Bases `OptimizeError`
        - Fields `code = 'optimize_job_error'`, `exit_code = 60`
    - [`ResourceError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L80) · Bases `OptimizeError`
        - Fields `code = 'optimize_resource_error'`, `exit_code = 60`
    - [`ArtifactCheckError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L85) · Bases `OptimizeError` · `flagmega artifact verify` did not pass for the artifact being recorded.
        - Fields `code = 'optimize_artifact_error'`, `exit_code = 50`
    - [`FigureError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L92) · Bases `OptimizeError`
        - Fields `code = 'optimize_figure_error'`, `exit_code = 40`

    **Functions and methods**

    - [`exit_code(error: BaseException) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L97) · C901 2

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/optimize/evidence.py"

    [`src/flagmega/optimize/evidence.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L1)

    Evidence requirements: what each workflow boundary needs before it may pass.

    **Classes**

    - [`Requirement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L26) · One kind of evidence a boundary needs, and whether the run holds it.
        - Fields `subject: str`, `detail: str`, `remedy: str`, `satisfied: bool`, `gap: str = ''`
        - [`to_data(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L35) · C901 2

    **Functions and methods**

    - [`missing(requirements: Sequence[Requirement]) -> list[Requirement]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L48) · C901 1 · The requirements that are still unsatisfied, in evaluation order.
    - [`describe(requirements: Sequence[Requirement]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L54) · C901 3 · One line naming each requirement, its concrete gap and its remedy.
    - [`require(boundary: str, requirements: Sequence[Requirement]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L66) · C901 2 · Refuse at ``boundary`` unless every requirement is satisfied.
    - [`for_advance(state: Mapping[str, Any], target: str) -> list[Requirement]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L77) · C901 8 · What a stage transition to ``target`` needs on top of being legal.
    - [`for_decide(state: Mapping[str, Any]) -> list[Requirement]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L197) · C901 2 · What recording a loop's decision needs; empty without an active loop.
    - [`for_close_loop(state: Mapping[str, Any]) -> list[Requirement]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L224) · C901 1 · Recording the decision is the only way to close, so it needs the same evidence.
    - [`for_report(state: Mapping[str, Any]) -> list[Requirement]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L245) · C901 1 · What the final report needs: no open finding may ship.

    **Internal imports**

    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)

??? note "src/flagmega/optimize/figures.py"

    [`src/flagmega/optimize/figures.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1)

    Derive the run's figures and dashboard from the recorded state.

    **Functions and methods**

    - [`figures_dir(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L55) · C901 1
    - [`_protected_output(target: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L63) · C901 4 · A rendered figure must never land in the run state or the job table.
    - [`_measurement_index(snapshot: Mapping[str, Any]) -> dict[str, Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L83) · C901 9 · Every measurement id the frozen state holds, by id.
    - [`_positive_runs(runs: Any, count: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L107) · C901 1
    - [`_same_runs(runs: Any, recorded: list[Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L115) · C901 1
    - [`_validate_scenario_runs(entry, scenarios, count, label, source, *, phased)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L121) · C901 5
    - [`_validate_primary_scenario(entry, recorded, phase, measurement_id, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L141) · C901 6
    - [`_validate_extra_frameworks(breakdown, index, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L159) · C901 5
    - [`_validate_scenario_breakdown(breakdown: Mapping[str, Any], index: Mapping[str, Mapping[str, Any]], source: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L177) · C901 11
    - [`_validate_prompt_ttft(entry, recorded, measurement_id, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L219) · C901 4
    - [`_check_derivation(source: Path, row: Mapping[str, Any], measurement: Mapping[str, Any], derivation: Any, measurement_id: str, *, breakdowns: Sequence[Mapping[str, Any]]=()) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L240) · C901 12 · A derived row must recompute from the pinned measurement's own times.
    - [`_scenario_derivation_runs(source, row, derivation, measurement_id, breakdowns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L317) · C901 8
    - [`_check_pinned_rows(data: Mapping[str, Any], source: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L342) · C901 7 · Recompute figure values from their pinned measurements or operator profile.
    - [`_load_figure_evidence(data, source)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L368) · C901 9
    - [`_verify_pinned_baseline_rows(indexes, breakdowns, source, data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L391) · C901 11
    - [`_check_profile_rows(data: Mapping[str, Any], source: Path, raw_profile: Mapping[str, Any], index: Mapping[str, Mapping[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L422) · C901 8
    - [`_check_swimlane_pins(data: Mapping[str, Any], source: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L451) · C901 9 · A swimlane may only draw the panels of the kernel trace it pins.
    - [`_validated_svg(source: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L486) · C901 3 · Validate one collected source with the renderer its data requires.
    - [`validate_source(source: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L502) · C901 1 · Check a collected source the way ``render_source`` will read it.
    - [`render_source(source: str | Path, output: str | Path | None=None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L508) · C901 4 · Validate ``source`` with the maintained renderer and write its SVG.
    - [`template(template_id: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L534) · C901 2 · The packaged template ``template_id`` with the binding a source records.
    - [`_sha256(data: bytes) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L550) · C901 1
    - [`_provenance(source: Path) -> list[Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L554) · C901 2 · The pins a written source records; an unreadable source pins nothing more.
    - [`_snapshot(directory: Path, state: Mapping[str, Any]) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L565) · C901 2
    - [`_base(state: Mapping[str, Any], template_id: str, snapshot: Path, sources: Path, **values: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L574) · C901 3 · A source bound to ``template_id``: its kind and role come from the template, never from the caller.
    - [`_measured(item: Mapping[str, Any] | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L607) · C901 1 · Verified and consistent with its runs; an unverified number never reaches a figure.
    - [`_better(direction: str, value: float, than: float) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L613) · C901 1
    - [`_tokens_per_step(policy: Mapping[str, Any]) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L617) · C901 2 · Tokens one timed step emits, from the workload the task froze.
    - [`_throughput_point(measurement: Mapping[str, Any], tokens_per_step: float) -> tuple[float, dict[str, Any]] | str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L631) · C901 5 · One measurement as a tokens/s point, or the reason it cannot be plotted.
    - [`_clean_note(text: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L659) · C901 1
    - [`_baseline_improvement(baseline: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L664) · C901 1
    - [`_loop_kernel_highlights(state: Mapping[str, Any], loop_id: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L669) · C901 7
    - [`_loop_improvement(state: Mapping[str, Any], loop_id: str, entry: Mapping[str, Any], best_candidate: Mapping[str, Any] | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L695) · C901 4
    - [`_history(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L713) · C901 13 · One point per closed big loop, plotted in tokens/s with a Main optimization table.
    - [`_bars(state: Mapping[str, Any], snapshot: Path, sources: Path, *, title: str, metric: str, unit: str, scenario: str, entries: Sequence[tuple[str, Mapping[str, Any] | None, str]], aggregation: str, tokens_per_step: float | None=None) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L884) · C901 6
    - [`_natural_scenario_key(raw: Any) -> tuple[int, int | str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L931) · C901 2
    - [`_extract_scenario_timings_from_doc(doc: Mapping[str, Any]) -> list[tuple[str, list[float]]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L938) · C901 14
    - [`_scenario_timings_from_per_k(per_k)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L990) · C901 6
    - [`_extract_prompt_scenario_timings(doc: Mapping[str, Any], recorded: Sequence[Any]) -> tuple[list[tuple[str, list[float]]], dict[str, Any]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1016) · C901 11
    - [`_scenario_phase(name: str, cell: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1060) · C901 5
    - [`_embedded_number_key(name: str) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1074) · C901 1
    - [`_phase_scenario_timings(doc, count)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1079) · C901 6 · Return per-token timings partitioned by phase.
    - [`_primary_scenario_timings(doc, recorded)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1099) · C901 3
    - [`_job_timing_documents(state, measurement, *, prefer_runs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1123) · C901 9
    - [`_job_scenario_timings(state: Mapping[str, Any], measurement: Mapping[str, Any] | None, *, phased: bool=False) -> tuple[list[tuple[str, list[float]]], dict[str, Any]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1148) · C901 12
    - [`_comparison(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1181) · C901 15
    - [`_external_scenario_stacks(sota, meta, taken_labels)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1318) · C901 7 · Read measured alternatives from the selected SOTA job's timing document.
    - [`_phased_scenario_row(label, scenario, measurement, entry, missing)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1345) · C901 2
    - [`_phased_comparison(state, snapshot, sources, phase, entries, extras, unavailable)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1371) · C901 4
    - [`_comparisons(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1435) · C901 3
    - [`kernel_records(state: Mapping[str, Any]) -> dict[str, Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1457) · C901 1 · Every planned kernel with its latest record; a new plan moves old ones to the archive.
    - [`_kernels(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1474) · C901 4 · One figure per kernel unit: its SOTA against its verified best, at one boundary.
    - [`_kernel_swimlanes(state: Mapping[str, Any], sources: Path) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1502) · C901 5 · One swimlane per kernel whose record pins a trace, drawn from its bytes.
    - [`_graph_trace(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1542) · C901 9 · The device timeline the loop's capture recorded, one lane per program.
    - [`_group_launches(launches: Sequence[Mapping[str, Any]]) -> dict[str, list[Mapping[str, Any]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1628) · C901 2
    - [`_probed_unavailable_backends(state: Mapping[str, Any], sota: Mapping[str, Any] | None) -> list[tuple[str, None, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1635) · C901 16
    - [`_matching_verified_measurement(state: Mapping[str, Any], digest: str) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1688) · C901 3
    - [`_operator_latency(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1706) · C901 7
    - [`derive(state: Mapping[str, Any], snapshot: Path, sources: Path) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1761) · C901 4 · ``{name: source}`` for every figure the state supports.
    - [`_cell(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1785) · C901 1
    - [`dashboard(state: Mapping[str, Any], figures: Sequence[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1789) · C901 7 · The Markdown dashboard: derived, never edited, rebuilt on every collect.
    - [`collect(work_dir: str | Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1853) · C901 5 · Freeze the state, derive and render every figure, and rebuild the dashboard.
    - [`_prune_bundle(directory: Path, *, keep_snapshots: set[Path], keep_sources: set[Path], keep_svgs: set[Path], keep_data: set[Path]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1913) · C901 9
    - [`publish(work_dir: str | Path, output: str | Path | None=None, *, clean: bool=True) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1943) · C901 10 · Collect the run's figures, then copy one self-contained bundle to ``output``.
    - [`verify_report_figures(report_path: str | Path, bundle_dir: str | Path | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L2015) · C901 13 · Check a published ``figures/`` bundle and every ``figures/&lt;name&gt;.svg`` a report embeds.

    **Internal imports**

    - [`flagmega.optimize.brief`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.kernel_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.render.swimlane`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L1)
    - [`flagmega.optimize.render.workspace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)
    - [`flagmega.runtime.profiling.graph_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L1)

??? note "src/flagmega/optimize/gates.py"

    [`src/flagmega/optimize/gates.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)

    Deterministic gates and decisions for the optimization workflow.

    **Functions and methods**

    - [`_finite(value: Any) -> TypeGuard[int | float]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L47) · C901 1
    - [`summarize(runs: Any, statistic: str='median') -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L51) · C901 4 · The comparison value of ``runs`` under ``statistic``.
    - [`same_value(left: float, right: float) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L63) · C901 1
    - [`ratio_of(direction: str, value: Any, reference: Any) -> float | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L67) · C901 5 · ``value`` as a fraction of ``reference`` in the metric's direction.
    - [`gain_ok(direction: str, old: Any, new: Any, noise_pct: float) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L81) · C901 5 · True when ``new`` beats ``old`` by more than the configured noise.
    - [`policy_of(state: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L99) · C901 2
    - [`runs_consistent(measurement: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L126) · C901 4 · The value is the declared statistic of at least two finite runs.
    - [`valid_reference(measurement: Any) -> TypeGuard[Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L141) · C901 1 · Verified, consistent with its runs, and not numerically failed.
    - [`promotable(measurement: Any) -> TypeGuard[Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L152) · C901 1 · A result may become ``best`` only when verified with passing numerics.
    - [`_metadata_ok(measurement: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L158) · C901 2
    - [`hardware_ok(measurement: Any, policy: Mapping[str, Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L167) · C901 1
    - [`comparison_mismatch(left: Mapping[str, Any], right: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L173) · C901 5 · Why two measurements cannot be compared, or ``None`` when they can.
    - [`kernel_row(state: Mapping[str, Any], kernel_id: str, record: Mapping[str, Any], stage: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L185) · C901 14 · The gate's view of one planned kernel.
    - [`kernel_rows(state: Mapping[str, Any], stage: str | None=None) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L255) · C901 1 · One row per planned kernel with the ratio the gate would use.
    - [`kernels_ready(state: Mapping[str, Any], stage: str | None=None) -> tuple[bool, list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L265) · C901 2
    - [`failing_kernel_ids(state: Mapping[str, Any], stage: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L273) · C901 1
    - [`waiver_grants(state: Mapping[str, Any], stage: str) -> list[Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L280) · C901 2 · Every check the user waived for ``stage``, oldest first.
    - [`waiver_for(state: Mapping[str, Any], stage: str, check: str) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L289) · C901 3
    - [`kernels_waived(state: Mapping[str, Any], stage: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L296) · C901 2 · A ``kernels`` waiver covers exactly the kernels that failed when it was granted.
    - [`accepted_kernel_ids(state: Mapping[str, Any], stage: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L306) · C901 1 · The planned kernels that passed the gate: each one is a delivered change.
    - [`kernel_trace_ready(state: Mapping[str, Any], kernel_id: str, record: Mapping[str, Any]) -> tuple[bool, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L312) · C901 4 · Whether ``kernel_id`` pins a verifiable swimlane, and why not if it does not.
    - [`missing_kernel_traces(state: Mapping[str, Any]) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L335) · C901 3 · Every accepted kernel whose pinned trace is absent or no longer verifies.
    - [`traces_waived(state: Mapping[str, Any], missing: Mapping[str, str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L348) · C901 6 · A trace waiver covers exactly the accepted kernels missing one in this loop.
    - [`loop_artifact(state: Mapping[str, Any], loop_id: Any) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L365) · C901 1
    - [`artifact_latest(state: Mapping[str, Any]) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L370) · C901 2 · The artifact of the active loop.
    - [`artifact_for(state: Mapping[str, Any], measurement: Any) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L379) · C901 3 · The artifact a candidate measured, when the digests agree.
    - [`artifact_verified(record: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L390) · C901 1
    - [`target_met(state: Mapping[str, Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L399) · C901 3
    - [`paused_hours(state: Mapping[str, Any], at: str, phase: str | None=None) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L410) · C901 3 · Hours spent waiting on the user, including an open question.
    - [`active_hours(state: Mapping[str, Any], at: str, phase: str | None=None) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L423) · C901 2
    - [`budget_reasons(state: Mapping[str, Any], now: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L431) · C901 6
    - [`pending_gain(state: Mapping[str, Any]) -> tuple[int, bool] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L457) · C901 2 · The no-gain count and gain flag the loop at ``DECIDE`` would record.
    - [`stop_rule_met(state: Mapping[str, Any], now: str | None=None) -> tuple[bool, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L478) · C901 2
    - [`_fmt(value: Any, unit: str='') -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L493) · C901 2
    - [`_pct(ratio: float | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L500) · C901 2
    - [`_check(checks: list[dict[str, Any]], ident: str, ok: bool, detail: str, **extra: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L506) · C901 1
    - [`_measurement_detail(name: str, measurement: Mapping[str, Any] | None, unit: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L512) · C901 4
    - [`_sha256(value: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L527) · C901 1 · True when ``value`` is a lowercase sha256 hex digest.
    - [`_baseline_checks(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L537) · C901 1
    - [`_hardware_checks(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L575) · C901 1
    - [`_artifact_check(state: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L593) · C901 4
    - [`_generalization_check(state: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L608) · C901 3
    - [`_architecture_check(state: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L622) · C901 2
    - [`_profile_digests(state: Mapping[str, Any]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L634) · C901 6 · Every artifact digest this run has recorded: the baseline and its loops.
    - [`_profile_check(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L652) · C901 11 · The profile is what the plan was built on, so it must be real evidence.
    - [`_s0_checks(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L716) · C901 1
    - [`_s1_checks(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L721) · C901 4
    - [`_s2_checks(state: Mapping[str, Any], policy: Mapping[str, Any], checks: list[dict[str, Any]], at: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L787) · C901 2
    - [`_file_sha256(path: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L836) · C901 2
    - [`_done_checks(state: Mapping[str, Any], checks: list[dict[str, Any]]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L844) · C901 10
    - [`_apply_waiver(state: Mapping[str, Any], stage: str, checks: list[dict[str, Any]]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L939) · C901 5
    - [`verdict(state: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L961) · C901 2 · What a finished run may claim: ``target_met``, ``no_gain``, ``budget``, or ``stopped``.
    - [`evaluate(state: Mapping[str, Any], stage: str, now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L969) · C901 8 · Evaluate one gate against the recorded state, without mutating it.
    - [`failing_checks(state: Mapping[str, Any], stage: str, now: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1013) · C901 1 · Ids of the non-informational checks that fail before any waiver applies.
    - [`_counters(state: Mapping[str, Any], now: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1029) · C901 1
    - [`decide(state: Mapping[str, Any], now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1043) · C901 11 · Return the only legal outcome for a loop that reached ``DECIDE``.

    **Internal imports**

    - [`flagmega.optimize.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1)
    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.figures`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/figures.py#L1)
    - [`flagmega.optimize.kernel_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)

??? note "src/flagmega/optimize/generalization_gate.py"

    [`src/flagmega/optimize/generalization_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L1)

    Qualify optimization artifacts against source hygiene and portable compilation.

    **Functions and methods**

    - [`_literal_hits(value: str, check_model: bool) -> Iterator[tuple[str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L88) · C901 4
    - [`_node_strings(node: ast.AST) -> tuple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L96) · C901 12
    - [`_python_hits(source: str, check_model: bool, check_divisor: bool) -> Iterator[tuple[int, str, str, str | None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L122) · C901 11
    - [`_template_hits(source: str, check_model: bool) -> Iterator[tuple[int, str, str, None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L162) · C901 4
    - [`scan_source_hygiene(repo_root: Path, *, allow_legacy_files: Collection[str] | None=None, strict: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L171) · C901 9 · Check compiler sources for hardware and workload-specific literals.
    - [`_projection_module(shape)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L221) · C901 2
    - [`verify_heterogeneous_topology_compilation() -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L236) · C901 6 · Compile the same synthetic projection and its perturbed shape on each ISA.
    - [`evaluate_generalization_gate(repo_root: Path | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L291) · C901 3

    **Internal imports**

    - [`flagmega`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L1)
    - [`flagmega.abi.formats.iq4_xs_q8_1.contract`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/contract.py#L1)
    - [`flagmega.abi.formats.iq4_xs_q8_1.launch_recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/formats/iq4_xs_q8_1/launch_recipes.py#L1)
    - [`flagmega.artifacts.source_layout`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/source_layout.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.ple`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/ple.py#L1)
    - [`flagmega.targets`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/targets/__init__.py#L1)

??? note "src/flagmega/optimize/hook.py"

    [`src/flagmega/optimize/hook.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1)

    Claude Code hooks for the ``flagmega opt`` workflow.

    **Functions and methods**

    - [`optimize_dir(work: Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L94) · C901 1
    - [`_has_task(directory: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L98) · C901 1
    - [`_read_project_pointer(project: Path) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L103) · C901 6
    - [`find_work_dir(start: os.PathLike[str] | str | None=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L122) · C901 8 · Find the configured run, the project pointer, or a task above ``start``.
    - [`read_state(work: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L146) · C901 3 · The run snapshot, or ``None`` before the first command writes one.
    - [`active_worker_job(work: Path, state: Mapping[str, Any] | None=None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L166) · C901 4 · Identify a dispatched executor only in the run that owns it.
    - [`worker_command_allowed(command: str, subcommand: str | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L180) · C901 1
    - [`worker_command_error(command: str, job_id: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L186) · C901 1
    - [`is_active(work: Path | None, state: Mapping[str, Any] | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L193) · C901 3 · A frozen task without a report is active; a draft or a reported run is not.
    - [`running_jobs(state: Mapping[str, Any] | None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L203) · C901 2
    - [`waiters_dir(work: Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L211) · C901 1
    - [`process_start(pid: int) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L215) · C901 3 · The start time of ``pid`` in clock ticks, or ``None`` when it is gone (Linux).
    - [`_pid_exists(pid: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L229) · C901 3
    - [`live_waiters(work: Path) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L239) · C901 6 · Pids of ``flagmega opt wait`` calls still blocked on this run's jobs.
    - [`_lex(command: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L270) · C901 2
    - [`_program(tokens: list[str]) -> tuple[str, list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L280) · C901 5 · The program a segment runs, past assignments and wrappers, with its arguments.
    - [`commands(command: str, depth: int=0) -> tuple[list[tuple[str, list[str]]], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L301) · C901 18 · ``(&#91;(program, args)&#93;, &#91;redirect targets&#93;)`` for every command in a shell line.
    - [`_follows(args: list[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L359) · C901 1
    - [`_short_wait(args: list[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L367) · C901 7
    - [`polls(command: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L384) · C901 5 · True when a shell line sleeps, follows, loops, or waits in short slices.
    - [`launches_codex(command: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L397) · C901 1 · True when a shell line runs ``codex exec`` itself rather than through ``opt dispatch``.
    - [`_orchestrator_command(command: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L406) · C901 7
    - [`touches_state(command: str, *, protected: Callable[[str], bool] | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L423) · C901 11 · True when a shell line writes the run state, the job table, or the frozen contract.
    - [`_resolve_target(path_text: str, cwd: str | None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L450) · C901 2
    - [`_inside_state(path_text: str, work: Path, cwd: str | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L457) · C901 2
    - [`writes_source(path_text: str, work: Path, cwd: str | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L469) · C901 3 · True when the target is compiler or kernel source, not run evidence.
    - [`_worker_path(path: str, work: Path, job_id: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L485) · C901 1
    - [`_inside_worker_job(path: str, work: Path, cwd: str | None, job_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L490) · C901 1
    - [`_guard_worker_command(command: str, work: Path, cwd: str | None, worker_job: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L499) · C901 4
    - [`guard(payload: Mapping[str, Any], work: Path | None=None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L514) · C901 16 · The reason to refuse this tool call, or ``None`` to let it run.
    - [`stop(payload: Mapping[str, Any], work: Path | None=None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L571) · C901 5 · The reason to refuse ending the turn, or ``None``.
    - [`_python() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L596) · C901 1
    - [`_brief_environment() -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L600) · C901 2 · The hook's environment with this checkout's ``src`` first on ``PYTHONPATH``.
    - [`_full_brief(work: Path) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L611) · C901 2
    - [`_short_brief(work: Path, state: Mapping[str, Any] | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L627) · C901 5
    - [`context(payload: Mapping[str, Any], work: Path | None=None) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L644) · C901 3
    - [`_payload(stream: Iterable[str]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L662) · C901 2
    - [`main(argv: list[str] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L670) · C901 7

??? note "src/flagmega/optimize/jobs.py"

    [`src/flagmega/optimize/jobs.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)

    Detached job execution for the optimization workflow.

    **Functions and methods**

    - [`jobs_root(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L63) · C901 1
    - [`local_cache_dir(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L67) · C901 1
    - [`job_dir(work_dir: str | Path, job_id: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L71) · C901 1
    - [`valid_job_id(job_id: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L75) · C901 1
    - [`done_path(work_dir: str | Path, job_id: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L79) · C901 1
    - [`pid_path(work_dir: str | Path, job_id: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L83) · C901 1
    - [`child_pid_path(work_dir: str | Path, job_id: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L87) · C901 1
    - [`new_job_id() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L91) · C901 1
    - [`codex_binary() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L95) · C901 1
    - [`_write_json(path: Path, document: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L99) · C901 1
    - [`_read_json(path: Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L105) · C901 3
    - [`log_records(path: Path) -> Iterator[tuple[str, dict[str, Any] | None]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L115) · C901 8 · Read JSONL events and plain lines without retaining an unbounded line.
    - [`_thread_from_event(event: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L140) · C901 1
    - [`codex_thread_id(directory: Path, done: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L147) · C901 2
    - [`_pin_codex_thread(directory: Path, done: dict[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L155) · C901 2
    - [`_resume_codex(work: Path, action: str, job_id: str) -> tuple[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L160) · C901 5
    - [`_codex_argv(codex, root, directory, model, effort, sandbox, thread)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L175) · C901 3
    - [`_read_int(path: Path) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L188) · C901 2
    - [`_file_lock(path: Path) -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L196) · C901 2
    - [`_proc_stat(pid: int) -> tuple[str, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L207) · C901 3 · ``(state, start_ticks)`` from ``/proc/&lt;pid&gt;/stat``, or ``None`` when absent.
    - [`start_ticks(pid: int) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L221) · C901 1
    - [`_reap(pid: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L226) · C901 1
    - [`alive(pid: int, ticks: int | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L231) · C901 7 · True while ``pid`` runs; zombies and recycled pids count as dead.
    - [`_kill_group(pgid: int, grace: float=KILL_GRACE_SECONDS) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L254) · C901 4 · Terminate a process group, escalating to SIGKILL after ``grace`` seconds.
    - [`session_pid() -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L272) · C901 2 · The invoking terminal session, shared by its separate CLI invocations.
    - [`leader_info(work_dir: str | Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L283) · C901 2
    - [`claim_leader(work_dir: str | Path, *, force: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L291) · C901 2
    - [`prepare(work_dir: str | Path, *, action: str, label: str='', prompt: str='', prompt_file: str | Path | None=None, argv: Sequence[str]=(), worktree: str | Path | None=None, model: str | None=None, effort: str | None=None, sandbox: str | None=None, gpus: Sequence[Any]=(), gpu_count: int=0, gpu_model: str='', timeout: float | None=None, codex: str | None=None, job_id: str | None=None, resume_job: str | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L305) · C901 15 · Validate, create the job directory, record the job, and return its id.
    - [`worker_environment(worktree: str | Path | None=None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L411) · C901 10 · Prefer the job checkout's FlagMega package and retain the caller's import paths.
    - [`_git(directory: Path, *args: str) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L437) · C901 2
    - [`_git_path(directory: Path, option: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L447) · C901 1
    - [`_dirty_files(repo: Path) -> tuple[list[Path], list[Path]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L451) · C901 1
    - [`_share_worktree_leaf(slot: Path, work: Path, relative: Path, name: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L470) · C901 7
    - [`prepare_worktrees(work_dir: str | Path, slots: int, *, sync_dirty: bool=False) -> list[dict[str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L491) · C901 4 · Prepare detached checkouts and return the working directory for each slot.
    - [`_prepare_worker_checkout(slots, root, repo, common_dir, relative, sync_dirty, work, deleted, dirty, prepared)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L516) · C901 18
    - [`launch(work_dir: str | Path, job_id: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L573) · C901 3 · Start the detached worker for a prepared job and return its pid.
    - [`_launch_worker(work: Path, job_id: str, directory: Path) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L590) · C901 2
    - [`spawn(work_dir: str | Path, **kwargs: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L634) · C901 1 · Prepare and launch a job; return its id.
    - [`task_device(work_dir: str | Path) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L642) · C901 3 · Return the device from the frozen task or its state snapshot.
    - [`dispatch(work_dir: str | Path, spec: Mapping[str, Any], *, resume_job: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L654) · C901 12 · Prepare and launch a job from a mapping; return its recorded job.
    - [`_wait_leases(document: Mapping[str, Any], job_id: str, *, vendor: str | None=None) -> list[resources.Lease]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L727) · C901 13 · Lease the requested cards, waiting up to the job's lease budget.
    - [`_visible_devices(leases: Sequence[resources.Lease]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L772) · C901 1
    - [`_link_cache_file(source: Path, target: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L781) · C901 5 · Publish an immutable cache entry without replacing a concurrent writer's file.
    - [`_merge_triton_cache(source: Path, target: Path, *, completed_only: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L801) · C901 5
    - [`exec_job(work_dir: str | Path, job_id: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L827) · C901 17 · Run one prepared job to completion and record the outcome.
    - [`_commit_job_done_record(lifecycle_lock, work, job_id, done)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L946) · C901 4
    - [`_prepare_job_environment(work, leases, document, job_id, directory)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L962) · C901 5
    - [`_read_completed_job_result(result_path, action, status, error)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L990) · C901 8
    - [`read_done(work_dir: str | Path, job_id: str) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1018) · C901 3
    - [`_ingest(work_dir: str | Path, job_id: str, done: Mapping[str, Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1027) · C901 3
    - [`_job_record(work: Path, job_id: str) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1046) · C901 3
    - [`_workload_alive(pid: int, worker_pid: int, pid_file: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1055) · C901 3
    - [`cancel(work_dir: str | Path, job_id: str, *, reason: str='cancelled by orchestrator', grace: float=KILL_GRACE_SECONDS) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1067) · C901 8 · Cancel a job and release the processes holding its GPU leases.
    - [`_worker_gone(work_dir: Path, job_id: str, record: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1126) · C901 5 · Why a ``running`` job has no live worker, or ``None`` while it may still run.
    - [`reconcile(work_dir: str | Path, ids: Sequence[str] | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1144) · C901 10 · Bring ``running`` jobs in line with their workers; return the ids that ended.
    - [`_report(job_id: str, record: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1190) · C901 1
    - [`waiters_dir(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1200) · C901 1 · Where a blocked ``wait`` leaves a marker, so the Stop hook knows someone is waiting.
    - [`_waiting(work: Path, ids: Sequence[str]) -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1207) · C901 1
    - [`wait(work_dir: str | Path, ids: Sequence[str] | None=None, *, any_: bool=False, timeout: float | None=None, interval: float=0.2, follow_state: bool=False, since_revision: int | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1218) · C901 15 · Block until the requested jobs end (or the first one, with ``any_``).
    - [`main(argv: Sequence[str] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1320) · C901 2

    **Internal imports**

    - [`flagmega`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/__init__.py#L1)
    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.hook`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1)
    - [`flagmega.optimize.resources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)

??? note "src/flagmega/optimize/kernel_trace.py"

    [`src/flagmega/optimize/kernel_trace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)

    Per-kernel swimlanes from one recorded decode step.

    **Functions and methods**

    - [`_require(condition: bool, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L70) · C901 2
    - [`_mapping(value: Any, field: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L75) · C901 1
    - [`_nonempty(value: Any, field: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L80) · C901 1
    - [`_integer(value: Any, field: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L85) · C901 1
    - [`_programs(value: Any, field: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L90) · C901 1
    - [`_artifact(value: Any, field: str) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L101) · C901 1
    - [`_clock(value: Any, field: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L110) · C901 1
    - [`_window(value: Any, field: str) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L122) · C901 1
    - [`_unknown(document: Mapping[str, Any], allowed: set[str], field: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L133) · C901 1
    - [`build_document(trace: Any, *, kernel: str, programs: Sequence[str], invocation: str | None=None, step_label: str='decode step') -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L142) · C901 5 · Rebase one recorded step onto the launches of ``programs``.
    - [`normalize_kernel_trace(document: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L237) · C901 4 · Validate a ``flagmega.kernel-trace/v1`` document and return it canonical.
    - [`normalize_pin(value: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L373) · C901 1 · Validate the state's pin for one trace file and return it canonical.
    - [`write_document(document: Mapping[str, Any], path: str | Path, *, job: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L407) · C901 1 · Write ``document`` canonically and return the pin that records its bytes.
    - [`pin_document(path: str | Path, *, job: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L423) · C901 3 · Return the pin of an already-written trace file, hashing its bytes.
    - [`_now() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L465) · C901 1
    - [`capture(*, kernel: str, programs: Sequence[str], artifact: str | Path, inputs: Sequence[str | Path], output: str | Path | None=None, device: str | None=None, warmup: int=DEFAULT_WARMUP, job_id: str | None=None, job_dir: str | Path | None=None, invocation: str | None=None, step_label: str='decode step', now: str | None=None, backend: Any=None) -> tuple[dict[str, Any], dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L469) · C901 4 · Time one decode step and pin ``kernel``'s program lifetimes inside the job.
    - [`verify_kernel_trace(pin: Any, *, job_directory: str | Path, kernel: str, artifact: Mapping[str, Any] | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L576) · C901 3 · Re-check the pinned file and return its normalized document.

    **Internal imports**

    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.render.swimlane`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L1)
    - [`flagmega.runtime.profiling.graph_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L1)

??? note "src/flagmega/optimize/profile.py"

    [`src/flagmega/optimize/profile.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)

    Tool-owned profiling for the optimization workflow.

    **Classes**

    - [`_TorchBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L897)
        - [`__init__(self, device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L898) · C901 5
        - [`runner(self, artifact: Path, inputs: tuple[str, ...], device: str) -> _ArtifactRunner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L919) · C901 1
        - [`profiler(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L922) · C901 3
        - [`synchronize(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L943) · C901 1
        - [`clock(self) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L946) · C901 1
        - [`device_info(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L949) · C901 11
        - [`export_trace(self, profiler: Any, path: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L985) · C901 2
        - [`event_profiler(self) -> _EventProfiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L992) · C901 1
        - [`graph_clock(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L995) · C901 1
    - [`_NpuProfiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1011) · Read kernel durations from torch_npu's exported device timeline.
        - [`__init__(self, profiler: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1014) · C901 1
        - [`__enter__(self) -> _NpuProfiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1019) · C901 3
        - [`__exit__(self, *exc: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1037) · C901 3
        - [`key_averages(self) -> list[Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1049) · C901 1
        - [`export(self, path: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1058) · C901 1
    - [`_EventProfiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1062) · Per-launch device-event profile for hosts without profiler attribution.
        - [`__init__(self, torch: Any, device: Any=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1072) · C901 1
        - [`__enter__(self) -> _EventProfiler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1078) · C901 2
        - [`__exit__(self, *exc: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1098) · C901 2
        - [`_stream(self, stream: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1105) · C901 1
        - [`key_averages(self) -> list[Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1108) · C901 2
        - [`export(self, path: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1121) · C901 1
    - [`_ArtifactRunner`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1167) · Run one artifact step at a time, mirroring ``flagmega artifact run``.
        - [`__init__(self, torch: Any, artifact: Path, inputs: tuple[str, ...], device: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1174) · C901 3
        - [`reset(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1218) · C901 7
        - [`step(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1247) · C901 7
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1276) · C901 3
        - [`_stateless_arguments(self) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1289) · C901 5 · Bind the loaded files to the runtime's published input slots.
        - [`_input_slots(self) -> tuple[Mapping[str, object], ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1334) · C901 2 · The values ``prepare`` takes, falling back to the published buffers.
        - [`_slot_names(self, slots: Sequence[Mapping[str, object]]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1342) · C901 2
        - [`_named_arguments(self, bundle: Mapping[Any, Any], slots: Sequence[Mapping[str, object]]) -> tuple[Any, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1348) · C901 6
        - [`_input(self) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1384) · C901 1

    **Functions and methods**

    - [`_require(condition: bool, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L89) · C901 2
    - [`_mapping(value: Any, name: str) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L94) · C901 1
    - [`_nonempty(value: Any, name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L99) · C901 1
    - [`_integer(value: Any, name: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L106) · C901 1
    - [`_number(value: Any, name: str) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L111) · C901 1
    - [`_strings(value: Any, name: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L118) · C901 1
    - [`_unknown(document: Mapping[str, Any], allowed: set[str], name: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L123) · C901 1
    - [`_now() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L128) · C901 1
    - [`derive_hotspots(operators: Sequence[Mapping[str, Any]], *, top: int=DEFAULT_TOP, threshold: float=DEFAULT_THRESHOLD_PCT) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L136) · C901 4 · The operators worth planning, from device time alone.
    - [`_summarize(operators: Sequence[Mapping[str, Any]], hotspots: Sequence[str], total: float) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L165) · C901 1
    - [`normalize_profile(document: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L185) · C901 14 · Validate a ``flagmega.profile/v1`` document and derive its table.
    - [`_graph_pin(value: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L319) · C901 1 · The pinned device timeline a capture records beside the profile.
    - [`verify_graph_trace(pin: Mapping[str, Any], *, job_directory: Path, artifact: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L359) · C901 2 · Read a pinned ``graph-trace.json`` and refuse one that is not this build's.
    - [`_runs(value: Any, name: str, steps: int) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L413) · C901 4
    - [`_step_with_compiled_kernels(runner: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L438) · C901 2 · Observe prepared specializations during one untimed step.
    - [`_cached_ttgir(compiled: Any, cache_dir: str | None) -> bytes | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L459) · C901 4
    - [`_reuse_ttgir(manifest: Path, dump_dir: Path, kernels: Mapping[str, Any]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L476) · C901 5 · Fill gaps left by cache hits and return the symbols still missing.
    - [`capture_device(device: str | None, work_dir: str | Path | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L504) · C901 4 · Resolve an omitted PyTorch device from the active optimization task.
    - [`capture(*, artifact: str | Path, inputs: Sequence[str | Path], output: str | Path | None=None, device: str | None=None, steps: int=DEFAULT_STEPS, warmup: int=DEFAULT_WARMUP, top: int=DEFAULT_TOP, threshold: float=DEFAULT_THRESHOLD_PCT, trace: bool=False, job_id: str | None=None, job_dir: str | Path | None=None, command: Sequence[str] | None=None, now: str | None=None, backend: Any=None, dump_ttgir: bool=False, graph: bool=True) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L524) · C901 4 · Capture the default workload profile for one artifact.
    - [`_capture_with_dump_dir(*, artifact_directory: Path, manifest: Path, digest: str, input_paths: list[Path], output_directory: Path, job_directory: Path, job_id: str, device: str, steps: int, warmup: int, top: int, threshold: float, trace: bool, dump_ttgir: bool, graph: bool, command: Sequence[str] | None, backend: Any, now: str | None, dump_directory: Path | None, previous_env: dict[str, str | None]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L636) · C901 14
    - [`_recover_operator_profile_rows(rows, steps, backend, runner, control_runs, profiled_runs, profiler)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L786) · C901 4
    - [`_capture_graph_document(recorder, artifact_directory, digest, device_info, created_at, graph_trace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L803) · C901 3
    - [`_disable_graph_replay() -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L817) · C901 2
    - [`_profile_windows(backend: Any, runner: Any, profiler: Any, steps: int, *, eager: bool) -> tuple[list[float], list[float], Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L830) · C901 1
    - [`_timed_step(backend: Any, runner: Any) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L844) · C901 1
    - [`_rows_underattributed(rows: Sequence[Mapping[str, Any]], profiled_runs: Sequence[float], steps: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L852) · C901 3
    - [`_profiler_rows(profiler: Any) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L863) · C901 8 · Merge profiler rows into the device-time table the schema records.
    - [`_npu_kernel_event(event: Mapping[str, Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1001) · C901 1
    - [`_slot_key(slot: Mapping[str, object], index: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1139) · C901 3 · The canonical key binding a value to one ``prepare`` slot.
    - [`_slot_label(slot: Mapping[str, object], index: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1149) · C901 3 · The human-facing name of one ``prepare`` slot.

    **Internal imports**

    - [`flagmega.analyze.ttgir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/ttgir.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.jobs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)
    - [`flagmega.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1)
    - [`flagmega.runtime.core.device_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/device_backend.py#L1)
    - [`flagmega.runtime.core.prepared`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/core/prepared.py#L1)
    - [`flagmega.runtime.profiling.graph_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/graph_trace.py#L1)

??? note "src/flagmega/optimize/render/__init__.py"

    [`src/flagmega/optimize/render/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/__init__.py#L1)

    Maintained SVG renderers for optimization figures.

??? note "src/flagmega/optimize/render/swimlane.py"

    [`src/flagmega/optimize/render/swimlane.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L1)

    Render normalized kernel intervals using the FlagMega swimlane style (stdlib only).

    **Functions and methods**

    - [`require(condition, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L31) · C901 2
    - [`integer(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L36) · C901 1
    - [`nonempty(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L40) · C901 1
    - [`validate(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L44) · C901 10
    - [`union(intervals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L118) · C901 4
    - [`duration(intervals)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L130) · C901 1
    - [`clipped(event, window)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L134) · C901 1
    - [`summarize(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L139) · C901 9 · Union lengths describe only the selected window, never inferred engine utilization.
    - [`tracks(intervals, window)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L190) · C901 4 · Pack overlapping intervals without changing times or inventing physical warps.
    - [`tick_step(span)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L207) · C901 1
    - [`us(ns)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L213) · C901 1
    - [`render(data, width=1500)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L217) · C901 12
    - [`_render_swimlane_panels(data, y, window, ticks, width, plot_width, x, add, text, wrapped)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L319) · C901 14
    - [`_render_swimlane_tracks(panel, lane_layout, width, plot_width, x, add, text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L392) · C901 9
    - [`main()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L445) · C901 3

??? note "src/flagmega/optimize/render/workspace.py"

    [`src/flagmega/optimize/render/workspace.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L1)

    Render graph timelines, operator/backend bars and revision history as provenance-bound SVG.

    **Functions and methods**

    - [`require(condition, message)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L24) · C901 2
    - [`number(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L29) · C901 1
    - [`nonempty(value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L33) · C901 1
    - [`sha(path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L37) · C901 2
    - [`template_path(template_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L50) · C901 1
    - [`renderer_sha256()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L55) · C901 2 · The digest a figure pins: this renderer plus the swimlane module it draws with.
    - [`template_binding(template_id)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L63) · C901 1 · The binding a figure source records for ``template_id``.
    - [`milestone_gain(data, row)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L71) · C901 2
    - [`compact_history(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L78) · C901 1
    - [`performance_points(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L82) · C901 4 · One shared curve/table list; only numerical changes create records.
    - [`revision_table_rows(data, points)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L102) · C901 4
    - [`validate_milestones(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L132) · C901 8
    - [`validate(data, input_path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L192) · C901 16
    - [`_validate_timeline_scope(data, provenance, rows)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L272) · C901 9
    - [`render(data)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L379) · C901 8
    - [`_render_work_status(data, compact, height, text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L447) · C901 5
    - [`_render_milestones(data, compact, height, text, line, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L469) · C901 7
    - [`_render_performance_point_table(data, compact, points, height, parts, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L517) · C901 6
    - [`_render_pending(data, rows, plot_width, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L554) · C901 3
    - [`_render_series(data, rows, plot_width, compact, parts, line, text)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L567) · C901 13
    - [`_bar_color(index)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L627) · C901 1
    - [`_render_bar_legend(frameworks, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L631) · C901 4
    - [`_render_grouped_bars(data, rows, plot_width, line, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L649) · C901 9
    - [`_render_bars(data, rows, plot_width, line, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L711) · C901 5
    - [`_render_timeline(data, rows, plot_width, parts, line, text, rect)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L738) · C901 13
    - [`main()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/workspace.py#L832) · C901 2

    **Internal imports**

    - [`flagmega.optimize.render.swimlane`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/render/swimlane.py#L1)

??? note "src/flagmega/optimize/resources.py"

    [`src/flagmega/optimize/resources.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L1)

    Accelerator discovery and exclusive device leases.

    **Classes**

    - [`Lease`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L176) · An exclusive hold on one card, released by :meth:`release` or exit.
        - [`__init__(self, device: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L179) · C901 1
        - [`held(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L186) · C901 1
        - [`fileno(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L189) · C901 2
        - [`acquire(self, timeout: float | None=None, *, job: str='') -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L194) · C901 5
        - [`release(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L222) · C901 3
        - [`__enter__(self) -> Lease`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L235) · C901 1
        - [`__exit__(self, *_exc: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L238) · C901 1

    **Functions and methods**

    - [`parse_devices(text: str) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L41) · C901 6 · Parse ``nvidia-smi --format=csv,noheader,nounits`` index,name,memory&#91;,uuid&#93; rows.
    - [`_query(command: Sequence[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L64) · C901 2
    - [`_smi_fields(text: str) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L74) · C901 1
    - [`_ascend_devices(command: Sequence[str]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L82) · C901 7
    - [`detect_devices(argv: Sequence[str] | None=None, *, vendor: str | None=None) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L116) · C901 3 · Discover devices of the requested vendor, or try NVIDIA then Ascend.
    - [`matches_model(device: Mapping[str, Any], model: str | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L130) · C901 1 · True when ``model`` (the task's device model) names this card.
    - [`lease_dir() -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L140) · C901 2
    - [`as_device(value: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L147) · C901 4 · Accept an index or a device mapping; keep its identity and vendor.
    - [`lease_key(device: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L163) · C901 2 · The physical identity a lease is keyed by: the UUID, else the index.
    - [`lease_path(device: Any) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L172) · C901 1
    - [`try_lease(device: Any, *, job: str='') -> Lease | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L242) · C901 1 · Take the card now, or return ``None`` when another holder has it.
    - [`wait_lease(device: Any, timeout: float=0.0, *, job: str='') -> Lease`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L249) · C901 2 · Take the card, waiting up to ``timeout`` seconds for it to become free.
    - [`acquire(device: Any, *, timeout: float | None=None, job: str='') -> Lease`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L258) · C901 3 · Take the card or raise :class:`ResourceError`.
    - [`is_free(device: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L269) · C901 4
    - [`holder(device: Any) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L284) · C901 3 · What the lease file says about its holder, or ``None`` when the card is free.
    - [`holder_pid(device: Any) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L296) · C901 3 · The pid that took the lease, or ``None`` when the card is free.
    - [`available(devices: Iterable[Any]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L309) · C901 1 · The subset of ``devices`` that is free right now.
    - [`pick(devices: Sequence[Any] | None=None, *, model: str | None=None, count: int=1, vendor: str | None=None) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/resources.py#L315) · C901 5 · The ``count`` lowest-index free cards that match ``model``.

    **Internal imports**

    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)

??? note "src/flagmega/optimize/stage_ir.py"

    [`src/flagmega/optimize/stage_ir.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L1)

    Keep the IR boundaries traversed by a job's artifact build.

    **Classes**

    - [`StageEvidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L26)
        - [`__init__(self, directory: Path, states: frozenset[str] | None, *, require_all: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L27) · C901 1
        - [`record(self, module: IRModule) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L34) · C901 2
        - [`check_requested(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L41) · C901 4
        - [`_write(self, module: IRModule, *, final: Path | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L50) · C901 2
        - [`publish(self, artifact: Path, *, final_ir: Path | None=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L67) · C901 6

    **Functions and methods**

    - [`capture(selection: str | None, *, executable: bool) -> Iterator[StageEvidence | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L91) · C901 7
    - [`find_manifest(jobs_directory: Path, artifact_sha256: str) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/stage_ir.py#L117) · C901 4 · Find the most complete capture of this artifact among the run's jobs.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.diagnostics.paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/paths.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.stages`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/stages.py#L1)

??? note "src/flagmega/optimize/state.py"

    [`src/flagmega/optimize/state.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)

    The run state machine behind ``flagmega opt``.

    **Functions and methods**

    - [`_require(condition: bool, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L120) · C901 2
    - [`_nonempty(value: Any, name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L125) · C901 1
    - [`_identifier(value: Any, name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L130) · C901 1
    - [`_flag(value: Any, name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L136) · C901 1
    - [`_number(value: Any, name: str) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L141) · C901 1
    - [`_mapping(value: Any, name: str) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L149) · C901 1
    - [`_string_list(value: Any, name: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L154) · C901 1
    - [`state_dir(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L162) · C901 1
    - [`state_path(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L166) · C901 1
    - [`events_path(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L170) · C901 1
    - [`lock_path(work_dir: str | Path) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L174) · C901 1
    - [`_locked(work_dir: str | Path) -> Iterator[None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L179) · C901 2
    - [`new_state(task: Mapping[str, Any], now: str | None=None, work_dir: str | Path | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L191) · C901 1
    - [`_measurement_ids(state: Mapping[str, Any]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L275) · C901 7
    - [`_job_evidence(state: Mapping[str, Any], measurement: Mapping[str, Any], loop_id: str | None=None) -> list[float] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L296) · C901 12 · A verified measurement must cite the succeeded job that produced it.
    - [`_measurement_records(state: Mapping[str, Any])`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L423) · C901 10 · Every measurement the state holds, including the derived ``best`` copies.
    - [`attach_timing_evidence(state: dict[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L447) · C901 5 · Attach the job's raw timings to every verified measurement that lacks them.
    - [`normalize_measurement(state: Mapping[str, Any], raw: Any, now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L469) · C901 16 · Validate one measurement and return the subset the workflow keeps.
    - [`_verify_measurement_job_evidence(measurement, kind, state)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L593) · C901 7
    - [`_beats(direction: str, candidate: Mapping[str, Any], current: Mapping[str, Any] | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L618) · C901 3
    - [`_shippable(state: Mapping[str, Any], measurement: Mapping[str, Any]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L626) · C901 1
    - [`_recompute_best(state: dict[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L630) · C901 5 · ``best`` moves only on a gain above the noise; ``top`` is the raw maximum.
    - [`_recompute_kernel(state: dict[str, Any], kernel_id: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L647) · C901 7 · Re-derive a kernel's best from every eligible result, then its status.
    - [`_require_loop(state: Mapping[str, Any]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L676) · C901 2
    - [`_record_measurement(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L683) · C901 5
    - [`_canonical_json(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L766) · C901 1
    - [`_analysis_state(state: Mapping[str, Any]) -> MutableMapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L770) · C901 1 · The analysis store, created lazily for runs whose snapshot predates it.
    - [`_resolve_rulesets(selection: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L782) · C901 3 · Turn a task's ``analysis`` selection into one frozen ruleset per subject.
    - [`_frozen_rulesets(state: Mapping[str, Any]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L819) · C901 2 · The rulesets frozen at ``start_stage1``; recomputed for older runs.
    - [`_required_subjects(state: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L830) · C901 3 · Subjects this loop must analyze before its plan or its measurement.
    - [`_analysis_record_problems(state: Mapping[str, Any], digest: str | None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L847) · C901 5 · Why the recorded analyses do not describe ``digest`` (empty when they do).
    - [`_open_findings(state: Mapping[str, Any]) -> list[MutableMapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L869) · C901 1 · Findings of required subjects that still need a fix, an acceptance or a waiver.
    - [`analysis_rulesets(state: Mapping[str, Any]) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L881) · C901 1 · The rulesets frozen when stage 1 started, keyed by subject.
    - [`analysis_problems(state: Mapping[str, Any], digest: str | None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L887) · C901 1 · Why the recorded analyses do not describe ``digest`` (empty when they do).
    - [`open_findings(state: Mapping[str, Any]) -> list[MutableMapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L893) · C901 1 · Findings of required subjects that still need a disposition or a waiver.
    - [`best_artifact_digest(state: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L899) · C901 1 · The artifact a new loop would profile, as the run recorded it.
    - [`analysis_artifact_digest(state: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L905) · C901 4 · The artifact to analyze at the current stage of the loop.
    - [`figures_digest(state: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L923) · C901 1 · Digest of everything the run's figures are derived from.
    - [`figures_manifest(state: Mapping[str, Any]) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L937) · C901 2 · The collector's manifest for this run, or ``None`` when the run predates the path.
    - [`figures_problems(state: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L946) · C901 7 · Why the recorded figures do not describe this state (empty when they do).
    - [`analysis_current(state: Mapping[str, Any]) -> tuple[bool, list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L969) · C901 1 · Whether every required subject holds an analysis of the current artifact.
    - [`analysis_ready(state: Mapping[str, Any]) -> tuple[bool, list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L976) · C901 2 · Whether the loop holds a current analysis of every required subject.
    - [`_start_stage1(state: dict[str, Any], _event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L987) · C901 1
    - [`_start_loop(state: dict[str, Any], _event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1002) · C901 8
    - [`_sha256_file(path: Path) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1062) · C901 2
    - [`_loop_order(loop_id: str) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1070) · C901 2
    - [`_best_known_artifact_digest(state: Mapping[str, Any]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1078) · C901 6 · Return the best-scoring verified artifact for a new loop to profile.
    - [`_job_receipt(state: Mapping[str, Any], job_id: str, *, loop_id: str | None=None, subject: str='profile') -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1110) · C901 3 · The worker receipt proves a job succeeded; return its directory.
    - [`_record_profile(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1159) · C901 5 · Record the tool-owned profile and bind it to its job and artifact.
    - [`_record_analysis(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1271) · C901 7 · Record one subject's analysis and move its findings through their lifecycle.
    - [`_plan_sota(state: dict[str, Any], kernel_id: str, item: Mapping[str, Any], index: int, now: str) -> tuple[Mapping[str, Any] | None, bool, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1381) · C901 8
    - [`_apply_plan_dispositions(state: dict[str, Any], plan: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1441) · C901 4 · Turn the plan's ``findings`` map into fix/accept decisions.
    - [`_record_plan(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1493) · C901 7
    - [`_replan(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1575) · C901 1
    - [`_start_attempt(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1585) · C901 2
    - [`_advance_stage(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1604) · C901 1
    - [`_archive_loop(state: dict[str, Any], outcome: str, rationale: str, now: str, gained: bool | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1621) · C901 2
    - [`_close_loop(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1640) · C901 7
    - [`_next_question_id(state: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1719) · C901 1
    - [`_open_question(state: Mapping[str, Any]) -> MutableMapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1723) · C901 3
    - [`_block(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1730) · C901 1
    - [`_record_waiver(state: dict[str, Any], event: Mapping[str, Any], now: str, answer: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1752) · C901 3 · Grant the user's waiver of named, currently failing checks of the paused phase's gate.
    - [`_waive_findings(state: dict[str, Any], waivers: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1792) · C901 2 · The user's answer to an error finding: waive named fingerprints with a reason.
    - [`_waive_traces(state: dict[str, Any], payload: Mapping[str, Any], now: str, answer: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1812) · C901 2 · The user's answer to a missing kernel trace: waive named accepted kernels.
    - [`_waive_gate(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1859) · C901 1
    - [`_unblock(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1867) · C901 10
    - [`_finish(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1923) · C901 3
    - [`_record_report(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1944) · C901 1
    - [`_record_kernel_trace(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1955) · C901 3 · Pin the recorded swimlane of one accepted kernel's programs.
    - [`_record_artifact(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2024) · C901 3
    - [`_publish_artifact(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2052) · C901 1
    - [`_record_gate(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2071) · C901 1 · Store a diagnostic evaluation; transition receipts live in ``gates``.
    - [`_running_jobs(state: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2079) · C901 1
    - [`_set_parallel_jobs(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2083) · C901 1
    - [`_record_job(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2093) · C901 1
    - [`_job_launched(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2120) · C901 1
    - [`_job_finished(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2134) · C901 2
    - [`_verify_measurement(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2150) · C901 17
    - [`_noop(state: dict[str, Any], event: Mapping[str, Any], now: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2220) · C901 1
    - [`transition(state: Mapping[str, Any], event: Mapping[str, Any], now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2253) · C901 4 · Return the state after ``event``; raise ``StateError`` when illegal.
    - [`read_events(work_dir: str | Path) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2284) · C901 5
    - [`_replay(state: dict[str, Any], events: list[dict[str, Any]]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2299) · C901 3 · Apply logged events the snapshot has not seen yet.
    - [`_read_snapshot(work_dir: str | Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2316) · C901 3
    - [`load_state(work_dir: str | Path) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2331) · C901 2 · The current run state, including events the snapshot has not caught up on.
    - [`_write_project_pointer(work_dir: str | Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2340) · C901 6 · Publish the frozen run's location independently of its evidence.
    - [`_save_state(work_dir: str | Path, state: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2373) · C901 1
    - [`_append_event(work_dir: str | Path, event: Mapping[str, Any], revision: int, at: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2381) · C901 1
    - [`_ensure_state_locked(work_dir: str | Path, now: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2396) · C901 5
    - [`ensure_state(work_dir: str | Path, now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2422) · C901 1 · Load the run state, creating it from the frozen contract on first use.
    - [`apply_event(work_dir: str | Path, event: Mapping[str, Any], now: str | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2430) · C901 1 · Record one event and return the new state snapshot.
    - [`_apply_event_locked(work_dir: str | Path, event: Mapping[str, Any], at: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2445) · C901 1
    - [`freeze_contract(work_dir: str | Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L2456) · C901 4 · Freeze ``task.yaml`` unless that would change the contract of a live run.

    **Internal imports**

    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.analyze.model`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/model.py#L1)
    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.evidence`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/evidence.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.hook`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1)
    - [`flagmega.optimize.kernel_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)

??? note "src/flagmega/optimize/task.py"

    [`src/flagmega/optimize/task.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)

    The frozen optimization contract.

    **Functions and methods**

    - [`_fail(path: str, message: str) -> NoReturn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L52) · C901 1
    - [`_mapping(value: Any, path: str) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L56) · C901 2
    - [`_exact_keys(value: Mapping[str, Any], allowed: set[str], path: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L62) · C901 2
    - [`_nonempty(value: Any, path: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L68) · C901 2
    - [`_placeholder(value: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L74) · C901 1 · A draft may keep ``ASK``/``USER_SUPPLIED`` until ``freeze``.
    - [`_flag(value: Any, path: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L80) · C901 3
    - [`_number(value: Any, path: str, *, minimum: float | None=None, positive: bool=False) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L88) · C901 5
    - [`_integer(value: Any, path: str, *, minimum: int=0) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L100) · C901 3
    - [`_enum(value: Any, allowed: tuple[str, ...], path: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L108) · C901 3
    - [`_validate_model(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L119) · C901 1
    - [`_validate_device(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L126) · C901 2
    - [`_validate_workload(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L136) · C901 1
    - [`_validate_metric(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L145) · C901 1
    - [`_validate_goal(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L154) · C901 3
    - [`_validate_sota(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L169) · C901 5
    - [`_validate_budgets(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L190) · C901 3
    - [`_validate_acceptance(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L216) · C901 1
    - [`_validate_stop(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L223) · C901 2
    - [`_validate_analysis(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L232) · C901 8 · ``analysis`` narrows the rule packs the run freezes at stage 1.
    - [`validate_task(data: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L270) · C901 4 · Validate a task contract and return it unchanged.
    - [`_validate_targets(data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L315) · C901 3 · ``goal.target`` and ``stop.target_metric`` name the same number when both are set.
    - [`unresolved_paths(value: Any, prefix: str='') -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L329) · C901 6 · Return every path whose value still asks the user a question.
    - [`canonical_json(task: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L348) · C901 1 · The exact bytes the frozen SHA-256 binds (stable across YAML layout).
    - [`task_sha256(task: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L354) · C901 1
    - [`optimize_dir(work_dir: os.PathLike[str] | str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L361) · C901 1
    - [`_append_gitignore(work: Path, entries: tuple[bytes, ...]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L369) · C901 3
    - [`ignore_local_dir(work: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L382) · C901 1
    - [`prepare_local_layout(work: Path, run: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L386) · C901 3 · Create the ignored run directories and the roots for curated output.
    - [`task_path(work_dir: os.PathLike[str] | str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L406) · C901 1
    - [`frozen_path(work_dir: os.PathLike[str] | str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L410) · C901 1
    - [`frozen_sha_path(work_dir: os.PathLike[str] | str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L414) · C901 1
    - [`_read_yaml(path: Path) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L418) · C901 3
    - [`load_task(path: os.PathLike[str] | str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L429) · C901 1 · Load and validate a working task contract.
    - [`atomic_write_text(path: Path, text: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L436) · C901 1 · Replace ``path`` with ``text`` without ever exposing a partial file.
    - [`_dump_yaml(task: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L445) · C901 1
    - [`freeze_task(work_dir: os.PathLike[str] | str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L449) · C901 2 · Validate the working contract and freeze it for every gate.
    - [`load_frozen(work_dir: os.PathLike[str] | str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L464) · C901 5 · Load the frozen contract and verify it was not edited by hand.
    - [`draft_changed(work_dir: os.PathLike[str] | str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L487) · C901 3 · True when the working draft differs from the frozen contract.
    - [`_deep_merge(base: dict[str, Any], answers: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L503) · C901 3
    - [`_default_draft(work_dir: Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L513) · C901 1
    - [`write_draft(work_dir: os.PathLike[str] | str, *, answers: Mapping[str, Any] | None=None, force: bool=False) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L521) · C901 3 · Write the run's ``task.yaml`` with the smallest useful set of questions.
    - [`read_draft(work_dir: os.PathLike[str] | str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L547) · C901 1
    - [`apply_answers(work_dir: os.PathLike[str] | str, answers: Mapping[str, Any]) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L551) · C901 1 · Merge answers into the existing draft and rewrite it.
    - [`_resolve_target(draft: dict[str, Any], answers: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L566) · C901 4 · A single target answers both the goal and the stop condition.
    - [`discover_work_dir(start: os.PathLike[str] | str | None=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L587) · C901 1 · ``$FLAGMEGA_OPT_WORK_DIR``, else the nearest directory above ``start`` with a task.

    **Internal imports**

    - [`flagmega.analyze.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/engine.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.hook`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/hook.py#L1)

??? note "src/flagmega/optimize/workflow/__init__.py"

    [`src/flagmega/optimize/workflow/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L1)

    Read-only workflow receipts, handoffs and post-build evaluation.

    **Functions and methods**

    - [`add_parsers(subparsers, json_option) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L22) · C901 1
    - [`_work_dir(args: argparse.Namespace) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L54) · C901 1
    - [`run_schema(args: argparse.Namespace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L58) · C901 1
    - [`run_validate(args: argparse.Namespace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L63) · C901 1
    - [`run_context(args: argparse.Namespace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L69) · C901 4
    - [`run_evaluation(args: argparse.Namespace)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/__init__.py#L91) · C901 2

    **Internal imports**

    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)
    - [`flagmega.optimize.workflow.context`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L1)
    - [`flagmega.optimize.workflow.eval_gate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L1)
    - [`flagmega.optimize.workflow.schemas`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L1)
    - [`flagmega.optimize.workflow.summary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L1)

??? note "src/flagmega/optimize/workflow/context.py"

    [`src/flagmega/optimize/workflow/context.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L1)

    Build a compact, read-only handoff for optimization experts and executors.

    **Functions and methods**

    - [`_row(item: Mapping[str, Any], keys: tuple[str, ...]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L33) · C901 1
    - [`_snapshot(state: Mapping[str, Any], work_dir: str | Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L37) · C901 2
    - [`_hotspots(profile: Mapping[str, Any]) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L55) · C901 4
    - [`_findings(state: Mapping[str, Any]) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L72) · C901 1
    - [`_history(state: Mapping[str, Any]) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L83) · C901 3
    - [`_current_artifact(state: Mapping[str, Any], profile: Mapping[str, Any]) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L96) · C901 3
    - [`_source_map(work_dir, name, artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L107) · C901 1
    - [`build_context_pack(work_dir: str | Path, *, role: str, kernel: str | None=None, artifact: str | Path | None=None, cache_dir: str | Path | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L121) · C901 6 · Collect the run snapshot and role-specific context without changing the run.
    - [`_table(rows: list[dict]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L153) · C901 2
    - [`_cell(value: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L164) · C901 1
    - [`_source_lines(chain: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L168) · C901 5
    - [`render_context_pack(pack: Mapping[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/context.py#L180) · C901 4

    **Internal imports**

    - [`flagmega.analyze`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.optimize.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/artifacts.py#L1)
    - [`flagmega.optimize.brief`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.gates`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/gates.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.workflow.schemas`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L1)
    - [`flagmega.optimize.workflow.summary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L1)
    - [`flagmega.query`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/__init__.py#L1)

??? note "src/flagmega/optimize/workflow/eval_gate.py"

    [`src/flagmega/optimize/workflow/eval_gate.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L1)

    Run post-build checks in a reproducible order and report compact receipts.

    **Functions and methods**

    - [`_tail(stdout: str, stderr: str) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L29) · C901 1
    - [`_parse_stdout(stdout: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L34) · C901 2
    - [`_bounded_json(value: Any) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L41) · C901 3
    - [`_run_command(command: str | list[str], *, cwd: Path, runner: Callable, log_dir: Path | None, gate: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L49) · C901 3
    - [`_as_bytes(output: str | bytes | None) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L76) · C901 1
    - [`_shell_gate(command: str | None, gate: str, run: Callable) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L80) · C901 2
    - [`_lint(root: Path) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L86) · C901 1
    - [`_generalization(root: Path) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L91) · C901 1
    - [`_cubin(artifact: Path, cache_dir: Path | None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L96) · C901 2
    - [`_run_gate(name: str, action: Callable[[], Mapping[str, Any]]) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L108) · C901 2
    - [`run_eval(artifact: str | Path, *, gates: Sequence[str] | str=DEFAULT_GATES, work_dir: str | Path | None=None, cache_dir: str | Path | None=None, numerics_cmd: str | None=None, bench_cmd: str | None=None, log_dir: str | Path | None=None, continue_on_error: bool=False, runner: Callable | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L117) · C901 7 · Evaluate selected gates on an artifact and return their exit status and receipts.
    - [`render_eval(report: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/eval_gate.py#L161) · C901 5

    **Internal imports**

    - [`flagmega.analyze`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/__init__.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.lint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/__init__.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.generalization_gate`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/generalization_gate.py#L1)
    - [`flagmega.optimize.jobs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)
    - [`flagmega.optimize.workflow.summary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L1)

??? note "src/flagmega/optimize/workflow/schemas.py"

    [`src/flagmega/optimize/workflow/schemas.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L1)

    Compact examples and read-only validation for optimization documents.

    **Functions and methods**

    - [`_examples() -> dict[str, tuple[dict[str, Any], list[str]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L22) · C901 1
    - [`schema_document(kind: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L78) · C901 3 · Return a canonical skeleton and its required constraints.
    - [`render_schema(document: dict[str, Any]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L95) · C901 2
    - [`_require(condition: bool, message: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L105) · C901 2
    - [`_text(value: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L110) · C901 1
    - [`_plan_kernel(item: Any, index: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L114) · C901 1
    - [`_validate_plan(data: dict[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L132) · C901 2
    - [`_validate_result(data: dict[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L150) · C901 2
    - [`validate_document(kind: str, path: str | Path, work_dir: str | Path | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/schemas.py#L166) · C901 5 · Check a document, optionally dry-running the state machine for a plan.

    **Internal imports**

    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.kernel_trace`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/kernel_trace.py#L1)
    - [`flagmega.optimize.profile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/profile.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)
    - [`flagmega.optimize.task`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/task.py#L1)

??? note "src/flagmega/optimize/workflow/summary.py"

    [`src/flagmega/optimize/workflow/summary.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L1)

    Bounded job receipts for orchestrator handoffs.

    **Functions and methods**

    - [`clip(text: str, limit: int=_STRING_LIMIT) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L25) · C901 1
    - [`_project(value: Any, depth: int=0) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L29) · C901 5
    - [`_result_projection(result: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L42) · C901 5
    - [`_log_summary(path: Path, *, failed: bool, codex: bool) -> tuple[str | None, dict[str, int], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L55) · C901 10
    - [`_elapsed(data: Mapping[str, Any]) -> float | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L80) · C901 3
    - [`summarize_job(work_dir: str | Path, job_id: str, *, state: Mapping[str, Any] | None=None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L91) · C901 3 · Read the job's receipts and keep only compact, actionable fields.
    - [`render_job_summary(summary: Mapping[str, Any]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L119) · C901 7
    - [`with_wait_brief(work_dir: Path, report: dict[str, Any]) -> tuple[dict[str, Any], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/workflow/summary.py#L139) · C901 1 · Attach the job receipts and the current brief to a completed wait.

    **Internal imports**

    - [`flagmega.optimize.brief`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/brief.py#L1)
    - [`flagmega.optimize.clock`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/clock.py#L1)
    - [`flagmega.optimize.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/errors.py#L1)
    - [`flagmega.optimize.jobs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/jobs.py#L1)
    - [`flagmega.optimize.state`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/optimize/state.py#L1)

??? note "src/flagmega/options.py"

    [`src/flagmega/options.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L1)

    Immutable compiler options.

    **Classes**

    - [`CompileOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L41)
        - Fields `target: str = 'nvidia-sm90'`, `emit_every_stage: bool = False`, `require_review: bool = False`, `work_dir: Path | None = None`, `policy: str | None = None`, `dump_flags: DumpFlags = DumpFlags.NONE`, `bufferize_opt_level: str | None = None`, `placement: Placement | None = None`, `codegen_backend: str | None = None`, `require_adapter_free: bool = False`, `heterogeneous_protocol: str | None = None`, `shape_bucket_segment: int | None = None`, `topology: str | None = None`, `execution_policy: str | None = None`, `worker_count: int | None = None`, `weight_quantization: str | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L69) · C901 8
        - [`effective_dump_flags(self) -> DumpFlags`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L97) · C901 2 · Keep ``emit_every_stage`` as a compatibility alias for Compile.
    - [`RunOptions`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L107)
        - Fields `device: str = 'cuda:0'`

    **Functions and methods**

    - [`parse_placement(value: str) -> Placement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/options.py#L15) · C901 5 · Parse the stable CLI placement spelling ``name=AxB/levels``.

    **Internal imports**

    - [`flagmega.diagnostics.dump`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/diagnostics/dump.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.weight_quantization`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/weight_quantization.py#L1)

??? note "src/flagmega/query/__init__.py"

    [`src/flagmega/query/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/__init__.py#L1)

    Read-only source introspection and architecture documentation.

    **Internal imports**

    - [`flagmega.query.artifact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L1)
    - [`flagmega.query.atlas`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L1)
    - [`flagmega.query.domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)
    - [`flagmega.query.portal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L1)

??? note "src/flagmega/query/artifact.py"

    [`src/flagmega/query/artifact.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L1)

    Read-only queries for generated kernels and their compiler source chain.

    **Functions and methods**

    - [`_assignments(nodes: Iterable[ast.stmt]) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L22) · C901 1
    - [`_source_functions(facts: ArtifactFacts) -> tuple[dict, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L30) · C901 9
    - [`_match_kernels(facts: ArtifactFacts, kernel: str | None, *, required: bool) -> list[KernelFact]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L59) · C901 4
    - [`_kernel_row(kernel: KernelFact, spans: dict) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L72) · C901 1
    - [`_snippet(path: str, lines: list[str], start: int, end: int, limit: int | None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L82) · C901 1
    - [`_kernel_source(kernels: list[KernelFact], spans: dict, contents: dict, max_lines: int) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L90) · C901 3
    - [`_call_terms(node: ast.Call) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L104) · C901 3
    - [`_ir_snippets(facts: ArtifactFacts, kernels: list[KernelFact], max_lines: int) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L115) · C901 6
    - [`query_artifact(artifact_dir: str | Path, *, kernel: str | None=None, section: str='summary', max_lines: int=200) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L145) · C901 5 · Read generated function spans or matching IR snippets from an artifact.
    - [`_artifact_seeds(artifact: str | Path, name: str) -> tuple[list[dict], set[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L169) · C901 2
    - [`_call_seeds(call) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L184) · C901 1
    - [`_search_terms(seeds: set[str]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L189) · C901 3
    - [`_reference_pattern(terms: set[str], definitions: list[dict]) -> re.Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L199) · C901 2
    - [`_example_benchmarks(root: Path) -> list[Path]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L206) · C901 4
    - [`_chain_sources(graph: CodebaseGraph, root: Path, pattern: re.Pattern) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L222) · C901 5
    - [`_bounded_locations(rows: Iterable[dict]) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L242) · C901 1
    - [`query_kernel(graph: CodebaseGraph, repo_root: Path | str, name: str, *, artifact: str | Path | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L247) · C901 3 · Trace a name through op definitions, compiler source, tests and benchmarks.

    **Internal imports**

    - [`flagmega.analyze.facts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/analyze/facts.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)
    - [`flagmega.query.domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)
    - [`flagmega.query.registries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L1)

??? note "src/flagmega/query/atlas.py"

    [`src/flagmega/query/atlas.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L1)

    Render the bilingual architecture Atlas in memory.

    **Classes**

    - [`_Atlas`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L104)
        - [`__init__(self, graph: CodebaseGraph, locale: str, github_ref: str)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L105) · C901 1
        - [`label(self, key: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L110) · C901 1
        - [`link(self, path: str, line: int=1, title: str | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L113) · C901 1
        - [`table(self, keys: tuple[str, ...], rows) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L116) · C901 1
        - [`subsystem_link(self, key: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L122) · C901 1

    **Functions and methods**

    - [`_resolve_language(locale: str | None, lang: str | None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L92) · C901 2 · Resolve the output language, giving an explicit ``lang`` precedence over ``locale``.
    - [`_code(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L126) · C901 1
    - [`_prose(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L132) · C901 1
    - [`_section(title: str, body: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L136) · C901 1
    - [`_flowchart(labels: dict[str, str], edges: Counter) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L140) · C901 2
    - [`_index(atlas: _Atlas) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L150) · C901 1
    - [`_radar(atlas: _Atlas) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L173) · C901 2
    - [`_directory_radar(atlas: _Atlas, directories) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L190) · C901 2
    - [`_coupling_radar(atlas: _Atlas, report) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L205) · C901 1
    - [`_subsystem_flowchart(graph: CodebaseGraph, item: SubsystemInfo) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L215) · C901 4
    - [`_diagram_member(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L231) · C901 1
    - [`_core_classes(modules: list[ModuleInfo]) -> list[tuple[str, ClassInfo]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L235) · C901 1
    - [`_class_diagram(atlas: _Atlas, modules: list[ModuleInfo]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L249) · C901 8
    - [`_function_item(atlas: _Atlas, module: ModuleInfo, item: FunctionInfo) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L273) · C901 1
    - [`_class_items(atlas: _Atlas, module: ModuleInfo, cls: ClassInfo) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L279) · C901 3
    - [`_module_inventory(atlas: _Atlas, module: ModuleInfo) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L289) · C901 7
    - [`_subsystem(atlas: _Atlas, item: SubsystemInfo) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L308) · C901 1
    - [`render_atlas_pages(repo_root: str | Path, locale: str='en', github_ref: str='main', graph: CodebaseGraph | None=None, *, lang: str | None=None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/atlas.py#L326) · C901 1 · Generate localized Markdown keyed by Atlas URI without writing any files.

    **Internal imports**

    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)

??? note "src/flagmega/query/command.py"

    [`src/flagmega/query/command.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L1)

    Command-line interface for repository source queries.

    **Functions and methods**

    - [`add_query_subparser(subparsers) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L30) · C901 3
    - [`_result(args: argparse.Namespace) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L55) · C901 8
    - [`_text(value, indent: str='')`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L79) · C901 9
    - [`run_query_command(args: argparse.Namespace) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/command.py#L102) · C901 4

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.lint.command`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/command.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.query.artifact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/artifact.py#L1)
    - [`flagmega.query.domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)

??? note "src/flagmega/query/domain.py"

    [`src/flagmega/query/domain.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1)

    Source-backed operator, extension, dependency, and symbol queries.

    **Functions and methods**

    - [`_identifier(node: ast.AST) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L60) · C901 1
    - [`_op_decorator(node: ast.ClassDef, bindings: dict[str, str]) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L64) · C901 5
    - [`_op_parameters(node: ast.ClassDef) -> tuple[list[dict], list[dict]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L78) · C901 4
    - [`_op_definitions(graph: CodebaseGraph, root: Path)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L94) · C901 7
    - [`_term_pattern(definitions: list[dict]) -> re.Pattern`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L115) · C901 1
    - [`_op_sources(graph: CodebaseGraph, root: Path, pattern: re.Pattern) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L124) · C901 4
    - [`query_op(graph: CodebaseGraph, repo_root: Path | str, name: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L138) · C901 3 · Find operator definitions and source locations that mention matching symbols.
    - [`_registered_extensions(graph: CodebaseGraph, root: Path, qualified: str, classes: dict) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L155) · C901 9
    - [`_registered_class(arg: ast.expr, node: ast.AST, bindings: dict, classes: dict, path: str) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L179) · C901 2
    - [`_symbol_location(module: ModuleInfo, name: str, line: int) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L187) · C901 1
    - [`_target_registrations(graph: CodebaseGraph, root: Path) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L191) · C901 2
    - [`_pipeline_registrations(graph: CodebaseGraph, root: Path, module: ModuleInfo) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L202) · C901 4
    - [`_provider_registrations(graph: CodebaseGraph, root: Path) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L215) · C901 4
    - [`_host_registrations(module: ModuleInfo, cls: ClassInfo, factory: str) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L225) · C901 1
    - [`_extension_index(graph: CodebaseGraph, root: Path, classes: dict)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L233) · C901 10
    - [`_implementation_scope(contract: str, module: ModuleInfo, cls: ClassInfo) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L274) · C901 6
    - [`_protocol_implementations(qualified: str, cls: ClassInfo, classes: dict, members) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L290) · C901 3
    - [`_workspace_implementations(graph: CodebaseGraph) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L304) · C901 4
    - [`_extension_registrations(graph: CodebaseGraph, root: Path, qualified: str, classes: dict) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L317) · C901 5
    - [`_extension_implementations(graph: CodebaseGraph, qualified: str, classes: dict, members, registrations: list[dict]) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L330) · C901 3
    - [`_extension_entry(graph: CodebaseGraph, root: Path, name: str, classes: dict, members, subclasses: list[dict]) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L342) · C901 1
    - [`query_ext(graph: CodebaseGraph, repo_root: Path | str, protocol: str | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L355) · C901 5 · Find extension contracts, subclasses, structural implementations, and registration sites.
    - [`_edge_record(graph: CodebaseGraph, source: str, target: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L377) · C901 1
    - [`query_deps(graph: CodebaseGraph, target: str | Path) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L384) · C901 6 · List dependencies entering, leaving, and staying inside the selected scope.
    - [`query_symbols(graph: CodebaseGraph, target: str | Path) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L408) · C901 1 · List symbols and imports for exact modules or package scopes.
    - [`query_radar(graph: CodebaseGraph, top: int=15) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L413) · C901 1 · Return compact, serializable rankings of source architecture metrics.
    - [`_metric_row(module: ModuleInfo, metric: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L426) · C901 1

    **Internal imports**

    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)
    - [`flagmega.query.placement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L1)
    - [`flagmega.query.recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L1)
    - [`flagmega.query.registries`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L1)

??? note "src/flagmega/query/graph.py"

    [`src/flagmega/query/graph.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)

    Read-only source graph and architecture metrics.

    **Classes**

    - [`FunctionInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L33)
        - Fields `name: str`, `line: int`, `end_line: int`, `signature: str`, `complexity: int`, `docstring: str`, `is_public: bool`, `is_abstract: bool`
    - [`ClassInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L45)
        - Fields `name: str`, `line: int`, `end_line: int`, `bases: tuple[str, ...]`, `base_refs: tuple[str, ...]`, `is_protocol: bool`, `is_dataclass: bool`, `is_abc: bool`, `fields: tuple[str, ...]`, `methods: tuple[FunctionInfo, ...]`, `docstring: str`
    - [`ModuleInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L60)
        - Fields `module: str`, `path: str`, `layer: str`, `domain: str`, `subsystem: str`, `subpackage: str`, `loc: int`, `docstring: str`, `internal_imports: tuple[str, ...]`, `external_imports: tuple[str, ...]`, `classes: tuple[ClassInfo, ...]`, `functions: tuple[FunctionInfo, ...]`, `fan_in: int`, `fan_out: int`, `max_complexity: int`
        - [`all_functions(self) -> tuple[FunctionInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L78) · C901 1
    - [`SubsystemInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L83)
        - Fields `key: str`, `layer: str`, `modules: tuple[str, ...]`, `module_count: int`, `class_count: int`, `function_count: int`, `loc: int`, `fan_in: int`, `fan_out: int`, `max_complexity: int`
    - [`ComplexityInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L97)
        - Fields `module: str`, `subsystem: str`, `path: str`, `name: str`, `line: int`, `complexity: int`
    - [`DirectoryInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L107)
        - Fields `path: str`, `file_count: int`, `cap_applies: bool`, `subsystems: tuple[str, ...]`
    - [`CouplingInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L115)
        - Fields `source: str`, `target: str`, `source_subsystem: str`, `target_subsystem: str`, `edge_count: int`, `example_source: str`, `example_target: str`, `source_line: int`
    - [`RadarReport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L127)
        - Fields `top_fan_out: tuple[ModuleInfo, ...]`, `top_fan_in: tuple[ModuleInfo, ...]`, `top_loc: tuple[ModuleInfo, ...]`, `top_complexity: tuple[ComplexityInfo, ...]`, `near_flat_cap_dirs: tuple[DirectoryInfo, ...]`, `cross_subdomain_hotspots: tuple[CouplingInfo, ...]`
    - [`CodebaseGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L137)
        - Fields `repo_root: Path`, `modules: Mapping[str, ModuleInfo]`, `subsystems: Mapping[str, SubsystemInfo]`, `edges: tuple[tuple[str, str], ...]`, `edge_lines: Mapping[tuple[str, str], int]`, `incoming: Mapping[str, tuple[str, ...]]`
        - [`resolve(self, target: str | Path) -> tuple[ModuleInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L145) · C901 5 · Resolve a module, package prefix, or absolute or repository-relative path.
        - [`radar(self, top: int=15) -> RadarReport`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L165) · C901 2

    **Functions and methods**

    - [`_rank(modules: Iterable[ModuleInfo], metric: str, top: int) -> tuple[ModuleInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L178) · C901 1
    - [`_complexity_ranking(modules: Iterable[ModuleInfo], top: int) -> tuple[ComplexityInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L182) · C901 1
    - [`_flat_directories(modules: Iterable[ModuleInfo]) -> tuple[DirectoryInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L194) · C901 3
    - [`_coupling_ranking(graph: CodebaseGraph, top: int) -> tuple[CouplingInfo, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L208) · C901 3
    - [`_summary(node: ast.Module | ast.ClassDef | FunctionNode) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L223) · C901 1
    - [`_irrefutable(pattern: ast.pattern) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L227) · C901 3
    - [`_match_branches(node: ast.Match) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L235) · C901 1
    - [`_complexity(node: FunctionNode) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L240) · C901 5 · Count Ruff C901 branch points, including nested definitions and class bodies.
    - [`_function(node: FunctionNode, bindings: Mapping[str, str]) -> FunctionInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L256) · C901 1
    - [`_reference(node: ast.expr, bindings: Mapping[str, str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L265) · C901 3
    - [`_fields(node: ast.ClassDef) -> Iterable[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L275) · C901 6
    - [`_class(node: ast.ClassDef, bindings: Mapping[str, str]) -> ClassInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L285) · C901 1
    - [`module_bindings(tree: ast.Module, package: str) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L299) · C901 6 · Map locally imported names to qualified references for static resolution.
    - [`_subpackage(source: PythonSource, domain: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L315) · C901 3
    - [`_module(source: PythonSource, dependencies: Mapping[str, int]) -> ModuleInfo`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L326) · C901 1
    - [`_subsystems(modules: Mapping[str, ModuleInfo], edges: tuple[tuple[str, str], ...]) -> dict[str, SubsystemInfo]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L341) · C901 4
    - [`_import_lines(source: PythonSource, names: set[str]) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L362) · C901 3
    - [`build_codebase_graph(repo_root: str | Path | None=None) -> CodebaseGraph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L371) · C901 6 · Inspect the current checkout without importing indexed modules or writing a cache.

    **Internal imports**

    - [`flagmega.lint.layers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.taxonomy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)

??? note "src/flagmega/query/placement.py"

    [`src/flagmega/query/placement.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L1)

    Canonical placement guidance for source changes.

    **Classes**

    - [`_Placement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L28)
        - Fields `directory: str`, `filename: str`, `tests: str`

    **Functions and methods**

    - [`_platform(value: str | None) -> tuple[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L60) · C901 4
    - [`_validate_option(label: str, value: str | None, choices, roles: set[str], role: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L73) · C901 4
    - [`_placement_values(role: str, platform: str | None, category: str | None, dtype: str | None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L82) · C901 3
    - [`_import_guidance(directory: str) -> tuple[str, list[str], list[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L100) · C901 3
    - [`query_where(role: str, platform: str | None=None, category: str | None=None, dtype: str | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L113) · C901 6 · Return taxonomy placement and layer guidance for an implementation role.

    **Internal imports**

    - [`flagmega.lint.layers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.taxonomy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)

??? note "src/flagmega/query/portal.py"

    [`src/flagmega/query/portal.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L1)

    Render the example catalog and vendor matrix from checkout data.

    **Classes**

    - [`_Words`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L159) · Pick the English or Simplified Chinese variant of a UI string.
        - [`__init__(self, lang: str | None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L162) · C901 1
        - [`__call__(self, key: str, **fields) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L166) · C901 1
        - [`statuses(self) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L169) · C901 1

    **Functions and methods**

    - [`_read_json(path: Path) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L173) · C901 2
    - [`_release_entries(root: Path, index: Mapping | str | Path | None) -> Mapping`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L180) · C901 5
    - [`_local_file(directory: Path, relative: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L194) · C901 2
    - [`_figure(directory: Path, relative: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L201) · C901 2
    - [`_merge_release(slot: dict, releases: Mapping) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L208) · C901 4
    - [`_load_example(path: Path, releases: Mapping) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L224) · C901 4
    - [`load_example_catalog(root: str | Path, flagrelease_index: Mapping | str | Path | None=None) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L237) · C901 2 · Read examples in repository order and attach each example's absolute directory.
    - [`_targets(entry: dict) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L256) · C901 1
    - [`_title(entry: dict) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L261) · C901 1
    - [`_table(headers: tuple[str, ...], rows) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L265) · C901 2
    - [`_bash(command: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L272) · C901 1
    - [`_github_link(ref: str, path: str, label: str, line: int | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L276) · C901 1
    - [`_release_url(release: dict) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L281) · C901 1
    - [`_select(name: str, label: str, options: Mapping[str, str], words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L285) · C901 1
    - [`_catalog_controls(entries: list[dict], words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L291) · C901 1
    - [`_catalog_performance(entry: dict, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L309) · C901 4
    - [`_catalog_row(entry: dict, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L322) · C901 2
    - [`_catalog_page(entries: list[dict], words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L345) · C901 1
    - [`_benchmark(entry: dict, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L364) · C901 4
    - [`_download(release: dict, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L384) · C901 1
    - [`_local_commands(entry: dict, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L406) · C901 1
    - [`_detail_page(entry: dict, root: Path, ref: str, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L417) · C901 2
    - [`_symbols(ref: str, items: list[dict]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L440) · C901 1
    - [`_paths(ref: str, paths: list[str]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L445) · C901 1
    - [`_target_details(target: dict, ref: str, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L449) · C901 1
    - [`_matrix_targets(root: Path, graph, ref: str, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L462) · C901 1
    - [`_matrix_extensions(root: Path, graph, ref: str, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L478) · C901 1
    - [`_matrix_placement(words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L492) · C901 1
    - [`_matrix_recipe(task: str, ref: str, words: _Words) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L504) · C901 1
    - [`_vendor_page(root: Path, ref: str, graph: CodebaseGraph | None=None, words: _Words | None=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L520) · C901 1
    - [`render_portal_pages(root: str | Path, github_ref: str='main', flagrelease_index: Mapping | str | Path | None=None, graph: CodebaseGraph | None=None, *, lang: str='en') -> tuple[dict[str, str], dict[str, Path]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/portal.py#L532) · C901 1 · Return virtual Markdown and original SVG paths keyed by their docs URIs.

    **Internal imports**

    - [`flagmega.query.domain`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/domain.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)
    - [`flagmega.query.placement`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/placement.py#L1)
    - [`flagmega.query.recipes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L1)

??? note "src/flagmega/query/recipes.py"

    [`src/flagmega/query/recipes.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L1)

    Curated change recipes with examples from the FlagMega checkout.

    **Functions and methods**

    - [`_recipe(task: str, title: str, summary: str, steps: tuple, tests: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L13) · C901 1
    - [`query_recipe(task: str | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/recipes.py#L75) · C901 3 · Return the recipe index or a fresh copy of a named recipe.

??? note "src/flagmega/query/registries.py"

    [`src/flagmega/query/registries.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L1)

    Static projections of the built-in target and stage registries.

    **Functions and methods**

    - [`read_tree(repo_root: Path, path: str) -> ast.Module`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L23) · C901 1
    - [`declaration(nodes: list[ast.stmt], name: str) -> ast.expr | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L27) · C901 4
    - [`literal(node: ast.expr | None, default=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L36) · C901 2
    - [`source_mention(root: Path, path: str, pattern: re.Pattern) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L43) · C901 2
    - [`related_tests(root: Path, pattern: re.Pattern) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L51) · C901 1
    - [`_targets(graph: CodebaseGraph, root: Path) -> dict[str, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L56) · C901 6
    - [`_platform_file(path: Path, vendor: str, arch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L83) · C901 1
    - [`_target_modules(graph: CodebaseGraph, vendor: str, arch: str) -> list[ModuleInfo]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L88) · C901 1
    - [`_symbols(modules: list[ModuleInfo], pattern: str, excluded: tuple[str, ...]=()) -> list[dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L95) · C901 1
    - [`_target_assets(graph: CodebaseGraph, root: Path, vendor: str, arch: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L107) · C901 1
    - [`query_target(graph: CodebaseGraph, repo_root: Path | str, name: str | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L124) · C901 3 · Read built-in registration, implementation, and platform assets for a target.
    - [`_call_name(node: ast.AST) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L154) · C901 3
    - [`_stage_calls(tree: ast.Module)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L162) · C901 4
    - [`_pipeline_calls(graph: CodebaseGraph, root: Path) -> list[ast.Call]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L171) · C901 2
    - [`_pipeline_order(stages: dict[str, dict], root: Path, graph: CodebaseGraph) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L180) · C901 6
    - [`_stage_order(stages: dict[str, dict], root: Path, graph: CodebaseGraph) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L196) · C901 4
    - [`_executable_nodes(node: ast.AST)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L216) · C901 6
    - [`_stage_symbols(nodes: list[ast.AST], local_functions: dict[str, ast.AST]) -> tuple[set[str], set[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L233) · C901 7
    - [`_definition(reference: str, graph: CodebaseGraph, root: Path, seen: frozenset[str]=frozenset()) -> dict | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L251) · C901 4
    - [`_target_stage_registrations(graph: CodebaseGraph, root: Path) -> dict[str, list[dict]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L265) · C901 6
    - [`_registered_passes(registrar: ast.FunctionDef)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L280) · C901 4
    - [`_target_hooks(graph: CodebaseGraph) -> dict[str, list[dict]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L288) · C901 5
    - [`_stage_records(tree: ast.Module, graph: CodebaseGraph, root: Path, path: str) -> dict[str, dict]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L299) · C901 3
    - [`query_stage(graph: CodebaseGraph, repo_root: Path | str, name: str | None=None) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/registries.py#L329) · C901 5 · Read stage registrations in pipeline order, with aliases and source locations.

    **Internal imports**

    - [`flagmega.lint.layers`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/layers.py#L1)
    - [`flagmega.lint.sources`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/sources.py#L1)
    - [`flagmega.lint.taxonomy`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/lint/taxonomy.py#L1)
    - [`flagmega.query.graph`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/query/graph.py#L1)

??? note "src/flagmega/serving/__init__.py"

    [`src/flagmega/serving/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/__init__.py#L1)

    Standalone artifact-backed text generation and Ollama-compatible serving.

    **Internal imports**

    - [`flagmega.serving.block_manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L1)
    - [`flagmega.serving.continuous_engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L1)
    - [`flagmega.serving.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hub`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)
    - [`flagmega.serving.manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L1)
    - [`flagmega.serving.metrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)
    - [`flagmega.serving.scheduler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L1)
    - [`flagmega.serving.server`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1)
    - [`flagmega.serving.store`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L1)

??? note "src/flagmega/serving/arm_ggml/__init__.py"

    [`src/flagmega/serving/arm_ggml/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1)

    **Classes**

    - [`VerifiedArmGgml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L154)
        - Fields `gguf: Path`, `pin: str`, `provider: dict`, `artifact: dict`, `module: ServeIRModuleProxy`

    **Functions and methods**

    - [`has_arm_ggml(root: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L50) · C901 1
    - [`_exact_eq(actual: object, expected: object) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L55) · C901 3
    - [`_resolve_inputs(root: Path, gguf: Path) -> tuple[Path, Path]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L67) · C901 3
    - [`_safe_path(root: Path, rel: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L77) · C901 3
    - [`_parse_spec(spec: object, label: str) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L87) · C901 3
    - [`_check_file(path: Path, spec: object, label: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L103) · C901 3
    - [`_check_manifest(manifest: object) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L113) · C901 5
    - [`verify_arm_ggml(root: Path, gguf: Path, pin: str) -> dict`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L125) · C901 6
    - [`require_arm_file(name: str) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L146) · C901 2
    - [`verify_configured_arm_ggml(root: Path) -> VerifiedArmGgml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L162) · C901 4 · Verify the pinned provider files and the native serve descriptor they accompany.
    - [`_write_private(path: Path, text: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L186) · C901 2
    - [`_validate_state_directory(state: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L195) · C901 6
    - [`render_arm_ggml(root: Path, gguf: Path, state: Path, manifest: dict) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L208) · C901 4
    - [`_render_templates(root: Path, gguf: Path, state: Path, manifest: dict) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L224) · C901 11

    **Internal imports**

    - [`flagmega.abi.native.ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/native/ggml.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.artifact_paths`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/artifact_paths.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)

??? note "src/flagmega/serving/arm_ggml/session.py"

    [`src/flagmega/serving/arm_ggml/session.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L1)

    **Classes**

    - [`ArmGgmlSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L20) · Bases `LlamaServerSession`
        - [`__init__(self, root: str | Path, ctx_size: int | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L21) · C901 3
        - [`_start_process(self, *, startup_timeout_s: float) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L46) · C901 1
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L111) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.serving.arm_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1)
    - [`flagmega.serving.ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L1)

??? note "src/flagmega/serving/backend.py"

    [`src/flagmega/serving/backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L1)

    Single-sequence artifact serving with legacy, Ragged and host-staged entry bindings.

    **Classes**

    - [`ArtifactBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L153)
        - [`__init__(self, model, *, sampling=_DEFAULT_SAMPLING, cuda_graph=True, warmups=3, prefill_model=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L154) · C901 6
        - [`_initialize_legacy(self, cuda_graph, warmups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L189) · C901 7
        - [`_attach_prefill(self, prefill_model)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L236) · C901 5
        - [`_prefill_chunks(self, prompt_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L255) · C901 7 · Append an uncached prompt: whole chunks, then one-token steps for the tail.
        - [`_initialize_sampling(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L281) · C901 2
        - [`set_sampling(self, sampling: SamplingConfig)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L290) · C901 2 · Update per-request sampling settings without reloading the artifact.
        - [`_validate_sampling(self, sampling)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L298) · C901 3
        - [`_initialize_ragged(self, cuda_graph, warmups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L305) · C901 2
        - [`_initialize_host_staged(self, cuda_graph, warmups)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L327) · C901 13
        - [`supports_incremental_prefill(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L415) · C901 1
        - [`supports_prefix_reuse(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L421) · C901 2
        - [`prefix_checkpoint_interval(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L427) · C901 1
        - [`prefill_checkpoint_block_sizes(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L431) · C901 1
        - [`buckets_used(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L435) · C901 1
        - [`load(cls, artifact, *, device='cuda:0', frozen_native=None, trust_verified=False, worker_count=None, prefill_artifact=None, speculative_decoding=False, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L439) · C901 13
        - [`_load_speculative_session(self, *, warmup)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L484) · C901 4
        - [`_greedy_token(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L505) · C901 2
        - [`_prepare(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L509) · C901 1
        - [`_device_context(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L513) · C901 1
        - [`_prepare_on_device(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L517) · C901 2
        - [`_launch(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L523) · C901 1
        - [`_launch_on_device(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L527) · C901 3
        - [`_replay(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L535) · C901 2
        - [`append(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L542) · C901 8
        - [`prefill(self, prompt_tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L591) · C901 16 · Consume a suffix using the artifact's available token intervals.
        - [`sample(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L646) · C901 4
        - [`rewind(self, length)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L660) · C901 7
        - [`snapshot_prefix(self, *, speculative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L685) · C901 1
        - [`restore_prefix(self, snapshot, tokens, *, speculative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L690) · C901 3
        - [`retain_speculative_prefix(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L699) · C901 2
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L707) · C901 5
        - [`synchronize(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L730) · C901 2
        - [`info(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L735) · C901 5
        - [`_require_open(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L808) · C901 2
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L812) · C901 3

    **Functions and methods**

    - [`_parse_cpulist(text: str) -> set[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L31) · C901 5
    - [`_bind_numa_memory(node: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L48) · C901 11
    - [`_bind_pcie_local_cpu_affinity(device: 'torch.device', *, sysfs_root: Path=Path('/sys')) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L115) · C901 9
    - [`_worker_team_artifact(artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L827) · C901 1

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1)
    - [`flagmega.runtime.programs.dflash2_speculative`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/dflash2_speculative.py#L1)
    - [`flagmega.serving.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)

??? note "src/flagmega/serving/block_manager.py"

    [`src/flagmega/serving/block_manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L1)

    Physical page and recurrent slot ownership for serving requests.

    **Classes**

    - [`PagedKVBlockManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L9) · Share immutable, computed full pages and evict idle pages in LRU order.
        - [`__init__(self, num_blocks: int, block_size: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L12) · C901 2
        - [`num_free_blocks(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L27) · C901 1
        - [`num_cached_blocks(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L31) · C901 1
        - [`block_table(self, request_id) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L34) · C901 1
        - [`allocate_pages(self, request_id, count: int) -> list[int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L37) · C901 6
        - [`free_pages(self, request_id) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L55) · C901 4
        - [`reuse_prefix(self, request_id, prompt_tokens) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L65) · C901 5 · Pin matching full pages while leaving a token to produce prompt logits.
        - [`cache_prefix(self, request_id, computed_tokens) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L87) · C901 4 · Publish newly computed full pages after the forward step succeeds.
        - [`clear_prefix_cache(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L104) · C901 1
    - [`RecurrentStateSlotManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L111) · Allocate one independent physical slot for each active request.
        - [`__init__(self, max_state_slots: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L114) · C901 2
        - [`num_free_slots(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L121) · C901 1
        - [`allocate_slot(self, request_id) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L124) · C901 2
        - [`free_slot(self, request_id) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L129) · C901 2
        - [`slot_of(self, request_id) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L134) · C901 1

??? note "src/flagmega/serving/chat.py"

    [`src/flagmega/serving/chat.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L1)

    Tokenizer-owned chat formatting and incremental text display.

    **Classes**

    - [`TextStream`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L50) · Commit complete words/lines; never emit incomplete UTF-8 byte tokens.
        - Fields `_COMPACT_WINDOW = 16`
        - [`__init__(self, tokenizer, write, *, skip_special_tokens: bool=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L55) · C901 1
        - [`put(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L65) · C901 5
        - [`finish(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L87) · C901 2
    - [`ChatSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L93)
        - [`__init__(self, engine, tokenizer, *, system_prompt=None, template_kwargs=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L94) · C901 2
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L103) · C901 1
        - [`chat(self, text, *, max_new_tokens=128, write=lambda text: None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L107) · C901 3

    **Functions and methods**

    - [`load_tokenizer(checkpoint, backend, *, require_config=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L11) · C901 9

??? note "src/flagmega/serving/chat_cli.py"

    [`src/flagmega/serving/chat_cli.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L1)

    Standalone interactive text generation from a FlagMega executable artifact.

    **Functions and methods**

    - [`create_parser()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L21) · C901 1
    - [`_artifact_target(artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L74) · C901 1
    - [`_load_chat_backend(args, parser, sampling, *, workers)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L79) · C901 6
    - [`thread_options(threads, workers, cpu)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L103) · C901 2 · Split the CLI thread options into (torch intra-op threads, worker count).
    - [`_parse_chat_request(parser, args)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L112) · C901 8
    - [`main(argv=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L133) · C901 15
    - [`_run_interactive_session(chat, last, args, write, record)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat_cli.py#L231) · C901 12

    **Internal imports**

    - [`flagmega.serving.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L1)
    - [`flagmega.serving.chat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L1)
    - [`flagmega.serving.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)
    - [`flagmega.serving.hexagon_backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)

??? note "src/flagmega/serving/continuous_engine.py"

    [`src/flagmega/serving/continuous_engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L1)

    Synchronous multi-request generation over a shared Ragged artifact.

    **Classes**

    - [`ContinuousBatchEngine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L16) · Drive a loaded runtime from one host loop and deliver tokens synchronously.
        - [`__init__(self, runtime, *, max_batched_tokens=None, max_num_seqs=None, chunk_size=None, cuda_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L19) · C901 2
        - [`_limit(value, maximum, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L44) · C901 3
        - [`prefix_cache_hits(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L52) · C901 1
        - [`num_free_blocks(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L56) · C901 1
        - [`num_cached_blocks(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L60) · C901 1
        - [`total_blocks(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L64) · C901 1
        - [`submit(self, prompt_tokens, *, max_new_tokens=128, sampling=None, eos_token_ids=(), ignore_eos=False, on_token=None) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L67) · C901 1
        - [`_new_request(self, prompt_tokens, *, max_new_tokens=128, sampling=None, eos_token_ids=(), ignore_eos=False, on_token=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L74) · C901 5
        - [`_enqueue(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L90) · C901 1
        - [`_sample(self, plan, logits, greedy)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L94) · C901 7
        - [`step(self) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L116) · C901 2
        - [`_step(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L125) · C901 5
        - [`_deliver(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L146) · C901 7
        - [`_record_result(self, request, now)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L166) · C901 1
        - [`run_until_complete(self) -> dict[str, GenerationResult]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L179) · C901 2
        - [`generate_batch(self, prompts, **kwargs) -> list[GenerationResult]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L185) · C901 5
        - [`generate(self, prompt_tokens, **kwargs) -> GenerationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L199) · C901 1
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L202) · C901 2
        - [`_discard_active_requests(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/continuous_engine.py#L209) · C901 1

    **Internal imports**

    - [`flagmega.serving.block_manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L1)
    - [`flagmega.serving.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)
    - [`flagmega.serving.metrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1)
    - [`flagmega.serving.ragged`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)
    - [`flagmega.serving.scheduler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L1)

??? note "src/flagmega/serving/engine.py"

    [`src/flagmega/serving/engine.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)

    Synchronous generation with exact token-prefix cache reuse.

    **Classes**

    - [`GenerationResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L12)
        - Fields `prompt_tokens: tuple[int, ...]`, `token_ids: tuple[int, ...]`, `finish_reason: str`, `metrics: GenerationMetrics`
        - [`to_dict(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L18) · C901 1
    - [`_PromptCheckpoint`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L24)
        - Fields `tokens: tuple[int, ...]`, `state: object`, `speculative: bool`
    - [`TextGenerationEngine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L30) · One mutable sequence; callbacks run synchronously and are timed.
        - [`__init__(self, backend, *, eos_token_ids=(), context_size=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L38) · C901 3
        - [`cached_tokens(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L61) · C901 1
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L64) · C901 2
        - [`_reset_prefix(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L69) · C901 1
        - [`_sample_checked(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L76) · C901 2
        - [`_consume_token(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L82) · C901 1
        - [`_common_prefix_length(self, prompt)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L86) · C901 4
        - [`_prefill_spans(self, length)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L99) · C901 3
        - [`_prepare_prefix(self, prompt, *, speculative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L107) · C901 9
        - [`_remember_prompt(self, prompt, size, *, speculative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L137) · C901 1
        - [`_prefill_complete_blocks(self, prompt, common, advance, *, speculative)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L142) · C901 5
        - [`_prefill_suffix(self, suffix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L158) · C901 3
        - [`generate(self, prompt_tokens, *, max_new_tokens=128, ignore_eos=False, on_token=None, stop_predicate=None, started_at=None, tokenization_ms=0.0)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L170) · C901 15
        - [`_generate_speculative(self, session, prompt, max_new_tokens, ignore_eos, on_token, stop_predicate, started, tokenization_ms)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L241) · C901 7
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L297) · C901 1

    **Internal imports**

    - [`flagmega.serving.metrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1)

??? note "src/flagmega/serving/ggml/__init__.py"

    [`src/flagmega/serving/ggml/__init__.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L1)

    Text generation over a local llama-server subprocess.

    **Classes**

    - [`_ManagedEngineView`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L59)
        - Fields `capacity: int`
    - [`LlamaServerSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L63)
        - Fields `is_text_bridge = True`
        - [`__init__(self, *, backend: str, target: str | None, capacity: int, vocab_size: int | None=None, num_layers: int | None=None, allocated_bytes: int=0, base_url: str='') -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L66) · C901 1
        - [`_wait_ready(self, timeout_s: float, *, require_ready_status: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L81) · C901 7
        - [`info(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L102) · C901 1
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L110) · C901 5
        - [`_stream_sse_post(self, path: str, payload: Mapping[str, Any], *, on_event: Callable[[dict[str, Any]], None]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L127) · C901 8
        - [`generate_text(self, prompt: str, *, system: str | None=None, raw: bool=False, options: Mapping[str, Any] | None=None, on_chunk: Callable[[str], None]=lambda text: None) -> tuple[str, str, GenerationResult]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L162) · C901 10
        - [`count_chat_tokens(self, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L226) · C901 4
        - [`chat_text(self, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None=None, options: Mapping[str, Any] | None=None, on_chunk: Callable[[str], None]=lambda text: None, on_delta: Callable[[str, str], None] | None=None) -> tuple[str, str, str, GenerationResult]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L252) · C901 18

    **Functions and methods**

    - [`pick_free_port() -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L23) · C901 1
    - [`_metrics_from_llama_timings(timings: Mapping[str, Any] | None, *, prompt_tokens: int, output_tokens: int, wall_ms: float, ttft_ms: float) -> GenerationMetrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L29) · C901 1

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.serving.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)
    - [`flagmega.serving.metrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1)

??? note "src/flagmega/serving/hardware.py"

    [`src/flagmega/serving/hardware.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)

    Runtime hardware model detection, alias resolution, and exact card-model matching.

    **Classes**

    - [`HardwareProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L143) · Detected or explicitly requested hardware card model for artifact selection.
        - Fields `vendor: str`, `target: str`, `hardware: str`, `arch: str`, `device: str`, `device_name: str | None = None`, `sm_count: int | None = None`, `vram_bytes: int | None = None`, `compute_capability: tuple[int, int] | None = None`, `detected: bool = False`
        - [`match_keys(self) -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L157) · C901 4 · Return ordered card-model match keys (never bare architecture targets).
        - [`to_dict(self) -> dict[str, object]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L170) · C901 1

    **Functions and methods**

    - [`normalize_token(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L115) · C901 1 · Normalize hardware identifiers into lowercase hyphen-separated form.
    - [`_compact_token(value: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L120) · C901 1
    - [`_build_alias_lookup() -> dict[str, tuple[str, str, str, str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L124) · C901 3
    - [`known_hardware_models() -> tuple[str, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L137) · C901 1 · Return all registered canonical hardware card model IDs.
    - [`parse_hardware_spec(hardware: str) -> tuple[str, str, str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L186) · C901 4 · Resolve an explicit hardware card model to (vendor, target, arch, hardware_id).
    - [`canonicalize_hardware_id(hardware: str) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L211) · C901 1 · Return the canonical card model ID if known, otherwise None.
    - [`_slugify_unknown_card(vendor: str, device_name: str, arch: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L219) · C901 3
    - [`_match_nvidia_sku(cc: tuple[int, int], device_name: str, sm_count: int) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L228) · C901 6
    - [`_match_rocm_sku(arch: str, device_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L241) · C901 3
    - [`_detect_cuda_or_hip(torch: Any, device: str) -> HardwareProfile | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L249) · C901 6
    - [`_detect_ascend(torch: Any, device: str) -> HardwareProfile | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L316) · C901 6
    - [`_match_qualcomm_sku(device_name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L352) · C901 3
    - [`_windows_processor_name() -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L360) · C901 3
    - [`_windows_total_memory_bytes() -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L373) · C901 4
    - [`_windows_has_hexagon_driver() -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L398) · C901 3
    - [`_detect_qualcomm_hexagon(device: str) -> HardwareProfile | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L407) · C901 4
    - [`_host_ram_bytes(*, proc_root: Path=Path('/proc')) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L431) · C901 5
    - [`_detect_spacemit_k3(*, machine: str | None=None, proc_root: Path=Path('/proc')) -> HardwareProfile | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L443) · C901 6
    - [`_detect_cix_p1(*, machine=None, board_path=Path('/sys/class/dmi/id/board_name'), proc_root=Path('/proc'))`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L480) · C901 5
    - [`_detect_cpu_or_k3(device: str) -> HardwareProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L515) · C901 3
    - [`detect_hardware(device: str | None=None, *, torch_module: Any=None) -> HardwareProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L525) · C901 17 · Auto-detect the active accelerator card model.
    - [`_default_device_for_vendor(vendor: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L574) · C901 4
    - [`resolve_hardware(*, hardware: str | None=None, device: str | None=None, torch_module: Any=None) -> HardwareProfile`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L584) · C901 2 · Resolve an exact hardware card model from explicit --hardware or live auto-detection.
    - [`_variant_hardware_tokens(variant: Mapping[str, Any]) -> tuple[set[str], set[str]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L609) · C901 5
    - [`_fits_vram(variant: Mapping[str, Any], profile: HardwareProfile) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L625) · C901 3
    - [`_score_variant(variant: Mapping[str, Any], profile: HardwareProfile) -> tuple[int, int] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L636) · C901 6 · Require an exact hardware card-model match (never fall back to architecture-only or another card).
    - [`select_matching_variant(variants: Sequence[Mapping[str, Any]], profile: HardwareProfile, *, variant_hint: str | None=None) -> Mapping[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L659) · C901 10 · Select an artifact variant matching the exact hardware card model.

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)

??? note "src/flagmega/serving/hexagon_backend.py"

    [`src/flagmega/serving/hexagon_backend.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1)

    Text generation over FlagMega artifacts on a Hexagon cDSP (FastRPC).

    **Classes**

    - [`HexagonPart`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L180) · One artifact in one cDSP session: its states, results and pools in dmabuf.
        - [`_build_host_tensors(self, module, signature, pools, artifact)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L183) · C901 9
        - [`_resolve_shared_rdata(self, artifact, manifest, module, pools, shared_states)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L224) · C901 7
        - [`_configure_host_access(self, signature, pools, state_names, shared_states, shared_pools)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L252) · C901 7
        - [`_allocate_buffers(self, signature, pools, host, artifact, manifest, module, state_names, paged_ref_names, unused_paged, shared_states, shared_rdata, rdata_buffer, shared_pools, rdata_preloaded)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L271) · C901 11
        - [`__init__(self, index, artifact, library, shared_states=None, program=0, session=None, rdata_buffer=None, shared_pools=None, rdata_preloaded=False, rdata_offset=0, overflow_slot=None, overflow_id=None, overflow_host=None, overflow_nbytes=0, shared_dummy_paged=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L307) · C901 10 · ``shared_states``: another part over the same layers whose state
        - [`buffer(self, name)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L378) · C901 1
        - [`_stage_overflow_in(self, *, max_workers=None, from_bg: bool=False)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L381) · C901 6
        - [`_snapshot_overflow_if_needed(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L397) · C901 4
        - [`run(self, first, flags=0, valid=None, ple_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L410) · C901 7 · One launch; returns the result views (aliasing the dmabuf memory). ``valid``: of a prefill
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L432) · C901 4
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L444) · C901 4
    - [`HostQwen4SuffixPart`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L510) · Host ARM64 NEON execution of a 0-layer Qwen4 output_hc + Q8_0 lm_head suffix artifact.
        - Fields `_dll_cache = None`
        - [`_load_dll(cls)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L520) · C901 6
        - [`__init__(self, index, artifact, *, shared_weights=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L545) · C901 8
        - [`run(self, first, flags=0, valid=None, ple_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L600) · C901 3
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L632) · C901 1
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L635) · C901 1
    - [`HexagonPipelineBackend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L736) · The serving backend interface (append/sample/rewind/reset/info/close) on cDSP sessions.
        - [`_init_per_part_sessions(self, parsed_parts, sets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L739) · C901 6
        - [`_normalize_session_groups(session_groups, num_parts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L762) · C901 5
        - [`_resolve_group_library(g_lib, g_indices, parsed_parts, sets)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L781) · C901 5
        - [`_detect_host_suffix_parts(g_indices, parsed_parts, host_suffix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L796) · C901 4
        - [`_allocate_group_overflow(sess, group_ov, parsed_parts, rdata_bufs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L813) · C901 8
        - [`_allocate_group_rdata_and_scratch(sess, g_indices, parsed_parts, sets, overflow_set, host_suffix_set, rdata_bufs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L842) · C901 12
        - [`_alias_prefill_hidden_buffers(chain, part, index, total_artifacts)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L878) · C901 7
        - [`_init_shared_sessions(self, parsed_parts, sets, session_groups, w8_enable, overflow_parts, host_suffix)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L907) · C901 8
        - [`_register_w8a8_arenas(self, w8_enable: bool, w8_mb_env: str | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L967) · C901 6
        - [`_register_dense_only_arena(sess, parts_in_sess, total_rdata, mapped_b)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L988) · C901 5
        - [`_register_session_w8a8_arena(self, parts_in_sess, total_rdata, dense_only_large, delayed_mode, w8_mb_env)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1005) · C901 15
        - [`__init__(self, parts, *, prefill=(), session_groups=None, sampling=None, ple_checkpoint=None, host_embedding_checkpoint=None, overflow_parts=(), host_suffix=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1054) · C901 15 · ``parts``: pipelined artifact directories in order, or (artifact, library)
        - [`_init_lazy_logits_and_host_tables(self, ple_checkpoint, host_embedding_checkpoint)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1151) · C901 7
        - [`_warmup_and_profile(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1175) · C901 3
        - [`load(cls, parts, **kwargs)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1196) · C901 2
        - [`logits(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1202) · C901 2
        - [`logits(self, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1210) · C901 1
        - [`_record_logits(self, tail_part, value)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1215) · C901 2
        - [`_ensure_rdata_mode(self, delayed: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1224) · C901 7 · Switch multi-part dense rdata between pinned (Decode: 0 us/tok) and delayed (Prefill: W8A8 VA).
        - [`append(self, token)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1241) · C901 3
        - [`sample(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1262) · C901 3
        - [`rewind(self, length)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1270) · C901 4
        - [`_prefill_chunk(self, tokens, head=True, size=None, *, ple_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1283) · C901 3 · ``size``: the chunk program's rows, when larger than ``tokens`` (the rest padded).
        - [`_run_prefill_plan(self, tokens, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1305) · C901 8 · Execute a sequence of `(start, end, size, head)` prefill chunks, overlapping chunk c+1's
        - [`prefill(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1340) · C901 17 · Run a whole prompt from the empty prefix (the engine's batched prefill).
        - [`reset(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1406) · C901 2
        - [`synchronize(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1412) · C901 1
        - [`info(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1415) · C901 1
        - [`_require_open(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1433) · C901 2
        - [`close(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L1437) · C901 6

    **Functions and methods**

    - [`_host_total_ram_gb() -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L46) · C901 6 · Return total physical host RAM in GiB (0.0 if unavailable).
    - [`_get_nt_copy_fn()`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L76) · C901 5 · Return ctypes callable `flagmega_fast_copy_nt(dst, src, nbytes, workers)` if available.
    - [`_fast_memmove(dst_addr: int, src_addr: int, nbytes: int, *, max_workers: int | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L96) · C901 7 · Multi-threaded non-temporal memcpy for large overflow rdata staging (&gt;= 64 MiB).
    - [`read_rdata(artifact, manifest, view, module=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L125) · C901 4 · Write an artifact's readonly pool into view (host-mapped uint8 bytes).
    - [`_state_tensors(ref_type, paged_state=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L151) · C901 6 · Host tensors for one RefType entry parameter, in field order.
    - [`_local_type(value_type)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L176) · C901 1
    - [`_wire_session_chains(chain)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L454) · C901 9 · Group consecutive parts sharing a HexagonSession into zero-copy chained runs.
    - [`_is_skippable_suffix(part, is_last_run: bool, flags: int) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L639) · C901 1
    - [`_maybe_start_prestage(target_part, is_last_run: bool, flags: int)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L648) · C901 3 · Kick off async background prestaging into target_part's shared overflow slot.
    - [`_run_pipeline_chain(runs, first, flags=0, valid=None, ple_rows=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L672) · C901 14 · Execute a chain of HexagonPart runs, using session.launch_chain for multi-part runs.
    - [`_artifact_target(artifact) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_backend.py#L732) · C901 1

    **Internal imports**

    - [`flagmega.abi.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/states/paged_attention.py#L1)
    - [`flagmega.artifacts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/__init__.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime.device.hexagon`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/device/hexagon.py#L1)
    - [`flagmega.runtime.memory.source_rdata`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/source_rdata.py#L1)
    - [`flagmega.runtime.ple_gguf`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/ple_gguf.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)

??? note "src/flagmega/serving/hexagon_ggml.py"

    [`src/flagmega/serving/hexagon_ggml.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)

    Hexagon v81 ggml-flagos serve-only artifact schema, verification, export, and managed server backend.

    **Classes**

    - [`_PartManifestState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L234)
        - Fields `target: str | None = None`, `artifact_version: str | None = None`, `kv_layout: str | None = None`, `block_count: int = 0`, `capacity: int = 0`, `library_name: str | None = None`, `library_crc: int = 0`, `library_bytes: int = 0`, `rdata_bytes: int = 0`, `cuts: list[int] | None = None`, `weights: list[tuple[str, int, int, int]] | None = None`, `derived_records: list[tuple[int, int, int]] | None = None`, `programs: list[dict[str, Any]] | None = None`
        - [`__post_init__(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L249) · C901 1
    - [`HexagonGgmlServerSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1008) · Bases `LlamaServerSession` · Managed ``llama-server`` subprocess backing ``flagmega serve`` for Hexagon v81 ``ggml-flagos`` artifacts.
        - [`__init__(self, artifact_dir: Path, manifest: Mapping[str, Any], *, gguf_override: Path | None=None, ctx_size: int | None=None, startup_timeout_s: float=600.0, base_url: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1011) · C901 5
        - [`load(cls, artifact_dir: str | Path, *, gguf_override: Path | None=None, ctx_size: int | None=None, trust_verified: bool=False, startup_timeout_s: float=600.0) -> HexagonGgmlServerSession`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1050) · C901 1
        - [`_start_process(self, *, gguf_override: Path | None, startup_timeout_s: float) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1069) · C901 4
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1146) · C901 2

    **Functions and methods**

    - [`is_hexagon_ggml_manifest(manifest: Mapping[str, Any] | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L35) · C901 2 · Return True when ``manifest`` describes a Hexagon ggml-flagos serve-only artifact.
    - [`_canonical_files_digest(files: Mapping[str, Mapping[str, Any]]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L45) · C901 1
    - [`_parse_positive_int(value: Any, label: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L54) · C901 4
    - [`_parse_quantization_label(value: Any, label: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L66) · C901 4
    - [`_resolve_quantization(rel_meta: Mapping[str, Any], quantization: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L79) · C901 4
    - [`_read_part_manifest_capacity(manifest_path: Path) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L106) · C901 7
    - [`_resolve_parts_context(parts_dir: Path, subparts: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L126) · C901 5
    - [`_join_rel(parent: str, name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L147) · C901 1
    - [`_require_runtime_file(root: Path, files: Mapping[str, Any], rel_path: str, label: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L151) · C901 3
    - [`_parse_manifest_u64(token: str, base: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L168) · C901 7
    - [`_parse_manifest_i64(token: str) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L187) · C901 4
    - [`_check_library_chunk_tables(data: bytes, cuts: list[int], library_path: Path, manifest_path: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L199) · C901 8
    - [`_require_fields(parts: list[str], count: int, manifest_path: Path, line_no: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L256) · C901 2
    - [`_set_unique_field(state: _PartManifestState, attr: str, value: str, manifest_path: Path, line_no: int, key: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L263) · C901 2
    - [`_parse_bounded_u64(token: str, *, base: int, lo: int, hi: int, label: str, manifest_path: Path, line_no: int) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L271) · C901 3
    - [`_record_manifest_chunk(state: _PartManifestState, parts: list[str], manifest_path: Path, line_no: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L283) · C901 4
    - [`_record_manifest_program(state: _PartManifestState, parts: list[str], manifest_path: Path, line_no: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L301) · C901 2
    - [`_record_manifest_arg(state: _PartManifestState, parts: list[str], manifest_path: Path, line_no: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L314) · C901 4
    - [`_apply_manifest_record(state: _PartManifestState, parts: list[str], manifest_path: Path, line_no: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L330) · C901 15
    - [`_parse_part_manifest(manifest_path: Path) -> _PartManifestState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L400) · C901 9
    - [`_validate_part_manifest_state(state: _PartManifestState, manifest_path: Path, *, derived_size: int, init_size: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L430) · C901 13
    - [`_verify_part_manifest_assets(manifest_path: Path, library_path: Path, derived_path: Path, init_path: Path, *, verify_payloads: bool) -> _PartManifestState`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L483) · C901 5 · Validate ``assets/ggml/manifest.txt`` against the native ``fmr_manifest_open`` contract.
    - [`_verify_bundle_part_compatibility(part_states: Sequence[_PartManifestState], *, expected_target: str | None, runtime_context: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L520) · C901 8 · Enforce whole-bundle provider invariants matching ``ggml-flagos`` ``load_manifest_sub``.
    - [`_verify_runtime_entries(root: Path, runtime: Mapping[str, Any], files: Mapping[str, Any], *, expected_target: str | None=None, verify_payloads: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L559) · C901 11
    - [`verify_hexagon_ggml_artifact(artifact_dir: str | Path, *, verify_payloads: bool=True, trust_verified: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L627) · C901 10 · Verify a ``flagmega.hexagon-ggml-serve/v1`` directory and its file digests.
    - [`_copy_or_link(src: Path, dst: Path, *, hardlink: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L674) · C901 4
    - [`_paths_overlap(first: Path, second: Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L687) · C901 1
    - [`_collect_exported_files(dst: Path, resolved_gguf: Path | None, gguf_meta: Mapping[str, Any], gguf_sha256: str | None, *, verify: bool=True) -> dict[str, dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L691) · C901 6
    - [`_replace_directory_atomic(staging: Path, dst: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L726) · C901 5
    - [`_load_release_metadata(src: Path) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L741) · C901 6
    - [`_stage_runtime_bundle(src: Path, staging: Path, rel_meta: Mapping[str, Any], resolved_gguf: Path | None, *, hardlink_gguf: bool) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L757) · C901 8
    - [`export_hexagon_ggml_artifact(source_runtime_dir: str | Path, output_dir: str | Path, *, hardware: str, quantization: str | None=None, gguf_path: str | Path | None=None, gguf_sha256: str | None=None, target: str='hexagon-v81', model_family: str | None=None, parameter_size: str | None=None, extra_args: Sequence[str] | None=None, hardlink_gguf: bool=True, verify: bool=True) -> ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L795) · C901 16 · Assemble a verified ``flagmega.hexagon-ggml-serve/v1`` directory from an unpacked Hexagon runtime bundle.
    - [`_find_hexagon_driver_dir() -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L919) · C901 3
    - [`_check_windows_catalog_signature(catalog_path: Path, enable_script: Path) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L932) · C901 4
    - [`_check_no_competing_llama_process() -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L953) · C901 4
    - [`_resolve_gguf_path(artifact_dir: Path, runtime: Mapping[str, Any], override: Path | None) -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L974) · C901 9

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.serving.ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ggml/__init__.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)

??? note "src/flagmega/serving/hub.py"

    [`src/flagmega/serving/hub.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)

    Model hub resolution and branch-per-variant (Option B) FlagMega artifact downloading.

    **Classes**

    - [`_SafeRedirectHandler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L60) · Bases `urllib.request.HTTPRedirectHandler` · Strip auth headers when redirecting across origins (for example HF -&gt; CDN).
        - [`redirect_request(self, req, fp, code, msg, headers, newurl)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L63) · C901 3
    - [`ParsedModelRef`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L79) · Normalized model reference parsed from CLI arguments or Ollama API payloads.
        - Fields `raw: str`, `kind: str`, `repo_id: str | None = None`, `endpoint: str | None = None`, `revision: str | None = None`, `explicit_revision: bool = False`, `variant: str | None = None`, `local_path: str | None = None`, `canonical_name: str = ''`
    - [`ArtifactVariant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L94) · One branch-backed hardware/dtype FlagMega artifact variant from flagmega-hub.json.
        - Fields `id: str`, `revision: str`, `hardware: tuple[str, ...]`, `target: str | None = None`, `tokenizer_path: str | None = None`, `tokenizer_repo: str | None = None`, `quantization: str | None = None`, `backend: str | None = None`, `min_vram_gb: float | None = None`, `flagmega_version: str | None = None`, `metadata: Mapping[str, Any] = ()`
        - [`to_mapping(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L109) · C901 1
    - [`DownloadedArtifact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L126) · Result of downloading and verifying a FlagMega artifact into a target directory.
        - Fields `artifact_dir: Path`, `tokenizer_dir: Path | None`, `variant: ArtifactVariant`, `source_ref: ParsedModelRef`, `manifest: Mapping[str, Any]`
    - [`_BaseHubClient`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L373)
        - [`list_files(self, repo_id: str, *, revision: str, subpath: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L374) · C901 1
        - [`read_bytes(self, repo_id: str, file_path: str, *, revision: str) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L377) · C901 1
        - [`download_file(self, repo_id: str, file_path: str, destination: Path, *, revision: str, expected_sha256: str | None=None, progress: ProgressCallback | None=None) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L380) · C901 1
        - [`download_snapshot(self, repo_id: str, destination: Path, *, revision: str, allow_patterns: Sequence[str] | None=None, ignore_patterns: Sequence[str] | None=None, progress: ProgressCallback | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L393) · C901 1
        - [`record_download(self, repo_id: str, *, revision: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L405) · C901 1 · Optional hook to register a verified artifact download with the remote Hub.
    - [`HuggingFaceHubClient`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L410) · Bases `_BaseHubClient` · Hugging Face Hub client (uses huggingface_hub/Xet when available, with stdlib REST fallback).
        - [`__init__(self, *, endpoint: str | None=None, token: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L413) · C901 1
        - [`_file_url(self, repo_id: str, file_path: str, revision: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L418) · C901 1
        - [`_is_local_mock(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L423) · C901 1
        - [`list_files(self, repo_id: str, *, revision: str, subpath: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L427) · C901 6
        - [`download_snapshot(self, repo_id: str, destination: Path, *, revision: str, allow_patterns: Sequence[str] | None=None, ignore_patterns: Sequence[str] | None=None, progress: ProgressCallback | None=None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L445) · C901 6
        - [`read_bytes(self, repo_id: str, file_path: str, *, revision: str) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L482) · C901 1
        - [`download_file(self, repo_id: str, file_path: str, destination: Path, *, revision: str, expected_sha256: str | None=None, progress: ProgressCallback | None=None) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L485) · C901 1
        - [`record_download(self, repo_id: str, *, revision: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L504) · C901 1
    - [`ModelScopeHubClient`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L509) · Bases `_BaseHubClient` · ModelScope Hub client using the public REST API.
        - [`__init__(self, *, endpoint: str | None=None, token: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L512) · C901 1
        - [`_file_url(self, repo_id: str, file_path: str, revision: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L517) · C901 1
        - [`list_files(self, repo_id: str, *, revision: str, subpath: str | None=None) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L522) · C901 7
        - [`read_bytes(self, repo_id: str, file_path: str, *, revision: str) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L543) · C901 1
        - [`download_file(self, repo_id: str, file_path: str, destination: Path, *, revision: str, expected_sha256: str | None=None, progress: ProgressCallback | None=None) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L546) · C901 1
        - [`record_download(self, repo_id: str, *, revision: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L565) · C901 1

    **Functions and methods**

    - [`_default_hub() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L136) · C901 1
    - [`_normalize_hub_name(hub: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L141) · C901 5
    - [`_split_repo_tag_rev(spec: str) -> tuple[str, str | None, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L154) · C901 3
    - [`_parse_repo_tail(tail: Sequence[str]) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L167) · C901 2
    - [`_parse_http_url(ref: str, *, hub: str, revision: str | None) -> ParsedModelRef`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L173) · C901 3
    - [`parse_model_ref(ref: str, *, hub: str='auto', revision: str | None=None) -> ParsedModelRef`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L208) · C901 10 · Classify a model reference into local path, Hugging Face, ModelScope, or installed name.
    - [`_http_headers(token: str | None=None) -> dict[str, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L274) · C901 2
    - [`_http_get_bytes(url: str, *, token: str | None=None, timeout: float=30.0) -> bytes`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L281) · C901 3
    - [`_http_head_best_effort(url: str, *, token: str | None=None, timeout: float=5.0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L292) · C901 2 · Issue a best-effort HEAD request (e.g. for Hub download stats); never raises.
    - [`_http_get_json_with_next(url: str, *, token: str | None=None, timeout: float=30.0) -> tuple[Any, str | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L302) · C901 4
    - [`_http_get_json(url: str, *, token: str | None=None, timeout: float=30.0) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L323) · C901 1
    - [`_http_download_file(url: str, destination: Path, *, token: str | None=None, expected_sha256: str | None=None, status_label: str | None=None, progress: ProgressCallback | None=None, timeout: float=60.0) -> tuple[int, str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L328) · C901 8
    - [`_client_for_ref(ref: ParsedModelRef, *, token: str | None=None) -> _BaseHubClient`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L570) · C901 3
    - [`_parse_variant_entry(raw: Mapping[str, Any], *, index: int, default_tok_path: str | None, default_tok_repo: str | None) -> ArtifactVariant`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L578) · C901 7
    - [`parse_hub_index(data: Mapping[str, Any]) -> tuple[list[ArtifactVariant], dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L628) · C901 3 · Parse a strict branch-per-variant flagmega.hub-index/v1 JSON document.
    - [`discover_repo_variants(client: _BaseHubClient, ref: ParsedModelRef) -> tuple[list[ArtifactVariant], dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L657) · C901 4 · Read flagmega-hub.json on the index branch (or inspect an explicit variant branch).
    - [`_discover_explicit_variant_branch(client: _BaseHubClient, ref: ParsedModelRef, revision: str, cause: Exception) -> tuple[list[ArtifactVariant], dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L682) · C901 3
    - [`verify_artifact_directory(artifact_dir: Path, *, expected_profile: HardwareProfile | None=None, strict_full_verify: bool=True) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L716) · C901 8 · Verify a FlagMega executable artifact directory before registering or running it.
    - [`_download_files(client: _BaseHubClient, repo_id: str, revision: str, files: Sequence[str], destination: Path, *, prefix: str='', ignore_root_files: frozenset[str]=frozenset(), only_filenames: frozenset[str] | None=None, progress: ProgressCallback | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L779) · C901 12
    - [`_has_tokenizer_files(directory: Path | None) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L838) · C901 2
    - [`_resolve_remote_tokenizer(client: _BaseHubClient, ref: ParsedModelRef, variant: ArtifactVariant, index_revision: str, artifact_dest: Path, tokenizer_dest: Path, *, token: str | None=None, progress: ProgressCallback | None=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L849) · C901 9
    - [`download_hub_artifact(ref: ParsedModelRef, profile: HardwareProfile, dest_root: Path, *, token: str | None=None, client: _BaseHubClient | None=None, progress: ProgressCallback | None=None, strict_full_verify: bool=True) -> DownloadedArtifact`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L901) · C901 12 · Resolve the matching card-model branch from flagmega-hub.json and download its root artifact.

    **Internal imports**

    - [`flagmega.artifacts.manifest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/manifest.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hexagon_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)

??? note "src/flagmega/serving/manager.py"

    [`src/flagmega/serving/manager.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L1)

    Thread-safe model lifecycle and generation manager for Ollama-compatible serving.

    **Classes**

    - [`ModelNotFoundError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L44) · Bases `ArtifactError` · Raised when a requested model is not present in the local serving store.
    - [`ServingRequestError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L48) · Bases `ValueError` · Raised when a client sends an invalid serving API request.
    - [`ContextLengthExceededError`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L52) · Bases `ServingRequestError` · Raised when a prompt exceeds the loaded model's context capacity.
        - [`__init__(self, *, prompt_tokens: int, max_tokens: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L55) · C901 1
    - [`_StopAwareStream`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L105) · Wrap TextStream with stop-sequence holdback so stop tokens are never leaked.
        - [`__init__(self, tokenizer: Any, emit: Callable[[str], None], stops: Sequence[str], *, skip_special_tokens: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L108) · C901 1
        - [`_on_chunk(self, chunk: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L124) · C901 9
        - [`put(self, token: int) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L154) · C901 2
        - [`finish(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L158) · C901 3
        - [`text(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L167) · C901 1
    - [`LoadedModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L172) · In-memory runtime, engine, and tokenizer bound to an installed model.
        - Fields `record: InstalledModel`, `backend: Any`, `engine: TextGenerationEngine`, `tokenizer: Any`, `eos_token_ids: tuple[int, ...]`, `loaded_at: float`, `last_used_at: float`, `expires_at: float | None`, `load_duration_ns: int`, `size_vram: int`
        - [`expires_at_iso(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L186) · C901 2
        - [`to_ollama_ps(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L193) · C901 1
    - [`ServeConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L204) · Runtime defaults for ModelManager.
        - Fields `hardware: HardwareProfile`, `device: str | None = None`, `ctx_size: int | None = None`, `cuda_graph: bool = True`, `fast_load: bool = False`, `warmups: int = 3`, `default_keep_alive: float | None = 300.0`, `max_loaded_models: int = 1`, `auto_pull: bool = False`, `default_hub: str = 'auto'`, `hub_token: str | None = None`, `checkpoint_override: Path | None = None`, `speculative_decoding: bool = True`
    - [`CompletionOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L223) · Completed text and Ollama-compatible timing/token metrics.
        - Fields `model: str`, `text: str`, `done_reason: str`, `context: tuple[int, ...]`, `load_duration_ns: int`, `result: GenerationResult`, `thinking: str = ''`, `tool_calls: tuple[ParsedToolCall, ...] = ()`
        - [`ollama_metrics(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L235) · C901 1
    - [`ModelManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L339) · Coordinate model pulling, caching, keep-alive eviction, and synchronized inference.
        - [`__init__(self, store: ModelStore, config: ServeConfig, *, backend_loader: Callable[[InstalledModel, ServeConfig], Any] | None=None, tokenizer_loader: Callable[[InstalledModel, Any, ServeConfig], tuple[Any, tuple[int, ...]]] | None=None, hub_client: Any=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L342) · C901 1
        - [`list_tags(self) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L360) · C901 1
        - [`list_running(self) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L363) · C901 1
        - [`show_model(self, name: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L368) · C901 4
        - [`pull(self, model_ref: str, *, name: str | None=None, hardware: str | None=None, hub: str | None=None, revision: str | None=None, token: str | None=None, checkpoint: str | Path | None=None, progress: ProgressCallback | None=None) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L400) · C901 1
        - [`delete(self, name: str) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L432) · C901 2
        - [`unload(self, name: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L439) · C901 2
        - [`reap_expired(self) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L447) · C901 3
        - [`close(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L457) · C901 2
        - [`_resolve_record(self, model_name: str, *, allow_auto_pull: bool | None=None, fallback_model: str | None=None) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L464) · C901 9
        - [`ensure_loaded(self, model_name: str, *, keep_alive: Any=None, allow_auto_pull: bool | None=None, fallback_model: str | None=None) -> tuple[LoadedModel, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L492) · C901 8 · Ensure model is resident in memory and return (LoadedModel, load_duration_ns_for_this_call).
        - [`_apply_keep_alive_post(self, loaded: LoadedModel, keep_alive: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L559) · C901 2
        - [`_encode_prompt(self, tokenizer: Any, prompt: str, *, system: str | None=None, raw: bool=False) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L568) · C901 2
        - [`_encode_messages(self, tokenizer: Any, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None=None, template_kwargs: Mapping[str, Any] | None=None) -> tuple[list[int], bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L577) · C901 7
        - [`count_chat_tokens(self, model_name: str, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None=None, template_kwargs: Mapping[str, Any] | None=None, fallback_model: str | None=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L610) · C901 2 · Count the exact tokenized prompt length for a chat request.
        - [`_run_tokens(self, loaded: LoadedModel, prompt_tokens: Sequence[int], *, options: Mapping[str, Any] | None, on_chunk: Callable[[str], None], load_ns: int, started: float, tokenization_ms: float, on_delta: Callable[[str, str], None] | None=None, parse_structured: bool=False, starts_in_thinking: bool=False, tool_id_prefix: str='toolu_', tools: Sequence[Mapping[str, Any]] | None=None) -> CompletionOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L631) · C901 10
        - [`generate(self, model_name: str, prompt: str, *, system: str | None=None, raw: bool=False, options: Mapping[str, Any] | None=None, keep_alive: Any=None, on_chunk: Callable[[str], None]=lambda text: None, allow_auto_pull: bool | None=None) -> CompletionOutput | dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L711) · C901 5 · Run Ollama-style text completion (empty prompt preloads or unloads per keep_alive).
        - [`_chat_via_text_bridge(self, loaded: LoadedModel, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None, options: Mapping[str, Any] | None, on_chunk: Callable[[str], None], on_delta: Callable[[str, str], None] | None, tool_id_prefix: str, load_ns: int) -> CompletionOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L772) · C901 12
        - [`chat(self, model_name: str, messages: Sequence[Mapping[str, Any]], *, tools: Sequence[Mapping[str, Any]] | None=None, template_kwargs: Mapping[str, Any] | None=None, options: Mapping[str, Any] | None=None, keep_alive: Any=None, on_chunk: Callable[[str], None]=lambda text: None, on_delta: Callable[[str, str], None] | None=None, allow_auto_pull: bool | None=None, fallback_model: str | None=None, tool_id_prefix: str='toolu_') -> CompletionOutput | dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L842) · C901 5 · Run Ollama-style multi-turn chat completion.

    **Functions and methods**

    - [`utc_now_iso() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L64) · C901 1
    - [`parse_keep_alive(value: Any, *, default: float | None=300.0) -> float | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L68) · C901 14 · Parse an Ollama keep_alive duration into seconds (0.0=unload, None=forever).
    - [`_default_backend_loader(record: InstalledModel, config: ServeConfig) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L254) · C901 5
    - [`_default_tokenizer_loader(record: InstalledModel, backend: Any, config: ServeConfig) -> tuple[Any, tuple[int, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L286) · C901 2
    - [`_parse_generation_options(options: Mapping[str, Any] | None, capacity: int, prompt_len: int) -> tuple[SamplingConfig, int, tuple[str, ...]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L296) · C901 7
    - [`_fallback_format_messages(messages: Sequence[Mapping[str, Any]]) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L329) · C901 2
    - [`_prompt_starts_in_thinking(tokenizer: Any, token_ids: Sequence[int]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L933) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.serving.arm_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1)
    - [`flagmega.serving.arm_ggml.session`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/session.py#L1)
    - [`flagmega.serving.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L1)
    - [`flagmega.serving.chat`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/chat.py#L1)
    - [`flagmega.serving.engine`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/engine.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hexagon_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)
    - [`flagmega.serving.hub`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)
    - [`flagmega.serving.protocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)
    - [`flagmega.serving.store`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L1)

??? note "src/flagmega/serving/metrics.py"

    [`src/flagmega/serving/metrics.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L1)

    Host-visible generation measurements with explicit token denominators.

    **Classes**

    - [`GenerationMetrics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L20)
        - Fields `prompt_tokens: int`, `cached_tokens: int`, `prefill_tokens: int`, `output_tokens: int`, `prefill_ms: float`, `ttft_ms: float`, `decode_step_ms: tuple[float, ...]`, `total_ms: float`, `tokenization_ms: float = 0.0`, `speculative: dict[str, int | str] | None = None`
        - [`to_dict(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L32) · C901 2
        - [`format(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L50) · C901 2

    **Functions and methods**

    - [`summarize(values)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/metrics.py#L10) · C901 2

??? note "src/flagmega/serving/protocol.py"

    [`src/flagmega/serving/protocol.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1)

    Tool-call / thinking parsing and Anthropic Messages API protocol translation.

    **Classes**

    - [`ParsedToolCall`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L35) · One structured tool invocation extracted from model output.
        - Fields `id: str`, `name: str`, `arguments: dict[str, Any]`
        - [`to_openai(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L42) · C901 1
        - [`to_ollama(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L52) · C901 1
        - [`to_anthropic(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L60) · C901 1
    - [`ParsedAssistantOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L70) · Structured assistant turn split into thinking, visible content, and tool calls.
        - Fields `content: str`, `thinking: str = ''`, `tool_calls: tuple[ParsedToolCall, ...] = ()`
    - [`StreamingOutputSplitter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L545) · Shared state machine splitting raw model text into thinking, text, and tool calls.
        - Fields `_THINKING_TAGS = (_THINK_CLOSE, _TOOL_OPEN, *_CONTROL_TOKENS)`, `_TOOL_TAGS = (_TOOL_CLOSE, *_CONTROL_TOKENS)`, `_XML_BETWEEN_TAGS = (_XML_PARAM_PREFIX, _XML_FN_CLOSE, *_CONTROL_TOKENS)`, `_XML_PARAM_TAGS = (_XML_PARAM_CLOSE, *_CONTROL_TOKENS)`, `_TOOL_SCAN_OVERLAP = max((len(tag) for tag in (*_TOOL_TAGS, _XML_PARAM_CLOSE))) - 1`, `_TEXT_TAGS = (_THINK_OPEN, _TOOL_OPEN, *_CONTROL_TOKENS)`
        - [`__init__(self, emit: Callable[[str, str], None], *, starts_in_thinking: bool=False, id_prefix: str='toolu_', tools: Sequence[Mapping[str, Any]] | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L555) · C901 1
        - [`_reset_tool_state(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L593) · C901 1
        - [`_advance_xml_name_char(self, ch: str, *, forbid_slash: bool) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L612) · C901 5
        - [`_advance_xml_tag_char(self, ch: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L628) · C901 15
        - [`_scan_xml_param_body(self, chunk: str, cursor: int, ctrl_state: list[tuple[int, str] | None]) -> tuple[str, int, tuple[str, str, str] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L674) · C901 7 · Scan XML parameter body in O(N) for ``&lt;/parameter&gt;`` or control tokens, ignoring ``&lt;/tool_call&gt;``.
        - [`_process_xml_chunk(self, chunk: str) -> tuple[str, tuple[str, str, str] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L712) · C901 7 · Incremental XML tool-call scanner; recognizes ``&lt;/tool_call&gt;`` only after ``&lt;/function&gt;``.
        - [`_advance_json_string_char(self, ch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L738) · C901 5
        - [`_advance_json_punctuation(self, ch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L749) · C901 8
        - [`_advance_json_confirmed_char(self, ch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L767) · C901 13
        - [`_advance_json_char(self, ch: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L800) · C901 12 · Validate one JSON tool-call character incrementally; return False on prose/syntax mismatch.
        - [`_process_json_chunk(self, chunk: str) -> tuple[str, tuple[str, str, str] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L836) · C901 5 · Quote-aware linear scan + incremental syntax validation for a JSON tool-call chunk.
        - [`_process_tool_chunk(self, chunk: str) -> tuple[str, tuple[str, str, str] | None]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L861) · C901 7 · Validate tool-call opener/syntax and scan for delimiters in bounded memory.
        - [`tool_calls(self) -> tuple[ParsedToolCall, ...]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L886) · C901 1
        - [`parsed(self) -> ParsedAssistantOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L889) · C901 1 · Return the structured batch representation matching emitted stream deltas.
        - [`feed(self, chunk: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L901) · C901 2
        - [`finish(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L907) · C901 1
        - [`_record_emit(self, kind: str, delta: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L910) · C901 3
        - [`_emit_thinking(self, text: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L919) · C901 3
        - [`_flush_pending_as_thinking(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L927) · C901 4
        - [`_resolve_pending_at_end(self) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L936) · C901 8
        - [`_close_thinking(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L954) · C901 2
        - [`_drain_thinking(self, *, final: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L960) · C901 10
        - [`_drain_thinking_tool(self, *, final: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1002) · C901 9
        - [`_finish_unclosed_thinking_tool(self, body: str, tail: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1057) · C901 3
        - [`_drain_tool(self, *, final: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1071) · C901 9
        - [`_drain_text(self, *, final: bool) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1121) · C901 7
        - [`_drain(self, *, final: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1152) · C901 10

    **Functions and methods**

    - [`_reject_json_constant(token: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L78) · C901 1
    - [`_parse_finite_float(token: str) -> float`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L82) · C901 2
    - [`strict_json_loads(raw: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L89) · C901 1 · Decode strict RFC 8259 JSON, rejecting NaN/Infinity and overflowing floats.
    - [`_resolve_local_schema_ref(ref: str, root: Mapping[str, Any] | None) -> Mapping[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L98) · C901 4
    - [`_json_value_schema_type(value: Any) -> str | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L110) · C901 8
    - [`_infer_types_from_values(schema: Mapping[str, Any]) -> set[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L128) · C901 6
    - [`_expand_numeric_subtype(types: frozenset[str]) -> frozenset[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L143) · C901 1
    - [`_intersect_schema_types(lhs: frozenset[str] | None, rhs: frozenset[str] | None) -> frozenset[str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L147) · C901 3
    - [`_schema_allowed_types(schema: Mapping[str, Any] | None, *, root: Mapping[str, Any] | None=None, _seen: frozenset[str]=frozenset()) -> frozenset[str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L158) · C901 13 · Infer the allowed JSON Schema primitive types, or ``None`` if unconstrained.
    - [`_union_variant_types(variants: Sequence[Any], *, root: Mapping[str, Any] | None, _seen: frozenset[str]) -> frozenset[str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L203) · C901 4
    - [`_matches_schema_type(value: Any, declared: frozenset[str]) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L222) · C901 8
    - [`_parse_exact_integral_json_number(candidate: str) -> int | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L240) · C901 7 · Parse an exact integer from a finite JSON decimal/scientific string without float64 loss.
    - [`_coerce_parsed_schema_value(parsed: Any, declared: frozenset[str], raw: str, candidate: str) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L263) · C901 3
    - [`_merge_property_schema(target: dict[str, Mapping[str, Any]], key: str, schema: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L277) · C901 1
    - [`_extract_object_properties(schema: Mapping[str, Any] | None, *, root: Mapping[str, Any], _seen: frozenset[str]=frozenset()) -> dict[str, Mapping[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L286) · C901 12 · Extract parameter properties, resolving root ``$ref`` and ``allOf`` compositions.
    - [`_build_tool_param_schemas(tools: Sequence[Mapping[str, Any]] | None) -> dict[str, tuple[Mapping[str, Any], dict[str, Mapping[str, Any]]]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L316) · C901 5
    - [`_coerce_xml_value(raw: str, schema: Mapping[str, Any] | None=None, *, schema_root: Mapping[str, Any] | None=None) -> Any`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L334) · C901 11
    - [`_strip_single_wrapper_newline(raw: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L371) · C901 5
    - [`_normalize_json_tool_arguments(raw_args: Any) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L383) · C901 6
    - [`_parse_xml_parameters(inner: str, tool_props: Mapping[str, Mapping[str, Any]], schema_root: Mapping[str, Any] | None) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L399) · C901 4 · Parse XML parameters strictly, rejecting any non-whitespace stray text or tags between them.
    - [`_parse_single_tool_call(body: str, *, id_prefix: str='toolu_', param_schemas: Mapping[str, tuple[Mapping[str, Any], Mapping[str, Mapping[str, Any]]]] | None=None) -> ParsedToolCall | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L419) · C901 7
    - [`_is_relaxed_json_tool_call(body: str) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L454) · C901 3 · Whether ``body`` is a syntactically complete JSON tool call rejected only for non-finite numbers.
    - [`parse_assistant_output(raw_text: str, *, starts_in_thinking: bool=False, id_prefix: str='toolu_', tools: Sequence[Mapping[str, Any]] | None=None) -> ParsedAssistantOutput`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L466) · C901 1 · Split raw decoded assistant text into thinking, visible text, and tool calls.
    - [`_trailing_tag_prefix_len(text: str, tags: Sequence[str]) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L485) · C901 4
    - [`_find_first_tag(text: str, tags: Sequence[str]) -> tuple[int, str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L496) · C901 3
    - [`_scan_json_string_states(chunk: str, *, in_string: bool, escape: bool) -> list[bool]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L505) · C901 7 · Return whether each character of ``chunk`` starts inside a JSON string literal.
    - [`_find_first_json_delimiter(window: str, window_in_string: Sequence[bool]) -> tuple[int, str] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L527) · C901 4 · Find the first control token or ``&lt;/tool_call&gt;`` outside a JSON string in one pass.
    - [`normalize_tools(raw_tools: Sequence[Mapping[str, Any]] | None) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1170) · C901 7 · Normalize Anthropic, OpenAI, or bare tool definitions into standard function schemas.
    - [`_flatten_content_blocks(content: Any) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1198) · C901 9
    - [`normalize_chat_messages(messages: Sequence[Mapping[str, Any]]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1217) · C901 8 · Normalize OpenAI/Ollama messages so Jinja chat templates always receive dict tool arguments.
    - [`_anthropic_assistant_message(content: Sequence[Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1243) · C901 9
    - [`_anthropic_user_messages(role: str, content: Sequence[Any]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1279) · C901 9
    - [`anthropic_to_chat_messages(system: Any, messages: Sequence[Mapping[str, Any]]) -> list[dict[str, Any]]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1304) · C901 7 · Convert Anthropic Messages API system + messages into Jinja-compatible chat messages.
    - [`anthropic_stop_reason(done_reason: str, has_tool_calls: bool) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1330) · C901 4
    - [`anthropic_usage(input_tokens: int, output_tokens: int, cached_tokens: int=0) -> dict[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1340) · C901 2
    - [`anthropic_message_response(msg_id: str, model: str, parsed: ParsedAssistantOutput, *, done_reason: str, input_tokens: int, output_tokens: int, cached_tokens: int=0) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1347) · C901 4 · Build a complete Anthropic Messages API non-streaming response.
    - [`anthropic_error_payload(error_type: str, message: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1377) · C901 1

??? note "src/flagmega/serving/publish.py"

    [`src/flagmega/serving/publish.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L1)

    Publish serve-only FlagMega artifacts to Hugging Face in branch-per-variant layout.

    **Classes**

    - [`PublishResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L52) · Summary of publishing a serve-only FlagMega artifact variant to a Hub repo.
        - Fields `repo_id: str`, `endpoint: str`, `private: bool`, `variant_id: str`, `branch: str`, `hardware: str`, `target: str`, `quantization: str`, `export: ServeExportResult`, `dry_run: bool = False`
        - [`to_dict(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L66) · C901 1

    **Functions and methods**

    - [`_copy_tokenizer_bundle(checkpoint_dir: Path, destination: Path) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L81) · C901 5
    - [`_render_model_card(repo_id: str, model_name: str, variants: list[Mapping[str, Any]], endpoint: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L98) · C901 3
    - [`_merge_hub_index(existing: Mapping[str, Any] | None, *, model_name: str, variant_entry: dict[str, Any], default_tokenizer_path: str | None, tokenizer_repo: str | None) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L126) · C901 6
    - [`_load_existing_index(api: Any, repo_id: str, index_branch: str) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L158) · C901 3
    - [`_prune_stale_branch_files(api: Any, repo_id: str, branch: str, expected_files: set[str]) -> list[str]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L176) · C901 2
    - [`precompile_artifact_cubins(artifact_dir: str | Path, *, device: str='cuda:0', trust_verified: bool=False) -> PrecompileCaptureSummary`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L192) · C901 10 · Precompile and bundle all kernel binaries (.cubin/.hsaco) into assets/cubins/.
    - [`_check_quantization(manifest: Mapping[str, Any], requested: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L254) · C901 5 · Check explicit variant labels and the model's weight format before staging.
    - [`publish_artifact_to_hub(artifact_dir: str | Path, *, repo_id: str, hardware: str, quantization: str, model_name: str | None=None, branch: str | None=None, checkpoint: str | Path | None=None, tokenizer_repo: str | None=None, min_vram_gb: float | None=None, flagtree_ref: str | None=None, private: bool=True, endpoint: str='https://huggingface.co', token: str | None=None, staging_dir: str | Path | None=None, prefill_artifacts: tuple[str | Path, ...]=(), num_workers: int=8, verify: bool=True, device: str='cuda:0', dry_run: bool=False) -> PublishResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/publish.py#L268) · C901 18 · Export a precompiled minimal serve-only artifact and publish it to an Option B HF branch.

    **Internal imports**

    - [`flagmega._version`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/_version.py#L1)
    - [`flagmega.abi.programs.g32_decode`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/abi/programs/g32_decode.py#L1)
    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.serving.backend`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/backend.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hexagon_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)
    - [`flagmega.serving.hub`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)
    - [`flagmega.serving.serve_export`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L1)

??? note "src/flagmega/serving/ragged.py"

    [`src/flagmega/serving/ragged.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L1)

    Binding for compact serving batches with stable device addresses.

    **Classes**

    - [`RaggedExecutor`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L37)
        - [`__init__(self, runtime, *, cuda_graph=True)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L38) · C901 5
        - [`_create_states(self, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L70) · C901 7
        - [`_read_outputs(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L89) · C901 2
        - [`_batch_limits(self, multi, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L102) · C901 6
        - [`_create_buffers(self, torch, signature)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L126) · C901 2
        - [`run_batch(self, plan)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L145) · C901 1
        - [`run_single(self, tokens, start)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L148) · C901 2
        - [`_stage(self, fields)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L161) · C901 6
        - [`_run(self, fields, new_slots)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L185) · C901 5
        - [`synchronize(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L215) · C901 2

    **Functions and methods**

    - [`_entry_signature(runtime)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L21) · C901 1
    - [`is_ragged_runtime(runtime)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/ragged.py#L28) · C901 3

    **Internal imports**

    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.schemas.states.gdn`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/gdn.py#L1)
    - [`flagmega.ir.schemas.states.kda`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/kda.py#L1)
    - [`flagmega.ir.schemas.states.paged_attention`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/schemas/states/paged_attention.py#L1)
    - [`flagmega.runtime`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/__init__.py#L1)

??? note "src/flagmega/serving/sampling.py"

    [`src/flagmega/serving/sampling.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)

    Explicit greedy or seeded temperature/top-k/top-p sampling.

    **Classes**

    - [`SamplingConfig`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L10)
        - Fields `temperature: float = 0.0`, `top_k: int = 0`, `top_p: float = 1.0`, `seed: int = 0`
        - [`__post_init__(self)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L16) · C901 5

    **Functions and methods**

    - [`sample_logits(logits, config, *, generator=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L27) · C901 4

??? note "src/flagmega/serving/scheduler.py"

    [`src/flagmega/serving/scheduler.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L1)

    Compact decode-first scheduling over physical KV pages.

    **Classes**

    - [`SequenceRequest`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L15)
        - Fields `request_id: str`, `prompt_tokens: tuple[int, ...]`, `max_new_tokens: int`, `eos_token_ids: frozenset[int] = frozenset()`, `ignore_eos: bool = False`, `sampling: SamplingConfig = field(default_factory=SamplingConfig)`, `on_token: Callable[[int], None] | None = None`, `submitted_at: float = field(default_factory=perf_counter)`, `generated_tokens: list[int] = field(default_factory=list, init=False)`, `num_computed_tokens: int = field(default=0, init=False)`, `cached_tokens: int = field(default=0, init=False)`, `block_table: list[int] = field(default_factory=list, init=False)`, `state_slot: int | None = field(default=None, init=False)`, `first_token_at: float | None = field(default=None, init=False)`, `last_token_at: float | None = field(default=None, init=False)`, `intervals: list[float] = field(default_factory=list, init=False)`, `prefill_ms: float = field(default=0.0, init=False)`, `finish_reason: str | None = field(default=None, init=False)`
    - [`BatchStepPlan`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L37)
        - Fields `request_ids: tuple[str, ...]`, `input_ids: tuple[int, ...]`, `positions: tuple[int, ...]`, `logits_indices: tuple[int, ...]`, `logit_requests: tuple[str | None, ...]`, `query_start_loc: tuple[int, ...]`, `seq_lens: tuple[int, ...]`, `slot_mapping: tuple[int, ...]`, `block_table: tuple[tuple[int, ...], ...]`, `state_slots: tuple[int, ...] | None`, `new_state_slots: tuple[int, ...]`
    - [`ContinuousBatchScheduler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L51) · Schedule exact token, sequence and logits extents independently.
        - [`__init__(self, pages: PagedKVBlockManager, *, max_batched_tokens: int, max_num_seqs: int, max_blocks_per_seq: int, max_logits_rows: int | None=None, state_slots: RecurrentStateSlotManager | None=None)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L54) · C901 2
        - [`_needed_blocks(self, tokens)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L73) · C901 1
        - [`_reservation(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L76) · C901 1
        - [`submit(self, request: SequenceRequest) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L80) · C901 4
        - [`_admit(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L90) · C901 4
        - [`schedule_step(self) -> BatchStepPlan | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L109) · C901 13
        - [`_pack(self, entries)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L150) · C901 8
        - [`complete_step(self, plan: BatchStepPlan, tokens: dict[str, int]) -> list[SequenceRequest]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L185) · C901 9
        - [`_release(self, request)`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L214) · C901 2
        - [`reset(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/scheduler.py#L225) · C901 2

    **Internal imports**

    - [`flagmega.serving.block_manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/block_manager.py#L1)
    - [`flagmega.serving.sampling`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/sampling.py#L1)

??? note "src/flagmega/serving/serve_export.py"

    [`src/flagmega/serving/serve_export.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L1)

    Export a compiled FlagMega artifact + precompiled cubins into a minimal serve-only package.

    **Functions and methods**

    - [`_requires_grid_wide_sync(ir_module: Any) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L35) · C901 1
    - [`_compute_external_writes(ir_module: Any, binding: Mapping[str, Any], specs: Sequence[Mapping[str, Any]]) -> list[int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L40) · C901 2
    - [`_compute_bank_graph_split_plan(ir_module: Any, manifest: Mapping[str, Any], specs: Sequence[Mapping[str, Any]]) -> list[list[int]] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L65) · C901 9
    - [`_resolve_bucket_facts(manifest: Mapping[str, Any], ir_module: Any, *, device: str='cuda:0', is_decode: bool=False) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L104) · C901 11
    - [`is_unpacked_hexagon_runtime_bundle(source_dir: str | Path) -> bool`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L212) · C901 1 · Return True for an unpacked Hexagon runtime bundle (``release.json`` without ``artifact.json``).
    - [`export_serve_artifact(source_dir: str | Path, output_dir: str | Path, *, prefill_artifacts: Sequence[str | Path]=(), device: str='cuda:0', verify: bool=True, trust_verified: bool=False, hardware: str | None=None, quantization: str | None=None, gguf_path: str | Path | None=None, gguf_sha256: str | None=None, model_family: str | None=None, parameter_size: str | None=None, hardlink_gguf: bool=True, dflash2_checkpoint: Path | None=None, dflash2_vocab: Path | None=None) -> ServeExportResult`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/serve_export.py#L218) · C901 16 · Export a compiled artifact or unpacked Hexagon runtime bundle into a minimal serve-only artifact.

    **Internal imports**

    - [`flagmega.artifacts.reader`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/reader.py#L1)
    - [`flagmega.artifacts.serve_package`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/artifacts/serve_package.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.ir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/__init__.py#L1)
    - [`flagmega.ir.bufferization.access_analysis`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/access_analysis.py#L1)
    - [`flagmega.ir.bufferization.call_accesses`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/bufferization/call_accesses.py#L1)
    - [`flagmega.ir.core.graph_walk`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/core/graph_walk.py#L1)
    - [`flagmega.ir.tir`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/ir/tir/__init__.py#L1)
    - [`flagmega.runtime.backends.triton.cpu_nvfp4_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/cpu_nvfp4_experts.py#L1)
    - [`flagmega.runtime.backends.triton.precompiled_cubins`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/precompiled_cubins.py#L1)
    - [`flagmega.runtime.backends.triton.small_t_cpu_experts`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/backends/triton/small_t_cpu_experts.py#L1)
    - [`flagmega.runtime.hal`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/__init__.py#L1)
    - [`flagmega.runtime.hal.base`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/hal/base.py#L1)
    - [`flagmega.runtime.memory.host_staging`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/memory/host_staging.py#L1)
    - [`flagmega.runtime.profiling.workspace_diagnostics`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/profiling/workspace_diagnostics.py#L1)
    - [`flagmega.runtime.programs.kernel_programs`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/runtime/programs/kernel_programs.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hexagon_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hexagon_ggml.py#L1)

??? note "src/flagmega/serving/server.py"

    [`src/flagmega/serving/server.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1)

    Ollama-compatible HTTP API server and `flagmega serve` CLI entry point.

    **Classes**

    - [`OllamaServer`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L69) · Bases `ThreadingHTTPServer` · Threaded HTTP server carrying a shared ModelManager instance.
        - Fields `allow_reuse_address = True`, `daemon_threads = True`
        - [`__init__(self, server_address: tuple[str, int], manager: ModelManager, *, default_model: str | None=None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L75) · C901 1
    - [`_OllamaRequestHandler`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L87) · Bases `BaseHTTPRequestHandler`
        - Fields `protocol_version = 'HTTP/1.1'`
        - [`manager(self) -> ModelManager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L91) · C901 1
        - [`log_message(self, format: str, *args: Any) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L94) · C901 2
        - [`_send_json(self, status: int, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L99) · C901 1
        - [`_send_text(self, status: int, text: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L109) · C901 1
        - [`_start_stream(self, content_type: str='application/x-ndjson') -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L119) · C901 1
        - [`_write_ndjson(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L126) · C901 1
        - [`_write_sse(self, data: str | Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L131) · C901 1
        - [`_write_sse_event(self, event: str, data: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L136) · C901 1
        - [`_read_json_body(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L141) · C901 6
        - [`_handle_error(self, error: Exception, *, stream_started: bool=False) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L160) · C901 8
        - [`_route_path(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L187) · C901 1
        - [`do_HEAD(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L190) · C901 2
        - [`do_GET(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L200) · C901 8
        - [`do_DELETE(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L220) · C901 4
        - [`do_POST(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L235) · C901 3
        - [`_handle_show(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L256) · C901 2
        - [`_handle_pull(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L262) · C901 8
        - [`_handle_generate(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L304) · C901 10
        - [`_handle_chat(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L353) · C901 11
        - [`_handle_openai_models(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L425) · C901 1
        - [`_handle_openai_chat(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L433) · C901 10
        - [`_anthropic_fallback_model(self) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L514) · C901 1
        - [`_handle_anthropic_count_tokens(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L518) · C901 3
        - [`_handle_anthropic_messages(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L537) · C901 5
        - [`_handle_openai_completions(self, payload: Mapping[str, Any]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L600) · C901 8
    - [`_AnthropicStreamWriter`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L665) · Emit Anthropic Messages API SSE events incrementally for thinking, text, and tool_use blocks.
        - [`__init__(self, handler: _OllamaRequestHandler, *, msg_id: str, model: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L668) · C901 1
        - [`_ensure_started(self, *, model: str | None=None, input_tokens: int=0, cached_tokens: int=0) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L677) · C901 2
        - [`_close_active_block(self) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L696) · C901 2
        - [`emit_delta(self, kind: str, delta: str) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L705) · C901 3
        - [`finish(self, output: CompletionOutput) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L735) · C901 3

    **Functions and methods**

    - [`_default_host_port() -> tuple[str, int]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L51) · C901 5
    - [`_format_anthropic_error(error: Exception, status: HTTPStatus) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L788) · C901 5
    - [`_format_error_payload(error: Exception, status: HTTPStatus, *, route: str) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L807) · C901 4 · Format an OpenAI-compatible structured error payload for /v1/* endpoints.
    - [`_ollama_generate_final(output: CompletionOutput, *, include_text: bool) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L831) · C901 1
    - [`_ollama_chat_final(output: CompletionOutput, *, include_text: bool) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L841) · C901 3
    - [`_openai_to_ollama_options(payload: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L855) · C901 3
    - [`_anthropic_to_ollama_options(payload: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L871) · C901 3
    - [`_anthropic_template_kwargs(payload: Mapping[str, Any]) -> dict[str, Any] | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L884) · C901 4
    - [`_openai_finish_reason(output: CompletionOutput) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L895) · C901 2
    - [`_openai_chat_response(req_id: str, created: int, output: CompletionOutput) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L901) · C901 3
    - [`add_serve_subparser(subparsers: Any) -> argparse.ArgumentParser`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L930) · C901 1 · Register `flagmega serve` on the main FlagMega CLI parser.
    - [`_emit_cli_payload(payload: Mapping[str, Any], *, as_json: bool) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L994) · C901 2
    - [`_cli_progress(status: str, digest: str | None, total: int | None, completed: int | None) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1001) · C901 2
    - [`run_serve_command(args: argparse.Namespace, *, store: ModelStore | None=None, manager_factory: Any=None) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/server.py#L1009) · C901 13 · Execute `flagmega serve` actions or start the Ollama-compatible HTTP server.

    **Internal imports**

    - [`flagmega._version`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/_version.py#L1)
    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hub`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)
    - [`flagmega.serving.manager`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/manager.py#L1)
    - [`flagmega.serving.protocol`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/protocol.py#L1)
    - [`flagmega.serving.store`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L1)

??? note "src/flagmega/serving/store.py"

    [`src/flagmega/serving/store.py`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L1)

    Local Ollama-style model store for downloaded and registered FlagMega artifacts.

    **Classes**

    - [`InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L123) · Metadata record for an artifact available in the local FlagMega serving store.
        - Fields `name: str`, `artifact_dir: Path`, `tokenizer_dir: Path | None`, `target: str`, `hardware: str`, `variant: str`, `source: str`, `hub: str`, `revision: str | None`, `digest: str`, `size: int`, `modified_at: str`, `family: str = ''`, `quantization: str = ''`, `parameter_size: str = ''`, `backend: str = 'triton'`, `managed: bool = True`
        - [`to_registry_entry(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L144) · C901 1
        - [`from_registry_entry(cls, data: Mapping[str, Any]) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L166) · C901 1
        - [`to_ollama_tag(self) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L188) · C901 1
    - [`ModelStore`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L211) · Thread-safe local registry of downloaded and registered FlagMega artifacts.
        - [`__init__(self, root: str | Path | None=None, *, strict_full_verify: bool=True) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L214) · C901 1
        - [`_read_registry(self) -> dict[str, InstalledModel]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L223) · C901 5
        - [`_write_registry(self, models: Mapping[str, InstalledModel]) -> None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L237) · C901 1
        - [`list_models(self) -> list[InstalledModel]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L244) · C901 1
        - [`get_model(self, name: str) -> InstalledModel | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L248) · C901 6
        - [`register_local(self, path: str | Path, *, name: str | None=None, checkpoint: str | Path | None=None, profile: HardwareProfile | None=None) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L265) · C901 5 · Verify and register an existing local FlagMega artifact directory.
        - [`pull_model(self, ref_str: str, profile: HardwareProfile, *, name: str | None=None, hub: str='auto', revision: str | None=None, token: str | None=None, checkpoint: str | Path | None=None, client: Any=None, progress: ProgressCallback | None=None) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L331) · C901 9 · Pull, verify, and register a hardware-matched FlagMega artifact from a Hub branch.
        - [`delete_model(self, name: str) -> InstalledModel`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L419) · C901 5 · Delete a model from the local store (removing downloaded files if managed).

    **Functions and methods**

    - [`default_models_dir() -> Path`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L33) · C901 2
    - [`_utc_now_iso() -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L40) · C901 1
    - [`_directory_size(path: Path) -> int`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L44) · C901 4
    - [`_safe_store_key(name: str) -> str`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L54) · C901 1
    - [`_extract_manifest_details(manifest: Mapping[str, Any]) -> dict[str, Any]`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L60) · C901 12
    - [`_find_local_tokenizer(artifact_dir: Path, explicit_checkpoint: str | Path | None=None) -> Path | None`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/store.py#L105) · C901 6

    **Internal imports**

    - [`flagmega.errors`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/errors.py#L1)
    - [`flagmega.io.file_integrity`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/io/file_integrity.py#L1)
    - [`flagmega.serving.arm_ggml`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/arm_ggml/__init__.py#L1)
    - [`flagmega.serving.hardware`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hardware.py#L1)
    - [`flagmega.serving.hub`](https://github.com/flagos-ai/FlagMega/blob/main/src/flagmega/serving/hub.py#L1)
