selector_to_html = {"a[href=\"#record-the-environment-and-the-workload\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Record the environment and the workload<a class=\"headerlink\" href=\"#record-the-environment-and-the-workload\" title=\"Link to this heading\">#</a></h2><p>A shareable artifact records:</p>", "a[href=\"#decide-what-must-be-reproduced\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Decide what must be reproduced<a class=\"headerlink\" href=\"#decide-what-must-be-reproduced\" title=\"Link to this heading\">#</a></h2><p>Separate three things before recording anything: the numerical result (state, probabilities, energy, loss), the statistical result (counts and their uncertainty), and the performance result (time, memory, throughput). Each has its own tolerance and its own evidence requirements, and a performance number says nothing about correctness.</p>", "a[href=\"#reproduction-checklist\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Reproduction checklist<a class=\"headerlink\" href=\"#reproduction-checklist\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#reproducibility-and-benchmarks\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reproducibility and benchmarks<a class=\"headerlink\" href=\"#reproducibility-and-benchmarks\" title=\"Link to this heading\">#</a></h1><p>A result is reproducible when another environment can rebuild the same workload from the recorded inputs and get the same outcome within a stated tolerance. This page lists what to record, how to replay a run, and how to read the packaged benchmarks without over-claiming what they measured.</p>", "a[href=\"#interpret-performance-results-correctly\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Interpret performance results correctly<a class=\"headerlink\" href=\"#interpret-performance-results-correctly\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#replay-a-run\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Replay a run<a class=\"headerlink\" href=\"#replay-a-run\" title=\"Link to this heading\">#</a></h2><p>Run the same script twice with the same seed and compare the outputs before touching anything else. For circuits, serialize the IR and reload it, then confirm that a reloaded circuit reproduces the in-memory result. For training, record the seed, the parameter initialization and the optimizer configuration, and re-run the loop rather than the last printed loss.</p>", "a[href=\"#measure-the-public-application-path-separately\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Measure the public application path separately<a class=\"headerlink\" href=\"#measure-the-public-application-path-separately\" title=\"Link to this heading\">#</a></h2><p>When timing <code class=\"docutils literal notranslate\"><span class=\"pre\">fq.run</span></code>, wrap only the public call in an explicit timing scope, warm up first, and synchronize the device before reading a timestamp. A benchmark runner measures its own documented workload; a hand-written timer measures yours. Do not compare the two as if they were the same measurement.</p>", "a[href=\"#run-the-packaged-benchmarks\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Run the packaged benchmarks<a class=\"headerlink\" href=\"#run-the-packaged-benchmarks\" title=\"Link to this heading\">#</a></h2><p>The benchmarking package is run through the module form, which pins the active interpreter:</p>"}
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
