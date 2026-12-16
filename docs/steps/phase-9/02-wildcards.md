# phase-9/02 — Wildcard ids, only if they pay

## Goal
`fade q-* 0s..0.5s stagger=0.2` for chart bars and numbered shapes.

## Do
- Extend tools/stagger-savings.mjs to count runs whose ids share a prefix; add `prefix-*` (expanded in the parser, declaration order) only if it saves ≥ 1 % of answer tokens beyond stagger. Either way, record the number in DECISIONS.md.
- If added: prompt within 1,300 tokens, test, LANGUAGE.md block.

## Out of scope
Regular expressions or ranges.
