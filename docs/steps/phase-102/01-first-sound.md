# phase-102/01 — Fast first sound

After phase 101 a long video no longer freezes the page, but its sound starts only when the whole `<audio-code>` is decoded: about 2 s for 10 minutes (bench/LONG.md). Tracks decode independently (each resets the noise seed), so the ones that play first can be decoded first.

## Do
- In the player's worker: decode the tracks that overlap the first few seconds after the play position, post that partial mix, then decode the rest and post the full mix. The page starts the partial sound at once and switches to the full buffer at a frame boundary without a click or gap (or plays the rest as a second source aligned to the clock).
- The full mix stays byte-identical to `decodeModel`. The peak scaling (0.98 / peak over the whole mix) is the hard part: measure how many gallery and long scenes need it; if most do not, play the partial mix only when the encoder says no scaling is needed (a new optional attribute, spec/CODEAUDIO.md, old files fall back to waiting), or let the encoder store the scale. Pick the simplest that is exact; record it in DECISIONS.md.
- tools/long-check.mjs: click to sound under 500 ms at 10 min (a fail above), samples still identical once complete; seeking while the rest decodes keeps sound in step.

## Out of scope
Streaming from the network; a smaller format.
