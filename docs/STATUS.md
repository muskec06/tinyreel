# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-16/03-phase16-gate](steps/phase-16/03-phase16-gate.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15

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
| 16 | Edits, measured | 3 | active |

## Phase 15 — Show what models make

| Step | State | Commit |
| --- | --- | --- |
| [01-models-page](steps/phase-15/01-models-page.md) | done | 5cf9692 |
| [02-claims-check](steps/phase-15/02-claims-check.md) | done | 22518c8 |
| [03-phase15-gate](steps/phase-15/03-phase15-gate.md) | done | 87d9862 |

## Phase 16 — Edits, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-edit-eval](steps/phase-16/01-edit-eval.md) | done | 183cd09 |
| [02-edit-showcase](steps/phase-16/02-edit-showcase.md) | done | 87969db |
| [03-phase16-gate](steps/phase-16/03-phase16-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-16/02-edit-showcase — done (87969db)
- What exists: docs/EDITS.md (tools/edits-page.mjs `--write/--check/--stills`, 60 stills on Pages in media/edits/), tools/poster-stills.mjs (shared with models-page), README edit paragraph + heading "Editing changes a line or two" (was "one-line"), checked by readme-numbers.
- Seen in stills: Haiku's Q5 edit left the old arrow pointing at Q4; GPT's dark page hides the dark phone frame. The checks do not catch layout follow-ups like these.
- Left: none.

### phase-16/01-edit-eval — done (183cd09)
- What exists: tools/edit-eval.mjs (`scoreEdit`, `scoreAll`, `lineDiff`, `--self`, `--live`, `--write`, `--check`), evals/edits.jsonl (12 cases, regex/voice checks), evals/edits/ (4 models), bench/EDIT.md, evals/EDIT-NOTES.md.
- Result: 48/48 landed, median 2 lines rewritten, 1 new warning (Gemini voice overlap). Spend $0.25; README total $8.99 (readme-numbers counts evals/edits).
- Decision: D-050 whole-reel answers, no diff form. Next step will use: bench/EDIT.md, `scoreAll()`, tools/models-page.mjs (stills pattern), tools/readme-numbers.mjs.
- Left: none.

### phase-15/03-phase15-gate — done (87d9862)
- What exists: report docs/reports/2026-12-17-phase-15.md, 0.16.0, phase-16 step files (edit eval, edit showcase, gate).
- Next step will use: examples/agent-edit.reel as a model case, tools/eval.mjs (OpenRouter, `--max-usd`), tools/readme-numbers.mjs.
- Decision: phase 16 measures the README edit claim (one hand-made example so far). Left: none.
