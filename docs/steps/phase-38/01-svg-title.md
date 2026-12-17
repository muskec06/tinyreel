# phase-38/01 — A name and a script for screen readers

## Do
- compile: the root `<svg>` gets `role="img"` and `aria-labelledby` pointing at a `<title>` (from `reel … title="…"`, else the first text that shows, else "tinyreel scene") and a `<desc>` with the `say` lines in time order (the built language when `--lang`).
- Same bytes for the same scene; LANGUAGE.md (`title=` on reel); a test; `tinyreel stats` unchanged in meaning. Galleries rebuilt; stills unchanged.

## Out of scope
The player (02); the prompt (title is optional, no prompt change).
