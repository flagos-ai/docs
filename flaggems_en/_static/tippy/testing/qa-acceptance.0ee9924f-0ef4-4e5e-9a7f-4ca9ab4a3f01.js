selector_to_html = {"a[href=\"#reproducing-a-run-locally\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Reproducing a run locally<a class=\"headerlink\" href=\"#reproducing-a-run-locally\" title=\"Link to this heading\">#</a></h2><p>Install <em>FlagGems</em> with the <code class=\"docutils literal notranslate\"><span class=\"pre\">test</span></code> extra on your target hardware, then run:</p>", "a[href=\"#test-environment\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Test environment<a class=\"headerlink\" href=\"#test-environment\" title=\"Link to this heading\">#</a></h2><p>Each backend runs inside a dedicated container on a self-hosted runner with real accelerator hardware. The backends currently enabled in <code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/config.yaml</span></code> are:</p>", "a[href=\"#qa-acceptance-testing\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">QA Acceptance Testing<a class=\"headerlink\" href=\"#qa-acceptance-testing\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">.github/workflows/ops-test.yaml</span></code> is <em>FlagGems</em>\u2019 full-range operator QA acceptance workflow. It runs the accuracy and performance test suite across every supported hardware backend and uploads the results to the op-monitor dashboard.</p>", "a[href=\"#test-configuration\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. Test configuration<a class=\"headerlink\" href=\"#test-configuration\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/config.yaml</span></code> lists every backend and whether it is <code class=\"docutils literal notranslate\"><span class=\"pre\">enabled</span></code>. The workflow\u2019s <code class=\"docutils literal notranslate\"><span class=\"pre\">prepare</span></code> job reads this file and builds the job matrix from it.</p><p>Each backend\u2019s config file (<code class=\"docutils literal notranslate\"><span class=\"pre\">.github/configs/backends/&lt;NAME&gt;.yaml</span></code>) sets:</p>"}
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
