# Phase 11 handoffs (older)

### phase-11/01-voice-past-end — done (8a2cc85)
- What exists: `compile()` wraps `compileOnce()`; a late voice (≤ LATE_VOICE = 1.5 s) rewrites the reel/last part length and compiles again with voiceCache reuse; note on the voice line; tests in voice/compile tests (D-042)
- Measured: overshoots 15 ≤ 0.25 s, 41 ≤ 1 s, 45 ≤ 1.5 s of 49; short clean 395 → 409
- Gallery: app-tap's Piper voice ended 0.08 s late → example now 7.4 s, rebuilt; stills refs updated · Next: phase-11/02 overlaps

### phase-11/02-overlap-sizes — done, limit kept (721e697)
- Measured: `node tools/warning-counts.mjs --sizes`: 80 overlaps > 0.5 s (25 ≤ 0.75, 43 ≤ 1, 61 ≤ 1.5); five 0.55–0.8 s cases read in context
- Decision: D-043, keep 0.5 s (cascade would break voice-to-motion sync); "Tried and rejected" updated; no compiler change
- Next: phase-11/03 agent eval v3 (cap $1)

### phase-11/03-agent-eval-v3 — done (56830f6)
- What exists: evals/agent-v3 (18 runs, judged), bench/AGENT.md third table, evals/AGENT-V3-NOTES.md; `lint: true` compile option (no MDCT) used by warning-counts (49 s → 2 s)
- Result: build-only 4.38 vs frames 4.04 (noise: no anchor fix fired); phase-9 GPT cut-off scenes re-judged with today's compiler 2.67 → 4.56 (= frames)
- Spend $0.66 (total $7.65) · check.sh already calls warning-counts --check; bench/WARNINGS.md written here so check stays green (step 04 finishes it)

### phase-11/05-phase11-gate — done (2a984c4)
- What exists: docs/reports/2026-12-16-phase-11.md, CHANGELOG/package/CITATION 0.12.0, PROJECT §5 phase 12, docs/steps/phase-12/01..05; release step lists v0.2.0 … v0.12.0
- Decision: phase 12 goes after the warnings left in bench/WARNINGS.md; release stays with the owner, last

### phase-11/04-warnings-table — done (9f42fe7)
- What exists: bench/WARNINGS.md (`warning-counts --write`), `--check` in check.sh and CI (2 s with `lint: true`); README links it
- Now: 540 of 552 answers compile; voice overlaps 10 %, empty poster 1.9 %, second color 1.1 %, late voice 0.7 %, off-frame 0
- Run after any compiler change: `node tools/warning-counts.mjs --write` · Next: phase-11/05 gate

## Phase 11 — Voices that fit

| Step | State | Commit |
| --- | --- | --- |
| [01-voice-past-end](steps/phase-11/01-voice-past-end.md) | done | 8a2cc85 |
| [02-overlap-sizes](steps/phase-11/02-overlap-sizes.md) | done (kept 0.5 s) | 721e697 |
| [03-agent-eval-v3](steps/phase-11/03-agent-eval-v3.md) | done | 56830f6 |
| [04-warnings-table](steps/phase-11/04-warnings-table.md) | done | 9f42fe7 |
| [05-phase11-gate](steps/phase-11/05-phase11-gate.md) | done | 2a984c4 |
