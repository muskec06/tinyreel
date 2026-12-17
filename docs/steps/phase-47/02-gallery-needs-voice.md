# phase-47/02 — The gallery build will not write silence

## Do
- tools/build-gallery.mjs: when a scene has a voice line that no saved track covers and the backend is none (or the engine fails), stop with a message naming the line and how to set TINYREEL_PIPER_MODEL; `TINYREEL_VOICE=none` rebuilds of unchanged scenes keep working (all voices reused).
- A test or a dry run that shows both.

## Out of scope
Voices for user builds (compile keeps its warning).
