# Phase 8 handoffs (older)

### phase-8/01-stagger — done (6164767)
- What exists: `kind a,b,c time … stagger=s` expands in src/parse.js (one motion per id; also inside parts and with aliases); test in test/parse.test.js
- Measured: tools/stagger-savings.mjs — 439 saved answers, 175 with repeated lines, 825 lines / 8,080 tokens (3.3 %) saveable
- Prompt: one example in "Style that works" (1,299 tokens; trimmed "Start the next after it", easing default wording)
- Example: request-flow 577 → 514 tokens, SVG byte-identical; bench total 6,367 (5.0×) · Decision: D-034
- Next: phase-8/02 pill-and-subs

### phase-8/03-eval-v5 — done (8b12a3e)
- What exists: evals/responses/*@v5 (Haiku, GPT-6.2 Sol, Gemini 3.8 Flash, Qwen 3.8 Flash; 20 briefs), notes in evals/NOTES.md, bench/EVAL.md rewritten
- Result: mean .reel tokens 450 → 423 (−6 %); Haiku 300 tokens, 20/20 clean; Gemini 13 clean (voice overlaps, one size error); stagger in 6 answers, chart in 1
- Spend $0.46 (total $6.27) · Run: `node tools/eval.mjs` · Open: Gemini overlaps > 0.5 s are still warnings

### phase-8/02-pill-and-subs — done (ceed943)
- What exists: src/runtime.js pill+label in a `knob` group: opacity 0 after 0.8 s of play, back on pause or pointermove (1.5 s); gallery rebuilt (+0.6 KB a file)
- Checked: Playwright stills of passwords paused (pill shown) / playing (hidden, subtitle clear) / pointer moved (shown); visual refs unchanged (UI hidden there)
- Decision: D-035 · Next: phase-8/03 eval-v5

### phase-8/04-reference-page — done (b572f15)
- What exists: docs/LANGUAGE.md (24 reel blocks, one per command + parts, langs, stagger); tools/language-stills.mjs (`--check` compiles only; else PNG stills at poster= into media/lang/, Pages step); test/language.test.js; README nav link
- Checked: contact sheet of all 24 stills (fixed a cut-off title: text anchors at the middle by default, now said on the page)
- Note: phase-8/03 eval-v5 runs in the background; done after this · Next: 03, then 05 gate

### phase-8/05-phase8-gate — done (e20eb81)
- What exists: docs/reports/2026-12-16-phase-8.md, CHANGELOG/package/CITATION 0.9.0, PROJECT §5 phase 9, docs/steps/phase-9/01..05
- Decision: release (phase-5/04) still waits for the owner and stays last · Next: phase-9/01 share links
