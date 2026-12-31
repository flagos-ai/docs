selector_to_html = {"a[href=\"#flagmega-package\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega package<a class=\"headerlink\" href=\"#flagmega-package\" title=\"Link to this heading\">#</a></h1><p>This directory contains the Python package and CLI. Start at the\n<a class=\"reference external\" href=\"../../docs/design/index.md\"><span class=\"xref myst\">Design Review Hub</span></a> to find the current compiler and runtime contracts.</p><p>Start with:</p>", "a[href=\"../../README.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega<a class=\"headerlink\" href=\"#flagmega\" title=\"Link to this heading\">#</a></h1><p>A white-box staged model compiler and runtime for FlagTree with typed Python IR, Triton/TLE\nand C++/FTT backends, 12 semantic compiler stages, and numerical and architecture checks.</p>", "a[href=\"../../AGENTS.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">AGENTS.md<a class=\"headerlink\" href=\"#agents-md\" title=\"Link to this heading\">#</a></h1><p>This file is the short contract for working in the FlagMega repository. It is written for\ncoding agents and for people who want the same rules. The long-form docs are in\n<a class=\"reference external\" href=\"../../docs/README.md\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">docs/</span></code></span></a>; the compact index for models is <a class=\"reference external\" href=\"../../llms.txt\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">llms.txt</span></code></span></a>.</p>"}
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
