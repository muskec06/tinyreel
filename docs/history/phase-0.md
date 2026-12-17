# Phase 0 handoff notes

### phase-0 foundation — done (see git log)
- What exists: src/parse.js (parse), src/compile.js (compile, voiceCache), src/codeaudio.js (encodeTrack, trackToXml, xmlToModel, domToModel, decodeModel), src/runtime.js (attachPlayer, runtimeSource), src/synth.js, src/node.js (espeakVoice, readWav, writeWav)
- Next step will use: `compile(src, { voice: async (text, {voice, rate}) => Float32Array })` — a new backend only returns 16 kHz samples
- Run: `bash scripts/check.sh`; `npm run build` rebuilds docs/gallery (reuses existing voices)
- Open: owner must set Settings → Pages → Source = GitHub Actions (proxy cannot); playground at /playground/
- Decision: D-010 Apache-2.0 + output exception (NOTICE); D-011 media on Pages, not in git

## Tried and rejected (moved from STATUS in phase 44)
- Separate Python prototype: replaced by one JS code base so the playground and CLI share the compiler (D-003).
- Voice nudge above 0.5 s: would cascade through voices timed to motions (D-043).
