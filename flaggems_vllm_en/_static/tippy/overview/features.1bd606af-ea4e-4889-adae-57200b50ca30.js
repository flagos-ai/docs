selector_to_html = {"a[href=\"#supported-hardware-backends\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Supported Hardware Backends<a class=\"headerlink\" href=\"#supported-hardware-backends\" title=\"Link to this heading\">#</a></h2><p>FlagGems-vLLM supports <strong>17 hardware backends</strong> (NVIDIA plus 16 non-NVIDIA backends). Backend selection is automatic, or set <code class=\"docutils literal notranslate\"><span class=\"pre\">DNN_VENDOR=&lt;vendor&gt;</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGGEMS_VENDOR=&lt;vendor&gt;</span></code> to force a backend.</p>", "a[href=\"#operator-maturity-lifecycle\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Operator Maturity Lifecycle<a class=\"headerlink\" href=\"#operator-maturity-lifecycle\" title=\"Link to this heading\">#</a></h2><p>Operators in <code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code> carry a <code class=\"docutils literal notranslate\"><span class=\"pre\">stages</span></code> field recording maturity:</p>", "a[href=\"#relationship-with-flaggems-and-vllm-plugin-fl\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Relationship with FlagGems and vllm-plugin-fl<a class=\"headerlink\" href=\"#relationship-with-flaggems-and-vllm-plugin-fl\" title=\"Link to this heading\">#</a></h2><p>The three repositories work together, each with a distinct role:</p>", "a[href=\"#design-rules\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Design Rules<a class=\"headerlink\" href=\"#design-rules\" title=\"Link to this heading\">#</a></h2><p>See the <a class=\"reference internal\" href=\"../reference/operator_list.html\"><span class=\"std std-doc\">Operator List</span></a> for the full 254-operator inventory.</p>", "a[href=\"../reference/operator_list.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator List<a class=\"headerlink\" href=\"#operator-list\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM registers <strong>254 operators</strong> in <code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code>.\nOperators are called directly via <code class=\"docutils literal notranslate\"><span class=\"pre\">flaggems_vllm.&lt;op&gt;()</span></code> after enabling FlagGems with <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.enable()</span></code>.</p>", "a[href=\"#features\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Features<a class=\"headerlink\" href=\"#features\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM provides the following key features:</p>"}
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
