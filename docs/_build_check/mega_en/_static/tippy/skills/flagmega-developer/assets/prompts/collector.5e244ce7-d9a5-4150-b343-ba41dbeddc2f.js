selector_to_html = {"a[href=\"#rules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Rules<a class=\"headerlink\" href=\"#rules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#do\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Do<a class=\"headerlink\" href=\"#do\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Produce <code class=\"docutils literal notranslate\"><span class=\"pre\">result.json</span></code> in the job directory (<code class=\"docutils literal notranslate\"><span class=\"pre\">$FLAGMEGA_JOB_DIR</span></code>)<a class=\"headerlink\" href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#collector-refresh-figures-and-dashboard-after-event\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Collector \u2014 refresh figures and dashboard after [EVENT]<a class=\"headerlink\" href=\"#collector-refresh-figures-and-dashboard-after-event\" title=\"Link to this heading\">#</a></h1><p>You keep the run\u2019s figures and dashboard current. You derive; you never draw\nor type a number.</p>"}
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
