# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-3/03-3d-shots](steps/phase-3/03-3d-shots.md) — waiting for the owner (what is tinythree?); then 05 gate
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
| [02-mcp-server](steps/phase-3/02-mcp-server.md) | done | 753ba74 |
| [03-3d-shots](steps/phase-3/03-3d-shots.md) | deferred (owner) | |
| [04-music](steps/phase-3/04-music.md) | done | 7097c68 |
| [05-phase3-gate](steps/phase-3/05-phase3-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-3/04-music — done (7097c68)
- What exists: `chord()` (`C4+E4+G4` in tone/notes), `drums()` + `drums 1s..5s "khsh" bpm=120` (k s h K S .), jingle with chord + beat, chords/drums rows in bench/QUALITY.md, prompt 1,298 tokens
- Numbers: drums 6.0 KB/s at 6.9 dB band error with audio=music (worst source: transients); chords 2.1 dB
- Decision: D-021; `vol=` already was the per-sound gain, so no `gain=`
- Open: transient handling for drums (gain grouping) if someone needs crisper beats

### phase-3/02-mcp-server — done (753ba74)
- What exists: bin/tinyreel-mcp.js (`handle`, `callTool`; tools tinyreel_guide/check/build, prompt `tinyreel`), test/mcp.test.js (spawns the server), tools/mcp-demo.mjs (model via OpenRouter drives the server), README MCP section, package bin `tinyreel-mcp`
- Verified: `claude mcp add` + `claude mcp list` → Connected; Haiku 5.5 built a narrated CPU-cache video in one build call ($0.002, still looked right)
- Decision: D-020
- Open: `npx tinyreel-mcp` needs npm publish (owner)

