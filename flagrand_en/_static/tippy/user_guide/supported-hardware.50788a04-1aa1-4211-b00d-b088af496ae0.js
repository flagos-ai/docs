selector_to_html = {"a[href=\"#recorded-measurements\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Recorded measurements<a class=\"headerlink\" href=\"#recorded-measurements\" title=\"Link to this heading\">#</a></h2><p>The per-API ratio is <code class=\"docutils literal notranslate\"><span class=\"pre\">native</span> <span class=\"pre\">total_ms_median</span> <span class=\"pre\">/</span> <span class=\"pre\">FlagRAND</span> <span class=\"pre\">total_ms_median</span></code>; larger\nis faster. Rows are copied from the repository round they belong to and are not\ncomparable across rounds, because the shape sets and source revisions differ.</p>", "a[href=\"#what-each-entry-summarizes\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What each entry summarizes<a class=\"headerlink\" href=\"#what-each-entry-summarizes\" title=\"Link to this heading\">#</a></h2><p>Each row condenses the platform\u2019s own document to the chip, the SDK or CANN\nversion, the generators covered, the comparison baseline and the verdict. The\nfull acceptance matrices, per-shape timings, compiler and launch-policy notes and\nfailure records stay in the repository:</p>", "a[href=\"#supported-hardware\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Supported Hardware<a class=\"headerlink\" href=\"#supported-hardware\" title=\"Link to this heading\">#</a></h1><p>FlagRAND reaches accelerators through backend adapters. The platforms below have\ndocumented runs in the repository; a platform appears here only because its\nmaterial exists, not because every API on it is comparable against a native\nlibrary.</p>"}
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
