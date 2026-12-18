# phase-119/01 — The worker's cold start on a slow CPU

Phase 118 measured the long scenes with Chromium given a quarter of one core (`node tools/long-check.mjs --slow`, bench/PHONE.md): click to sound 1.2–1.5 s, almost all of it the worker's first job (its script compiled and the decoder run cold on the same quarter core as the page).

## Do
- With a throwaway probe at a quarter core (cgroup as in long-check --slow), time the worker's start (from `new Worker` to its first line running: post a no-op first) apart from its first decode.
- Try, one at a time, keeping what cuts click to sound without changing samples: a 1 s first part; a tiny warm-up job posted when the worker starts (decoding a few frames so the code is compiled before the real part); a smaller worker script.
- `node tools/long-check.mjs --slow --write` and the 1× long-check; numbers in the handoff.

## Out of scope
The format and the decoder's output; the first frame's layout (02).
