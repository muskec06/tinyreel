# Phase 3 handoffs (older)

### phase-3/01-prompt-timing — done (7e2c397)
- What exists: prompt line "about 0.4 s per word" (1,287 tokens), lenient `fade`/`scale` (one value / one time), `eval.mjs --tag`, prompt hash in usage.json, evals/system-prompts/v1.md v2.md, evals/NOTES.md
- Numbers: warnings 77 → 41; Claude 5.5 x3 + GPT-6.2 Sol clean 63 → 73 of 80; compile 152 → 147 of 160 (7 empty answers from thinking models at 8,000 tokens); spent $3.30 in all
- Decision: D-019
- Open: Llama/Qwen still write `color id 1s #b` (one color) and duplicate ids; max_tokens could rise for thinking models

### phase-3/02-mcp-server — done (753ba74)
- What exists: bin/tinyreel-mcp.js (`handle`, `callTool`; tools tinyreel_guide/check/build, prompt `tinyreel`), test/mcp.test.js (spawns the server), tools/mcp-demo.mjs (model via OpenRouter drives the server), README MCP section, package bin `tinyreel-mcp`
- Verified: `claude mcp add` + `claude mcp list` → Connected; Haiku 5.5 built a narrated CPU-cache video in one build call ($0.002, still looked right)
- Decision: D-020
- Open: `npx tinyreel-mcp` needs npm publish (owner)

### phase-3/04-music — done (7097c68)
- What exists: `chord()` (`C4+E4+G4` in tone/notes), `drums()` + `drums 1s..5s "khsh" bpm=120` (k s h K S .), jingle with chord + beat, chords/drums rows in bench/QUALITY.md, prompt 1,298 tokens
- Numbers: drums 6.0 KB/s at 6.9 dB band error with audio=music (worst source: transients); chords 2.1 dB
- Decision: D-021; `vol=` already was the per-sound gain, so no `gain=`
- Open: transient handling for drums (gain grouping) if someone needs crisper beats

### phase-3/03-3d-shots — done (5907d8c)
- What exists: tools/shot3d.mjs (`renderShot`, `shotSvg`, `tidyFrame`; --mode raster|vector), `shot id x,y WxH "f.shot.svg" [at=] [loop]` (frame strip + steps()), examples/atom.t3 → atom.shot.svg → atom-3d.reel, loaders in CLI/gallery/MCP/playground
- Numbers: raster (WebP 0.6–0.7) 33–48 KB/s at 12 fps; vector 8 KB/s for a cube but 208–530 KB/s for the atom
- Decision: D-022 (owner said tinythree may be used; devDeps three + tinythree from GitHub, both MIT)
- Open: shot files are made locally (not in CI); `shot` is not in SYSTEM_PROMPT (agents: AGENTS.md)

### phase-3/05-phase3-gate — done (8c574b1)
- What exists: docs/reports/2026-12-16-phase-3.md, CHANGELOG/package/CITATION 0.4.0, PROJECT §5 phase 4, docs/steps/phase-4/01..05
- Owner: `git tag -a v0.4.0 8c574b1 -m 0.4.0 && git push origin v0.4.0` (and v0.2.0 4cb6be5, v0.3.0 54e1bcf); npm publish decision (phase-4/02)

## Phase 3 — Integrations

| Step | State | Commit |
| --- | --- | --- |
| [01-prompt-timing](steps/phase-3/01-prompt-timing.md) | done | 7e2c397 |
| [02-mcp-server](steps/phase-3/02-mcp-server.md) | done | 753ba74 |
| [03-3d-shots](steps/phase-3/03-3d-shots.md) | done | 5907d8c |
| [04-music](steps/phase-3/04-music.md) | done | 7097c68 |
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | done | 8c574b1 |

