selector_to_html = {"a[href=\"#flagtree-0-2-0-release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagTree 0.2.0 Release Notes<a class=\"headerlink\" href=\"#flagtree-0-2-0-release-notes\" title=\"Link to this heading\">#</a></h1><h2>New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2><p>Currently supported backends include triton_shared cpu, iluvatar, xpu (klx), mthreads, <strong>metax</strong>, <strong>aipu</strong>(arm npu), <strong>ascend</strong> npu &amp; cpu, <strong>tsingmicro</strong>, cambricon, with <strong>bold</strong> indicating newly added ones. <br/>\nEach new backend maintains the capabilities of the previous version: cross-platform compilation and rapid verification, plugin-based high-differentiation modules, CI/CD, and quality management capabilities. <br/>\nJointly developing common extensions for the middleware layer with backend vendors, and open-sourcing standardized PyTorch backend extensions to support Triton / FlagTree practices. <br/></p>", "a[href=\"#new-features\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">New features<a class=\"headerlink\" href=\"#new-features\" title=\"Link to this heading\">#</a></h2><p>Currently supported backends include triton_shared cpu, iluvatar, xpu (klx), mthreads, <strong>metax</strong>, <strong>aipu</strong>(arm npu), <strong>ascend</strong> npu &amp; cpu, <strong>tsingmicro</strong>, cambricon, with <strong>bold</strong> indicating newly added ones. <br/>\nEach new backend maintains the capabilities of the previous version: cross-platform compilation and rapid verification, plugin-based high-differentiation modules, CI/CD, and quality management capabilities. <br/>\nJointly developing common extensions for the middleware layer with backend vendors, and open-sourcing standardized PyTorch backend extensions to support Triton / FlagTree practices. <br/></p>"}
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
