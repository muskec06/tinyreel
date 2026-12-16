# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-2/04-llm-eval](steps/phase-2/04-llm-eval.md) — needs the owner: API/models and a spend limit
**Finished phases:** 0, 1

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | done |
| 2 | Scenarios | 5 | active |
| 3 | Integrations | 4 | planned |

## Phase 1 — Showcase

| Step | State | Commit |
| --- | --- | --- |
| [01-neural-voice](steps/phase-1/01-neural-voice.md) | done | 1f18e74 |
| [02a-type-and-code-panel](steps/phase-1/02a-type-and-code-panel.md) | done | 058bcd0 |
| [02b-split-tool](steps/phase-1/02b-split-tool.md) | done | ab7054b |
| [03-media-pipeline](steps/phase-1/03-media-pipeline.md) | done | 4ed56e0 |
| [04-codec-explainers](steps/phase-1/04-codec-explainers.md) | done | b06fdf7 |
| [05-banner-and-readme](steps/phase-1/05-banner-and-readme.md) | done | dbab5c4 |
| [06-phase1-gate](steps/phase-1/06-phase1-gate.md) | done | 4cb6be5 |

## Phase 2 — Scenarios

| Step | State | Commit |
| --- | --- | --- |
| [01-encoder-presets](steps/phase-2/01-encoder-presets.md) | done | 335de72 |
| [02-multilingual](steps/phase-2/02-multilingual.md) | done | fc43f94 |
| [03-icons-and-images](steps/phase-2/03-icons-and-images.md) | done | de7372b |
| [04-llm-eval](steps/phase-2/04-llm-eval.md) | pending | |
| [05-phase2-gate](steps/phase-2/05-phase2-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-2/03-icons-and-images — done (de7372b)
- What exists: src/icons.js (44 own line icons), shapes `icon id cx,cy name size=` and `image id x,y WxH "file"` (data URI, fit cover, >50 KB warns), examples/request-flow.reel, warning for a second `color` on one id/prop
- Run: `node bin/tinyreel.js build examples/request-flow.reel`; images resolve next to the .reel
- Decision: D-017; SYSTEM_PROMPT is 1,299 tokens (at the limit: trim before adding syntax)
- Open: playground cannot load images (no file access); icon list in the prompt is abbreviated

### phase-2/02-multilingual — done (fc43f94)
- What exists: compile `opts.lang`, `opts.voiceFor`, `localize()`; scene `lang=`/`langs=`; CLI `--lang`; selectVoice().voiceFor (Piper `<lang>_*.onnx` in the model folder, else espeak); gallery + media build `<name>.<lang>`
- Run: put `de_DE-thorsten-medium.onnx` next to TINYREEL_PIPER_MODEL for German; Turkish uses espeak-ng
- Decision: D-016 one SVG per language (no in-player switch); the only Turkish Piper voice (dfki) is CC-BY-NC, so it is not used
- Open: playground has no language picker yet; typing cursor overshoots on proportional text (estimate)

### phase-2/01-encoder-presets — done (335de72)
- What exists: `PRESETS` (codeaudio.js), `reel … audio=small|speech|music`, track attr `enc=`, tools/quality.mjs (`bandError`, `measure`) → bench/QUALITY.md
- Numbers: voice small 4,086 B/s 3.6 dB · speech 6,030 B/s 3.1 dB · music 8,541 B/s 2.9 dB; notes error 5.0 → 2.5 dB with music
- Decision: D-015 presets are encoder-only (no format change); transient handling skipped: whoosh error barely moves with presets (6.8 → 6.0 dB), so a gain-grouping change is not justified yet
- Next step will use: `selectVoice` + `voice=` per line for languages

