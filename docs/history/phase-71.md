# Phase-71 handoffs

### phase-71/01-fuzz — done (4ee20a5)
- What exists: tools/fuzz.mjs (`mutations`, `fuzz`, `handWritten`; each compile in a worker with 5 s and 512 MB, so hangs are counted; `--list`), bench/FUZZ.md.
- Numbers: 5,777 broken scenes: 2,504 compile, 728 with warnings, 2,506 name their line, 24 crash, 15 hang (4 kinds: negative pulse period hangs; negative reel length → TypeError 'ln'; bad note name without a line; negative notes/tone length → RangeError).
- Next step will use: the kinds above; src/compile.js `motionCss` (pulse), `synthPcm`, src/synth.js `noteHz`, src/parse.js reel line. Left: none.
