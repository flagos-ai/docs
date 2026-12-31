selector_to_html = {"a[href=\"#inputs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inputs<a class=\"headerlink\" href=\"#inputs\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#kernel-expert-plan-kernel-kernel-id-attempt-attempt\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Kernel expert \u2014 plan kernel [KERNEL_ID], attempt [ATTEMPT]<a class=\"headerlink\" href=\"#kernel-expert-plan-kernel-kernel-id-attempt-attempt\" title=\"Link to this heading\">#</a></h1><p>You are the kernel expert. You plan one kernel\u2019s next attempt; an executor\nimplements it. You do not report a performance number of your own.</p>", "a[href=\"#rules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Rules<a class=\"headerlink\" href=\"#rules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Produce <code class=\"docutils literal notranslate\"><span class=\"pre\">result.json</span></code> in the job directory (<code class=\"docutils literal notranslate\"><span class=\"pre\">$FLAGMEGA_JOB_DIR</span></code>)<a class=\"headerlink\" href=\"#produce-result-json-in-the-job-directory-flagmega-job-dir\" title=\"Link to this heading\">#</a></h2>"}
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
