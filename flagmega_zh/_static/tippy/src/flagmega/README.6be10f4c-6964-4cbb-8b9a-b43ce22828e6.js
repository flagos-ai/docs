selector_to_html = {"a[href=\"../../README.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega<a class=\"headerlink\" href=\"#flagmega\" title=\"Link to this heading\">#</a></h1><p>\u9762\u5411 FlagTree \u7684\u767d\u76d2\u5206\u9636\u6bb5\u6a21\u578b\u7f16\u8bd1\u5668\u4e0e\u8fd0\u884c\u65f6\uff0c\u5177\u5907\u5e26\u7c7b\u578b\u7684 Python IR\u3001Triton/TLE\n\u4e0e C++/FTT \u53cc\u4ee3\u7801\u751f\u6210\u540e\u7aef\u300112 \u4e2a\u8bed\u4e49\u7f16\u8bd1\u9636\u6bb5\uff0c\u4ee5\u53ca\u5b8c\u5584\u7684\u6570\u503c\u4e0e\u67b6\u6784\u68c0\u67e5\u95e8\u7981\u3002</p>", "a[href=\"#flagmega-package\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega package<a class=\"headerlink\" href=\"#flagmega-package\" title=\"Link to this heading\">#</a></h1><p>This directory contains the Python package and CLI. Start at the\n<a class=\"reference external\" href=\"../../docs/design/index.md\"><span class=\"xref myst\">Design Review Hub</span></a> to find the current compiler and runtime contracts.</p><p>Start with:</p>", "a[href=\"../../AGENTS.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">AGENTS.md<a class=\"headerlink\" href=\"#agents-md\" title=\"Link to this heading\">#</a></h1><p>This file is the short contract for working in the FlagMega repository. It is written for\ncoding agents and for people who want the same rules. The long-form docs are in\n<a class=\"reference external\" href=\"../../docs/README.md\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">docs/</span></code></span></a>; the compact index for models is <a class=\"reference external\" href=\"../../llms.txt\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">llms.txt</span></code></span></a>.</p>"}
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
