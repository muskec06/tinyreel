# phase-79/01 — Every word documented

`KEYS` and `COMMANDS` in src/parse.js list every word the parser knows. docs/LANGUAGE.md lacks `shot`, `clip` and `at=`, `cursor=`, `fit=`, `lang=`, `loop`, `nosub`, `pop=`, `values=`.

## Do
- Read what each missing word does in src (grep `kw.<key>`), and add a short entry in the right section of docs/LANGUAGE.md, with a small example that compiles (`shot` and `clip` need a file: say so, no still).
- test: every command in `COMMANDS` appears in docs/LANGUAGE.md as a heading word or in code, every key in `KEYS` as `key=` (or as a bare flag if it is one); the language-stills code blocks still compile (tools/language-stills.mjs, if it checks that).
- ai/SYSTEM_PROMPT.md: unchanged (it covers the common words; the full list lives in LANGUAGE.md).

## Out of scope
New words; prompt changes.
