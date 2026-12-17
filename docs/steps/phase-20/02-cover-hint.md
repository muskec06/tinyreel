# phase-20/02 — A prompt hint for icons beside text, if it pays

## Do
- If v8 answers with covers-text (see bench/WARNINGS.md) are mostly icon-at-left on centred text: try one short "Style that works" line (an icon beside its text: `anchor=start`), keeping ai/SYSTEM_PROMPT.md under 1,300 tokens by cutting an equal amount. Re-ask only compare, login, steps, error and progress for the four v8 models (`--tag v9`, cap $0.5) and compare covers-text and clean counts with v8 on those briefs.
- Keep the line only if covers-text drops and nothing else gets worse; otherwise revert and note it in "Tried and rejected". DECISIONS line either way.

## Out of scope
New warnings.
