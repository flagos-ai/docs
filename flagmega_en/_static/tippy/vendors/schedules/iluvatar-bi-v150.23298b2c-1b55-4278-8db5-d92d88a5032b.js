selector_to_html = {"a[href=\"#matmul-decision-tree\"]": "<h4 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> Decision Tree<a class=\"headerlink\" href=\"#matmul-decision-tree\" title=\"Link to this heading\">#</a></h4>", "a[href=\"#matmul-1-rules\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> (1 rules)<a class=\"headerlink\" href=\"#matmul-1-rules\" title=\"Link to this heading\">#</a></h3><h4><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> Decision Tree<a class=\"headerlink\" href=\"#matmul-decision-tree\" title=\"Link to this heading\">#</a></h4>", "a[href=\"#iluvatar-bi-v150-schedule-fusion-rules\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">iluvatar-bi-v150</span></code> Schedule &amp; Fusion Rules<a class=\"headerlink\" href=\"#iluvatar-bi-v150-schedule-fusion-rules\" title=\"Link to this heading\">#</a></h1><p>Auto-generated from <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagMega/blob/a2c9e61780fd5a1ca59a96266672aad6eb7c6875/src/flagmega/compiler/targets/iluvatar/bi_v150.toml\">src/flagmega/compiler/targets/iluvatar/bi_v150.toml</a> during MkDocs build. Edit the TOML source of truth rather than this page.</p><p>Back to <a class=\"reference internal\" href=\"index.html\"><span class=\"std std-doc\">All Target Schedules</span></a>.</p>", "a[href=\"#fusion-policy\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Fusion Policy<a class=\"headerlink\" href=\"#fusion-policy\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#schedule-rules-compact-tables-decision-trees\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Schedule Rules (Compact Tables &amp; Decision Trees)<a class=\"headerlink\" href=\"#schedule-rules-compact-tables-decision-trees\" title=\"Link to this heading\">#</a></h2><h3><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> (1 rules)<a class=\"headerlink\" href=\"#matmul-1-rules\" title=\"Link to this heading\">#</a></h3><h4><code class=\"docutils literal notranslate\"><span class=\"pre\">matmul</span></code> Decision Tree<a class=\"headerlink\" href=\"#matmul-decision-tree\" title=\"Link to this heading\">#</a></h4>", "a[href=\"#hardware-profile-policy-thresholds\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Hardware Profile &amp; Policy Thresholds<a class=\"headerlink\" href=\"#hardware-profile-policy-thresholds\" title=\"Link to this heading\">#</a></h2>", "a[href=\"index.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Live Target Schedules &amp; Decision Trees<a class=\"headerlink\" href=\"#live-target-schedules-decision-trees\" title=\"Link to this heading\">#</a></h1><p>All tables and Mermaid decision trees below are generated directly from <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagmega/compiler/targets/&lt;vendor&gt;/&lt;arch&gt;.toml</span></code> (with <code class=\"docutils literal notranslate\"><span class=\"pre\">extends</span></code> bases resolved) at docs build time.</p><p>Inspect the same views locally in your terminal:</p>"}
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
