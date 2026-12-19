# phase-163/01 — Clean without a voice

Without a voice engine, voices are timed by estimate (0.36 s a word). Then examples/eclipse.reel (part 1's second voice runs into part 2) and examples/passwords.reel (line 52 starts while line 51 speaks) warn. An agent or a user without Piper sees those warnings on our own examples.

## Do
- Fix both scenes so they compile with no warning both ways: estimated (`compile(src, { lint: true, voice: null })`, `no voice engine` lines aside) and with Piper (gallery build). Prefer `say +0.3s` or a slightly longer part over shorter words. Keep the picture timing in step with the Piper voice; LOOK at a still where timing moved.
- A check so it stays true: every example compiles without warnings with estimated voices (a test in test/ or a line in scripts/check.sh), with the `no voice engine` note ignored.
- Gallery: only eclipse and passwords change; stills; bench rows and README size column.

## Out of scope
Changing the estimate itself.
