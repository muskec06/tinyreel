# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-3/02-mcp-server](steps/phase-3/02-mcp-server.md)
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
| [01-prompt-timing](steps/phase-3/01-prompt-timing.md) | done | 7e2c397 |
| [02-mcp-server](steps/phase-3/02-mcp-server.md) | pending | |
| [03-3d-shots](steps/phase-3/03-3d-shots.md) | pending (ask owner) | |
| [04-music](steps/phase-3/04-music.md) | pending | |
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-3/01-prompt-timing — done (7e2c397)
- What exists: prompt line "about 0.4 s per word" (1,287 tokens), lenient `fade`/`scale` (one value / one time), `eval.mjs --tag`, prompt hash in usage.json, evals/system-prompts/v1.md v2.md, evals/NOTES.md
- Numbers: warnings 77 → 41; Claude 5.5 x3 + GPT-6.2 Sol clean 63 → 73 of 80; compile 152 → 147 of 160 (7 empty answers from thinking models at 8,000 tokens); spent $3.30 in all
- Decision: D-019
- Open: Llama/Qwen still write `color id 1s #b` (one color) and duplicate ids; max_tokens could rise for thinking models

### phase-2/05-phase2-gate — done (54e1bcf)
- What exists: docs/reports/2026-12-16-phase-2.md, CHANGELOG + package + CITATION 0.3.0, docs/steps/phase-3/01..05, PROJECT §5 phase 3 updated
- Owner: push tags `git tag -a v0.3.0 54e1bcf -m 0.3.0 && git push origin v0.3.0` (and v0.2.0 on 4cb6be5); npm publish decision
- Decision: phase 3 starts with the prompt timing fix the eval found (cheap, measurable)

