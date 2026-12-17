# FlagOS 2.3 文档同步 —— 批次 B 总结

Worker: agent-b
Branch: `doc/sync-b` (workspace `/mnt/d/chengdocs/docs-sync-b`)
Upstream sources: `flagos-ai/FlagAttention` README (`main`) and `flagos-ai/vllm-plugin-FL` README (`main`), fetched via `raw.githubusercontent.com`.

## 改动清单

### B1. FlagAttention — `reference/operator-registry.md`（EN + ZH）

- 文件：
  - `docs/flagattention_en/reference/operator-registry.md`
  - `docs/flagattention_zh/reference/operator-registry.md`
- 改动：在算子表末尾追加五个算子族行（其余 11 行保持原样）：
  1. **Hy3 attention** — `flag_attn.hy3_attention`，FP8 paged block-sparse prefill + 六种 BF16/FP8 decode；通过 `flag_attn.hy3_attention_prepare()` 与 `Hy3*Inputs` 契约准备输入；推理；Alpha。
  2. **Inkling FA4 relative attention** — `flag_attn.inkling_fa4_rel_attention`，带相对位置 logit 的 paged varlen attention；Triton 与 Hopper TLE 后端；推理；Alpha。
  3. **DiffKV attention** — `flag_attn.diffkv_attention`，K/V 头维不对称的 paged decode；Triton 与 TLE 路径；推理；Alpha。
  4. **Forgetting Attention** — `flag_attn.parallel_forgetting_attn`，逐 token log forget gate；Ascend / Hopper TLE / 便携 Triton；前向；Alpha。
  5. **Fused AttnRes** — `flag_attn.fused_attnres`，RMS 归一化残差源 softmax 混合，可选融合输出 RMSNorm；推理；Alpha。
- 同步更新 SageAttention 的公开导入入口，与上游 README 一致（`flag_attn.sage_attention` 顶层 + `per_block_int8` 从子模块导入）。
- 上游依据：FlagAttention `main` README "Operator overview" 四张表（Dense / Sparse / Recurrent / Quantized-and-fused），以及 "Other sparse and fused operators" 小节对 hy3 / inkling_fa4 / diffkv / forgetting / fused_attnres 的描述。

### B2. vllm-plugin-FL — `requirements.md` 与 `release-notes.md`（EN + ZH，共 4 文件）

- 文件：
  - `docs/vllm_plugin_fl_en/getting_started/requirements.md`
  - `docs/vllm_plugin_fl_zh/getting_started/requirements.md`
  - `docs/vllm_plugin_fl_en/release_notes/release-notes.md`
  - `docs/vllm_plugin_fl_zh/release_notes/release-notes.md`
- 改动（最小必要修改，未改写 vLLM 0.24.0 安装流程）：
  1. `requirements.md` 新增小节 **Branch-to-vLLM mapping**，给出四行分支映射表：`release/0.2` → v0.20.2（已发布）、`main` → v0.24.0（已发布 / v0.3.0）、`0.4.0-dev` → v0.28.0（未发布开发分支）、`0.5.0-dev` → v0.32.0（未发布开发分支；FlagOS 2.3 主目标）。
  2. `requirements.md` 新增 **vLLM 0.28.0 development line (`0.4.0-dev`)** 说明段，明确其为未发布开发分支，文档集不提供独立安装指南/平台矩阵，使用时参考分支 README。
  3. `requirements.md` 的 "vLLM 0.32.0 release line" 小节正文与表格表头改为显式标注 `0.5.0-dev`（vLLM 0.32.0，未发布），避免被读作已发布版本。
  4. `release-notes.md` 的 v0.5.0 小节标题改为 "v0.5.0 (unreleased; `0.5.0-dev` branch, vLLM 0.32.0)"，正文同步说明其在 dev 分支上开发、尚未打 tag，`0.4.0-dev` 同样为未发布开发分支。
- 12 平台部署表：`requirements.md` 中已存在 vLLM 0.32.0 的 12 平台表（NVIDIA / Ascend 910C / MetaX C550 / T-Head PPU ZW810E / Iluvatar BI-V150 / Enflame S60 / Moore Threads MUSA S5000 / Hygon BW1000 / Kunlunxin P800 / AMD W7900D / Sunrise PTPU / Tsingmicro TX8110/TXDA 81），与上游 README `0.5.0-dev` 分支 12 平台一致；本次未重写该表。
- 上游依据：vllm-plugin-FL `main` README "Version Compatibility" 分支映射表与 "vLLM 0.32.0 platform support" 小节。

## 提交列表

```
docs(sync-b): B1: add five operator families to FlagAttention operator-registry (EN+ZH)
docs(sync-b): B2: add vllm-plugin-FL branch-to-vLLM mapping (0.4.0-dev/0.5.0-dev) and mark dev branches unreleased (EN+ZH)
docs(sync-b): add review summary
```

## 改动文件列表

- `docs/flagattention_en/reference/operator-registry.md`
- `docs/flagattention_zh/reference/operator-registry.md`
- `docs/vllm_plugin_fl_en/getting_started/requirements.md`
- `docs/vllm_plugin_fl_zh/getting_started/requirements.md`
- `docs/vllm_plugin_fl_en/release_notes/release-notes.md`
- `docs/vllm_plugin_fl_zh/release_notes/release-notes.md`
- `_review/sync-b-summary.md`（本文件）

未触碰 `conf.py`、`docs/index.md`、FlagGems/FlagCX/FlagRelease 目录，未执行 Sphinx 构建。

## open_questions

- 任务书摘要提到 "Forgetting Attention 改为仅前向，Hopper TLE 与便携 Triton 自动选路"、"inkling_fa4 只保留便携 Triton 实现"。上游 `main` README 当前显示：Forgetting Attention 同时列出 Ascend / Hopper TLE / portable Triton 且为 Forward-only（与摘要一致）；Inkling FA4 列出 Triton 与 Hopper TLE 双后端（与摘要"只保留便携 Triton"不一致）。本次按上游 README 当前状态记录（Triton + TLE）。若上游后续合入只保留 Triton 的改动，需再同步一次。
- 任务书摘要提到 "hy3_attention 输入改用 flag_attn.hy3_attention_prepare() 准备，并给出 Hy3*Inputs 契约"。上游 README 已明确这一点，已在算子表 "主要布局/用途" 列体现；详细 API 签名属于 API 参考范畴，operator-registry 概览表未展开。
- vllm-plugin-FL `0.4.0-dev` 分支（vLLM 0.28.0）的组件版本矩阵（PyTorch/FlagGems/FlagTree/FlagCX 版本号）与平台覆盖情况：`main` README 未给出，仅给出分支映射；本次未编造版本号，只标注为未发布开发分支并指向分支 README。
