# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-4/02-npm-package](steps/phase-4/02-npm-package.md) — waiting for the owner (npm name/account); then 05 gate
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
| [02-npm-package](steps/phase-4/02-npm-package.md) | partial (owner) | f1448c7 |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | done | 1b5eb5c |
| [04-transients](steps/phase-4/04-transients.md) | done | bd0ea42 |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-4/02-npm-package — partial (f1448c7)
- What exists: tarball 76 kB / 42 files (examples/*.reel, *.t3 only); smoke test from the tarball: `npx tinyreel check|build`, `npx tinyreel-mcp` answers initialize (fixed: server did not start through the .bin symlink)
- Owner: names `tinyreel` and `tinyreel-mcp` were free on 2026-12-16; publish with `npm publish` from main (needs your npm account), then README can show `npx -y tinyreel-mcp`
- Left: publish (owner); 05 gate

### phase-4/04-transients — done (bd0ea42)
- What exists: `encodeTrack(pcm, { knot })` (noise-band knot spacing, default 4), compile uses knot 1 for sfx/drums, tools/quality.mjs rows with extra encoder options, spec note, gallery rebuilt
- Numbers (music preset): drums 6.9 → 2.2 dB at 6.0 → 8.0 KB/s; whoosh 6.0 → 2.7 dB; voices unchanged
- Decision: D-024

### phase-4/03-playground-3d-and-langs — done (1b5eb5c)
- What exists: `langsOf`/`syncLangs` + #lang select (hidden unless langs=), per-language voice caches from docs/gallery/<n>.<lang>.svg, shot loader for examples/, help lists icon image shot drums
- Verified with Playwright: greeting en/tr/de switches (Merhaba shown), atom-3d plays its shot, no page errors

