# Phase-91 handoffs

### phase-91/01-agent-edit-scene — done (af2a2f8)
- What exists: examples/agent-edit.reel types the MCP call (`tinyreel_build {name, edits: [2 pairs]}`) at 6.5–7.5 s and the reply line; the button changes at 7.9 s; new voice "One call sends both edits, and the video follows." (Piper, ljspeech-medium); 11.5 s as before.
- Gallery rebuilt (only agent-edit changed; deterministic), stills updated, bench rows, README total and launch posts (7,747 / 38,114 tokens; files 80–170 KB).
- Run: a changed voice line needs `TINYREEL_VOICE=piper TINYREEL_PIPER_MODEL=…/en_US-ljspeech-medium.onnx npm run build` once; then `TINYREEL_VOICE=none` rebuilds reuse it.
- Next step will use: phase-91/02 gate. Left: none.
