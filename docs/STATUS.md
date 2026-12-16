# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-10/04-package-check](steps/phase-10/04-package-check.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9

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
| 10 | Catch what frames catch | 5 | active |

## Phase 9 — Share and check

| Step | State | Commit |
| --- | --- | --- |
| [01-share-links](steps/phase-9/01-share-links.md) | done | 3c6cbc7 |
| [02-wildcards](steps/phase-9/02-wildcards.md) | done (not added) | 72800b9 |
| [03-agent-quality](steps/phase-9/03-agent-quality.md) | done | 596952c |
| [04-playground-errors](steps/phase-9/04-playground-errors.md) | done | fd433e7 |
| [05-phase9-gate](steps/phase-9/05-phase9-gate.md) | done | 9140848 |

## Phase 10 — Catch what frames catch

| Step | State | Commit |
| --- | --- | --- |
| [01-off-frame-text](steps/phase-10/01-off-frame-text.md) | done | c87d6a2 |
| [02-empty-frame](steps/phase-10/02-empty-frame.md) | done | 147b0b9 |
| [03-rescore](steps/phase-10/03-rescore.md) | done | 7e84a4d |
| [04-package-check](steps/phase-10/04-package-check.md) | pending | |
| [05-phase10-gate](steps/phase-10/05-phase10-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-10/03-rescore — done (7e84a4d)
- Found: off-frame text hit 99 texts in 23 answers, nearly all long videos (titles at x≈40 left centred; rendered GPT tutorial: "01 Edit a file" cut off)
- Changed: offFrame() anchors such texts (anchor=start/end + note) when they then fit; gallery unchanged; tests updated (D-040)
- Re-scored, no spend: short clean 404 → 395 (empty posters), long 30 → 30; EVAL.md, AGENT.md, NOTES, README rewritten · Next: phase-10/04 package check

### phase-10/02-empty-frame — done (147b0b9)
- What exists: `emptyPoster()` in src/compile.js; "no shapes" warning; tests in test/compile.test.js; LANGUAGE.md `sub` block got an icon
- Measured (tools/warning-counts.mjs): 10 saved answers + 1 agent run; 4 rendered and checked, 3 empty; the 4th (poster on a part boundary) led to the 0.05 s look-back · Decision: D-039
- Next: phase-10/03 re-score (EVAL.md / AGENT.md not rewritten yet)

### phase-10/01-off-frame-text — done (c87d6a2)
- What exists: `offFrame()` in src/compile.js (uses textLines; left/right/top/bottom, anchor hint); test in test/compile.test.js; tools/warning-counts.mjs (warning kinds over saved answers + agent runs, `--show kind`)
- Measured: 23 of 523 compiling answers warn (mostly GPT titles at x≈30–90); gallery and LANGUAGE.md: none · Decision: D-038
- Next: phase-10/02 empty poster (warning-counts already has the `empty-poster` kind)
