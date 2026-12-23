selector_to_html = {"a[href=\"user_guide/run-tests-and-benchmark.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Run tests and benchmark<a class=\"headerlink\" href=\"#run-tests-and-benchmark\" title=\"Link to this heading\">#</a></h1><p>This section covers how to run tests and benchmarks for FlagGems-sglang to validate correctness and measure operator performance.</p><p>The following commands are verified in the FlagGems-sglang repository and can be used for quick validation after installation.</p>", "a[href=\"reference/operator_list.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator List<a class=\"headerlink\" href=\"#operator-list\" title=\"Link to this heading\">#</a></h1><p>This page lists the operators exported by FlagGems-sglang, sourced from <code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code> and the <code class=\"docutils literal notranslate\"><span class=\"pre\">__all__</span></code> of <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flaggems_sglang/ops/*.py</span></code>.</p><p>The generic operator set contains 40 operators, and the two sources agree name for name. Each operator is implemented in Triton and resolved for the current device by the three-level registrar described in <a class=\"reference internal\" href=\"overview/overview.html\"><span class=\"std std-doc\">Overview</span></a>.</p>", "a[href=\"user_guide/user-guide.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">User Guide<a class=\"headerlink\" href=\"#user-guide\" title=\"Link to this heading\">#</a></h1><p>This section guides you on how to use FlagGems-sglang operators in your SGLang inference workflows and how to run tests and benchmarks.</p>", "a[href=\"overview/overview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagGems-sglang Overview<a class=\"headerlink\" href=\"#flaggems-sglang-overview\" title=\"Link to this heading\">#</a></h1><p>FlagGems-sglang is part of <a class=\"reference external\" href=\"https://flagos.io/\">FlagOS</a>. It is a high-performance operator library designed for multiple hardware backends. It provides optimized implementations of common SGLang operators and supports high-performance inference and deployment for a variety of widely used models.</p><p>FlagGems-sglang is a high-performance deep learning operator library implemented using the <a class=\"reference external\" href=\"https://github.com/openai/triton\">Triton programming language</a> launched by OpenAI.</p>", "a[href=\"getting_started/getting-started.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Getting Started<a class=\"headerlink\" href=\"#getting-started\" title=\"Link to this heading\">#</a></h1><p>This section covers the requirements for installing and running FlagGems-sglang and guides you through installing and using its optimized operators.</p>", "a[href=\"#flaggems-sglang-documentation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagGems-sglang Documentation<a class=\"headerlink\" href=\"#flaggems-sglang-documentation\" title=\"Link to this heading\">#</a></h1><p><a class=\"sd-sphinx-override sd-btn sd-text-wrap sd-btn-primary sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold reference internal\" href=\"getting_started/getting-started.html\"><span>Getting Started</span></a></p>"}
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
