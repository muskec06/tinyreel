# Phase-54 handoffs

### phase-54/01-above-8k — done (8e957d0)
- What exists: tools/above-8k.mjs → bench/ABOVE-8K.md. Piper voice: 16.0 % of energy above 7 kHz, 7.7 % above 8 kHz. src/node.js `resample` 22,050 → 16,000: the box pre-filter rounds to length 1 (no filter), so tones at 8.5–11 kHz come through at −3.8 to −4.8 dB as aliases (a good resampler: below −60 dB). Against soxr the voice differs by 12.3 dB SNR, as much as the codec's own error.
- Decoders follow `sr` (test); trackToXml writes times with the 16 kHz SR, so a higher rate also needs a writer change.
- Next step will use: a windowed-sinc low-pass in `resample` (new step 01b), gallery re-voiced. Left: none.
