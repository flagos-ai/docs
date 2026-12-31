selector_to_html = {"a[href=\"#new-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#flagscale-v2-2-0-release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagScale v2.2.0 Release Notes<a class=\"headerlink\" href=\"#flagscale-v2-2-0-release-notes\" title=\"Link to this heading\">#</a></h1><p>This page is compiled from the <code class=\"docutils literal notranslate\"><span class=\"pre\">v2.1.0...v2.2.0</span></code> commit set: no feature-proposal document covers this version, and the release manifest for this line pins FlagScale at <code class=\"docutils literal notranslate\"><span class=\"pre\">v2.2.0</span></code>.</p>", "a[href=\"#changed-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Changed features<a class=\"headerlink\" href=\"#changed-features\" title=\"Link to this heading\">#</a></h2>"}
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
