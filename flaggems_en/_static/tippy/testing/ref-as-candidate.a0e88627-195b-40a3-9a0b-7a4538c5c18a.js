selector_to_html = {"a[href=\"#correctness\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Correctness<a class=\"headerlink\" href=\"#correctness\" title=\"Link to this heading\">#</a></h2><p>Tests remain ordinary pytest functions. Select the candidate explicitly:</p>", "a[href=\"#benchmark\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Benchmark<a class=\"headerlink\" href=\"#benchmark\" title=\"Link to this heading\">#</a></h2><p>Standard benchmarks use their declared <code class=\"docutils literal notranslate\"><span class=\"pre\">torch_op</span></code> as the candidate outside Gems dispatch. The existing inputs, timer and metrics are retained. Each candidate timing must invoke that callable; records identify <code class=\"docutils literal notranslate\"><span class=\"pre\">candidate_source:</span> <span class=\"pre\">reference</span></code>.</p>", "a[href=\"#reference-as-candidate\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reference as Candidate<a class=\"headerlink\" href=\"#reference-as-candidate\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">--ref-as-candidate</span></code> runs an explicitly declared reference on the candidate side of correctness tests and standard benchmarks. It defaults to false.</p>"}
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
