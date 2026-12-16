# Phase 4 handoffs (older)

### phase-4/01-weak-model-errors — done (36fd6a0)
- What exists: one-color `color`, swapped sound args, `say t en="…"`; eval `--max-tokens`; v3 run of DeepSeek/Gemini Flash/Llama/Qwen ($0.44)
- Numbers: those four 69 → 73 of 80 valid (Qwen 3.8 Flash 15 → 20); v1 answers re-scored 152 → 154 of 160; all evals $3.74
- Decision: D-023 · Open: Llama 4 Maverick still 16/20 (duplicate ids, bad ids)

### phase-4/03-playground-3d-and-langs — done (1b5eb5c)
- What exists: `langsOf`/`syncLangs` + #lang select (hidden unless langs=), per-language voice caches from docs/gallery/<n>.<lang>.svg, shot loader for examples/, help lists icon image shot drums
- Verified with Playwright: greeting en/tr/de switches (Merhaba shown), atom-3d plays its shot, no page errors

### phase-4/04-transients — done (bd0ea42)
- What exists: `encodeTrack(pcm, { knot })` (noise-band knot spacing, default 4), compile uses knot 1 for sfx/drums, tools/quality.mjs rows with extra encoder options, spec note, gallery rebuilt
- Numbers (music preset): drums 6.9 → 2.2 dB at 6.0 → 8.0 KB/s; whoosh 6.0 → 2.7 dB; voices unchanged
- Decision: D-024

### phase-4/02-npm-package — partial (f1448c7)
- What exists: tarball 76 kB / 42 files (examples/*.reel, *.t3 only); smoke test from the tarball: `npx tinyreel check|build`, `npx tinyreel-mcp` answers initialize (fixed: server did not start through the .bin symlink)
- Owner: names `tinyreel` and `tinyreel-mcp` were free on 2026-12-16; publish with `npm publish` from main (needs your npm account), then README can show `npx -y tinyreel-mcp`
- Left: publish (owner); 05 gate

### phase-4/05-phase4-gate — done (de215c5)
- What exists: docs/reports/2026-12-16-phase-4.md, CHANGELOG/package/CITATION 0.5.0, PROJECT §5 phase 5, docs/steps/phase-5/01..05
- Decision: owner wants npm publish last → phase-5/04 release (with tags and launch posts)

## Phase 4 — Reach

| Step | State | Commit |
| --- | --- | --- |
| [01-weak-model-errors](steps/phase-4/01-weak-model-errors.md) | done | 36fd6a0 |
| [02-npm-package](steps/phase-4/02-npm-package.md) | done (publish → 5/04) | f1448c7 |
| [03-playground-3d-and-langs](steps/phase-4/03-playground-3d-and-langs.md) | done | 1b5eb5c |
| [04-transients](steps/phase-4/04-transients.md) | done | bd0ea42 |
| [05-phase4-gate](steps/phase-4/05-phase4-gate.md) | done | de215c5 |

