# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-12/03-voice-timing](steps/phase-12/03-voice-timing.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11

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
| 12 | Fewer warnings left | 5 | active |

## Phase 11 — Voices that fit

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-past-end](steps/phase-11/01-voice-past-end.md) | done | 8a2cc85 |
| [02-overlap-sizes](steps/phase-11/02-overlap-sizes.md) | done (kept 0.5 s) | 721e697 |
| [03-agent-eval-v3](steps/phase-11/03-agent-eval-v3.md) | done | 56830f6 |
| [04-warnings-table](steps/phase-11/04-warnings-table.md) | done | 9f42fe7 |
| [05-phase11-gate](steps/phase-11/05-phase11-gate.md) | done | 2a984c4 |

## Phase 12 — Fewer warnings left

| Step | State | Commit |
| --- | --- | --- |
| [01-color-chain](steps/phase-12/01-color-chain.md) | done | 4b8dd5f |
| [02-poster-pick](steps/phase-12/02-poster-pick.md) | done | 733a9d8 |
| [02b-show-hide-state](steps/phase-12/02b-show-hide-state.md) | done | a23dbe9 |
| [03-voice-timing](steps/phase-12/03-voice-timing.md) | pending | |
| [04-eval-v6](steps/phase-12/04-eval-v6.md) | pending | |
| [05-phase12-gate](steps/phase-12/05-phase12-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-12/02b-show-hide-state — done (a23dbe9)
- What exists: `switches()` in compile.js; author show/hide on one id → one opacity wrapper, last switch wins (D-046); parse marks part-made show/hide `part: true` (separate gate); emptyPoster uses the same model.
- Result: empty-poster answers 9 → 5; the qwen countdown that was blank now plays 3-2-1-Go. Gallery byte-identical.
- Open: `op=0` on a shape plus `fade 0..1` stays invisible (op multiplies; 2 gemini jingles). Candidate for a later step.

### phase-12/02-poster-pick — done (733a9d8)
- What exists: emptyPoster picks the poster when none is set (D-045), names a better time when poster= is set, and warns "nothing is visible at any time".
- Found: 45 of 485 answers write `hide x 0s … show x 1s` on one id; show/hide multiply (one opacity wrapper each), so x never shows. New step 02b makes them a state.
- Run: `node tools/warning-counts.mjs --show empty-poster` · Left: none.

### phase-12/01-color-chain — done (4b8dd5f)
- What exists: `color` lines on one id+property chain into one keyframe animation (D-044); overlap warning "still changing"; prompt line shortened (1,299 tokens).
- Next step will use: bench/WARNINGS.md (second-color 6 → 0). Run: `node tools/warning-counts.mjs --show second-color`.
- Open: none. Left: none.
