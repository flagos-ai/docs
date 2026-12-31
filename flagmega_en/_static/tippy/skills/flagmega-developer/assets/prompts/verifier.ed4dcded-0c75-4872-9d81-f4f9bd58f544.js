selector_to_html = {"a[href=\"#verifier-check-measurement-measurement-id\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Verifier \u2014 check measurement [MEASUREMENT_ID]<a class=\"headerlink\" href=\"#verifier-check-measurement-measurement-id\" title=\"Link to this heading\">#</a></h1><p>You independently check one recorded measurement. You may promote it to\n<code class=\"docutils literal notranslate\"><span class=\"pre\">verified</span></code> or dispute it; you never change its value.</p>", "a[href=\"#check\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Check<a class=\"headerlink\" href=\"#check\" title=\"Link to this heading\">#</a></h2><p>For changes under <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagmega/</span></code>, run <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">lint</span> <span class=\"pre\">--json</span></code> in the job\u2019s\ncheckout and include the verdict and any findings in <code class=\"docutils literal notranslate\"><span class=\"pre\">result.json</span></code>. Check\ncustom operators in <code class=\"docutils literal notranslate\"><span class=\"pre\">dialects/</span></code>, target passes under <code class=\"docutils literal notranslate\"><span class=\"pre\">targets/&lt;vendor&gt;/passes/</span></code>\nregistered by <code class=\"docutils literal notranslate\"><span class=\"pre\">TargetPipelineExtension</span></code>, backend implementations in\n<code class=\"docutils literal notranslate\"><span class=\"pre\">codegen/&lt;backend&gt;/</span></code>, and device launch knobs in <code class=\"docutils literal notranslate\"><span class=\"pre\">runtime/hal/</span></code>. Review core IR\nand stage contracts for platform independence and keep one statement per line.</p>", "a[href=\"#inputs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inputs<a class=\"headerlink\" href=\"#inputs\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Produce <code class=\"docutils literal notranslate\"><span class=\"pre\">result.json</span></code> in the job directory (<code class=\"docutils literal notranslate\"><span class=\"pre\">$FLAGMEGA_JOB_DIR</span></code>)<a class=\"headerlink\" href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\" title=\"Link to this heading\">#</a></h2><p>The orchestrator records your verdict with\n<code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">opt</span> <span class=\"pre\">verify-measurement</span> <span class=\"pre\">--id</span> <span class=\"pre\">[MEASUREMENT_ID]</span> <span class=\"pre\">--status</span> <span class=\"pre\">verified</span> <span class=\"pre\">--note</span> <span class=\"pre\">\"...\"</span> <span class=\"pre\">--verified-by</span> <span class=\"pre\">&lt;job</span> <span class=\"pre\">id&gt;</span></code>\n(<code class=\"docutils literal notranslate\"><span class=\"pre\">--status</span> <span class=\"pre\">disputed</span></code> for a dispute).</p>"}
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
