# Proposal: short windows for attacks

Status: adopted (D-074) and in the format since 0.60.0 (spec/CODEAUDIO.md v0.2, D-075); the prototype stays in tools/short-windows.mjs.

## Why
bench/SFX-FIDELITY.md: with today's frames (hop 512, a 46 ms window at 22,050 Hz) the quantisation error of the
frame that holds an attack spreads over the whole window, so a click or a snare is heard faintly up to about 20 ms
before it starts (pre-echo, about −12 dB against the sound's loudest 5 ms). More coefficients barely move it (D-072):
the error comes from the 19-step values, not from the dropped ones.

## The scheme
Block switching, as in the published MDCT codecs (written from its description):

- A frame that holds an attack (a 64-sample block in its middle more than 10 dB above the blocks before it) is coded
  as 8 short MDCTs of 64 coefficients (hop 64, sine window of 128), placed in the middle of the frame's span:
  short block j covers samples 224 + 64 j … 351 + 64 j of the frame's 1,024.
- The long frame before it uses a start window: its right half is 1 for 224 samples, a short sine slope for 64, then 0.
  The long frame after it uses the mirror (a stop window). Short frames may follow each other with no change.
- Time-domain aliasing still cancels: without quantisation the signal is rebuilt exactly (test in test/eval.test.js).
- Each short block has its own peak, so quiet blocks before the attack are coded against their own level.

## Candidate form
One attribute on the frame line; everything else as today:

```xml
<cosine at="0.534s" short="8" gainOffsetDb="-40,-38,-3,-1,-2,-4,-6,-8" bins="0:1,2 64:-3 130:9,7,4 …"/>
```

- `short="8"`: the frame is 8 short blocks; `bins` index `64 j + k` is coefficient k of block j.
- `gainOffsetDb` holds one offset per block.
- Window shapes are not written: a decoder knows them from which frames are short.

Old files have no `short` and decode as before. Each file carries its own player, so files built with the change
play everywhere; only an older copy of `xmlToModel` reading a new file would misread a short frame (as long).

## Measured (bench/SHORT-WINDOWS.md)
The prototype quantises like today's codec (no noise fill), once with long frames only and once with short frames.

- Pre-echo from 30 to 6 ms before the onset (what the attack does not mask): click −17.6 → below −99 dB,
  snare −15.1 → below −99, hi-hat −18.3 → below −99; every sfx and drum the same.
- Pre-echo in the whole 30 ms: click −12.6 → −21.4 dB, snare −13.1 → −19.6, chime −24.3 → −54.5; what is left
  is inside the last 6 ms, within the attack's own short window.
- Bytes: the same or fewer (short blocks before an attack are nearly empty). A voice: 21 short frames in 4.6 s,
  SNR unchanged, +1 % bytes.

## Cost of adopting
`decodeModel` (embedded in every file) learns short frames and the three window shapes; the encoder learns attack
detection; spec/CODEAUDIO.md gains the attribute. Noise bands stay per frame.
