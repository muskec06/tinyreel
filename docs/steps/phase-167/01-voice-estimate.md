# phase-167/01 — A closer voice estimate

Without a voice engine (most agents), voice lengths come from `estimateSpeech` in src/compile.js: 0.3 s + 0.36 s a word. It runs 10–20 % longer than Piper, so a scene that fits with Piper can warn for an agent that has no voice engine.

## Do
- tools/voice-estimate.mjs: for every `say` line in examples/, the Piper length (`TINYREEL_VOICE=piper`, `TINYREEL_PIPER_MODEL`) next to the estimate; print the mean and worst error in both directions. Keep the measured lengths in a small JSON in bench/ so the tool can `--check` without Piper.
- Fit a closer rule (for example a base, a cost a word or a character, and a pause for each comma or full stop). Adopt it only if the mean error at least halves and no line comes out more than 0.5 s shorter than Piper. If not, keep the rule and write down why.
- If adopted: the test that every example is clean with estimated voices still passes; rescore saved answers (`tools/eval.mjs --write`, warning counts, `tools/edit-eval.mjs --write`); README and launch counts (`tools/readme-numbers.mjs --check`); DECISIONS; spec/CODEAUDIO.md only if the format changes (it should not).

## Out of scope
The browser player's speechSynthesis rate; new voices.
