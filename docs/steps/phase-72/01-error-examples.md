# phase-72/01 — Errors that show the fix

bench/REPAIR.md shows models fix most failed answers from the compiler's messages in one round. A message that shows the expected form (`e.g. pulse r 0s..3s period=0.8s`) is easier to act on than "bad number".

## Do
- tools/fuzz.mjs: group the errors that name their line by kind (numbers and quoted text masked), with a count and whether the message shows an example (`e.g.` or a full corrected line). Table in bench/FUZZ.md.
- Give the most frequent kinds without one an example (covering most of those errors), in src/parse.js and src/compile.js; a test that each example form compiles when put in a scene. Re-run the fuzz (still 0 crashes, 0 hangs).

## Out of scope
New syntax; leniency (accepting the broken forms).
