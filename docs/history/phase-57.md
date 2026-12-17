# Phase-57 handoffs

### phase-57/01-notes-setting — done (898bea8)
- What exists: tone and notes use VOICE unless audio=small (D-073); bench/SFX-FIDELITY.md has a chord row and a "before phases 56 and 57" table; spec bullets; test; gallery rebuilt (4 scenes, deterministic).
- Result: notes band error 3.0 → 1.2 dB on average (triangle 5.4 → 1.6); jingle 88 → 101 KB.
- Next step will use: `sounds`/`padded`/`measure` from tools/sfx-fidelity.mjs, `fresh` from tools/speech-sweep.mjs, writeWav (src/node.js). Left: none.

### phase-57/02-listen-pack — done (3cfeb59)
- What exists: tools/listen.mjs (`writePairs`) → `--wav out/listen` writes 17 source/decoded pairs (+ a Piper voice when TINYREEL_PIPER_MODEL is set) and index.md with band errors; out/ is gitignored; test; README points to it.
- Run: `TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx node tools/listen.mjs --wav out/listen`.
- Next step will use: the phase-57 gate. Left: none.
