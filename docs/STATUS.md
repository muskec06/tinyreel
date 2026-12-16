# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-1/01-neural-voice](steps/phase-1/01-neural-voice.md)
**Finished phases:** 0

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Launch quality | 4 | active |
| 2 | Scenarios | 5 | planned |
| 3 | Integrations | 4 | planned |

## Phase 1 — Launch quality

| Step | State | Commit |
| --- | --- | --- |
| [01-neural-voice](steps/phase-1/01-neural-voice.md) | pending | |
| [02-encoder-presets](steps/phase-1/02-encoder-presets.md) | pending | |
| [03-ci-video-gallery](steps/phase-1/03-ci-video-gallery.md) | pending | |
| [04-phase1-gate](steps/phase-1/04-phase1-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-0 foundation — done (see git log)
- What exists: src/parse.js (parse), src/compile.js (compile, voiceCache), src/codeaudio.js (encodeTrack, trackToXml, xmlToModel, domToModel, decodeModel), src/runtime.js (attachPlayer, runtimeSource), src/synth.js, src/node.js (espeakVoice, readWav, writeWav)
- Next step will use: `compile(src, { voice: async (text, {voice, rate}) => Float32Array })` — a new backend only returns 16 kHz samples
- Run: `bash scripts/check.sh`; `npm run build` rebuilds docs/gallery (reuses existing voices)
- Open: GitHub Pages serves the repo root; playground at /playground/
