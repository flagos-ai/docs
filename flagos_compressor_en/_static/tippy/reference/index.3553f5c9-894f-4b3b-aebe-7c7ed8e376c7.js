selector_to_html = {"a[href=\"formats.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Format reference<a class=\"headerlink\" href=\"#format-reference\" title=\"Link to this heading\">#</a></h1><p>Use this page to identify checkpoint layouts, quantization schemes, tensor storage, and shape constraints. The <a class=\"reference internal\" href=\"compatibility.html\"><span class=\"std std-doc\">compatibility reference</span></a> adds model-family and runtime requirements.</p>", "a[href=\"selectors.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Selector reference<a class=\"headerlink\" href=\"#selector-reference\" title=\"Link to this heading\">#</a></h1><p>Layer selector documentation.</p>", "a[href=\"output-files.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Output files<a class=\"headerlink\" href=\"#output-files\" title=\"Link to this heading\">#</a></h1><p>Generated file documentation.</p>", "a[href=\"compatibility.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Compatibility reference<a class=\"headerlink\" href=\"#compatibility-reference\" title=\"Link to this heading\">#</a></h1><p>Compatibility depends on source checkpoint format, recognized model structure, quantization policy, output ABI, backend availability, and runtime loader support. A model name alone does not establish compatibility.</p>", "a[href=\"recipes.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Recipe reference<a class=\"headerlink\" href=\"#recipe-reference\" title=\"Link to this heading\">#</a></h1><p>Recipes are YAML files for repeatable quantization settings. They keep method, bit width, strategy, selectors, calibration inputs, and output behavior together for review and reruns.</p><p>Version 1 recipes also support per-selector MSE policies. Use a per-selector entry when different parts of one checkpoint need different weight formats or activation policies.</p>", "a[href=\"cli.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">CLI reference<a class=\"headerlink\" href=\"#cli-reference\" title=\"Link to this heading\">#</a></h1><p>Use this page to look up commands, option names, defaults, and applicability rules. Run <code class=\"docutils literal notranslate\"><span class=\"pre\">flagos-compressor</span> <span class=\"pre\">&lt;command&gt;</span> <span class=\"pre\">--help</span></code> in the installed checkout for the parser\u2019s live help text.</p>", "a[href=\"#reference-categories\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Reference categories<a class=\"headerlink\" href=\"#reference-categories\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#reference\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reference<a class=\"headerlink\" href=\"#reference\" title=\"Link to this heading\">#</a></h1><p>Use this section for stable command, format, selector, recipe, output, and compatibility definitions.</p>"}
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
