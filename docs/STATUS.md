# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-24/02-count-motion](steps/phase-24/02-count-motion.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23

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
| 20 | Covered words, fixed | 3 | done |
| 21 | Agents that keep the scene | 3 | done |
| 22 | The note, checked offline | 3 | done |
| 23 | The note, live | 2 | done |
| 24 | Numbers that count | 3 | active |

## Phase 23 — The note, live

| Step | State | Commit |
| --- | --- | --- |
| [01-note-live](steps/phase-23/01-note-live.md) | done | 0fb7adb |
| [02-phase23-gate](steps/phase-23/02-phase23-gate.md) | done | 2db7955 |

## Phase 24 — Numbers that count

| Step | State | Commit |
| --- | --- | --- |
| [01-counter-count](steps/phase-24/01-counter-count.md) | done | 0ae2f3f |
| [02-count-motion](steps/phase-24/02-count-motion.md) | pending | |
| [03-phase24-gate](steps/phase-24/03-phase24-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-24/01-counter-count — done (0ae2f3f)
- What exists: tools/counter-count.mjs (`counters()`, `scan()`, `agentScan()`), evals/COUNTER-NOTES.md.
- Result: 74 of 821 answers fake a counter; one counting line would save 3.18 % of answer tokens (bar: 1 %); 10 answers stack numbers that show at once, none warned.
- Next step will use: src/parse.js MOTIONS, src/compile.js text output and motionCss, decodeModel/domToModel for the format, ai/SYSTEM_PROMPT.md (1,298 tokens). Open: stacked texts at one place are not a covered-text warning. Left: none.

### phase-23/02-phase23-gate — done (2db7955)
- What exists: report docs/reports/2026-12-17-phase-23.md, 0.24.0, phase-24 step files (count faked counters, a `count` motion only if it pays, gate).
- Next step will use: evals/responses, evals/agent*, the bench token counter, src/parse.js text shapes. Left: none.

### phase-23/01-note-live — done (0fb7adb)
- What exists: evals/agent-v6b complete (3 Gemini runs, judged), note-replay counts (fires in 3 of 21, 2 grew after it), compiler fix for keyframes at the reel's end (`clipEnd()` in src/compile.js, D-057) and its warning, test in test/compile.test.js.
- Result: all three runs end on the whole scene, no warnings; judge login 3.67 (v6: 2), steps 4, progress 2.67 (the low score was the keyframe fault). Spend $0.17.
- Next step will use: evals/AGENT-V6-NOTES.md, bench/AGENT.md for the report. Left: none.
