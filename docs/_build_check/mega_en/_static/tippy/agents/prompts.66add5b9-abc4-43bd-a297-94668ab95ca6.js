selector_to_html = {"a[href=\"#debug-a-numerical-mismatch\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Debug a numerical mismatch<a class=\"headerlink\" href=\"#debug-a-numerical-mismatch\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#produce-a-benchmark-report\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">5. Produce a benchmark report<a class=\"headerlink\" href=\"#produce-a-benchmark-report\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#compile-and-verify-a-model\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Compile and verify a model<a class=\"headerlink\" href=\"#compile-and-verify-a-model\" title=\"Link to this heading\">#</a></h2>", "a[href=\"skill.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Developer skill<a class=\"headerlink\" href=\"#developer-skill\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">skills/flagmega-developer/</span></code> turns \u201cmake this model faster and prove it\u201d into\na workflow that code enforces. The workflow itself is the <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">opt</span></code>\nsubcommand: an append-only state machine that refuses illegal steps, binds\nevery candidate to a verified artifact, and moves the best result only on a\ngain outside the noise band. The skill tells an orchestrating agent how to\ndrive it, and ships the prompts for the experts and the jobs it dispatches.\nUse it when the task is optimization; use the plain CLI when the task is\n\u201ccompile this model\u201d.</p>", "a[href=\"#prompt-library\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Prompt library<a class=\"headerlink\" href=\"#prompt-library\" title=\"Link to this heading\">#</a></h1><p>These prompts are written to be handed to a coding agent with shell access. They assume the\nagent is in a FlagMega checkout, has read <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/main/AGENTS.md\"><code class=\"docutils literal notranslate\"><span class=\"pre\">AGENTS.md</span></code></a>, and can run the\n<code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span></code> CLI.</p><p>Each prompt states a goal, the context it needs, hard constraints, and what counts as done.\nReplace <code class=\"docutils literal notranslate\"><span class=\"pre\">&lt;...&gt;</span></code> with real values. Do not remove the constraints; they are the difference\nbetween a result and a plausible story.</p>", "a[href=\"#review-a-documentation-change\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">6. Review a documentation change<a class=\"headerlink\" href=\"#review-a-documentation-change\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#using-these-with-the-skill\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Using these with the skill<a class=\"headerlink\" href=\"#using-these-with-the-skill\" title=\"Link to this heading\">#</a></h2><p>For an optimization task, prepend:</p>", "a[href=\"#override-a-decision-with-a-measurement\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. Override a decision with a measurement<a class=\"headerlink\" href=\"#override-a-decision-with-a-measurement\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#add-a-target\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">4. Add a target<a class=\"headerlink\" href=\"#add-a-target\" title=\"Link to this heading\">#</a></h2>"}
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
