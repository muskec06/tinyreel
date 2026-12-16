# Status

Each session does the first "pending" or "partial" step below. Rules: CLAUDE.md → "Session routine".

**Next step:** [phase-1/02b-split-tool](steps/phase-1/02b-split-tool.md)
**Finished phases:** 0

## Phases

| Phase | Name | Steps | State |
| --- | --- | --- | --- |
| 0 | Foundation | 1 | done |
| 1 | Showcase | 7 | active |
| 2 | Scenarios | 5 | planned |
| 3 | Integrations | 4 | planned |

## Phase 1 — Showcase

| Step | State | Commit |
| --- | --- | --- |
| [01-neural-voice](steps/phase-1/01-neural-voice.md) | done | 1f18e74 |
| [02a-type-and-code-panel](steps/phase-1/02a-type-and-code-panel.md) | done | 058bcd0 |
| [02b-split-tool](steps/phase-1/02b-split-tool.md) | pending | |
| [03-media-pipeline](steps/phase-1/03-media-pipeline.md) | pending | |
| [04-codec-explainers](steps/phase-1/04-codec-explainers.md) | pending | |
| [05-banner-and-readme](steps/phase-1/05-banner-and-readme.md) | pending | |
| [06-phase1-gate](steps/phase-1/06-phase1-gate.md) | pending | |

States: pending · partial · done · skipped · deferred

## Tried and rejected

- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).

## Handoff notes (last 3)

### phase-1/02a-type-and-code-panel — done (058bcd0)
- What exists: `code` shape (compile.js `textLines`, `highlight`), `type id t0..t1 [cursor]` (`typeMotion`: clipPath rects, CSS steps), examples/agent-edit.reel (owner's "agent edits are easy" idea), playground lists it
- Next step will use: `code` + `type` from tools/split.mjs; `textLines(o)` gives per-line x/y/width (mono char = 0.6 em)
- Run: `node tools/render.mjs out/x.svg -o out/x.png --still 5` to check typing
- Decision: step 02 split into 02a/02b; README bench table refreshed (3.5× with agent-edit); proportional `text` typing uses a 0.55 em estimate
- Open: README gallery tile for agent-edit → step 05

### phase-1/01-neural-voice — done (1f18e74)
- What exists: src/node.js `piperVoice`, `selectVoice`, `tidyVoice`; compile `opts.defaultVoice`, `builtVoice(svg)`; CLI `build --voice espeak|piper|none`; gallery `TINYREEL_VOICE`
- Next step will use: `selectVoice()` in any new tool that builds scenes; reuse keeps Piper voices when Piper is absent
- Run: `TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx npm run build` (Piper via `pip install piper-tts`; model from huggingface.co, now allowed in the env)
- A/B (hello, voice tracks only): espeak 5,459 B/s · Piper 5,999 B/s (+10 %, richer spectrum)
- Decision: D-012 Piper as subprocess (GPL stays outside), D-013 subtitle end = encoded length + overlap warnings
- Open: owner idea "show how easy agent edits are" → planned in step 02 as a before/after edit scene

### phase-0 foundation — done (see git log)
- What exists: src/parse.js (parse), src/compile.js (compile, voiceCache), src/codeaudio.js (encodeTrack, trackToXml, xmlToModel, domToModel, decodeModel), src/runtime.js (attachPlayer, runtimeSource), src/synth.js, src/node.js (espeakVoice, readWav, writeWav)
- Next step will use: `compile(src, { voice: async (text, {voice, rate}) => Float32Array })` — a new backend only returns 16 kHz samples
- Run: `bash scripts/check.sh`; `npm run build` rebuilds docs/gallery (reuses existing voices)
- Open: owner must set Settings → Pages → Source = GitHub Actions (proxy cannot); playground at /playground/
- Decision: D-010 Apache-2.0 + output exception (NOTICE); D-011 media on Pages, not in git
