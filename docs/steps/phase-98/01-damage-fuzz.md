# phase-98/01 — Damaged files

A built SVG travels: it is mailed, pasted into chats, cut by upload limits, edited by hand or by other tools. Phases 95–97 fuzzed the inputs to the compiler; this step fuzzes its output, the files people open.

## Do
- tools/damage-fuzz.mjs: take three gallery SVGs (one with voice, one with music, one without sound) and make damaged copies, deterministically: cut at 10, 50 and 90 % of the bytes; flip bytes inside the `<audio-code>` data; delete a track; duplicate a track; change numbers in the model attributes (negative, huge, NaN); remove the player `<script>`.
- For each copy: `tinyreel stats`, `wav` and `vtt` (pass: exit 1 with a one-line message, or exit 0 with a valid result; fail: a stack trace, a hang over 5 s, or exit 0 with NaN or empty output); `decodeModel` in Node on each track (pass: throws an Error with a message or returns finite samples); open in Chromium (pass: the picture is drawn, no uncaught error, the page answers within 2 s).
- bench/DAMAGE-FUZZ.md (`--write`). Fix what fails, in the decoder or the player where it must be; old files decode byte-identically (the existing decode tests and stills-check stay green); spec/CODEAUDIO.md says what a decoder does with damaged data if that changes.

## Out of scope
Repairing files; new format features.
