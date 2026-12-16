# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-5/05-phase5-gate](steps/phase-5/05-phase5-gate.md) (04 release stays with the owner, last)
**Finished phases:** 0, 1, 2, 3, 4

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | active |

## Phase 4 — Reach

| Step | State | Commit |
| --- | --- | --- |
| [01-weak-model-errors](steps/phase-4/01-weak-model-errors.md) | done | 36fd6a0 |
| [02-npm-package](steps/phase-4/02-npm-package.md) | done (publish → 5/04) | f1448c7 |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | done | 1b5eb5c |
| [04-transients](steps/phase-4/04-transients.md) | done | bd0ea42 |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | done | de215c5 |

## Phase 5 — Longer videos

| Step | State | Commit |
| --- | --- | --- |
| [01-parts](steps/phase-5/01-parts.md) | done | 2993858 |
| [02-chart](steps/phase-5/02-chart.md) | done | 5c3667f |
| [03-word-highlight](steps/phase-5/03-word-highlight.md) | done | 8e66f83 |
| [04-release](steps/phase-5/04-release.md) | pending (owner, last) | |
| [05-phase5-gate](steps/phase-5/05-phase5-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-5/03-word-highlight — done (8e66f83)
- What exists: `sub=words` / `sub=dark,words` (syllable timing, step-end fill keyframe per word, ~300 B/s in `npm run bench`); subtitles wider than the frame wrap; a subtitle ends when the next starts; passwords.reel uses words
- Prompt 1,299 tokens; v4 check with Qwen 3.8 Flash: 19/20 valid, 18 clean (v3 20/20; the miss ran out of thinking tokens). Spend total $3.92
- README headline 4.8× (nine scenes, bench) and launch drafts refreshed · Decision: D-027 · Old gallery SVGs unchanged

### phase-5/02-chart — done (5c3667f)
- What exists: `chart id x,y WxH bars|line 1,2,3 labels= values=` expands in src/parse.js into plain shapes `id-1…`, `id-l1…`, `id-v1…`, `id-axis`; `scale` grows a bar from its base by default
- data-story rewritten: 651 → 407 tokens; bench total 4.2× (now with passwords); prompt 1,299 tokens (trimmed clip row, wording)
- Decision: D-026 · Open: prompt trimmed twice without a new eval run; one cheap run is worth doing in 03

### phase-5/01-parts — done (2993858)
- What exists: `part 8s name` + `reel … auto` in src/parse.js (times shifted, part shapes get show/hide), warnings name the part; examples/passwords.reel (36 s, 4 parts); eval `--set long` (evals/prompts-long.jsonl)
- Also: `rect … 40,20` and `circle … r=8` now compile (D-023 style). Prompt 1,298 tokens; old gallery SVGs byte-identical
- Eval: Gemini 3.8 Flash 3/3 clean with parts, Qwen 3.8 Flash 1/3 ($0.12; total spend $3.86)
- Decision: D-025 · Open: long subtitles overflow the frame → noted in phase-5/03

