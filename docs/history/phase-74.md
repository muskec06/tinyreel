# Phase-74 handoffs

### phase-74/01-did-you-mean — done (93f9875)
- What exists: src/near.js (`distance`, `nearest`, `didYouMean`); used for commands, motion ids, `in=`, icons, sfx, waves, eases, `audio=`, part transitions. `KEYS` and `VALUES` in src/parse.js: unknown `key=` and bad anchor/cap/join/sub values are lint warnings.
- Fuzz typos (tools/fuzz.mjs `typos`): 1,021 of 1,140 (90 %) name the meant word; 0 crash, 0 hang. New warnings over 1,417 saved scenes: 8, all real mistakes.
- Decision: no guess for words under 3 letters (`y=` is as near `r` as anything). fix-eval sample frozen in evals/fix/sample.json.
- Run: `node tools/fuzz.mjs --write`. Left: none.

### phase-74/02-phase74-gate — done (9f1b2cb)
- What exists: report docs/reports/2026-12-17-phase-74.md, 0.75.0, phase-75 step files (what models reach for; gate).
- Next step will use: `extractReel` (tools/eval.mjs), `errorKind` (tools/fuzz.mjs), `KEYS`/`VALUES`/`COMMANDS` (src/parse.js), the answer folders under evals/. Left: none.
