# Phase-45 handoffs

### phase-45/01-player-strip — done (1aad862)
- What exists: `runtimeSource()` embeds attachPlayer/decodeModel/domToModel through `lean()` (no comment-only lines, no indentation): player 8.3 → 7.5 KB per SVG; gallery rebuilt; player, playground and compile tests pass. A test keeps template literals on one line each.
- README and launch posts now say "7 KB player" (readme-numbers already checked it; it now picks "A"/"An"). Next step will use: tools/readme-numbers.mjs, bench/ for any other player-size mention. Left: none.

### phase-45/02-player-numbers — done (5eed54b)
- What exists: nothing new: tools/readme-numbers.mjs already checked the player size in README and both launch posts, so 45/01 had to update them to stay green ("7 KB player"); a search of all docs found no other mention.
- Next step will use: the phase-45 gate. Left: none.
- A lighter speech preset: on fresh Piper voices nothing saves 15 % within 0.2 dB of today's error; the best within it saves 9 % (D-068).
