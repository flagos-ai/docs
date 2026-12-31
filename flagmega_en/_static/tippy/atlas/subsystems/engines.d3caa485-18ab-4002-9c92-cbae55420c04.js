selector_to_html = {"a[href=\"#file-placement\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">File placement<a class=\"headerlink\" href=\"#file-placement\" title=\"Link to this heading\">#</a></h2><p>Fan-in and fan-out count distinct internal module edges.</p>", "a[href=\"#module-inventory\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Module inventory<a class=\"headerlink\" href=\"#module-inventory\" title=\"Link to this heading\">#</a></h2><p>??? note \u201csrc/flagmega/diagnostics/<strong>init</strong>.py\u201d</p>", "a[href=\"#subpackage-dependencies\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Subpackage dependencies<a class=\"headerlink\" href=\"#subpackage-dependencies\" title=\"Link to this heading\">#</a></h2><p>Internal edges connect subpackages; other subsystems are grouped by layer.</p>", "a[href=\"../radar.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Architecture Review Radar<a class=\"headerlink\" href=\"#architecture-review-radar\" title=\"Link to this heading\">#</a></h1><p>Rankings use direct internal imports and Ruff C901 complexity, including nested functions and class bodies. Directory counts exclude <code class=\"docutils literal notranslate\"><span class=\"pre\">__init__.py</span></code>.</p><p><a class=\"reference internal\" href=\"../index.html\"><span class=\"std std-doc\">Code Atlas</span></a></p>", "a[href=\"#core-types\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Core types<a class=\"headerlink\" href=\"#core-types\" title=\"Link to this heading\">#</a></h2><p>Selected protocols, base classes, and dataclasses. Full signatures appear in the inventory.</p>", "a[href=\"../index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Code Atlas<a class=\"headerlink\" href=\"#code-atlas\" title=\"Link to this heading\">#</a></h1><p>Dependencies between layers, counted from Python source imports.</p><p><a class=\"reference internal\" href=\"../radar.html\"><span class=\"std std-doc\">Architecture Review Radar</span></a></p>", "a[href=\"#evaluation-rewrites-e-graphs-and-diagnostics-l2\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Evaluation, rewrites, e-graphs, and diagnostics (L2)<a class=\"headerlink\" href=\"#evaluation-rewrites-e-graphs-and-diagnostics-l2\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"../index.html\"><span class=\"std std-doc\">Code Atlas</span></a> \u00b7 <a class=\"reference internal\" href=\"../radar.html\"><span class=\"std std-doc\">Architecture Review Radar</span></a></p>"}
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
