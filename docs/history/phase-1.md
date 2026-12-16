# Phase 1 handoff notes (older)

### phase-1/01-neural-voice — done (1f18e74)
- What exists: src/node.js `piperVoice`, `selectVoice`, `tidyVoice`; compile `opts.defaultVoice`, `builtVoice(svg)`; CLI `build --voice espeak|piper|none`; gallery `TINYREEL_VOICE`
- Next step will use: `selectVoice()` in any new tool that builds scenes; reuse keeps Piper voices when Piper is absent
- Run: `TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx npm run build` (Piper via `pip install piper-tts`; model from huggingface.co, now allowed in the env)
- A/B (hello, voice tracks only): espeak 5,459 B/s · Piper 5,999 B/s (+10 %, richer spectrum)
- Decision: D-012 Piper as subprocess (GPL stays outside), D-013 subtitle end = encoded length + overlap warnings
- Open: owner idea "show how easy agent edits are" → planned in step 02 as a before/after edit scene
