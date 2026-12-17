# phase-60/01 — A fair band error

tools/quality.mjs `bandError` compares 32 band energies per analysis frame and skips frames whose loudest band is below an absolute −50 dB. A quiet frame just before an onset (it holds only the first samples of the attack under its window tail) counts like a loud one: with short windows a chime scores 22 dB there, every other frame the same (phase 59 report).

## Do
- Skip frames whose loudest band is more than 40 dB below the loudest band of the whole signal (keep the −50 dB floor too). Regenerate every bench file that uses `bandError` through its tool (QUALITY, VOICE-FIDELITY needs Piper, SFX-FIDELITY, SPEECH-SWEEP only if cheap, SHORT-WINDOWS), README numbers through tools/readme-numbers.mjs, a test on a made-up quiet frame before an onset. Note in each regenerated file that the measure changed in 0.61.

## Out of scope
Encoder changes (02).
