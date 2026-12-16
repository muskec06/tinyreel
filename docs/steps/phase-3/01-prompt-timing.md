# phase-3/01 — Prompt timing hint and re-eval

## Goal
Cut the most common model mistake found by the eval: 46 of 67 warnings are voice lines that overlap.

## Do
- One short line in ai/SYSTEM_PROMPT.md: a spoken word takes about 0.36 s (+0.3 s), so start the next `say` after it;
  stay under 1,300 tokens (trim elsewhere).
- Re-run the eval into new folders (`evals/responses/<model>@v2/`, keep v1) for the same 8 models, spend cap $3;
  compare in bench/EVAL.md and one README line.

## Done when
- Clean answers go up (or the note says why not); test for the prompt size; check.sh green.

## Out of scope
New language features.
