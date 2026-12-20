# phase-189/01 — Cue lists, counted

Haiku shortened the binary-count decimal list and kept a time for every word, the first included: a compile error ("words has 13 words, so it needs 12 change times"). One time per word is a natural reading of a cue list.

## Do
- Count, over every saved answer and edit answer, `words` lines with a cue list (`words id 1s,2s "a,b,c"`): how many have the right count, how many one time per word (n times for n words), and other counts. No spend.
- If one-per-word is at least half of the wrong counts and appears in two or more models, accept it: the first time is when the text shows (the words hold their first item before it), the rest are the changes; a note says so. Test in test/compile.test.js, LANGUAGE.md `words`, rescore EVAL/WARNINGS/EDIT and README clean counts from the tools. Otherwise record the numbers and keep the error (DECISIONS either way).

## Out of scope
The guide (ai/SYSTEM_PROMPT.md).
