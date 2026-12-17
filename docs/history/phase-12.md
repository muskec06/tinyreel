# Phase 12 handoffs (older)

### phase-12/01-color-chain — done (4b8dd5f)
- What exists: `color` lines on one id+property chain into one keyframe animation (D-044); overlap warning "still changing"; prompt line shortened (1,299 tokens).
- Next step will use: bench/WARNINGS.md (second-color 6 → 0). Run: `node tools/warning-counts.mjs --show second-color`.
- Open: none. Left: none.

### phase-12/02-poster-pick — done (733a9d8)
- What exists: emptyPoster picks the poster when none is set (D-045), names a better time when poster= is set, and warns "nothing is visible at any time".
- Found: 45 of 485 answers write `hide x 0s … show x 1s` on one id; show/hide multiply (one opacity wrapper each), so x never shows. New step 02b makes them a state.
- Run: `node tools/warning-counts.mjs --show empty-poster` · Left: none.

### phase-12/02b-show-hide-state — done (a23dbe9)
- What exists: `switches()` in compile.js; author show/hide on one id → one opacity wrapper, last switch wins (D-046); parse marks part-made show/hide `part: true` (separate gate); emptyPoster uses the same model.
- Result: empty-poster answers 9 → 5; the qwen countdown that was blank now plays 3-2-1-Go. Gallery byte-identical.
- Open: `op=0` on a shape plus `fade 0..1` stays invisible (op multiplies; 2 gemini jingles). Candidate for a later step.

### phase-12/03-voice-timing — done (e54928b)
- What exists: `voiceTimes(r)` (src/compile.js, exported); `compile()` returns `voices` [{ln,t0,t1,part?}] part-local; CLI build, MCP build and check print `voice times: line 3 0.50–4.04 s · …` only when a voice warning fires.
- AGENTS.md step 4 mentions it. Test in test/mcp.test.js. Left: none.

### phase-12/03b-op-zero — done (a9e6a07)
- What exists: compileOnce drops `op=0` from a shape that its own fade-in, show or pulse brings in, with a note (D-047). 100 shapes in 28 of 487 answers were invisible; empty-poster answers 5 → 4.
- Gallery byte-identical. Left: none.

### phase-12/04-eval-v6 — done (4fc3fac)
- What exists: evals/responses/*@v6 (4 models × 20), bench/EVAL.md and WARNINGS.md regenerated, NOTES v6, README eval paragraph (three silent traps, v6 72/80, total $8.11).
- Result: v6 72 of 80 clean vs v5 re-scored 70; tokens 423 → 426 (noise). Spend $0.46. Left: none.

### phase-12/05-phase12-gate — done (05e1497)
- What exists: report docs/reports/2026-12-17-phase-12.md, 0.13.0, phase-13 step files (never-seen, say-after, eval-v7, gate).
- Next step will use: emptyPoster's level model (src/compile.js) for a per-shape check. Open: release (owner, last).

## Phase 12 — Fewer warnings left

| Step | State | Commit |
| --- | --- | --- |
| [01-color-chain](steps/phase-12/01-color-chain.md) | done | 4b8dd5f |
| [02-poster-pick](steps/phase-12/02-poster-pick.md) | done | 733a9d8 |
| [02b-show-hide-state](steps/phase-12/02b-show-hide-state.md) | done | a23dbe9 |
| [03-voice-timing](steps/phase-12/03-voice-timing.md) | done | e54928b |
| [03b-op-zero](steps/phase-12/03b-op-zero.md) | done | a9e6a07 |
| [04-eval-v6](steps/phase-12/04-eval-v6.md) | done | 4fc3fac |
| [05-phase12-gate](steps/phase-12/05-phase12-gate.md) | done | 05e1497 |
