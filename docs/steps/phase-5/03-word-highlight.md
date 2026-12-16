# phase-5/03 — Word highlight in subtitles

## Goal
`sub=words` on the reel line: the spoken word lights up in the subtitle (karaoke style), timed from the voice track.

## Do
- Word times: split voiced length by syllable estimate (no aligner), CSS steps on a highlight span per word.
- Measure CSS bytes per second of speech; keep default subtitles unchanged.

## Done when
- hello.reel variant shows it in stills at two times; test.

## Out of scope
Forced alignment models.
