selector_to_html = {"a[href=\"#grouped-scheduling-maximizing-l2-cache-data-reuse\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">4. Grouped Scheduling: Maximizing L2 Cache Data Reuse<a class=\"headerlink\" href=\"#grouped-scheduling-maximizing-l2-cache-data-reuse\" title=\"Link to this heading\">#</a></h2><p>Introducing <code class=\"docutils literal notranslate\"><span class=\"pre\">GROUP_M</span></code> groups consecutive programs along the M dimension, allowing multiple M tiles to reuse the corresponding K \u00d7 N matrix B slice loaded into L2 cache:</p>", "a[href=\"#software-pipelining-balancing-overlap-and-resource-consumption\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Software Pipelining: Balancing Overlap and Resource Consumption<a class=\"headerlink\" href=\"#software-pipelining-balancing-overlap-and-resource-consumption\" title=\"Link to this heading\">#</a></h2><p>For GEMM kernels looping over the K dimension, tuning <code class=\"docutils literal notranslate\"><span class=\"pre\">num_stages</span></code> allows the compiler to construct multi-stage asynchronous software pipelines, masking global memory latency with computation.</p>", "a[href=\"#references\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">5. References<a class=\"headerlink\" href=\"#references\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#hardware-resources-tuning-boundaries\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Hardware Resources &amp; Tuning Boundaries<a class=\"headerlink\" href=\"#hardware-resources-tuning-boundaries\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#hygon-dcu-backend-optimization-guide\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hygon DCU Backend Optimization Guide<a class=\"headerlink\" href=\"#hygon-dcu-backend-optimization-guide\" title=\"Link to this heading\">#</a></h1><p>Triton kernels execute on Hygon DCU accelerators through the HIP compiler pipeline. Tiling size, active warp count, software pipelining depth, and program grid ordering collectively dictate the utilization efficiency of physical vector registers, on-chip shared memory (LDS), and the L2 cache.</p><p>This guide uses the representative Hygon BW / <code class=\"docutils literal notranslate\"><span class=\"pre\">gfx936</span></code> architecture to detail core hardware limits and optimization strategies.</p>", "a[href=\"#dumma-hardware-matrix-instruction-shapes\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. DUMMA Hardware Matrix Instruction Shapes<a class=\"headerlink\" href=\"#dumma-hardware-matrix-instruction-shapes\" title=\"Link to this heading\">#</a></h2><p>The table below lists the <code class=\"docutils literal notranslate\"><span class=\"pre\">16</span> <span class=\"pre\">\u00d7</span> <span class=\"pre\">16</span> <span class=\"pre\">\u00d7</span> <span class=\"pre\">K</span></code> single-instruction hardware execution shapes from the <em>DTK 26.04.1 DUMMA User Manual</em>, Section 3, Table 3.1:</p>"}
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
