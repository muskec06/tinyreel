# Phase 5 history

### phase-5/01-parts — done (2993858)
- What exists: `part 8s name` + `reel … auto` in src/parse.js (times shifted, part shapes get show/hide), warnings name the part; examples/passwords.reel (36 s, 4 parts); eval `--set long` (evals/prompts-long.jsonl)
- Also: `rect … 40,20` and `circle … r=8` now compile (D-023 style). Prompt 1,298 tokens; old gallery SVGs byte-identical
- Eval: Gemini 3.8 Flash 3/3 clean with parts, Qwen 3.8 Flash 1/3 ($0.12; total spend $3.86)
- Decision: D-025 · Open: long subtitles overflow the frame → noted in phase-5/03

### phase-5/02-chart — done (5c3667f)
- What exists: `chart id x,y WxH bars|line 1,2,3 labels= values=` expands in src/parse.js into plain shapes `id-1…`, `id-l1…`, `id-v1…`, `id-axis`; `scale` grows a bar from its base by default
- data-story rewritten: 651 → 407 tokens; bench total 4.2× (now with passwords); prompt 1,299 tokens (trimmed clip row, wording)
- Decision: D-026 · Open: prompt trimmed twice without a new eval run; one cheap run is worth doing in 03

### phase-5/03-word-highlight — done (8e66f83)
- What exists: `sub=words` / `sub=dark,words` (syllable timing, step-end fill keyframe per word, ~300 B/s in `npm run bench`); subtitles wider than the frame wrap; a subtitle ends when the next starts; passwords.reel uses words
- Prompt 1,299 tokens; v4 check with Qwen 3.8 Flash: 19/20 valid, 18 clean (v3 20/20; the miss ran out of thinking tokens). Spend total $3.92
- README headline 4.8× (nine scenes, bench) and launch drafts refreshed · Decision: D-027 · Old gallery SVGs unchanged

### phase-5/05-phase5-gate — done (01a7615)
- What exists: docs/reports/2026-12-16-phase-5.md, CHANGELOG/package/CITATION 0.6.0, PROJECT §5 phase 6, docs/steps/phase-6/01..05
- Decision: 5/04 release stays open for the owner and stays last; phase 6 starts meanwhile

## Phase 5 — Longer videos

| Step | State | Commit |
| --- | --- | --- |
| [01-parts](steps/phase-5/01-parts.md) | done | 2993858 |
| [02-chart](steps/phase-5/02-chart.md) | done | 5c3667f |
| [03-word-highlight](steps/phase-5/03-word-highlight.md) | done | 8e66f83 |
| [04-release](steps/phase-5/04-release.md) | pending (owner, last) | |
| [05-phase5-gate](steps/phase-5/05-phase5-gate.md) | done | 01a7615 |

