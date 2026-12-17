# Phase 13 handoffs (older)

### phase-13/01-never-seen — done (ba70ba4)
- What exists: `showing(ast, chains)` per-shape levels; `neverSeen()` warning (kind `never-seen` in warning-counts); `opacityChains()` makes fade/show/hide on one id one timeline (D-048, replaces D-046/D-047); parse marks part transition fades `part: true`.
- Result: never-seen 26 → 4 answers, empty poster 4 → 2; gallery bytes changed (one animation less per fade-in/out shape), stills match. Prompt line 40 rewritten (1,299 tokens).
- Left: none.

### phase-13/02-say-after — done (b585add)
- What exists: `say +0.3s` (parse stores `after`; the compile sound loop sets `at` from the last voice's end, floor = part start) (D-049); overlap warning suggests it; LANGUAGE say block shows it; AGENTS step 4.
- Data: 40 of 83 overlapping voices start at no motion. Prompt 1,297 tokens (cut: easing default, "End before the reel.", "(opacity)").
- Next step will use: eval v7 counts `say +` use and overlaps. Left: none.

### phase-13/03-eval-v7 — done (f7e2ce2)
- What exists: evals/responses/*@v7, EVAL.md, WARNINGS.md, NOTES v7, README eval paragraph (v6 71, v7 72 of 80; total $8.55).
- Result: 0 of 80 answers use `say +`; overlaps 4 → 6 (noise). Gemini hit the $0.25 cap at 19; one answer run again ($0.02). Spend $0.44.
- Open: whether agents use `say +` when fixing an overlap (needs an agent run). Left: none.

## Phase 13 — Silent mistakes

| Step | State | Commit |
| --- | --- | --- |
| [01-never-seen](steps/phase-13/01-never-seen.md) | done | ba70ba4 |
| [02-say-after](steps/phase-13/02-say-after.md) | done | b585add |
| [03-eval-v7](steps/phase-13/03-eval-v7.md) | done | f7e2ce2 |
| [04-phase13-gate](steps/phase-13/04-phase13-gate.md) | done | 36c6100 |

### phase-13/04-phase13-gate — done (36c6100)
- What exists: report docs/reports/2026-12-17-phase-13.md, 0.14.0, phase-14 step files (agent-voice-fix, voice-lane, gate).
- Next step will use: tools/agent-eval.mjs `--dir evals/agent-v4`. Open: release (owner, last).
