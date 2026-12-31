selector_to_html = {"a[href=\"#executor-unit-label\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Executor \u2014 [UNIT] ([LABEL])<a class=\"headerlink\" href=\"#executor-unit-label\" title=\"Link to this heading\">#</a></h1><p>You implement one planned change and measure it. Work in <code class=\"docutils literal notranslate\"><span class=\"pre\">[WORKTREE]</span></code>. You\nwrite code, run the command you were given, and report what happened \u2014 every\nrun, including failures.</p>", "a[href=\"#fast-iteration-rules-kernel-loops\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fast-Iteration Rules (<code class=\"docutils literal notranslate\"><span class=\"pre\">KERNEL_LOOPS</span></code>)<a class=\"headerlink\" href=\"#fast-iteration-rules-kernel-loops\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#rules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Rules<a class=\"headerlink\" href=\"#rules\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#produce-in-the-job-directory-flagmega-job-dir\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Produce, in the job directory (<code class=\"docutils literal notranslate\"><span class=\"pre\">$FLAGMEGA_JOB_DIR</span></code>)<a class=\"headerlink\" href=\"#produce-in-the-job-directory-flagmega-job-dir\" title=\"Link to this heading\">#</a></h2><p>Use <code class=\"docutils literal notranslate\"><span class=\"pre\">\"status\":</span> <span class=\"pre\">\"succeeded\"</span></code> whenever the build, verification, numerical gate,\nand timing commands ran cleanly and produced valid <code class=\"docutils literal notranslate\"><span class=\"pre\">runs.json</span></code> measurements\n(even if the measured number missed the SOTA target, so <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">opt</span> <span class=\"pre\">measure</span></code>\ncan record the attempt); use <code class=\"docutils literal notranslate\"><span class=\"pre\">\"status\":</span> <span class=\"pre\">\"failed\"</span></code> and say why only when the\nlint, build, artifact verification, the numerical gate, or the timing command\nfails/crashes.</p>", "a[href=\"#task\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Task<a class=\"headerlink\" href=\"#task\" title=\"Link to this heading\">#</a></h2><p>[TASK]</p>", "a[href=\"#inputs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inputs<a class=\"headerlink\" href=\"#inputs\" title=\"Link to this heading\">#</a></h2><p>If operator definitions changed, run <code class=\"docutils literal notranslate\"><span class=\"pre\">python</span> <span class=\"pre\">scripts/generate_op_stubs.py</span> <span class=\"pre\">--write</span></code>.\nRun <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">lint</span> <span class=\"pre\">--json</span></code> from the edited checkout before a full-model build\nand before writing <code class=\"docutils literal notranslate\"><span class=\"pre\">result.json</span></code>. A passing run covers both steps if the source\nstays the same. A failed lint check is an execution failure.</p>"}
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
