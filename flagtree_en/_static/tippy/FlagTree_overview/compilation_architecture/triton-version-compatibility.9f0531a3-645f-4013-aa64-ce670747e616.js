selector_to_html = {"a[href=\"#scope\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Scope<a class=\"headerlink\" href=\"#scope\" title=\"Link to this heading\">#</a></h2><p>The comparison uses the two release snapshots (<code class=\"docutils literal notranslate\"><span class=\"pre\">v3.6.0</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">v3.7.1</span></code>), which diverged from a common baseline; 3.6 added 6 commits after that point and 3.7 added 408. The snapshot difference covers about 706 files, 55,540 inserted and 18,530 deleted lines, so the branches are compared as final source snapshots rather than as a linear commit range.</p><p>Main directions of the 3.7 release:</p>", "a[href=\"#triton-3-6-to-3-7-compatibility\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Triton 3.6 to 3.7 compatibility<a class=\"headerlink\" href=\"#triton-3-6-to-3-7-compatibility\" title=\"Link to this heading\">#</a></h1><p>FlagTree 0.8.0 tracks Triton 3.7. This page summarises the differences between the 3.6 and 3.7 release branches that affect code written against Triton, so an existing kernel, plugin or IR tool can be checked before the upgrade. It is a compatibility summary, not a complete change list.</p>", "a[href=\"#priority-compatibility-changes\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Priority compatibility changes<a class=\"headerlink\" href=\"#priority-compatibility-changes\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#upgrade-checklist\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Upgrade checklist<a class=\"headerlink\" href=\"#upgrade-checklist\" title=\"Link to this heading\">#</a></h2><p>Python users:</p>"}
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
