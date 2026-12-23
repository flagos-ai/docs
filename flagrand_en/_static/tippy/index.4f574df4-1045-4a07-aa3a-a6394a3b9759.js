selector_to_html = {"a[href=\"#flagrand-documentation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagRAND Documentation<a class=\"headerlink\" href=\"#flagrand-documentation\" title=\"Link to this heading\">#</a></h1><p><a class=\"sd-sphinx-override sd-btn sd-text-wrap sd-btn-primary sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold reference internal\" href=\"getting_started/install.html\"><span>Install FlagRAND</span></a></p>", "a[href=\"user_guide/api.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">API<a class=\"headerlink\" href=\"#api\" title=\"Link to this heading\">#</a></h1><p>FlagRAND exposes a cuRAND-shaped host API. A generator handle carries state, each\ndistribution call writes into a tensor you allocate, and the same call sequence\nworks on every supported backend.</p><p>The surface below is read from <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/curand.py</span></code>,\n<code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/_curand_handle.py</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/ops/philox.py</span></code>. Anything not\ndocumented here is an internal launch detail rather than a public contract.</p>", "a[href=\"getting_started/requirements.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h1><p>FlagRAND is a pure-Python package with Triton kernels. Building it needs no\naccelerator; running it needs a supported device with a working vendor stack.</p>", "a[href=\"overview/overview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagRAND Overview<a class=\"headerlink\" href=\"#flagrand-overview\" title=\"Link to this heading\">#</a></h1><p>FlagRAND provides Triton host APIs for four pseudo-random number generator\nfamilies: Philox4x32-10, XORWOW, MRG32K3A and MTGP32. The public surface covers\nraw 32-bit words, float32 and float64 uniform values, normal and log-normal\nvalues, and integer Poisson counts. The host API uses cuRAND\u2019s operation names\nas a functional reference, so a call sequence that reads like cuRAND code can be\nrun on several accelerators without changing the surrounding program.</p><p>FlagRAND is part of FlagOS, the unified open-source AI system software stack that\nintegrates models, systems and chips. It follows the FlagGems organization for\noperators, backends, correctness tests and performance tests, and reaches each\nvendor through a backend adapter rather than through vendor-specific code in the\npublic API.</p>", "a[href=\"development/development.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Development<a class=\"headerlink\" href=\"#development\" title=\"Link to this heading\">#</a></h1><p>FlagRAND follows the FlagGems contribution model: a public entry point, vendor\ndiscovery and per-vendor overrides, with correctness and performance evidence\nkept in the same repository as the kernels.</p>", "a[href=\"getting_started/install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install FlagRAND<a class=\"headerlink\" href=\"#install-flagrand\" title=\"Link to this heading\">#</a></h1><p>Read <a class=\"reference internal\" href=\"getting_started/requirements.html\"><span class=\"std std-doc\">Requirements</span></a> first. Installation follows the vendor\nstack: the accelerator image supplies the hardware runtime, and FlagRAND is\ninstalled from a checkout next to it.</p>"}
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
