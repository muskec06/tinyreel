# phase-172/01 — Agents edit doppler and dns

A sound edit and a relabel edit on the newest scenes: does a one-sentence request stay a small edit?

## Do
- Two cases in evals/edits.jsonl with bases frozen in evals/edit-bases/ (copies of examples/doppler.reel and examples/dns.reel), checks that fail on the unedited base (`node tools/edit-eval.mjs --self`). Doppler: "Make the pitch drop three semitones instead of two." (the first `notes` line stays B4/G4, the second becomes G#4/E4 or the same pair three semitones down). DNS: "Look up wikipedia.org instead of example.com." (the typed name, a .org server box, the name server label; the voice says dot org).
- Live with the four models (`--live --max-usd 1`), `--write`, README edit numbers (`tools/readme-numbers.mjs --check`), docs/EDITS.md regenerated; misses to evals/EDIT-NOTES.md.

## Out of scope
Language changes; changing examples/ themselves.
