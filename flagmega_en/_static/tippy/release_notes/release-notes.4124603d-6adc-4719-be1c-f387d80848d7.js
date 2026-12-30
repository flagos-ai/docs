selector_to_html = {"a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#examples\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Examples<a class=\"headerlink\" href=\"#examples\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#targets-and-codegen-backends\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Targets and codegen backends<a class=\"headerlink\" href=\"#targets-and-codegen-backends\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><h2>v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#new-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2><p>FlagMega ships as the <code class=\"docutils literal notranslate\"><span class=\"pre\">v0.1.0</span></code> tag. It is the first public release of the staged model compiler and runtime, delivering end-to-end compilation from a model checkpoint to a verified executable artifact with stop/edit/resume at every stage boundary.</p>", "a[href=\"#performance\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Performance<a class=\"headerlink\" href=\"#performance\" title=\"Link to this heading\">#</a></h3><p>On a single H800 node with 4 GPUs, GLM-5.3 Flash decode shows more than 5% end-to-end speedup over vLLM. Performance numbers are measured; roofline estimates guide selection only \u2014 measure the selected artifact on the target device before reporting performance. The 5% figure was measured internally by FlagOS on a 4-card H800 node and is not published in the upstream component repositories.</p>", "a[href=\"#agent-ready-by-construction\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Agent-ready by construction<a class=\"headerlink\" href=\"#agent-ready-by-construction\" title=\"Link to this heading\">#</a></h3><p>v0.1.0 is built for agent driving at the API level: every command returns a stable <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega.cli/v1</span></code> JSON envelope and typed exit codes; <code class=\"docutils literal notranslate\"><span class=\"pre\">AGENTS.md</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">llms.txt</span></code> give an agent a short contract; <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">opt</span></code> enforces the optimization workflow in code. See the Agent guide chapter for details.</p>", "a[href=\"#end-to-end-megakernel-compilation\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">End-to-end megakernel compilation<a class=\"headerlink\" href=\"#end-to-end-megakernel-compilation\" title=\"Link to this heading\">#</a></h3><p>FlagMega compiles a model checkpoint end to end into a verified executable artifact \u2014 generated kernels, a manifest, and packed read-only weights \u2014 with a stop/resume point at every registered stage boundary.</p>"}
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
