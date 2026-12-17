# phase-43/01 — An MP4 without drawn subtitles

Video platforms show a caption file as switchable, translatable captions; drawn-in subtitles then show twice.

## Do
- tools/render.mjs `--no-subs`: hide every `.sub` group while frames are taken (MP4 only; a still keeps them unless asked), still write the .vtt.
- Look at a frame with and without; a test that the flag is in the usage line and, with Chrome, that a frame has no subtitle pixels (or a cheap stand-in).

## Out of scope
MCP, docs (02).
