selector_to_html = {"a[href=\"#optional-install-flagcx-from-source\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">4. Optional: install FlagCX from source<a class=\"headerlink\" href=\"#optional-install-flagcx-from-source\" title=\"Link to this heading\">#</a></h2><p>FlagCX has no universal pip wheel; the upstream method is a source build:</p>", "a[href=\"#install-flaggems-for-your-chip\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">3. Install FlagGems for your chip<a class=\"headerlink\" href=\"#install-flaggems-for-your-chip\" title=\"Link to this heading\">#</a></h2><p>FlagGems ships per-chip builds. Select the extra that matches your hardware:</p>", "a[href=\"#notes-on-the-ppu-build-recipe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Notes on the PPU build recipe<a class=\"headerlink\" href=\"#notes-on-the-ppu-build-recipe\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">Dockerfile_ppu_flagos</span></code> in the repository root is the reference environment for PPU-ZW810E: pinned LightX2V, the plugin installed in editable mode, the three-import self-check above, and a <code class=\"docutils literal notranslate\"><span class=\"pre\">CMD</span></code> that imports the plugin before LightX2V \u2014 the fallback activation path baked into the environment. Read it as the validated combination of versions, not as a required deployment step.</p>", "a[href=\"#install-the-plugin\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2. Install the plugin<a class=\"headerlink\" href=\"#install-the-plugin\" title=\"Link to this heading\">#</a></h2><p>From the plugin repository root:</p>", "a[href=\"#install\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Install<a class=\"headerlink\" href=\"#install\" title=\"Link to this heading\">#</a></h1><p>Four steps: the host framework, the plugin, FlagGems for your chip, and \u2014 only for multi-rank runs \u2014 FlagCX. Every command below is taken from <code class=\"docutils literal notranslate\"><span class=\"pre\">README.md</span></code> or <code class=\"docutils literal notranslate\"><span class=\"pre\">Dockerfile_ppu_flagos</span></code>.</p>", "a[href=\"#verify-the-installation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">5. Verify the installation<a class=\"headerlink\" href=\"#verify-the-installation\" title=\"Link to this heading\">#</a></h2><p>A quick self-check of the three imports:</p>", "a[href=\"#install-lightx2v\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">1. Install LightX2V<a class=\"headerlink\" href=\"#install-lightx2v\" title=\"Link to this heading\">#</a></h2><p>Follow the upstream instructions for your chip. The revision this plugin was validated against is pinned in the repository\u2019s PPU build recipe as <code class=\"docutils literal notranslate\"><span class=\"pre\">00c9da5ee7b2bfd7b13e79a367f2a23eaba04c8a</span></code>; a source install at that revision, keeping the vendor torch stack, is:</p>", "a[href=\"../overview/how-plugin-works.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">How the plugin works<a class=\"headerlink\" href=\"#how-the-plugin-works\" title=\"Link to this heading\">#</a></h1><p>Activation has two parts that are easy to confuse: the <em>plugin</em> has to be registered, and the <em>device</em> has to be resolvable when <code class=\"docutils literal notranslate\"><span class=\"pre\">PLATFORM=flagos</span></code> is read. This page walks both, then the two selection mechanisms that follow \u2014 torch device detection and collective backend selection \u2014 the availability gate that can stop startup, and finally the optional aten patch.</p>"}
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
