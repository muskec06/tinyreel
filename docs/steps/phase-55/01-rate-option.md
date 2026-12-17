# phase-55/01 — The sample rate as a build value

Decoders, the player and render follow `audio-code sr` (phase 54 test). The writer (`trackToXml` times), the synths (tone, notes, drums, sfx), `readWav`/`resample` targets and the compiler use the constant SR = 16000.

## Do
- Thread a rate through: compile option (and, if it reads well, `reel … rate=22050`), trackToXml, synths, voice resampling. Default 16000: every gallery file rebuilds byte-identical. A test that a 22,050 Hz build plays at the right pitch and length.
- spec/CODEAUDIO.md if it names 16 kHz as fixed; LANGUAGE.md and the prompt only if a keyword is added (prompt stays under 1,300 tokens).

## Out of scope
Changing the default (02).
