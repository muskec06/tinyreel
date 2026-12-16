# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-5/01-parts](steps/phase-5/01-parts.md)
**Finished phases:** 0, 1, 2, 3, 4

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 6 | done |
| 3 | Integrations | 5 | done |
| 4 | Reach | 5 | done |
| 5 | Longer videos | 5 | active |

## Phase 4 — Reach

| Step | State | Commit |
| --- | --- | --- |
| [01-weak-model-errors](steps/phase-4/01-weak-model-errors.md) | done | 36fd6a0 |
| [02-npm-package](steps/phase-4/02-npm-package.md) | done (publish → 5/04) | f1448c7 |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | done | 1b5eb5c |
| [04-transients](steps/phase-4/04-transients.md) | done | bd0ea42 |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | done | de215c5 |

## Phase 5 — Longer videos

| Step | State | Commit |
| --- | --- | --- |
| [01-parts](steps/phase-5/01-parts.md) | pending | |
| [02-chart](steps/phase-5/02-chart.md) | pending | |
| [03-word-highlight](steps/phase-5/03-word-highlight.md) | pending | |
| [04-release](steps/phase-5/04-release.md) | pending (owner, last) | |
| [05-phase5-gate](steps/phase-5/05-phase5-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-4/05-phase4-gate — done (de215c5)
- What exists: docs/reports/2026-12-16-phase-4.md, CHANGELOG/package/CITATION 0.5.0, PROJECT §5 phase 5, docs/steps/phase-5/01..05
- Decision: owner wants npm publish last → phase-5/04 release (with tags and launch posts)

### phase-4/02-npm-package — partial (f1448c7)
- What exists: tarball 76 kB / 42 files (examples/*.reel, *.t3 only); smoke test from the tarball: `npx tinyreel check|build`, `npx tinyreel-mcp` answers initialize (fixed: server did not start through the .bin symlink)
- Owner: names `tinyreel` and `tinyreel-mcp` were free on 2026-12-16; publish with `npm publish` from main (needs your npm account), then README can show `npx -y tinyreel-mcp`
- Left: publish (owner); 05 gate

### phase-4/04-transients — done (bd0ea42)
- What exists: `encodeTrack(pcm, { knot })` (noise-band knot spacing, default 4), compile uses knot 1 for sfx/drums, tools/quality.mjs rows with extra encoder options, spec note, gallery rebuilt
- Numbers (music preset): drums 6.9 → 2.2 dB at 6.0 → 8.0 KB/s; whoosh 6.0 → 2.7 dB; voices unchanged
- Decision: D-024

