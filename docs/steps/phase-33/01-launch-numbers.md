# phase-33/01 — Launch numbers checked like the README's

## Do
- tools/readme-numbers.mjs: the numbers it checks in README.md that also appear in docs/launch/*.md (bench total tokens and ratio, prompt tokens, player KB, clean answers, spend) are checked there too; a stale one fails check.sh with the file and line.
- Fix the stale ones (bench totals 6,393 / 32,379 → today's).

## Out of scope
Rewriting the posts (02).
