# Phase-55 handoffs

### phase-55/01-rate-option — done (b39567c)
- What exists: `compile(src, { sr })` and `tinyreel build --sr 22050`; synths render at the rate (`atRate`), `trackToXml(tr, attrs, sr)`, voice/clip loaders get `{ sr }` (readWav(buf, to)), voice reuse keys carry the rate when it is not 16 kHz.
- Default 16 kHz: gallery rebuilds byte-identical. Test: a 22,050 Hz build keeps 440 Hz, length and voice timing.
- Next step will use: `--sr 22050` (and `TINYREEL_REVOICE=1` for the gallery) to measure size and fidelity per scene.
- Decision: no language keyword (say already has rate=; a build value, not a scene value). Playground clips stay 16 kHz.
- Run: `node bin/tinyreel.js build examples/hello.reel --sr 22050 -o /tmp/h.svg`.

### phase-55/02-rate-measure — done (6250525)
- What exists: SR = 22050 (D-071), SR_SMALL = 16000 for audio=small; bench/VOICE-FIDELITY.md "Sample rate" table (band error 16.2 → 2.7 dB, 8–11 kHz kept, 11.5 → 15.7 KB/s); gallery re-voiced with Piper at 22,050 Hz (deterministic, svg-check clean).
- Explainers follow the file's rate (46 ms windows, 23 ms apart; spoken line updated); README codec notes, bench table (was stale since phase 53) and KB/s from tools.
- Old 16 kHz files decode as before; voice reuse never crosses rates (key carries |16000).
- Next step will use: the phase-55 gate (report, 0.56.0, phase 56 plan). Open: media/ MP4s on Pages are rebuilt by CI. Left: none.

### phase-55/03-phase55-gate — done (92bb83e)
- What exists: report docs/reports/2026-12-17-phase-55.md, 0.56.0, phase-56 step files (effects and music against their synth source; fix only what is clearly audible; gate).
- Next step will use: src/synth.js (sfx, drums, notes), compile's encodeTrack options per kind, tools/voice-fidelity.mjs `compare`. Left: none.
