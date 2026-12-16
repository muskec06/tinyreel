# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-12/01-color-chain](steps/phase-12/01-color-chain.md) · owner, last: [phase-5/04-release](steps/phase-5/04-release.md) (npm publish, tags, launch)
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
| [01-color-chain](steps/phase-12/01-color-chain.md) | pending | |
| [02-poster-pick](steps/phase-12/02-poster-pick.md) | pending | |
| [03-voice-timing](steps/phase-12/03-voice-timing.md) | pending | |
| [04-eval-v6](steps/phase-12/04-eval-v6.md) | pending | |
| [05-phase12-gate](steps/phase-12/05-phase12-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
- Wildcard ids `fade q-*`: 0.24 % of answer tokens beyond stagger, below the 1 % bar (D-036).

## Handoff notes (last 3)

### phase-11/05-phase11-gate — done (2a984c4)
- What exists: docs/reports/2026-12-16-phase-11.md, CHANGELOG/package/CITATION 0.12.0, PROJECT §5 phase 12, docs/steps/phase-12/01..05; release step lists v0.2.0 … v0.12.0
- Decision: phase 12 goes after the warnings left in bench/WARNINGS.md; release stays with the owner, last

### phase-11/04-warnings-table — done (9f42fe7)
- What exists: bench/WARNINGS.md (`warning-counts --write`), `--check` in check.sh and CI (2 s with `lint: true`); README links it
- Now: 540 of 552 answers compile; voice overlaps 10 %, empty poster 1.9 %, second color 1.1 %, late voice 0.7 %, off-frame 0
- Run after any compiler change: `node tools/warning-counts.mjs --write` · Next: phase-11/05 gate

### phase-11/03-agent-eval-v3 — done (56830f6)
- What exists: evals/agent-v3 (18 runs, judged), bench/AGENT.md third table, evals/AGENT-V3-NOTES.md; `lint: true` compile option (no MDCT) used by warning-counts (49 s → 2 s)
- Result: build-only 4.38 vs frames 4.04 (noise: no anchor fix fired); phase-9 GPT cut-off scenes re-judged with today's compiler 2.67 → 4.56 (= frames)
- Spend $0.66 (total $7.65) · check.sh already calls warning-counts --check; bench/WARNINGS.md written here so check stays green (step 04 finishes it)
