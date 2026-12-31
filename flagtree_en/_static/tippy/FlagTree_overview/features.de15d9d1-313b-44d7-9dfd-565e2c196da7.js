selector_to_html = {"a[href=\"../user_guide/use-common-ir.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Use Common IR<a class=\"headerlink\" href=\"#use-common-ir\" title=\"Link to this heading\">#</a></h1><p>This section introduces how to use Common IR. Common IR is not a separate user-facing language: you reach it through the TLE front ends, so the kernel source stays TLE and the build decides whether the TLE lowering passes through Common IR.</p>", "a[href=\"#features\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Features<a class=\"headerlink\" href=\"#features\" title=\"Link to this heading\">#</a></h1><p>FlagTree includes the following main features:</p>"}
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
