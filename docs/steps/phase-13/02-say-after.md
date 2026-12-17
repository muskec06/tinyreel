# phase-13/02 — Voices placed after the one before

## Goal
Voice overlaps over 0.5 s are the largest warning left (58 answers, 9 %). Models write absolute times without knowing how long a line is. A relative start removes the guess.

## Do
- `say +0.3s "…"`: starts 0.3 s after the previous voice ends (real length after synthesis; estimate in lint). First voice: from 0. Subtitles and `sub=words` follow it. Measure in saved answers how many overlapping voices directly follow the voice before them (would `+` fit?) before adding it; if under a third, skip and record why.
- If added: prompt line (stay under 1,300 tokens; cut elsewhere), LANGUAGE.md block with a still, test, spec untouched (no format change).

## Out of scope
Moving motions with the voices.
