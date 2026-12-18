# Phase-94 handoffs

### phase-94/01-voice-folder — done (bb42044)
- What exists: src/node.js `voicesDir`, `findVoice`; `selectVoice` uses a voices-folder model when TINYREEL_PIPER_MODEL is unset (en_US first, .onnx needs its .json) and returns `model` and `why`; `tinyreel voice` prints them.
- Checked with the real ljspeech model in a temp TINYREEL_VOICES: `voice: piper`, a build used it. Tests in test/voice.test.js (fake files, no model).
- Docs: README Piper block (download into ~/.local/share/tinyreel/voices), AGENTS.md set-up line. Nothing downloads.
- Next step will use: phase-94/02 gate. Left: none.
