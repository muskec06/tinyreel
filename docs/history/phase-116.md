# Phase-116 handoffs

### phase-116/01-part-memory — done (70e367c)
- What exists: the part chain asks for a part only when it is due within 60 s (timer, cleared on stop); `end()` drops `got` when the whole mix arrives (D-102); test "parts … about a minute ahead" (old player: chain reached 330 s).
- Numbers: long-check 10 min heap 78 → 52 MB (phase 114: 53), 5 min 36 → 27 MB; all lengths pass, samples identical; slow-check both modes pass, seeks to 1:00 and PageDown 10–16 ms. Player 13.4 KB.
- Next step will use: phase-116/02 gate. Left: none.
