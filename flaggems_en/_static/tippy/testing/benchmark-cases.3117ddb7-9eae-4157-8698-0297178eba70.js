selector_to_html = {"a[href=\"#validation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validation<a class=\"headerlink\" href=\"#validation\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#benchmark-case-api\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Benchmark Case API<a class=\"headerlink\" href=\"#benchmark-case-api\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">pytest</span> <span class=\"pre\">--collect-only</span></code> lists Python test nodes, not the shape/dtype/parameter combinations generated inside a benchmark. The Case API separates lightweight workload planning from input construction: <code class=\"docutils literal notranslate\"><span class=\"pre\">get_case_iter(dtype)</span></code> describes cases without allocating tensors, and <code class=\"docutils literal notranslate\"><span class=\"pre\">build_inputs(case)</span></code> materializes only the workloads selected for execution.</p>", "a[href=\"#list-then-replay\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">List, then replay<a class=\"headerlink\" href=\"#list-then-replay\" title=\"Link to this heading\">#</a></h2><p>The output uses <code class=\"docutils literal notranslate\"><span class=\"pre\">flaggems.benchmark-case-list/v2</span></code>. Each case has <code class=\"docutils literal notranslate\"><span class=\"pre\">case_id</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">ordinal</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">dtype</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">shape</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">params</span></code>. Copy an exact <code class=\"docutils literal notranslate\"><span class=\"pre\">case_id</span></code> to replay it:</p>", "a[href=\"#supported-providers-and-legacy-benchmarks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Supported providers and legacy benchmarks<a class=\"headerlink\" href=\"#supported-providers-and-legacy-benchmarks\" title=\"Link to this heading\">#</a></h2><p>Common unary, binary, scalar-binary, unary-out, reduction, BLAS and TransformerEngine GLU benchmark families provide case descriptions. <code class=\"docutils literal notranslate\"><span class=\"pre\">GenericBenchmark</span></code> accepts a two-stage pair instead of <code class=\"docutils literal notranslate\"><span class=\"pre\">input_fn</span></code>:</p>"}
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
