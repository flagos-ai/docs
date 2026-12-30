#!/usr/bin/env python3
"""Generate the landing page for the docs preview site.

One card per doc set (component), no page-level nesting -- the landing page is
an index of *documents*, each of which is published in English and Chinese.

Used by ``.github/workflows/deploy.yml`` after every build:

    python docs/scripts/gen_landing.py <out_dir> "<space separated projects>" "<failed projects>"

``<out_dir>`` is ``docs/_build/html``.  stdlib-only: the workflow runs on a bare
``setup-python`` image.

Preview locally without a Sphinx build (repo root must be the cwd):

    python docs/scripts/gen_landing.py /tmp/landing --preview
"""

import html
import os
import re
import sys

# base name -> one-line description shown on the card (used when the doc set
# has no usable intro paragraph of its own)
DESCRIPTIONS = {
    "flagos_homepage": "Platform overview and component index.",
    "flagtree": "Unified multi-backend compiler stack with Triton and tile-level extensions.",
    "flagcx": "Cross-chip communication library for collective ops.",
    "flagscale": "End-to-end training and inference toolkit.",
    "flaggems": "General-purpose operator library, PyTorch compatible.",
    "flagdnn": "Deep-learning primitives.",
    "flagblas": "BLAS routine collection.",
    "flagfft": "Fast Fourier transforms.",
    "flagsparse": "Sparse computation operators.",
    "flagtensor": "Tensor primitives and layout abstractions.",
    "flagaudio": "Audio processing operators.",
    "flagattention": "Attention kernels.",
    "flagcv": "Computer vision operators.",
    "flagquantum": "Quantum computing operators.",
    "flagrand": "Random number generation across backends.",
    "flaggems_vllm": "FlagGems operators inside vLLM.",
    "flaggems_sglang": "FlagGems operators inside SGLang.",
    "vllm_plugin_fl": "Out-of-tree vLLM plugin across FlagOS backends.",
    "sglang_plugin_fl": "Out-of-tree SGLang plugin across FlagOS backends.",
    "lightx2v_plugin_fl": "A flagos meta-platform backend for LightX2V.",
    "torch_fl": "torch-FL: a PyTorch device plugin for FlagOS.",
    "megatron_lm_fl": "Megatron-LM on FlagOS accelerators.",
    "transformer_engine_fl": "TransformerEngine plugin for FlagOS.",
    "verl_fl": "verl reinforcement-learning framework on FlagOS.",
    "verl_hardware_plugin": "Multi-chip hardware and engine plugins for verl.",
    "flagperf": "Benchmark suite and performance evaluation.",
    "flagrelease": "Release tooling, model lists and package publishing.",
    "flagprism": "Multi-backend debugging and performance analysis for Triton.",
    "kernelgenbench": "Kernel generation benchmark.",
    "onlinelaboratory": "Online laboratory environment.",
    "flagos_robo": "Robotics workloads on FlagOS.",
    "flagcicd": "CI/CD pipelines and infrastructure.",
}

LANG_LABEL = {"en": "English", "zh": "中文"}

# 组件架构图只在各 docset 的 Overview 页里以内联 iframe 出现；docs/atlas/ 只是
# 那些 iframe 的静态源（工作流在 Landing 步骤整体复制到站点根），着陆页不再
# 暴露任何架构图入口。

# ---------------------------------------------------------------- helpers
def split_project(name):
    """flagcv_en -> (flagcv, en); flagos_homepage -> (flagos_homepage, None)."""
    for suffix, lang in (("_en", "en"), ("_zh", "zh")):
        if name.endswith(suffix):
            return name[: -len(suffix)], lang
    return name, None


def first_paragraph(text):
    """First real prose line: not a heading, directive, table, link or code."""
    body = re.sub(r"^#{1,6}\s.*$", "", text, flags=re.M)
    for raw in body.split("\n"):
        line = raw.strip()
        if len(line) < 40:
            continue
        if line.startswith((":", "|", "```", ":::", "+++", "---", "- ", "* ", ">",
                            "<", "[", "{", "!", ".. ")):
            continue
        if line.endswith(".md") or "→" in line:
            continue
        line = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", line)
        line = re.sub(r"[`*_]{1,2}", "", line)
        line = re.sub(r"\{[^}]*\}", "", line)
        return line.strip()
    return ""


def read_index(repo_docs, project):
    """Return (title, description) from docs/<project>/index.md."""
    path = os.path.join(repo_docs, project, "index.md")
    if not os.path.exists(path):
        return "", ""
    text = open(path, encoding="utf-8", errors="replace").read().replace("\r\n", "\n")
    m = re.search(r"^#\s+(.+)$", text, re.M)
    title = clean_title(m.group(1)) if m else ""
    return title, first_paragraph(text)


RUNTIME_TITLE = re.compile(r"\s*(Documentation|文档中心|文档网站|文档|Overview|Docs?)\s*$", re.I)


def clean_title(title):
    title = title.strip()
    title = RUNTIME_TITLE.sub("", title).strip()
    return title


def humanize(base):
    known = {
        "flaggems": "FlagGems", "flagtree": "FlagTree", "flagcx": "FlagCX",
        "flagscale": "FlagScale", "flagperf": "FlagPerf",
        "flagrelease": "FlagRelease", "flagprism": "FlagPrism",
        "flagdnn": "FlagDNN", "flagblas": "FlagBLAS", "flagfft": "FlagFFT",
        "flagsparse": "FlagSparse", "flagtensor": "FlagTensor",
        "flagaudio": "FlagAudio", "flagattention": "FlagAttention",
        "flagcv": "FlagCV", "flagquantum": "FlagQuantum", "flagrand": "FlagRAND",
        "kernelgenbench": "KernelGenBench", "onlinelaboratory": "Online Laboratory",
        "flagos_robo": "FlagOS-Robo", "flagcicd": "FlagCICD",
        "flagos_homepage": "FlagOS",
    }
    return known.get(base) or base.replace("_", " ").title()


# ---------------------------------------------------------------- rendering
CSS = """
:root{--bg:#fff;--fg:#1b1f24;--mut:#69707a;--line:#e3e6ea;--acc:#2f6feb;
--soft:#f7f8fa;--code:#f6f8fa}
*{box-sizing:border-box}
body{margin:0;font:15px/1.7 -apple-system,"Segoe UI","Noto Sans SC",system-ui,sans-serif;
color:var(--fg);background:var(--bg)}
#main{max-width:1120px;margin:0 auto;padding:46px 28px 90px}
header.hero{border-bottom:1px solid var(--line);padding-bottom:22px}
h1{font-size:28px;margin:0 0 8px;font-weight:650;letter-spacing:-.01em}
.lead{color:var(--mut);margin:0;font-size:14.5px;max-width:74ch}
.meta{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin-top:18px}
.meta .stat{font-size:12.5px;color:var(--mut)}
.meta .stat b{color:var(--fg);font-variant-numeric:tabular-nums}
#q{margin-left:auto;width:260px;padding:8px 11px;border:1px solid var(--line);
border-radius:6px;font-size:13.5px;background:#fff;outline:none}
#q:focus{border-color:var(--acc);box-shadow:0 0 0 3px rgba(47,111,235,.12)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin-top:24px}
.card{border:1px solid var(--line);border-radius:9px;padding:15px 16px;background:#fcfdfe;
display:flex;flex-direction:column;gap:7px;transition:border-color .12s,box-shadow .12s}
.card:hover{border-color:#cdd6e2;box-shadow:0 2px 10px rgba(27,31,36,.06)}
.ct{font-size:15px;font-weight:640;line-height:1.35}
.cd{font-size:12.5px;color:var(--mut);line-height:1.55;flex:1}
.langs{display:flex;gap:6px;margin-top:3px;align-items:center;flex-wrap:wrap}
.langs a,.langs span{font-size:12px;padding:3px 10px;border-radius:999px;text-decoration:none;
border:1px solid var(--line);background:#fff;color:var(--acc)}
.langs span{color:#a9b0b8;background:var(--soft)}
.langs a:hover{background:#eef4ff;border-color:#c5d8ff}
footer{margin-top:42px;padding-top:16px;border-top:1px solid var(--line);
font-size:12.5px;color:var(--mut)}
a{color:var(--acc)}
code{background:var(--code);border-radius:4px;padding:1px 5px;
font:13px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace}
@media(max-width:640px){#main{padding:26px 16px 60px}#q{margin-left:0;width:100%}}
"""

JS = """
(function(){
  var q=document.getElementById('q');
  var cards=[].slice.call(document.querySelectorAll('.card'));
  q.addEventListener('input',function(){
    var v=q.value.trim().toLowerCase();
    cards.forEach(function(c){
      var hit=(c.getAttribute('data-k')||'').indexOf(v)>=0;
      c.style.display=(!v||hit)?'':'none';
    });
  });
})();
"""


def card_html(base, langs, titles, descs, failed, repo_docs=""):
    title = titles.get(base) or humanize(base)
    # the preset line is a curated one-liner; page intros are mostly
    # "Have a quick view of X" boilerplate, so only fall back to them
    desc = DESCRIPTIONS.get(base) or descs.get(base) or ""
    links = []
    if set(langs) == {"root"}:
        links.append('<a href="./%s/index.html">Open</a>' % langs["root"])
    for lang in ("en", "zh"):
        proj = langs.get(lang)
        if not proj:
            if "root" in langs:
                continue
            links.append('<span>%s</span>' % LANG_LABEL[lang])
        elif proj in failed:
            links.append('<span>%s · build failed</span>' % LANG_LABEL[lang])
        else:
            links.append('<a href="./%s/index.html">%s</a>' % (proj, LANG_LABEL[lang]))
    key = html.escape((base + " " + title + " " + desc).lower())
    return ('<div class="card" data-k="%s"><div class="ct">%s</div>'
            '<div class="cd">%s</div><div class="langs">%s</div></div>'
            % (key, html.escape(title), html.escape(desc), "".join(links)))


def render(out_dir, projects, failed, check_built=True):
    projects = [p for p in projects.split() if p]
    failed = set(failed.split())

    if check_built:
        # 只链接真正构建出来的目录：全量构建时全部存在；万一以后又回到增量，
        # 也不会让着陆页指向从未构建过的 docset（点进去 404）。
        present = [p for p in projects
                   if p in failed or os.path.exists(os.path.join(out_dir, p, "index.html"))]
        missing = [p for p in projects if p not in present]
        if missing:
            print("landing: skipped %d unbuilt project(s): %s"
                  % (len(missing), " ".join(missing)))
        projects = present

    groups = {}
    for p in projects:
        base, lang = split_project(p)
        groups.setdefault(base, {})[lang or "root"] = p

    repo_docs = os.path.join(os.getcwd(), "docs")
    titles, descs = {}, {}
    for base, langs in groups.items():
        proj = langs.get("en") or langs.get("zh") or langs.get("root")
        t, d = read_index(repo_docs, proj)
        titles[base] = t
        descs[base] = d

    cards = "".join(card_html(b, groups[b], titles, descs, failed, repo_docs)
                    for b in sorted(groups))
    n_proj = sum(len([x for x in v if x != "root"]) for v in groups.values())
    n_fail = len(failed & set(projects))

    page = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>FlagOS Docs Preview</title><style>{css}</style></head><body>
<main id="main">
  <header class="hero">
    <h1>FlagOS documentation preview</h1>
    <p class="lead">One entry per document set. Each set is built in English and Chinese
    from the release branch on every push; these pages are a preview, not the published site.</p>
    <div class="meta">
      <span class="stat"><b>{n_comp}</b> document sets</span>
      <span class="stat"><b>{n_proj}</b> builds</span>
      <span class="stat"><b>{n_fail}</b> failed</span>
      <input id="q" type="search" placeholder="Filter document sets…" autocomplete="off">
    </div>
  </header>
  <div class="grid">{cards}</div>
  <footer>Source: <a href="https://github.com/cheng874/docs">cheng874/docs</a> ·
  generated by <code>docs/scripts/gen_landing.py</code></footer>
</main>
<script>{js}</script></body></html>""".format(
        css=CSS, js=JS, cards=cards, n_comp=len(groups), n_proj=n_proj, n_fail=n_fail)

    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8") as fh:
        fh.write(page)
    return len(groups), n_proj, n_fail


def main(argv):
    if "--preview" in argv:
        import ast
        conf = os.path.join(os.getcwd(), "docs", "conf.py")
        tree = ast.parse(open(conf, encoding="utf-8").read())
        names = []
        for node in ast.walk(tree):
            if isinstance(node, ast.Assign) and any(
                    getattr(t, "id", "") == "multiproject_projects" for t in node.targets):
                names = [k.value for k in node.value.keys]
        projects = " ".join(n for n in names if os.path.isdir(os.path.join("docs", n)))
        idx = argv.index("--preview")
        out_dir = argv[1] if len(argv) > 1 and not argv[1].startswith("--") \
            else "/tmp/landing-preview"
        failed = ""
    else:
        if len(argv) < 2:
            print(__doc__)
            return 2
        out_dir = argv[1]
        projects = argv[2] if len(argv) > 2 else ""
        failed = argv[3] if len(argv) > 3 else ""

    n_comp, n_proj, n_fail = render(
        out_dir, projects, failed, check_built=("--preview" not in argv))

    if "--preview" in argv:
        # 本地预览没有 Sphinx 的 _static 复制，手动镜像一份，让架构图链接可点
        import shutil
        src = os.path.join(os.getcwd(), "docs", "atlas")
        if os.path.isdir(src):
            shutil.copytree(src, os.path.join(out_dir, "atlas"), dirs_exist_ok=True)
            print("landing: copied atlas -> %s/atlas" % out_dir)
        src_en = os.path.join(os.getcwd(), "docs", "atlas_en")
        if os.path.isdir(src_en):
            shutil.copytree(src_en, os.path.join(out_dir, "atlas_en"), dirs_exist_ok=True)
            print("landing: copied atlas_en -> %s/atlas_en" % out_dir)
    print("landing: %d document sets / %d builds / %d failed -> %s/index.html"
          % (n_comp, n_proj, n_fail, out_dir))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
