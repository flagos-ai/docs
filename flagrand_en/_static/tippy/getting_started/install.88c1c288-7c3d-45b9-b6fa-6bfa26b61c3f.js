selector_to_html = {"a[href=\"#install-flagrand\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install FlagRAND<a class=\"headerlink\" href=\"#install-flagrand\" title=\"Link to this heading\">#</a></h1><p>Read <a class=\"reference internal\" href=\"requirements.html\"><span class=\"std std-doc\">Requirements</span></a> first. Installation follows the vendor\nstack: the accelerator image supplies the hardware runtime, and FlagRAND is\ninstalled from a checkout next to it.</p>", "a[href=\"hardware-acceptance.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hardware Acceptance<a class=\"headerlink\" href=\"#hardware-acceptance\" title=\"Link to this heading\">#</a></h1><p>Hardware acceptance is the formal entry point for a new chip or a new SDK. It\ncovers clone, install, device validation, the correctness and performance\nmatrices, and the check that decides whether a delivery passed. The procedure is\nthe same on every backend; only the backend name and the vendor environment\nchange.</p>", "a[href=\"#steps\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Steps<a class=\"headerlink\" href=\"#steps\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#offline-and-source-only-installs\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Offline and source-only installs<a class=\"headerlink\" href=\"#offline-and-source-only-installs\" title=\"Link to this heading\">#</a></h2><p>A node without network access can run from a complete source copy by putting\n<code class=\"docutils literal notranslate\"><span class=\"pre\">src</span></code> on <code class=\"docutils literal notranslate\"><span class=\"pre\">PYTHONPATH</span></code> instead of installing a package:</p>", "a[href=\"../user_guide/api.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">API<a class=\"headerlink\" href=\"#api\" title=\"Link to this heading\">#</a></h1><p>FlagRAND exposes a cuRAND-shaped host API. A generator handle carries state, each\ndistribution call writes into a tensor you allocate, and the same call sequence\nworks on every supported backend.</p><p>The surface below is read from <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/curand.py</span></code>,\n<code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/_curand_handle.py</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">src/flagrand/ops/philox.py</span></code>. Anything not\ndocumented here is an internal launch detail rather than a public contract.</p>", "a[href=\"#next-steps\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Next steps<a class=\"headerlink\" href=\"#next-steps\" title=\"Link to this heading\">#</a></h2>", "a[href=\"requirements.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Requirements<a class=\"headerlink\" href=\"#requirements\" title=\"Link to this heading\">#</a></h1><p>FlagRAND is a pure-Python package with Triton kernels. Building it needs no\naccelerator; running it needs a supported device with a working vendor stack.</p>"}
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
