# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-15/01-models-page](steps/phase-15/01-models-page.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10, 11, 12, 13, 14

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
| 15 | Show what models make | 3 | active |

## Phase 14 — Fixes in the loop

| Step | State | Commit |
| --- | --- | --- |
| [01-agent-voice-fix](steps/phase-14/01-agent-voice-fix.md) | done | 86102ac |
| [02-voice-lane](steps/phase-14/02-voice-lane.md) | done | 0fc8285 |
| [03-phase14-gate](steps/phase-14/03-phase14-gate.md) | done | 4f69ef6 |

## Phase 15 — Show what models make

| Step | State | Commit |
| --- | --- | --- |
| [01-models-page](steps/phase-15/01-models-page.md) | pending | |
| [02-claims-check](steps/phase-15/02-claims-check.md) | pending | |
| [03-phase15-gate](steps/phase-15/03-phase15-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).
- `move` lines as one timeline (like fades): 56 answers use several moves on one id as steps from where the shape is (shakes, loops), which adding offsets already does (phase 13 report).

## Handoff notes (last 3)

### phase-14/03-phase14-gate — done (4f69ef6)
- What exists: report docs/reports/2026-12-17-phase-14.md, 0.15.0, phase-15 step files (models-page, claims-check, gate).
- Next step will use: tools/language-stills.mjs (Pages stills pattern) and tools/share.mjs. Open: release (owner, last).

### phase-14/02-voice-lane — done (0fc8285)
- What exists: playground `#lane` + `lane()` (bars from `r.voices[].abs`, red from overlap warnings, click → selectLine); tools/playground-still.mjs checks bars = say lines and the click.
- Run: `node tools/playground-still.mjs passwords -o /tmp/pg.png` (9 voices). Left: none.

### phase-14/01-agent-voice-fix — done (86102ac)
- What exists: evals/agent-v4 (9 build-only runs: Haiku, GPT-6.2 Sol, Gemini × request, steps, timeline), AGENT-V4-NOTES.md, bench/AGENT.md section; agent-eval `--plain`, `overlaps` per build.
- Result: all end clean; 2 runs had 2 overlaps each, fixed in one rebuild by moving times; 1 run used `say +` from the start. No measurable change vs phase 11. Spend $0.25 (total $8.80). README unchanged (result not clear).
- Left: none.
