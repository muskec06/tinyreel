# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-18/02-newest-run](steps/phase-18/02-newest-run.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17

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
| 18 | Today's prompt, measured | 3 | active |

## Phase 17 — Edits that follow through

| Step | State | Commit |
| --- | --- | --- |
| [01-edit-judge](steps/phase-17/01-edit-judge.md) | done | 301251f |
| [02-follow-fix](steps/phase-17/02-follow-fix.md) | done | 98318d4 |
| [03-phase17-gate](steps/phase-17/03-phase17-gate.md) | done | b932432 |

## Phase 18 — Today's prompt, measured

| Step | State | Commit |
| --- | --- | --- |
| [01-eval-v8](steps/phase-18/01-eval-v8.md) | done | efd817c |
| [02-newest-run](steps/phase-18/02-newest-run.md) | pending | |
| [03-phase18-gate](steps/phase-18/03-phase18-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-18/01-eval-v8 — done (efd817c)
- What exists: evals/responses/*@v8 (80 answers), bench/EVAL.md and bench/WARNINGS.md rewritten, evals/NOTES.md "v8".
- Result: 77/80 compile, 73 clean (v7 78/72); 427 tokens a scene. No regression from the trimmed prompt; no answer used `trend=` (no brief asks for one).
- Run: a full four-model run takes > 30 min (Qwen thinks long): start it in the background and rerun the same command for the rest. Next step will use: tools/models-page.mjs `TAG`, tools/readme-numbers.mjs `clean()`.
- Left: none.

### phase-17/03-phase17-gate — done (b932432)
- What exists: report docs/reports/2026-12-17-phase-17.md, 0.18.0, phase-18 step files (eval v8, pages on v8, gate).
- Next step will use: tools/eval.mjs `--live --tag v8`, tools/warning-counts.mjs, tools/svg-check.mjs, tools/models-page.mjs `TAG`.
- Left: none.

### phase-17/02-follow-fix — done (98318d4)
- What exists: chart `trend=` (src/parse.js `chartParts`, D-051), draw on dashed shapes via mask (src/compile.js `render`, D-052), tools/svg-check.mjs (`repeatedAttribute`, check.sh, CI), frozen edit bases evals/edit-bases/, cases trend-q5/trend-orange, prompt 1,299 tokens.
- Result: trend-q5 judged 5,5,5,5 (data-q5 was 2,2,2,3). 18 saved scenes that never opened now do. Spend $9.36.
- Next step will use: bench/EDIT.md, evals/EDIT-NOTES.md for the report. Left: none.
