# phase-15/02 — README claims check

## Goal
README numbers were written over 14 phases; some come from older runs. CLAUDE.md: README numbers come from `npm run bench` or a tools/ script.

## Do
- List every number in README.md with its source (bench/RESULTS.md, bench/EVAL.md, bench/AGENT.md, bench/WARNINGS.md, a tools/ script). Fix stale ones; drop ones with no source. A small `tools/readme-numbers.mjs --check` for the ones that can be checked automatically (token table, player size, eval totals), added to check.sh if cheap.

## Out of scope
Rewriting the README's structure.
