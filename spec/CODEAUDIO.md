# codeaudio format (v0.3)

Sound stored as readable XML inside an SVG. One `<audio-code>` element holds every track of a scene.

```xml
<audio-code sr="16000" hop="512" samples="105600">
<track id="s1" kind="voice" at="0.400s" text="Hello." voice="en-us" rate="150" frames="88">
<g at="0.000s" gainDb="29">
<cosine at="0.096s" gainOffsetDb="-1" bins="21:5,0,-9,-8 36:-6,-6"/>
</g>
<band lo="0" hi="3" knots="0.000s:-5 0.128s:-3 0.640s:-90"/>
</track>
</audio-code>
```

## Elements

| element | attributes |
|---|---|
| `audio-code` | `sr` sample rate (22050 by default since 0.56; 16000 in older files and `audio=small`; times in `at` and `knots` are seconds, decoders and the player follow `sr`), `hop` M = coefficients per frame (512), `samples` length of the mix |
| `track` | `at` start of the track in the mix, `frames`, `kind` (voice, sfx, tone, notes, drums, clip; a label: decoders mix every kind the same way), `vol` gain (default 1); voice tracks keep `text`, `voice`, `rate`, `lang` (`voice` names the engine's voice: `en-us` for espeak-ng, `piper:<model>` for Piper; it is a label, decoders ignore it). `enc` names a non-default encoder preset (`small`, `music`); also a label for tools, ignored by decoders. `frames="0"` with `text` = voice not encoded; players may speak it. `same` (v0.3) = the `id` of an earlier track whose coded data this track shares: the track has no children and every attribute but `id`, `at` and `same` equal to that track's; decoders use that track's `frames`, `g` and `band` at this track's `at` |
| `g` | group of up to 16 frames: `at` (first frame), `gainDb` (integer) |
| `cosine` | one frame: `at`, `gainOffsetDb` (integer), `bins` = runs `start:q,q,…` separated by spaces. Since v0.2 a frame may be `short="S"` (S = 8): S short blocks of m = M / S coefficients, bin `m·j + k` is coefficient k of block j, and `gainOffsetDb` lists S integers, one per block |
| `band` | noise envelope for bins `lo..hi`: `knots` = `time:dB` pairs, linear in dB between knots, −90 = silence |

Times are `frame × hop / sr` seconds with three decimals; frame index = round(t × sr / hop).

Repeats (v0.3, since 0.109): a writer writes a track whose coded data and attributes (all but `id` and `at`) equal an earlier track's as `<track id="s9" kind="drums" at="30.000s" vol="0.5" frames="1294" same="s2"></track>`: a drum bar or a jingle that comes back costs one line. The reference always names a track written in full, earlier in the file; a v0.2 decoder reads such a track as silence.

Order (since 0.107): writers put the tracks in start order (`at`, ties in scene order), and in an SVG the `<audio-code>` after the player script, so a player reading a file that is still loading knows every track that starts before a time once a track starting after it has arrived, and can play the part it has. Decoders do not depend on the order: older files (tracks in scene order, `<audio-code>` before the script) decode as before; the mix sums tracks in file order, so reordering can change the last bits of a sample.

Parts (since 0.115, no format change): a writer may write one long sound as several tracks that start where the one before ends, each coded on its own; the tracks add up to the sound, as any tracks do. The reference compiler writes a `drums` line longer than 8 s as parts of whole bars, about 4 s each, so equal parts become `same=` references and a player reading a file that is still loading has the first part early. A part's `at` may have up to six decimals (decoders read `at` as a number of seconds; `parseFloat` reads any length).

## Decoding

1. Frame reference amplitude `A = 10^((gainDb + gainOffsetDb) / 20)`; in a short frame each block j has its own, from the j-th offset.
2. Coefficient for bin `b`: `c = sign(q) · A · (|q| / 9)²`. These bins are "main".
3. For every band and frame, level `d` (dB) interpolated from knots. If `d > −89`, each non-main bin gets
   `c += u · 1.7320508 · 10^(d/20) · 0.7`, where `u = 2·rnd() − 1` and `rnd` is mulberry32 seeded with 1 at
   the start of every track, drawn once per bin in band order, frame order, bin order (main bins draw too).
   In a short frame a band covers coefficients ceil(lo / S) … floor(hi / S) of every block, drawn in block order, then
   coefficient order; block j's level is `d + gainOffsetDb[j] − max(gainOffsetDb)` (quiet blocks get less noise).
4. Inverse MDCT per frame with the sine window `w[n] = sin(π(n + 0.5) / 2M)`:
   `y[n] = (2/M) · w[n] · Σ_k c[k] · cos(π/M · (n + 0.5 + M/2) · (k + 0.5))`, n = 0..2M−1,
   overlap-added at frame × M; the first M samples of the result are dropped.
   A short frame instead adds S inverse MDCTs of m coefficients (the same formula with m, window `sin(π(n + 0.5) / 2m)`),
   block j at frame × M + a + j·m with a = (M − m) / 2. A long frame next to a short one changes the half that
   touches it: before a short frame its right half is 1 for a samples, then the falling half of the short window
   (m samples), then 0; after a short frame its left half is the mirror. Aliasing still cancels (block switching).
5. Each track is scaled by `vol` and added to the mix at `at`. If the mix peak exceeds 0.98 it is scaled to 0.98.


### Damaged data (since 0.99)
A file can arrive cut short or edited. The reference decoder then does this, and decodes valid files exactly as before:
- A header out of range is an error with a message: `sr` outside 3000–192000, `hop` not a power of two in 16–8192, `samples` not a whole number in 0 … one hour.
- A track whose `frames` is not a whole number above 0, or whose frames reach more than four hops past `samples`, is skipped.
- A `same` that names no earlier track (missing, later, or itself a `same` track) makes that track silent.
- A value that does not read as a number (a run without `:`, a bin like `x9`, a missing `bins`, `knots` or `gainOffsetDb`) is silence; a sample that is not finite (a huge `gainDb`) is 0 before the peak scaling.
- The embedded player catches a decoding error: the picture and motion play without sound and the bar says "sound damaged".

## Encoding (reference encoder, `src/codeaudio.js`)

- Input padded with M zeros in front. Frames whose peak is below −60 dB are skipped.
- Per frame: the 28 largest coefficients that are within 32 dB of the frame peak become `q = sign · min(9, round(9·√(|c|/A)))`; zeros are dropped. Bins closer than 3 apart share a run (gaps written as 0).
- Block switching: a frame whose middle holds an attack (a 64-sample block more than 10 dB above the two before it, mean square above 1e-6) is coded with `short="8"`; its neighbours are computed with the start and stop windows. A short frame keeps up to twice the coefficients of a long one, each block against its own peak; its band levels are those of its loudest block.
- Residual (coefficient minus its quantised value) energy per band, averaged over 4 frames (every frame for `sfx`, `drums`, `tone`, `notes` and voice tracks: it keeps attacks sharp and keeps speech out of the pauses), rounded to whole dB; a knot is written only when the level changes. Knots carry their own times, so the spacing is the encoder's choice.

- Presets (encoder side only): `small` keeps 12 coefficients within 24 dB, `speech` (default) 28 within 32 dB, `music` 48 within 40 dB. Voice, `tone` and `notes` tracks keep 64 within 45 dB and `sfx` and `drums` tracks 128 within 50 dB, unless the scene asks for `small`. Measured in `bench/QUALITY.md`, `bench/VOICE-FIDELITY.md` and `bench/SFX-FIDELITY.md`.

Version 0.1 files have no `short` frames and decode exactly as before. Every SVG carries its own decoder, so a file
plays with the decoder it was built with.

Other encoders may choose coefficients differently; any file that follows the decoding rules is valid.

Credit: the frame-wise cosine representation follows the description of "CodeAudio" in the Qwen-SVG technical report (arXiv:2612.15631). This document and the code are an independent implementation.
