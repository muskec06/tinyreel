# phase-57/02 — A listening pack

## Do
- tools/listen.mjs --wav <dir>: writes source and decoded WAV pairs (Piper voice when TINYREEL_PIPER_MODEL is set, every sfx, a drum bar, a note line per wave) at the build rate, and index.md listing each pair with its band error from the fidelity tools. The output directory is gitignored (out/). A test that it writes matching pairs for one sfx into a temp dir.

## Out of scope
Committing WAV files.
