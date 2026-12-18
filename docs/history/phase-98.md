# Phase-98 handoffs

### phase-98/01-damage-fuzz — done (ed96b3e)
- What exists: tools/damage-fuzz.mjs (28 damaged copies of hello/jingle/a soundless scene × stats, wav, vtt, decodeModel, page; about 35 s, in check.sh with Chromium), bench/DAMAGE-FUZZ.md: 0 fail (6 before, all player crashes).
- Decoder: bad header → "damaged sound data: …"; a track that cannot fit is skipped; unreadable values are silence; parsers tolerate missing attributes. Gallery decodes byte-identical (21 files checked).
- Player: decode or createBuffer errors → plays silent, bar says "sound damaged". Player 9,334 B (+386); gallery rebuilt, README bench rows updated; spec/CODEAUDIO.md "Damaged data"; D-088.
- Next step will use: the phase-98 gate. Open: none. Left: nothing.
