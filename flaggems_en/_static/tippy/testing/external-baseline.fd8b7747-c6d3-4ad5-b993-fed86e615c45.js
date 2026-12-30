selector_to_html = {"a[href=\"#results-and-hardware-scaling\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Results and hardware scaling<a class=\"headerlink\" href=\"#results-and-hardware-scaling\" title=\"Link to this heading\">#</a></h2><p>A match adds a <code class=\"docutils literal notranslate\"><span class=\"pre\">vs</span> <span class=\"pre\">Base</span></code> column and <code class=\"docutils literal notranslate\"><span class=\"pre\">compared_speedup</span></code> to the benchmark JSON:</p>", "a[href=\"#matching\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Matching<a class=\"headerlink\" href=\"#matching\" title=\"Link to this heading\">#</a></h2><p>Operator names and dtype keys must match exactly, including leading underscores. For records with <code class=\"docutils literal notranslate\"><span class=\"pre\">config.inputs.args</span></code> and <code class=\"docutils literal notranslate\"><span class=\"pre\">config.inputs.kwargs</span></code>, the matcher checks nested input structure, scalar values/types, and recorded tensor shape, dtype, stride, and <code class=\"docutils literal notranslate\"><span class=\"pre\">requires_grad</span></code>.</p><p>The benchmark passes its chosen execution device to the matcher. A named <code class=\"docutils literal notranslate\"><span class=\"pre\">device</span></code> parameter recorded as <code class=\"docutils literal notranslate\"><span class=\"pre\">cuda</span></code> or <code class=\"docutils literal notranslate\"><span class=\"pre\">cuda:0</span></code> can match the chosen accelerator (for example <code class=\"docutils literal notranslate\"><span class=\"pre\">npu</span></code> or <code class=\"docutils literal notranslate\"><span class=\"pre\">mlu:2</span></code>).</p>", "a[href=\"#external-nvidia-performance-baselines\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">External NVIDIA Performance Baselines<a class=\"headerlink\" href=\"#external-nvidia-performance-baselines\" title=\"Link to this heading\">#</a></h1><p>Pass <code class=\"docutils literal notranslate\"><span class=\"pre\">--base-data</span></code> to compare candidate timings with an <code class=\"docutils literal notranslate\"><span class=\"pre\">ops-baseline</span></code> JSON file:</p>"}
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
