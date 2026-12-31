selector_to_html = {"a[href=\"development/operator-development.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator Development Guide<a class=\"headerlink\" href=\"#operator-development-guide\" title=\"Link to this heading\">#</a></h1><p>Add the public C++ entry point, lowering, kernel registry entry and compile plan in that order. Python evaluation uses the same kernel, registry and plan. See <a class=\"reference internal\" href=\"overview/architecture.html#compile-and-launch-path\"><span class=\"std std-ref\">Architecture</span></a> for dispatch and caching.</p>", "a[href=\"user_guide/cpp-operators.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">C++ Operator Interfaces<a class=\"headerlink\" href=\"#c-operator-interfaces\" title=\"Link to this heading\">#</a></h1><p>The C++ API is declared in <a class=\"reference external\" href=\"https://github.com/flagos-ai/FlagCV/blob/main/include/flagcv/core.hpp\">core.hpp</a> and exported through <code class=\"docutils literal notranslate\"><span class=\"pre\">&lt;flagcv/flagcv.hpp&gt;</span></code>. See the declarations for each operator\u2019s argument order, layout requirements and numerical semantics.</p>", "a[href=\"#flagcv-documentation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagCV Documentation<a class=\"headerlink\" href=\"#flagcv-documentation\" title=\"Link to this heading\">#</a></h1><p><a class=\"sd-sphinx-override sd-btn sd-text-wrap sd-btn-primary sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold reference internal\" href=\"getting_started/install.html\"><span>Getting Started</span></a></p>", "a[href=\"getting_started/install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install FlagCV<a class=\"headerlink\" href=\"#install-flagcv\" title=\"Link to this heading\">#</a></h1><p>FlagCV is built with CMake. The configure step selects the backend plugins, the build step compiles the core library and those plugins, and the install step writes a relocatable package that other projects consume with <code class=\"docutils literal notranslate\"><span class=\"pre\">find_package(FlagCV)</span></code>.</p>", "a[href=\"overview/overview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagCV Overview<a class=\"headerlink\" href=\"#flagcv-overview\" title=\"Link to this heading\">#</a></h1><p>FlagCV is part of <a class=\"reference external\" href=\"https://flagos.io/\">FlagOS</a>, a fully open-source system software stack designed to unify the model, system and chip layers. It is a high-performance, cross-platform computer vision operator library implemented in <a class=\"reference external\" href=\"https://github.com/triton-lang/triton\">Triton</a>, and it exposes optimized implementations of common computer vision operators through unified C++ APIs.</p><p>Built on <a class=\"reference external\" href=\"https://github.com/flagos-ai/flagtree\">FlagTree</a>, FlagCV provides common kernels together with hardware-specific optimizations across diverse hardware platforms. The same C++ source runs on every supported backend; the backend is selected by name at build time and at call time, not by a different API.</p>"}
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
