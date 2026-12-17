# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-22/01-note-replay](steps/phase-22/01-note-replay.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21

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
| 22 | The note, checked offline | 3 | active |

## Phase 21 — Agents that keep the scene

| Step | State | Commit |
| --- | --- | --- |
| [01-build-history](steps/phase-21/01-build-history.md) | done | c32020d |
| [02-dropped-note](steps/phase-21/02-dropped-note.md) | done | cb1caaa |
| [03-phase21-gate](steps/phase-21/03-phase21-gate.md) | done | 0fad57f |

## Phase 22 — The note, checked offline

| Step | State | Commit |
| --- | --- | --- |
| [01-note-replay](steps/phase-22/01-note-replay.md) | pending | |
| [02-note-threshold](steps/phase-22/02-note-threshold.md) | pending | |
| [03-phase22-gate](steps/phase-22/03-phase22-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-21/03-phase21-gate — done (0fad57f)
- What exists: report docs/reports/2026-12-17-phase-21.md, 0.22.0, phase-22 step files (offline replay of the drop note, threshold only if needed, gate).
- Next step will use: bin/tinyreel-mcp.js `dropped()`, evals/agent-v6*/ `holds`, bench/AGENT.md. Open: OpenRouter credit is used up (owner). Left: none.

### phase-21/02-dropped-note — done (cb1caaa)
- What exists: bin/tinyreel-mcp.js `dropped()` + per-name last build; note in build result; test in test/mcp.test.js; AGENTS.md step 4; D-055; evals/agent-v6b (one run).
- Result: Gemini login built tests (4 → 2 → 3 shapes), then the full scene (23 shapes) after the note. Progress/steps re-runs stopped: OpenRouter credit is used up (not judged).
- Next step will use: bench/AGENT.md, evals/AGENT-V6-NOTES.md for the gate report. Open: more live evals need OpenRouter credit (owner). Left: none.

### phase-21/01-build-history — done (c32020d)
- What exists: tools/agent-eval.mjs keeps `reels` and `holds` (`holds()`: shapes, voices, text chars) per build; evals/agent-v6 (18 runs, judged); bench/AGENT.md phase-21 section; evals/AGENT-V6-NOTES.md.
- Result: 1 large drop in 18 runs (Gemini login: 11 shapes → 1, test scene left at the turn limit), the same brief and model as phase 20's: two runs in all.
- Next step will use: bin/tinyreel-mcp.js build tool (session state), test/mcp.test.js, AGENTS.md step 4. Left: none.
