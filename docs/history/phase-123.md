# Phase-123 handoffs

### phase-123/01-row-shape — done (24ce8f0)
- What exists: `row id x,y WxH labels=… [gap= r= fill= stroke= size= text= font= n=]` (src/parse.js rowParts, like chartParts): boxes `id-1…`, labels `id-l1…` nested in them. LANGUAGE.md section + still, AGENTS line, parse test; binary-search rewritten with it.
- Numbers: binary-search 1,283 → 927 tokens (−28 %, bar 15 %), stills match; bench total 8,653 vs 47,486 (5.5×). SYSTEM_PROMPT 1,298 → 1,297 with the row line (trimmed: example icon line, "one per step", "(subtitles)", "(after the one before)", show/hide row, sub and poster wording).
- Decision: D-110 · Open: no live eval of the trimmed prompt yet (planned for phase 124).
- Next step will use: phase-123/02 gate (0.124.0). Left: none.

### phase-123/02-phase123-gate — done (a6b9c75)
- What exists: report docs/reports/2026-12-18-phase-123.md, 0.124.0, phase-124 step files (today's guide measured live with the four v13 models; gate).
- Next step will use: tools/eval.mjs --live (OpenRouter key is proxy-injected), evals/prompts.jsonl, bench/EVAL.md. Left: none.
