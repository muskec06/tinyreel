# The sound

Every sound in a tinyreel file is text: a `<audio-code>` block inside the SVG, decoded by the player in the browser.
This page says what happens to a sound line and how close the result is to what went in. Every number comes from a
bench file named next to it, and `node tools/readme-numbers.mjs --check` fails when one of them moves.

Hear it first: the [listening page](https://muskec06.github.io/tinyreel/playground/listen.html) makes every effect,
drum and note line in your browser, encodes it as the compiler does, and plays it next to its source.

## From a line to the player

1. **Source.** `say` asks a voice engine (Piper in the gallery, espeak-ng as a fallback); `sfx`, `tone`, `notes` and
   `drums` are synthesised by src/synth.js; `clip` reads an audio file. All at 22,050 Hz (`audio=small`: 16 kHz).
2. **Transform.** The track is cut into 46 ms sine windows, 23 ms apart, and each becomes 512 cosine amplitudes (an
   MDCT). A window that holds an attack (a drum hit, a click, a hard consonant) becomes eight short windows of 6 ms
   instead, so the attack is not smeared over the 46 ms before it.
3. **Select.** Per window, the strongest cosines are kept (voices, tones and notes: up to 64 within 45 dB of the
   loudest; effects and drums: up to 128 within 50 dB), each as a value from −9 to 9 on a square-law ladder. What is
   left becomes a noise level per frequency band, so breath and hiss keep their colour without their bytes.
4. **Write.** Each window is one `<cosine>` line of text. The format is in [spec/CODEAUDIO.md](../spec/CODEAUDIO.md).
5. **Play.** The player rebuilds each window with an inverse MDCT (through an FFT), adds the noise, and mixes the
   tracks: every voice is brought to the same level, and in a scene with a voice, effects and music play under it.

## How close

**Voices** against a fresh Piper original ([bench/VOICE-FIDELITY.md](../bench/VOICE-FIDELITY.md)): SNR 12.3 dB, band error 2.54 dB,
against band error 5.29 dB before phase 53. Band error is the mean difference of the spectrum in 32 bands, in dB:
lower is closer. Nothing is added in silences: -177 dBFS in the original, -128 dBFS decoded. The sample rate matters
most: the same voices have a band error of 15.27 dB at 16 kHz, 2.54 dB at 22,050 Hz, because Piper speaks up to 11 kHz
and the `s` and `t` sounds live there.

**Effects and music** against their synth ([bench/SFX-FIDELITY.md](../bench/SFX-FIDELITY.md)): band error 0.30 to 3.13 dB (mean 1.53 dB) over 17 sounds.
After a sound ends the decoded track stays quiet: -56.3 dB at most against the sound (the hi-hat's tail; most are
below −70 dB).

**Attacks** ([bench/SHORT-WINDOWS.md](../bench/SHORT-WINDOWS.md), [bench/SFX-FIDELITY.md](../bench/SFX-FIDELITY.md)):
pre-echo is the faint copy of a hit that a long window spreads before it. With short windows and more cosines it fell
for every hit, for example click -9.4 → -24.0 dB, snare -8.7 → -25.3 dB (the loudest 5 ms in the 30 ms before the
onset, against the hit). The fifth explainer scene, [explain-attacks](gallery/explain-attacks.svg), draws
both from the coded data.

**Loudness** ([bench/LOUDNESS.md](../bench/LOUDNESS.md)): across the gallery, voices play at -19.5 to -18.9 dBFS (spread 0.7 dB);
a voice whose peaks would clip at that level has them brought down over about a millisecond first, which costs
no band error ([bench/VOICE-PEAKS.md](../bench/VOICE-PEAKS.md)). Effects and music sit under the voice in every
scene that has one.

## What it costs

A voice takes about 18 KB per second as text ([bench/QUALITY.md](../bench/QUALITY.md)), about eight times a
16 kbit/s Opus stream. That is a choice: small files are not the goal, staying close to the original is (D-069).
The gain is that the sound is text in the same file as the picture, so one SVG carries everything and a model can
write and edit all of it.

Speed ([bench/DECODE-SPEED.md](../bench/DECODE-SPEED.md), Node on one machine; a phone is several times slower): 36 s of sound decodes in 38 ms (1807 ms before 0.62).
To encode the same 36 s, its MDCT takes 20 ms (2321 ms before 0.63), the whole encode 219 ms.

## Try it

```bash
node tools/listen.mjs --wav out/listen   # the same pairs as WAV files
node tools/sfx-fidelity.mjs              # the effects table
node tools/loudness.mjs                  # the loudness table
```
