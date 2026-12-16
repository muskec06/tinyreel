# phase-10/01 — Warn when text runs off the frame

## Goal
Without frames GPT-6.2 Sol wrote `text title 64,62 "…"` in 3 of 3 agent runs: `text` centres on x, so the title was cut off. The compiler can see this.

## Do
- Estimate each text's extent (the 0.47 em per character already used for subtitles; anchor; size; `in=` offsets ignored) and warn `line N: text runs off the left edge by ~40 px; use anchor=start or move it` (same for right, top, bottom).
- Count how many saved eval answers get the warning (tools/ script); no false alarms on the gallery; test.

## Out of scope
Measuring real fonts.
