selector_to_html = {"a[href=\"features.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Features<a class=\"headerlink\" href=\"#features\" title=\"Link to this heading\">#</a></h1><h2>Plugin System<a class=\"headerlink\" href=\"#plugin-system\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL introduces a plugin-based architecture that enables platform-specific implementations without modifying upstream code:</p>", "a[href=\"#megatron-lm-fl-overview\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Megatron-LM-FL Overview<a class=\"headerlink\" href=\"#megatron-lm-fl-overview\" title=\"Link to this heading\">#</a></h1><p>Megatron-LM-FL is a fork of <a class=\"reference external\" href=\"https://github.com/NVIDIA/Megatron-LM\">NVIDIA Megatron-LM</a> that introduces a <strong>plugin-based architecture</strong> for supporting diverse AI chips, built on top of <a class=\"reference external\" href=\"https://github.com/flagos-ai\">FlagOS</a>, a unified open-source AI system software stack.</p><p>While upstream Megatron-LM is optimized exclusively for NVIDIA GPUs, Megatron-LM-FL extends it with a hardware abstraction layer that enables training on multiple platforms \u2014 including NVIDIA (CUDA), MetaX, Moore Threads (MUSA), TXDA (Tsingmicro), NPU (Ascend), Enflame, and KunlunXin \u2014 with minimal code intrusion to the core library.</p>", "a[href=\"#plan\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">2.3 plan<a class=\"headerlink\" href=\"#plan\" title=\"Link to this heading\">#</a></h2><p>Megatron-LM-FL 2.3 targets three models \u2014 Qwen3.5-27B, Qwen3.5-35B-A3B and DeepSeek-V4-Flash-Base \u2014 on three vendor platforms: MetaX, Ascend and Hygon, with a published performance matrix. The same release coordinates with the TransformerEngine-FL architecture upgrade to TE-Plugin-FL and adds a ViT Colocated mode for multimodal training. See <a class=\"reference internal\" href=\"features.html\"><span class=\"std std-doc\">Features</span></a> and the <a class=\"reference internal\" href=\"../release_notes/release-notes.html\"><span class=\"std std-doc\">release notes</span></a> for details. These are 2.3 plans, not shipped behaviour.</p>", "a[href=\"../release_notes/release-notes.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><p>This section includes the Megatron-LM-FL release information.</p>"}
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
