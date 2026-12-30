selector_to_html = {"a[href=\"#what-is-deliberately-absent\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What is deliberately absent<a class=\"headerlink\" href=\"#what-is-deliberately-absent\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#project-structure\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Project structure<a class=\"headerlink\" href=\"#project-structure\" title=\"Link to this heading\">#</a></h1><p>The repository is small by design: one Python package with four operator modules, two config JSONs, one test file, and the design note for the upstream hook.</p>", "a[href=\"#what-lives-where\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What lives where<a class=\"headerlink\" href=\"#what-lives-where\" title=\"Link to this heading\">#</a></h2>"}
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
