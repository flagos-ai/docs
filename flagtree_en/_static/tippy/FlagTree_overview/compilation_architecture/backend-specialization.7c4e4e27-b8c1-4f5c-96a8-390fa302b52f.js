selector_to_html = {"a[href=\"#python-specialization\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Python specialization<a class=\"headerlink\" href=\"#python-specialization\" title=\"Link to this heading\">#</a></h2><p>Rules that come with these mechanisms:</p>", "a[href=\"#backend-specialization\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Backend specialization<a class=\"headerlink\" href=\"#backend-specialization\" title=\"Link to this heading\">#</a></h1><p>FlagTree keeps one shared trunk and lets each backend contribute only the differences it needs. Backend-specific code lives in <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec/</span></code> for Python and <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec_cpp/</span></code> for C++. The trunk is not allowed to carry a backend\u2019s implementation, nor to branch on the backend before specializing, unless the file already had a backend selection before the specialization migration.</p><p>The purpose is to consolidate how backends are integrated, keep their overrides reviewable, and let a backend reuse the shared code, follow Triton version upgrades, and avoid edit-pattern mistakes.</p>", "a[href=\"#c-specialization\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">C++ specialization<a class=\"headerlink\" href=\"#c-specialization\" title=\"Link to this heading\">#</a></h2><p>Backend sources go under <code class=\"docutils literal notranslate\"><span class=\"pre\">third_party/&lt;backend&gt;/spec_cpp/</span></code> at the same path as the trunk file they replace, and the build reports the overrides it applied:</p>", "a[href=\"#setup\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Setup<a class=\"headerlink\" href=\"#setup\" title=\"Link to this heading\">#</a></h2><p>Python specialization is wired through <code class=\"docutils literal notranslate\"><span class=\"pre\">python/triton/_flagtree_spec.py</span></code>. Every backend links its own spec directory into the trunk and commits the link:</p>", "a[href=\"#what-validation-requires\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">What validation requires<a class=\"headerlink\" href=\"#what-validation-requires\" title=\"Link to this heading\">#</a></h2><p>A specialization item counts as done when the backend\u2019s build and regression results pass; the presence of the mechanism is not evidence by itself. A shared change that touches a component a backend overrides still requires reviewing that backend\u2019s implementation, and documented per-backend exceptions remain in force.</p>"}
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
