# Piper in the browser: feasibility (phase 192/01) — 2026-12-22

Nothing shipped. Trial in Chromium with onnxruntime-web 1.31.1 (one thread: Pages sends no cross-origin isolation headers) and the gallery's own voice, en_US-ljspeech-medium.

**Answer: yes for English, without GPL code.** The voice model does not need espeak-ng itself, only phonemes; misaki-js (Apache-2.0) makes nearly the same ones.

| phonemes from | license | differ from espeak-ng | words misheard by Whisper base.en |
|---|---|---:|---:|
| espeak-ng (as the CLI) | GPL-3.0 | – | 48 of 652 (7.4 %) |
| misaki-js 'gb' | Apache-2.0 | 1.7 % | 59 of 652 (9.0 %) |
| phonemize | MIT | 8.1 % | 224 (34.4 %) |
| tinyg2p en-US | MIT | 5.9 % | 308 (47.2 %) |

First column of numbers: all 190 gallery `say` lines, accent marks and length ignored. Second: every third line (64), so small gaps are noise; numerals written as digits count as misheard for all four. The last two write American sounds for a voice trained on British ones, mapped only roughly here.

| what | value |
|---|---:|
| browser sound against Piper, same phonemes, no random noise | 92.9 dB SNR (the same voice) |
| speed on this machine | 4.0× real time, first line 0.6 s, model start 2.9 s |
| the same with the CPU slowed 4× (a stand-in for a phone) | 0.8× real time, first line 3.1 s, model start 14 s |
| download, once | about 75 MB: model 63.5, phonemes 7.2 and runtime 3.8 (gzip) |

- Model: Hugging Face (rhasspy/piper-voices) allows other sites to fetch it (CORS); LJSpeech is public domain. Runtime: MIT.
- Not checked: a real phone, memory, Safari and Firefox, and nobody has listened yet. License facts are what the packages state.
- German and Turkish: no GPL-free phonemes tested; they keep the browser's voice.

## Question to the owner
Build it (192/02), English only, behind a "Natural voice" button that names the download size?
