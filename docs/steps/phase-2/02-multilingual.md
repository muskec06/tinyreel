# phase-2/02 — Multilingual voice and subtitles

## Goal
One scene, several languages: the same picture with Turkish, English, German… voice and subtitles.

## Do
- `say 1s "Hello." tr="Merhaba." de="Hallo."` (or a `lang` block): pick with `build --lang tr`; subtitles and
  voice follow; timing warnings per language.
- Voice per language: Piper voices with permissive model cards (check and list licenses), espeak-ng fallback.
- Player: optional language switch when a file holds several tracks per line (decide: one file per language
  is simpler; note the choice in DECISIONS).
- Non-Latin text: subtitles and `text` with correct font fallback; test with Turkish characters (ı, ş, ğ).

## Done when
- examples/hello in two languages builds; stills checked; tests; SYSTEM_PROMPT stays under 1,300 tokens.

## Out of scope
Cloud TTS (needs accounts: ask the owner). Right-to-left layout.
