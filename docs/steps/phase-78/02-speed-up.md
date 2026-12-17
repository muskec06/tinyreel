# phase-78/02 — Speed up the largest stage

## Do
- If one stage of bench/BUILD-TIME.md takes most of the build time and has a clear cause, speed it up; the gallery must stay byte-identical (md5 before and after) and tests green. Re-run tools/build-time.mjs --write.
- Otherwise, or if the gain is under 20 %, change nothing and record why (D-081).

## Out of scope
Format changes; lower quality for speed.
