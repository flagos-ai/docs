selector_to_html = {"a[href=\"getting_started/getting-started.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Getting Started<a class=\"headerlink\" href=\"#getting-started\" title=\"Link to this heading\">#</a></h1><p>This section covers the requirements for installing and running FlagGems-vLLM and guides you through installing and using its optimized operators.</p>", "a[href=\"#flaggems-vllm-documentation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagGems-vLLM Documentation<a class=\"headerlink\" href=\"#flaggems-vllm-documentation\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM is a high-performance operator library for vLLM inference scenarios, part of the <a class=\"reference external\" href=\"https://flagos.io/\">FlagOS</a> ecosystem. It provides 254 optimized Triton/FlagTree kernels covering MoE routing, Flash Attention variants, quantization, fused normalization/RoPE, and model-specific operators (Qwen4, DeepSeek-v4, RWKV, MiniMax M3), supporting <strong>17 hardware backends</strong> (NVIDIA, AMD, Ascend, Hygon, MetaX, Moore Threads, Cambricon, Enflame, Iluvatar, Kunlunxin, T-Head, Tsingmicro, Biren, SpacemiT, Sunrise, AIPU, ARM).</p><p><a class=\"sd-sphinx-override sd-btn sd-text-wrap sd-btn-primary sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold reference internal\" href=\"getting_started/getting-started.html\"><span>Getting Started</span></a></p>", "a[href=\"user_guide/run-tests-and-benchmark.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Run Tests and Benchmarks<a class=\"headerlink\" href=\"#run-tests-and-benchmarks\" title=\"Link to this heading\">#</a></h1><p>This page covers how to run unit tests, measure coverage, and run performance benchmarks for FlagGems-vLLM operators. It also summarizes benchmark results and MiniMax M3 operator validation.</p>", "a[href=\"user_guide/user-guide.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">User Guide<a class=\"headerlink\" href=\"#user-guide\" title=\"Link to this heading\">#</a></h1><p>This section guides you on how to test FlagGems-vLLM operators and use the operators in the vLLM inference workflows.</p>", "a[href=\"overview/overview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagGems-vLLM Overview<a class=\"headerlink\" href=\"#flaggems-vllm-overview\" title=\"Link to this heading\">#</a></h1><p><strong>FlagGems-vLLM</strong> is a high-performance operator library designed for vLLM inference scenarios, part of <a class=\"reference external\" href=\"https://flagos.io/Home\">FlagOS</a>. It provides optimized implementations of vLLM-specific fused kernels written in the <a class=\"reference external\" href=\"https://github.com/openai/triton\">Triton</a> programming language (and <a class=\"reference external\" href=\"https://github.com/flagos-ai/flagtree/\">FlagTree</a> for non-NVIDIA/AMD backends).</p><p>FlagGems-vLLM focuses on operators that accelerate large language model (LLM) inference in vLLM, including:</p>"}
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
