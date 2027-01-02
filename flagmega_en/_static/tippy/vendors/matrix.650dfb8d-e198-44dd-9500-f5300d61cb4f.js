selector_to_html = {"a[href=\"#built-in-targets\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Built-in targets<a class=\"headerlink\" href=\"#built-in-targets\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#five-axis-placement\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Five-axis placement<a class=\"headerlink\" href=\"#five-axis-placement\" title=\"Link to this heading\">#</a></h2><p>Directory and filename patterns encode the platform, operator category, and data format for each role and layer. Pass your platform, category, and dtype to <code class=\"docutils literal notranslate\"><span class=\"pre\">flagmega</span> <span class=\"pre\">query</span> <span class=\"pre\">where</span></code> for a concrete path.</p>", "a[href=\"#add-a-microkernel-add-microkernel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Add a microkernel (<code class=\"docutils literal notranslate\"><span class=\"pre\">add-microkernel</span></code>)<a class=\"headerlink\" href=\"#add-a-microkernel-add-microkernel\" title=\"Link to this heading\">#</a></h2><p>Register a selectable implementation and its rendering path.</p>", "a[href=\"#add-a-target-add-target\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Add a target (<code class=\"docutils literal notranslate\"><span class=\"pre\">add-target</span></code>)<a class=\"headerlink\" href=\"#add-a-target-add-target\" title=\"Link to this heading\">#</a></h2><p>Register compiler and runtime support for a target.</p>", "a[href=\"#extension-contracts\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Extension contracts<a class=\"headerlink\" href=\"#extension-contracts\" title=\"Link to this heading\">#</a></h2>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Integrate a hardware backend<a class=\"headerlink\" href=\"#integrate-a-hardware-backend\" title=\"Link to this heading\">#</a></h1><p>Start with a target for one architecture and one executable model. The\n<a class=\"reference internal\" href=\"matrix.html\"><span class=\"std std-doc\">live target and extension matrix</span></a> shows the built-in targets, registration\nsites, source locations, placement rules, and recipes for this checkout, and the\n<a class=\"reference internal\" href=\"schedules/index.html\"><span class=\"std std-doc\">live schedules &amp; decision trees</span></a> show each target\u2019s resolved schedule\nrules, decision trees, and fusion policy. The\n<a class=\"reference internal\" href=\"../features/index.html\"><span class=\"std std-doc\">feature &amp; backend support matrix</span></a> compares capability\ndependencies and feature coverage across all built-in backends.</p>", "a[href=\"#live-target-and-extension-matrix\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Live target and extension matrix<a class=\"headerlink\" href=\"#live-target-and-extension-matrix\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">Vendor integration guide</span></a></p>"}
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
