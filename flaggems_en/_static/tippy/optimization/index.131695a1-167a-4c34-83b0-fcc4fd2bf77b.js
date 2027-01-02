selector_to_html = {"a[href=\"ascend.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Huawei Ascend Backend Optimization Guide<a class=\"headerlink\" href=\"#huawei-ascend-backend-optimization-guide\" title=\"Link to this heading\">#</a></h1><h2>1. Hardware Architecture &amp; Memory Hierarchy<a class=\"headerlink\" href=\"#hardware-architecture-memory-hierarchy\" title=\"Link to this heading\">#</a></h2><p>The Ascend AI Core features a heterogeneous compute pipeline: the <strong>Cube path</strong> executes matrix multiplications, the <strong>Vector path</strong> handles element-wise operations and reductions, and the <strong>Scalar path</strong> manages address calculations and loop control.\nData moves from global memory (GM, typically HBM) into on-chip buffers via the Memory Transfer Engine (MTE). The Cube unit exclusively accesses L1, L0A, L0B, and L0C buffers; the Vector unit operates out of the Unified Buffer (UB).</p>", "a[href=\"#backend-hardware-optimization-guides\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Backend Hardware Optimization Guides<a class=\"headerlink\" href=\"#backend-hardware-optimization-guides\" title=\"Link to this heading\">#</a></h1><p>On heterogeneous AI accelerators, the optimal launch configurations and tiling sizes for Triton kernels heavily depend on the physical hardware architecture and compiler backend. When optimizing for a specific hardware target, we recommend thoroughly understanding its memory hierarchy and instruction constraints before exploring tiling parameters via the <a class=\"reference internal\" href=\"../usage/tuning.html\"><span class=\"std std-doc\">FlagGems tuning workflow</span></a>.</p>", "a[href=\"hygon.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hygon DCU Backend Optimization Guide<a class=\"headerlink\" href=\"#hygon-dcu-backend-optimization-guide\" title=\"Link to this heading\">#</a></h1><p>Triton kernels execute on Hygon DCU accelerators through the HIP compiler pipeline. Tiling size, active warp count, software pipelining depth, and program grid ordering collectively dictate the utilization efficiency of physical vector registers, on-chip shared memory (LDS), and the L2 cache.</p><p>This guide uses the representative Hygon BW / <code class=\"docutils literal notranslate\"><span class=\"pre\">gfx936</span></code> architecture to detail core hardware limits and optimization strategies.</p>", "a[href=\"../usage/tuning.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Achieving Optimal Performance with FlagGems<a class=\"headerlink\" href=\"#achieving-optimal-performance-with-flaggems\" title=\"Link to this heading\">#</a></h1><p>While <em>FlagGems</em> kernels are designed for high performance usage scenarios,\nachieving optimal end-to-end speed in full model deployments still demands\nfor careful integration and consideration of the system\u2019s runtime behavior.\nIn particular, two common performance bottlenecks are:</p>"}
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
