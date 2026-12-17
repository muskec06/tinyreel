# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-20/01-agent-cover-fix](steps/phase-20/01-agent-cover-fix.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19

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
| 9 | Share and check | 5 | done |
| 10 | Catch what frames catch | 5 | done |
| 11 | Voices that fit | 5 | done |
| 12 | Fewer warnings left | 7 | done |
| 13 | Silent mistakes | 4 | done |
| 14 | Fixes in the loop | 3 | done |
| 15 | Show what models make | 3 | done |
| 16 | Edits, measured | 3 | done |
| 17 | Edits that follow through | 3 | done |
| 18 | Today's prompt, measured | 3 | done |
| 19 | Shapes on top of words | 3 | done |
| 20 | Covered words, fixed | 3 | active |

## Phase 19 — Shapes on top of words

| Step | State | Commit |
| --- | --- | --- |
| [01-overlap-count](steps/phase-19/01-overlap-count.md) | done | ca1b97f |
| [02-overlap-warning](steps/phase-19/02-overlap-warning.md) | done | 60c88cd |
| [03-phase19-gate](steps/phase-19/03-phase19-gate.md) | done | e2e4e77 |

## Phase 20 — Covered words, fixed

| Step | State | Commit |
| --- | --- | --- |
| [01-agent-cover-fix](steps/phase-20/01-agent-cover-fix.md) | pending | |
| [02-cover-hint](steps/phase-20/02-cover-hint.md) | pending | |
| [03-phase20-gate](steps/phase-20/03-phase20-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-19/03-phase19-gate — done (e2e4e77)
- What exists: report docs/reports/2026-12-17-phase-19.md, 0.20.0, phase-20 step files (agent fix runs, prompt hint if it pays, gate).
- Next step will use: tools/agent-eval.mjs `--plain` (as evals/agent-v4), bench/AGENT.md, tools/poster-stills.mjs.
- Left: none.

### phase-19/02-overlap-warning — done (60c88cd)
- What exists: src/compile.js `coverText()` (D-053), test, warning kind covers-text in tools/warning-counts.mjs, README sentences checked by readme-numbers (long videos clean, covers-text count).
- Result: 106 of 110 warned pairs confirmed by the browser count, 76 % of browser pairs found; no example warns. Clean answers: v8 66/80, long 27/30.
- Compare script: compile each answer and match warnings to `overlap-count --json` pairs (kept in OVERLAP-NOTES.md as numbers only). Left: none.

### phase-19/01-overlap-count — done (ca1b97f)
- What exists: tools/overlap-count.mjs (browser, `--min`, `--json`; boxes per line, typed text after typing), evals/OVERLAP-NOTES.md.
- Result: 140 pairs in 62/752 scenes, none in examples; 17 of 20 sampled pairs are mistakes (icons at a row's left on centred text, number badges on titles, crossfading labels).
- Decision: measured in the browser rather than estimated, so it is ground truth for a compiler estimate. Next step will use: the JSON (`--json`) to compare a compiler-side warning against it; src/compile.js `textLines`.
- Left: none.
