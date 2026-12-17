# phase-28/02 — Re-anchor a text after its icon, only if 01 says it is right

## Do
- Only if 01's re-anchor clears most cases and the stills look intended: the compiler moves the text to `anchor=start` after the icon with a note (`line N: text "msg" started after icon "x" …; write anchor=start x=…`), as D-040 does for titles; warnings drop by that many. Test, LANGUAGE.md, warning-counts and README numbers, DECISIONS line.
- Otherwise "skipped" with the counts.

## Out of scope
Prompt changes and live evals.
