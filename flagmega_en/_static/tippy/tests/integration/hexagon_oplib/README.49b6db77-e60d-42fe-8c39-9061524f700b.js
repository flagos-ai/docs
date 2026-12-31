selector_to_html = {"a[href=\"#build-the-operator-library-host\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build the operator library (host)<a class=\"headerlink\" href=\"#build-the-operator-library-host\" title=\"Link to this heading\">#</a></h2><p>Outputs in <code class=\"docutils literal notranslate\"><span class=\"pre\">/tmp/hexagon-oplib/</span></code>:</p>", "a[href=\"#prerequisites\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Prerequisites<a class=\"headerlink\" href=\"#prerequisites\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#hexagon-v73-ggml-operator-test-harness-oplib\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hexagon v73 ggml Operator Test Harness (<code class=\"docutils literal notranslate\"><span class=\"pre\">oplib</span></code>)<a class=\"headerlink\" href=\"#hexagon-v73-ggml-operator-test-harness-oplib\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">build_oplib.py</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">oplib_libm.cpp</span></code>, and <code class=\"docutils literal notranslate\"><span class=\"pre\">oplib_cases/</span></code> compile a multi-program Hexagon v73 operator\nlibrary (<code class=\"docutils literal notranslate\"><span class=\"pre\">libflagmega_oplib.so</span></code>) and manifest (<code class=\"docutils literal notranslate\"><span class=\"pre\">oplib.txt</span></code>) covering the contiguous, non-broadcast\n<code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> <code class=\"docutils literal notranslate\"><span class=\"pre\">test-backend-ops</span></code> cases for <code class=\"docutils literal notranslate\"><span class=\"pre\">RMS_NORM</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">UNARY_SILU</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">ADD</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">MUL</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">GET_ROWS</span></code>,\n<code class=\"docutils literal notranslate\"><span class=\"pre\">SOFT_MAX</span></code>, and <code class=\"docutils literal notranslate\"><span class=\"pre\">MUL_MAT</span></code> (<code class=\"docutils literal notranslate\"><span class=\"pre\">Q4_K</span></code> / <code class=\"docutils literal notranslate\"><span class=\"pre\">Q8_0</span></code>).</p>"}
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
