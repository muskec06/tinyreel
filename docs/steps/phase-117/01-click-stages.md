# phase-117/01 — Click to sound on long scenes

After phases 115–116 the 10-min long scene's click to sound is a median of 285–312 ms (210–225 ms in phases 112–114); the goal is under 500 ms, and the margin is now 1.6×.

## Do
- Time each stage of a click on the 10-min scene: AudioContext made and resumed, tracks picked and the part text built (`askPart`), the post, the worker's parse (`domToModel` through the stand-in), the decode, the buffer copy and the start. Use performance marks or a patched Worker in tools/long-check.mjs only (no timing code in the player).
- Cut the largest stage without changing samples (long-check "samples identical" stays).
- long-check click median back near 200 ms at 10 min; `node tools/check-spread.mjs --runs 5 --write` again; numbers in the handoff.

## Out of scope
Changing the format or the decoder's output.
