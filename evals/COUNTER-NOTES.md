# Faked counters in saved answers (phase-24/01)

`node tools/counter-count.mjs` (no model calls): groups of two or more number texts (`40%`, `3`, `$1.2k`) at one place that take turns through show/hide/fade lines, the way models write a number that counts.

- One-pass answers: 74 of 821 have one (74 groups; countdown and progress briefs, and some long videos). Their lines take 16,022 tokens; one text plus one counting line would save 13,189 of 414,137 answer tokens: **3.18 %**, over the 1 % bar of D-036 (wildcard ids were 0.24 %).
- Agent final scenes: 3 of 74 (all progress; up to 21 texts for 0–100 % in steps of 5), 2.73 % of their tokens.
- Two numbers at once: 10 one-pass answers (mostly countdowns: `text n3`, `n2`, `n1` stacked, only `hide` lines, so "2" and "1" show under "3" from the start). None of the 10 gets a warning: covered-text does not fire on texts that sit exactly on top of each other.
- Estimate: visibility from the source on a 0.1 s grid, fades counted when they end. A counter with a fade between numbers can read as one at a time when both are mid-fade.

Next (02): a `count` motion pays on tokens alone, and it removes the stacking fault where it is used.
