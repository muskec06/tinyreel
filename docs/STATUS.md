# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-4/04-transients](steps/phase-4/04-transients.md) (02 npm waits for the owner)
**Finished phases:** 0, 1, 2, 3

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | active |

## Phase 3 — Integrations

| Step | State | Commit |
| --- | --- | --- |
| [01-prompt-timing](steps/phase-3/01-prompt-timing.md) | done | 7e2c397 |
| [02-mcp-server](steps/phase-3/02-mcp-server.md) | done | 753ba74 |
| [03-3d-shots](steps/phase-3/03-3d-shots.md) | done | 5907d8c |
| [04-music](steps/phase-3/04-music.md) | done | 7097c68 |
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | done | 8c574b1 |

## Phase 4 — Reach

| Step | State | Commit |
| --- | --- | --- |
| [01-weak-model-errors](steps/phase-4/01-weak-model-errors.md) | done | 36fd6a0 |
| [02-npm-package](steps/phase-4/02-npm-package.md) | pending (owner) | |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | done | 1b5eb5c |
| [04-transients](steps/phase-4/04-transients.md) | pending | |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-4/03-playground-3d-and-langs — done (1b5eb5c)
- What exists: `langsOf`/`syncLangs` + #lang select (hidden unless langs=), per-language voice caches from docs/gallery/<n>.<lang>.svg, shot loader for examples/, help lists icon image shot drums
- Verified with Playwright: greeting en/tr/de switches (Merhaba shown), atom-3d plays its shot, no page errors

### phase-4/01-weak-model-errors — done (36fd6a0)
- What exists: one-color `color`, swapped sound args, `say t en="…"`; eval `--max-tokens`; v3 run of DeepSeek/Gemini Flash/Llama/Qwen ($0.44)
- Numbers: those four 69 → 73 of 80 valid (Qwen 3.8 Flash 15 → 20); v1 answers re-scored 152 → 154 of 160; all evals $3.74
- Decision: D-023 · Open: Llama 4 Maverick still 16/20 (duplicate ids, bad ids)

### phase-3/05-phase3-gate — done (8c574b1)
- What exists: docs/reports/2026-12-16-phase-3.md, CHANGELOG/package/CITATION 0.4.0, PROJECT §5 phase 4, docs/steps/phase-4/01..05
- Owner: `git tag -a v0.4.0 8c574b1 -m 0.4.0 && git push origin v0.4.0` (and v0.2.0 4cb6be5, v0.3.0 54e1bcf); npm publish decision (phase-4/02)

