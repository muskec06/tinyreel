# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-3/01-prompt-timing](steps/phase-3/01-prompt-timing.md)
**Finished phases:** 0, 1, 2

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | active |

## Phase 2 — Scenarios

| Step | State | Commit |
| --- | --- | --- |
| [01-encoder-presets](steps/phase-2/01-encoder-presets.md) | done | 335de72 |
| [02-multilingual](steps/phase-2/02-multilingual.md) | done | fc43f94 |
| [03-icons-and-images](steps/phase-2/03-icons-and-images.md) | done | de7372b |
| [04a-eval-harness](steps/phase-2/04a-eval-harness.md) | done | 8f0a728 |
| [04b-live-eval](steps/phase-2/04b-live-eval.md) | done | e6864b9 |
| [05-phase2-gate](steps/phase-2/05-phase2-gate.md) | done | 54e1bcf |

## Phase 3 — Integrations

| Step | State | Commit |
| --- | --- | --- |
| [01-prompt-timing](steps/phase-3/01-prompt-timing.md) | pending | |
| [02-mcp-server](steps/phase-3/02-mcp-server.md) | pending | |
| [03-3d-shots](steps/phase-3/03-3d-shots.md) | pending (ask owner) | |
| [04-music](steps/phase-3/04-music.md) | pending | |
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-2/05-phase2-gate — done (54e1bcf)
- What exists: docs/reports/2026-12-16-phase-2.md, CHANGELOG + package + CITATION 0.3.0, docs/steps/phase-3/01..05, PROJECT §5 phase 3 updated
- Owner: push tags `git tag -a v0.3.0 54e1bcf -m 0.3.0 && git push origin v0.3.0` (and v0.2.0 on 4cb6be5); npm publish decision
- Decision: phase 3 starts with the prompt timing fix the eval found (cheap, measurable)

### phase-2/04b-live-eval — done (e6864b9)
- What exists: `tools/eval.mjs --live --model <ids> --max-usd N` (OpenRouter, key proxy-injected; NODE_USE_ENV_PROXY=1), evals/responses/<model>/ (8 models, answers + usage.json), bench/EVAL.md, README paragraph
- Numbers: 151/160 compile; Claude Haiku/Sonnet/Opus 5.5 and GPT-6.2 Sol 20/20; total $1.66
- Decision: D-018; empty answers (thinking ran out at 8,000 tokens) are saved and score as failures
- Idea for a later step: 46 of 67 warnings are overlapping voices; the prompt never says a word takes ~0.36 s
- Left: 05 phase-2 gate

