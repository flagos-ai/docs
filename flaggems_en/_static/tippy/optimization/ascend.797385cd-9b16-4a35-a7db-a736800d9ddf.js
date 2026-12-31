selector_to_html = {"a[href=\"#triton-compiler-launch-options\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. Triton Compiler &amp; Launch Options<a class=\"headerlink\" href=\"#triton-compiler-launch-options\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#hardware-architecture-memory-hierarchy\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Hardware Architecture &amp; Memory Hierarchy<a class=\"headerlink\" href=\"#hardware-architecture-memory-hierarchy\" title=\"Link to this heading\">#</a></h2><p>The Ascend AI Core features a heterogeneous compute pipeline: the <strong>Cube path</strong> executes matrix multiplications, the <strong>Vector path</strong> handles element-wise operations and reductions, and the <strong>Scalar path</strong> manages address calculations and loop control.\nData moves from global memory (GM, typically HBM) into on-chip buffers via the Memory Transfer Engine (MTE). The Cube unit exclusively accesses L1, L0A, L0B, and L0C buffers; the Vector unit operates out of the Unified Buffer (UB).</p>", "a[href=\"#common-performance-bottlenecks-troubleshooting\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Common Performance Bottlenecks &amp; Troubleshooting<a class=\"headerlink\" href=\"#common-performance-bottlenecks-troubleshooting\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#recommended-optimization-workflow\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">4. Recommended Optimization Workflow<a class=\"headerlink\" href=\"#recommended-optimization-workflow\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#tile-capacity-memory-alignment\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.2 Tile Capacity &amp; Memory Alignment<a class=\"headerlink\" href=\"#tile-capacity-memory-alignment\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#core-counts-grid-mapping\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.1 Core Counts &amp; Grid Mapping<a class=\"headerlink\" href=\"#core-counts-grid-mapping\" title=\"Link to this heading\">#</a></h3><p>Typical specifications:</p>", "a[href=\"#huawei-ascend-backend-optimization-guide\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Huawei Ascend Backend Optimization Guide<a class=\"headerlink\" href=\"#huawei-ascend-backend-optimization-guide\" title=\"Link to this heading\">#</a></h1><h2>1. Hardware Architecture &amp; Memory Hierarchy<a class=\"headerlink\" href=\"#hardware-architecture-memory-hierarchy\" title=\"Link to this heading\">#</a></h2><p>The Ascend AI Core features a heterogeneous compute pipeline: the <strong>Cube path</strong> executes matrix multiplications, the <strong>Vector path</strong> handles element-wise operations and reductions, and the <strong>Scalar path</strong> manages address calculations and loop control.\nData moves from global memory (GM, typically HBM) into on-chip buffers via the Memory Transfer Engine (MTE). The Cube unit exclusively accesses L1, L0A, L0B, and L0C buffers; the Vector unit operates out of the Unified Buffer (UB).</p>", "a[href=\"#references\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">5. References<a class=\"headerlink\" href=\"#references\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#c-and-950dt-hardware-specifications\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1.3 910C and 950DT Hardware Specifications<a class=\"headerlink\" href=\"#c-and-950dt-hardware-specifications\" title=\"Link to this heading\">#</a></h3><p><strong>Ascend910C</strong> (A3 architecture) common SKU configurations:</p>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
