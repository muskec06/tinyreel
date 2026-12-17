# phase-71/02 — Every error names its line

## Do
- Fix each crash class from bench/FUZZ.md so it throws `line N: …` with what is expected (as other errors do). A test with one case per class. Re-run tools/fuzz.mjs --write: 0 crashes.
