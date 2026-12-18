# phase-116/01 — Memory on long videos

Phase 115 gave the whole mix its own worker. The player asks for every next part as soon as the one before arrives (src/runtime.js `next`), so the part chain now runs through the whole file while the whole mix decodes: seeks are instant, but at 10 min the page holds every part and the whole mix (long-check heap 53 → 78 MB). A phone has less.

## Do
- The chain asks for parts at most about 1 min ahead of the play position; it goes on as the play moves (the existing `next` look, or a timer).
- When the whole mix takes over, drop the parts (`got`) and stop asking for parts; a part worker with nothing to do ends.
- Seeks must stay fast where it matters: a seek within the minute ahead, and any seek once the whole mix plays. A seek elsewhere while loading asks its own part, as before.
- A player test: after the hand-over no part is held (expose a count only through an existing test hook, or measure heap), and a seek after it plays at once.
- long-check (heap, samples identical, seeks) and slow-check (both) again; numbers in the handoff.

## Out of scope
Changing the format, the decoder or the encoder.
