# phase-1/01 — Neural voice backend

## Goal
Natural-sounding `say` lines, offline, while espeak-ng stays the zero-setup fallback.

## Do
- Add an optional Piper backend in src/node.js (`piperVoice`): runs the `piper` binary as a subprocess with a voice model path from `TINYREEL_PIPER_MODEL` or `voice=piper:<model>`; resample to 16 kHz with `resample`.
- CLI: `build --voice espeak|piper|none` (default: piper if configured, else espeak, else none).
- Record in README "Quick start" how to install Piper and one English voice; check the voice model license before naming it (only permissive ones).
- Rebuild docs/gallery with the better voice if available; otherwise leave the gallery and note it.

## Done when
- Tests cover backend selection (mock the subprocess). check.sh green.
- A/B note in the handoff: bytes per second of a voice track for espeak vs Piper.

## Out of scope
Cloud TTS services (they need accounts: ask first). Encoder changes (step 02).
