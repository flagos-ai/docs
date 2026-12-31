selector_to_html = {"a[href=\"../../README.html\"]": "<h1 align=\"center\" class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega</h1><p align=\"center\"><b>A staged model compiler and runtime for <a href=\"https://github.com/flagos-ai/FlagTree\">FlagTree</a> \u2014 with an IR you can stop, edit, and resume.</b></p><p>FlagMega imports a model checkpoint into typed Python IR, rewrites the graph, selects\ndistribution and kernel implementations for the target, lowers to TIR, and plans runtime\nbuffers. It emits an executable artifact: generated Triton kernels, a manifest, and packed\nread-only weights.</p>", "a[href=\"../../AGENTS.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">AGENTS.md<a class=\"headerlink\" href=\"#agents-md\" title=\"Link to this heading\">#</a></h1><p>This file is the short contract for working in the FlagMega repository. It is written for\ncoding agents and for people who want the same rules. The long-form docs are in\n<a class=\"reference external\" href=\"../../docs/README.md\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">docs/</span></code></span></a>; the compact index for models is <a class=\"reference external\" href=\"../../llms.txt\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">llms.txt</span></code></span></a>.</p>", "a[href=\"#flagmega-package\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagMega package<a class=\"headerlink\" href=\"#flagmega-package\" title=\"Link to this heading\">#</a></h1><p>This directory contains the Python package and CLI. Start at the\n<a class=\"reference external\" href=\"../../docs/design/index.md\"><span class=\"xref myst\">Design Review Hub</span></a> to find the current compiler and runtime contracts.</p><p>Start with:</p>"}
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
