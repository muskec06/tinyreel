# Phase-56 handoffs

### phase-56/01-sfx-fidelity — done (98ca383)
- What exists: tools/sfx-fidelity.mjs (`measure`, `padded`, `sounds`, `run`) → bench/SFX-FIDELITY.md, deterministic; test on a made-up burst before a click.
- Found: no added sound after tails (−51 dB or lower); pre-echo is the issue: click −9.4, snare −8.7, hi-hat −9.3, pop −15 dB against the sound's loudest 5 ms (46 ms windows spread an attack backwards); click and hi-hat lose about 4 dB of peak; notes tri at speech preset 5.4 dB band error (music 3.0).
- Next step will use: per-kind encoder options in compile (src/compile.js encodeTrack call) and this tool to judge them. Left: none.
