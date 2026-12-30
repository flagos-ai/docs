# FlagOS llms.txt Index

This page lists `llms.txt` endpoints for FlagOS ecosystem documentation.
AI coding assistants (Cursor, Claude, Copilot, and similar tools that accept documentation URLs)
can load these URLs to access structured Markdown renderings of the documentation.

## FlagOS Homepage

The homepage documentation `llms.txt` URL is version-aware — it reflects whichever release
you are currently viewing. Copy it from the banner at the top of this site, or use the
button below:

```{raw} html
<div class="flagos-llms-banner" style="margin:1rem 0;">
  <code class="flagos-llms-url"></code>
  <button class="flagos-copy-btn" type="button">Copy URL</button>
</div>
```

## FlagOS Ecosystem Subprojects

Each subproject with `llms.txt` support is listed below.
Subprojects that do not yet expose `llms.txt` are marked accordingly.

| Project | EN llms.txt | ZH llms.txt |
|---------|-------------|-------------|
| ggml-fl | <https://docs.flagos.io/projects/ggml-fl/en/latest/llms.txt> | <https://docs.flagos.io/projects/ggml-fl/zh-cn/latest/llms.txt> |
| FlagGems | *(coming soon)* | — |
| FlagCX | *(coming soon)* | — |
| FlagTree | *(coming soon)* | — |
| FlagScale | *(coming soon)* | — |
| FlagRelease | *(coming soon)* | — |
| FlagPerf | *(coming soon)* | — |
| FlagCV | *(coming soon)* | — |
| FlagRAND | *(coming soon)* | — |
| FlagMega | *(coming soon)* | — |
| lightx2v-plugin-FL | *(coming soon)* | — |

## About llms.txt

[llms.txt](https://llmstxt.org/) is a convention for making documentation available to
AI coding assistants as a single structured Markdown file. It enables tools like Cursor,
Claude Code, and GitHub Copilot to index and query a project's documentation directly.
