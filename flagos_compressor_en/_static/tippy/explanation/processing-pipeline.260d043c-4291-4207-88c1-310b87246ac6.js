selector_to_html = {"a[href=\"#inspection-phase\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Inspection phase<a class=\"headerlink\" href=\"#inspection-phase\" title=\"Link to this heading\">#</a></h2><p>Inspection reads structural metadata before weights are converted or quantized. It identifies:</p>", "a[href=\"#planning-phase\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Planning phase<a class=\"headerlink\" href=\"#planning-phase\" title=\"Link to this heading\">#</a></h2><p>Planning combines command-line options and optional recipe values into one processing plan. The plan resolves:</p>", "a[href=\"#processing-pipeline\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Processing pipeline<a class=\"headerlink\" href=\"#processing-pipeline\" title=\"Link to this heading\">#</a></h1><p>FlagOS-Compressor processes local checkpoint directories through explicit inspection, planning, transformation, export, and validation phases.</p>", "a[href=\"#source-checkpoint-assumptions\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Source checkpoint assumptions<a class=\"headerlink\" href=\"#source-checkpoint-assumptions\" title=\"Link to this heading\">#</a></h2><p>The input is a local <a class=\"reference external\" href=\"https://huggingface.co/docs\">Hugging Face</a> <code class=\"docutils literal notranslate\"><span class=\"pre\">safetensors</span></code> model directory. A typical input contains:</p>", "a[href=\"#validation-phase\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validation phase<a class=\"headerlink\" href=\"#validation-phase\" title=\"Link to this heading\">#</a></h2><p>Validation checks consistency after export. It is designed to catch structural and metadata errors before runtime testing.</p><p>Validation is not a substitute for inference loading, accuracy evaluation, memory profiling, or throughput measurement.</p>", "a[href=\"#export-phase\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Export phase<a class=\"headerlink\" href=\"#export-phase\" title=\"Link to this heading\">#</a></h2><p>Export writes a complete output model directory. Depending on the operation, this may include:</p>", "a[href=\"#transformation-phase\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Transformation phase<a class=\"headerlink\" href=\"#transformation-phase\" title=\"Link to this heading\">#</a></h2><p>The transformation phase operates on selected weights:</p>"}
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
