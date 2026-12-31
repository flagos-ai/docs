selector_to_html = {"a[href=\"#ftt-infrastructure\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FTT infrastructure<a class=\"headerlink\" href=\"#ftt-infrastructure\" title=\"Link to this heading\">#</a></h1><p>FTT is the C++ header library behind FlagMega\u2019s C++ codegen. Its dimension, shape, vector,\nstorage, and operation APIs derive from Canaan Inc.\u2019s Apache-2.0 tensor-template headers.\nAdapted files keep Canaan\u2019s Apache-2.0 notices in <a class=\"reference internal\" href=\"#THIRD-PARTY-LICENSE\"><span class=\"xref myst\"><code class=\"docutils literal notranslate\"><span class=\"pre\">THIRD-PARTY-LICENSE</span></code></span></a>.</p><p>Include <code class=\"docutils literal notranslate\"><span class=\"pre\">&lt;ftt/ftt.h&gt;</span></code>. The common API supports C++17, CUDA host/device compilation, and a\nfreestanding RISC-V toolchain. Tensor views use caller-owned memory.</p>"}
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
