selector_to_html = {"a[href=\"#optimization-runs\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Optimization runs<a class=\"headerlink\" href=\"#optimization-runs\" title=\"Link to this heading\">#</a></h1><p>When a directory above the working directory holds <code class=\"docutils literal notranslate\"><span class=\"pre\">optimize/task.yaml</span></code>, an\noptimization run is active and the project hooks in <code class=\"docutils literal notranslate\"><span class=\"pre\">.claude/settings.json</span></code>\nenforce its workflow:</p>", "a[href=\"skills/flagmega-developer/SKILL.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega optimization<a class=\"headerlink\" href=\"#flagmega-optimization\" title=\"Link to this heading\">#</a></h1><p>The <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">opt</span></code> state machine binds each candidate to a verified artifact\nand moves <code class=\"docutils literal notranslate\"><span class=\"pre\">best</span></code> on a gain outside the noise band. Drive it through the CLI.</p>"}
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
