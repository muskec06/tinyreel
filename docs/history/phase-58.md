# Phase-58 handoffs

### phase-58/01-short-windows — done (0ff816e)
- What exists: tools/short-windows.mjs (block switching prototype: `codec`, `attacks`, `earlyEcho`) → bench/SHORT-WINDOWS.md; spec/proposals/short-windows.md (status: proposal); test of exact rebuild and attack detection.
- Result: pre-echo from 30 to 6 ms before an attack falls below −99 dB for every sfx and drum (click −17.6, snare −15.1 today in the prototype's long mode); whole-30 ms click −12.6 → −21.4 dB (rest is inside the masked last 6 ms); bytes the same or fewer; a voice gets 21 short frames, SNR unchanged.
- Next step will use: these numbers for the adopt/reject decision; if adopted, phase 59 changes decodeModel (embedded), the encoder and spec. Left: none.
