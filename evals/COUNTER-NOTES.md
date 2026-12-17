# Faked counters in saved answers (phase-24/01)

`node tools/counter-count.mjs` (no model calls): groups of two or more number texts (`40%`, `3`, `$1.2k`) at one place that take turns through show/hide/fade lines, the way models write a number that counts.

- One-pass answers: 74 of 821 have one (74 groups; countdown and progress briefs, and some long videos). Their lines take 16,022 tokens; one text plus one counting line would save 13,189 of 414,137 answer tokens: **3.18 %**, over the 1 % bar of D-036 (wildcard ids were 0.24 %).
- Agent final scenes: 3 of 74 (all progress; up to 21 texts for 0–100 % in steps of 5), 2.73 % of their tokens.
- Two numbers at once: none. (A first count said 10 and that covered-text missed them; both were wrong, phase-25/01. The tool ignored `scale ... 0..1`, which keeps each next number hidden until its turn, and paired labels from different `part`s. Stacked texts that do show at once are a covered-text warning already: "both show at once; hide one first".)
- Estimate: visibility from the source on a 0.1 s grid, as the compiler reads it: fade/show/hide as one chain, each scale a factor that holds its first value before its span; fades count once they end. Saved tokens count the texts and their fade/show/hide lines, not scale lines (a pop-in stays with `count`).

Next (02): a `count` motion pays on tokens alone.
