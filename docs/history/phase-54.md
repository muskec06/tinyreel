# Phase-54 handoffs

### phase-54/01-above-8k — done (8e957d0)
- What exists: tools/above-8k.mjs → bench/ABOVE-8K.md. Piper voice: 16.0 % of energy above 7 kHz, 7.7 % above 8 kHz. src/node.js `resample` 22,050 → 16,000: the box pre-filter rounds to length 1 (no filter), so tones at 8.5–11 kHz come through at −3.8 to −4.8 dB as aliases (a good resampler: below −60 dB). Against soxr the voice differs by 12.3 dB SNR, as much as the codec's own error.
- Decoders follow `sr` (test); trackToXml writes times with the 16 kHz SR, so a higher rate also needs a writer change.
- Next step will use: a windowed-sinc low-pass in `resample` (new step 01b), gallery re-voiced. Left: none.

### phase-54/01b-resampler — done (1f4b7d0)
- What exists: `resample` in src/node.js: windowed-sinc low-pass at 94 % of the lower Nyquist, 64 zero crossings, Kaiser β 8, normalised taps; 22,050 → 16,000: 7 kHz −0.0 dB, 7.5 kHz −4.8, 8–11 kHz −90 to −120 dB; about 0.34 s per second of audio. Test in eval.test.js.
- Gallery re-voiced, explainers regenerated, build deterministic, stills match. bench/ABOVE-8K.md, VOICE-FIDELITY.md (as built: SNR 13.9 dB, band error 2.46), QUALITY.md rewritten. Listen: out/listen/.
- Next step will use: the phase-54 gate. Open: raising SR keeps the 7.7 % above 8 kHz but needs a writer change (times use SR). Left: none.

### phase-54/02-phase54-gate — done (cef688b)
- What exists: report docs/reports/2026-12-17-phase-54.md, 0.55.0, phase-55 step files (sample rate as a build value; measure 22,050 Hz; gate).
- Next step will use: every use of `SR` (grep -n "\bSR\b" src/*.js), trackToXml times, synths in src/, readWav/resample. Left: none.
