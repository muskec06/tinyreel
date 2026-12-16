# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-11/04-warnings-table](steps/phase-11/04-warnings-table.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
**Finished phases:** 0, 1, 2, 3, 4, 5 (5/04 release waits for the owner), 6, 7, 8, 9, 10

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
| 11 | Voices that fit | 5 | active |

## Phase 10 — Catch what frames catch

| Step | State | Commit |
| --- | --- | --- |
| [01-off-frame-text](steps/phase-10/01-off-frame-text.md) | done | c87d6a2 |
| [02-empty-frame](steps/phase-10/02-empty-frame.md) | done | 147b0b9 |
| [03-rescore](steps/phase-10/03-rescore.md) | done | 7e84a4d |
| [04-package-check](steps/phase-10/04-package-check.md) | done | e7ef70a |
| [05-phase10-gate](steps/phase-10/05-phase10-gate.md) | done | 2f4b601 |

## Phase 11 — Voices that fit

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-past-end](steps/phase-11/01-voice-past-end.md) | done | 8a2cc85 |
| [02-overlap-sizes](steps/phase-11/02-overlap-sizes.md) | done (kept 0.5 s) | 721e697 |
| [03-agent-eval-v3](steps/phase-11/03-agent-eval-v3.md) | done | 56830f6 |
| [04-warnings-table](steps/phase-11/04-warnings-table.md) | pending | |
| [05-phase11-gate](steps/phase-11/05-phase11-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-11/03-agent-eval-v3 — done (56830f6)
- What exists: evals/agent-v3 (18 runs, judged), bench/AGENT.md third table, evals/AGENT-V3-NOTES.md; `lint: true` compile option (no MDCT) used by warning-counts (49 s → 2 s)
- Result: build-only 4.38 vs frames 4.04 (noise: no anchor fix fired); phase-9 GPT cut-off scenes re-judged with today's compiler 2.67 → 4.56 (= frames)
- Spend $0.66 (total $7.65) · check.sh already calls warning-counts --check; bench/WARNINGS.md written here so check stays green (step 04 finishes it)

### phase-11/02-overlap-sizes — done, limit kept (721e697)
- Measured: `node tools/warning-counts.mjs --sizes`: 80 overlaps > 0.5 s (25 ≤ 0.75, 43 ≤ 1, 61 ≤ 1.5); five 0.55–0.8 s cases read in context
- Decision: D-043, keep 0.5 s (cascade would break voice-to-motion sync); "Tried and rejected" updated; no compiler change
- Next: phase-11/03 agent eval v3 (cap $1)

### phase-11/01-voice-past-end — done (8a2cc85)
- What exists: `compile()` wraps `compileOnce()`; a late voice (≤ LATE_VOICE = 1.5 s) rewrites the reel/last part length and compiles again with voiceCache reuse; note on the voice line; tests in voice/compile tests (D-042)
- Measured: overshoots 15 ≤ 0.25 s, 41 ≤ 1 s, 45 ≤ 1.5 s of 49; short clean 395 → 409
- Gallery: app-tap's Piper voice ended 0.08 s late → example now 7.4 s, rebuilt; stills refs updated · Next: phase-11/02 overlaps
