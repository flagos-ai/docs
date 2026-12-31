selector_to_html = {"a[href=\"#performance-and-scaling\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Performance and scaling<a class=\"headerlink\" href=\"#performance-and-scaling\" title=\"Link to this heading\">#</a></h2><p>Upstream Megatron-LM publishes the scaling results that this fork inherits, measured on NVIDIA H100 clusters with a 131,072-token vocabulary and 4,096-token sequences: MFU rises from 41% for the smallest model to 47\u201348% for the largest, a 462B-parameter run was benchmarked on 6,144 H100 GPUs, and strong scaling of the 175B GPT-3 model from 96 to 4,608 GPUs reduces MFU from 47% to 42% as communication becomes exposed.</p><p>These are upstream NVIDIA measurements reported in the repository <code class=\"docutils literal notranslate\"><span class=\"pre\">README.md</span></code>, not vendor-platform results on FlagOS chips; per-platform throughput has to be measured on the platform itself. The upstream summary is at the <a class=\"reference external\" href=\"https://docs.nvidia.com/nemo/megatron-bridge/latest/performance-summary.html\">Megatron Bridge performance page</a>.</p>", "a[href=\"#megatron-lm-fl-overview\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Megatron-LM-FL Overview<a class=\"headerlink\" href=\"#megatron-lm-fl-overview\" title=\"Link to this heading\">#</a></h1><p>Megatron-LM-FL is a fork of <a class=\"reference external\" href=\"https://github.com/NVIDIA/Megatron-LM\">NVIDIA Megatron-LM</a> that introduces a <strong>plugin-based architecture</strong> for supporting diverse AI chips, built on top of <a class=\"reference external\" href=\"https://github.com/flagos-ai\">FlagOS</a>, a unified open-source AI system software stack.</p><p>While upstream Megatron-LM is optimized exclusively for NVIDIA GPUs, Megatron-LM-FL extends it with a hardware abstraction layer that enables training on multiple platforms \u2014 including NVIDIA (CUDA), MetaX, Moore Threads (MUSA), TXDA (Tsingmicro), NPU (Ascend), Enflame, and KunlunXin \u2014 with minimal code intrusion to the core library.</p>", "a[href=\"#supported-chips\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Supported Chips<a class=\"headerlink\" href=\"#supported-chips\" title=\"Link to this heading\">#</a></h2><p>The plugin architecture covers the vendor platforms listed in the upstream\n<code class=\"docutils literal notranslate\"><span class=\"pre\">README.md</span></code> Supported Chips table. Every entry below is marked supported\nupstream; per-model and per-feature validation still depends on the release\nnotes for that platform.</p>"}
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
