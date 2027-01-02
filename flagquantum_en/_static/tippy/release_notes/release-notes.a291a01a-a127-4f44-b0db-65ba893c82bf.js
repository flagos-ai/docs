selector_to_html = {"a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#changed-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Changed features<a class=\"headerlink\" href=\"#changed-features\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Changed features<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-2-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.2.0<a class=\"headerlink\" href=\"#v0-2-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><h2>v0.4.0<a class=\"headerlink\" href=\"#v0-4-0\" title=\"Link to this heading\">#</a></h2><p>FlagQuantum 0.4.0 is a breaking minor release. It adds analytic expectation\ngradients, forward-mode differentiation and quantum natural-gradient workflows;\nwidens simulation route selection and Triton CUDA coverage; and introduces\ndynamic, mixed-dimensional and explicitly scoped distributed programs. It also\ncompletes namespace and QEC package migrations that affect saved Python objects.</p>", "a[href=\"#id5\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#id5\" title=\"Link to this heading\">#</a></h2><p>The repository development version additionally provides QPU digital-twin\nstudies, detached remote job submission with receipts, dynamic circuits and\nfurther simulation representations. Install from source to use them.</p>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-3-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.3.0<a class=\"headerlink\" href=\"#v0-3-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-4-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.4.0<a class=\"headerlink\" href=\"#v0-4-0\" title=\"Link to this heading\">#</a></h2><p>FlagQuantum 0.4.0 is a breaking minor release. It adds analytic expectation\ngradients, forward-mode differentiation and quantum natural-gradient workflows;\nwidens simulation route selection and Triton CUDA coverage; and introduces\ndynamic, mixed-dimensional and explicitly scoped distributed programs. It also\ncompletes namespace and QEC package migrations that affect saved Python objects.</p>", "a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id4\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#id4\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-3-1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.3.1<a class=\"headerlink\" href=\"#v0-3-1\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#new-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2>"}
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
