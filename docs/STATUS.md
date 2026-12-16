# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-9/01-share-links](steps/phase-9/01-share-links.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | done (04 owner) |
| 6 | Agent loop | 5 | done |
| 7 | Fewer round trips | 5 | done |
| 8 | Even fewer tokens | 5 | done |
| 9 | Share and check | 5 | active |

## Phase 8 — Even fewer tokens

| Step | State | Commit |
| --- | --- | --- |
| [01-stagger](steps/phase-8/01-stagger.md) | done | 6164767 |
| [02-pill-and-subs](steps/phase-8/02-pill-and-subs.md) | done | ceed943 |
| [03-eval-v5](steps/phase-8/03-eval-v5.md) | done | 8b12a3e |
| [04-reference-page](steps/phase-8/04-reference-page.md) | done | b572f15 |
| [05-phase8-gate](steps/phase-8/05-phase8-gate.md) | done | e20eb81 |

## Phase 9 — Share and check

| Step | State | Commit |
| --- | --- | --- |
| [01-share-links](steps/phase-9/01-share-links.md) | pending | |
| [02-wildcards](steps/phase-9/02-wildcards.md) | pending | |
| [03-agent-quality](steps/phase-9/03-agent-quality.md) | pending | |
| [04-playground-errors](steps/phase-9/04-playground-errors.md) | pending | |
| [05-phase9-gate](steps/phase-9/05-phase9-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-8/05-phase8-gate — done (e20eb81)
- What exists: docs/reports/2026-12-16-phase-8.md, CHANGELOG/package/CITATION 0.9.0, PROJECT §5 phase 9, docs/steps/phase-9/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last · Next: phase-9/01 share links

### phase-8/03-eval-v5 — done (8b12a3e)
- What exists: evals/responses/*@v5 (Haiku, GPT-6.2 Sol, Gemini 3.8 Flash, Qwen 3.8 Flash; 20 briefs), notes in evals/NOTES.md, bench/EVAL.md rewritten
- Result: mean .reel tokens 450 → 423 (−6 %); Haiku 300 tokens, 20/20 clean; Gemini 13 clean (voice overlaps, one size error); stagger in 6 answers, chart in 1
- Spend $0.46 (total $6.27) · Run: `node tools/eval.mjs` · Open: Gemini overlaps > 0.5 s are still warnings

### phase-8/04-reference-page — done (b572f15)
- What exists: docs/LANGUAGE.md (24 reel blocks, one per command + parts, langs, stagger); tools/language-stills.mjs (`--check` compiles only; else PNG stills at poster= into media/lang/, Pages step); test/language.test.js; README nav link
- Checked: contact sheet of all 24 stills (fixed a cut-off title: text anchors at the middle by default, now said on the page)
- Note: phase-8/03 eval-v5 runs in the background; done after this · Next: 03, then 05 gate

### phase-8/04-reference-page — done (b572f15)
- What exists: docs/LANGUAGE.md (24 reel blocks, one per command + parts, langs, stagger); tools/language-stills.mjs (`--check` compiles only; else PNG stills at poster= into media/lang/, Pages step); test/language.test.js; README nav link
- Checked: contact sheet of all 24 stills (fixed a cut-off title: text anchors at the middle by default, now said on the page)
- Note: phase-8/03 eval-v5 runs in the background; done after this · Next: 03, then 05 gate

### phase-8/02-pill-and-subs — done (ceed943)
- What exists: src/runtime.js pill+label in a `knob` group: opacity 0 after 0.8 s of play, back on pause or pointermove (1.5 s); gallery rebuilt (+0.6 KB a file)
- Checked: Playwright stills of passwords paused (pill shown) / playing (hidden, subtitle clear) / pointer moved (shown); visual refs unchanged (UI hidden there)
- Decision: D-035 · Next: phase-8/03 eval-v5

