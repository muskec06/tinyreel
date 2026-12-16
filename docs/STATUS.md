# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-4/01-weak-model-errors](steps/phase-4/01-weak-model-errors.md)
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
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | done | (this commit) |

## Phase 4 — Reach

| Step | State | Commit |
| --- | --- | --- |
| [01-weak-model-errors](steps/phase-4/01-weak-model-errors.md) | pending | |
| [02-npm-package](steps/phase-4/02-npm-package.md) | pending (owner) | |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | pending | |
| [04-transients](steps/phase-4/04-transients.md) | pending | |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-3/05-phase3-gate — done
- What exists: docs/reports/2026-12-16-phase-3.md, CHANGELOG/package/CITATION 0.4.0, PROJECT §5 phase 4, docs/steps/phase-4/01..05
- Owner: `git tag -a v0.4.0 <this commit> -m 0.4.0 && git push origin v0.4.0` (and v0.2.0 4cb6be5, v0.3.0 54e1bcf); npm publish decision (phase-4/02)

### phase-3/03-3d-shots — done (5907d8c)
- What exists: tools/shot3d.mjs (`renderShot`, `shotSvg`, `tidyFrame`; --mode raster|vector), `shot id x,y WxH "f.shot.svg" [at=] [loop]` (frame strip + steps()), examples/atom.t3 → atom.shot.svg → atom-3d.reel, loaders in CLI/gallery/MCP/playground
- Numbers: raster (WebP 0.6–0.7) 33–48 KB/s at 12 fps; vector 8 KB/s for a cube but 208–530 KB/s for the atom
- Decision: D-022 (owner said tinythree may be used; devDeps three + tinythree from GitHub, both MIT)
- Open: shot files are made locally (not in CI); `shot` is not in SYSTEM_PROMPT (agents: AGENTS.md)

