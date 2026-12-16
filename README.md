<div align="center">

# tinyreel

**Picture, motion, subtitles and sound in one self-contained SVG.**<br>
A tiny scene language for AI models: a narrated video in about **600 tokens**, **3.5× fewer** than writing the SVG + CSS by hand, and the voice comes for free.

[![CI](https://github.com/muskec06/tinyreel/actions/workflows/ci.yml/badge.svg)](https://github.com/muskec06/tinyreel/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![dependencies](https://img.shields.io/badge/runtime_dependencies-0-brightgreen.svg)](package.json)
[![Playground](https://img.shields.io/badge/try_it-playground-3cff9a.svg)](https://muskec06.github.io/tinyreel/)

[**Playground**](https://muskec06.github.io/tinyreel/) · [Gallery](#gallery) · [Benchmark](#benchmark) · [How sound becomes text](#how-sound-becomes-text) · [AI prompt](ai/SYSTEM_PROMPT.md) · [Format spec](spec/CODEAUDIO.md)

<a href="https://muskec06.github.io/tinyreel/?ex=hello"><img src="docs/gallery/hello.preview.svg" width="560" alt="A circuit board slides in, its LED lights up and radio waves pulse, with subtitles: Hello. This little scene is a single SVG file."></a>

<sub>Above: the 5 KB silent preview. <a href="https://muskec06.github.io/tinyreel/?ex=hello"><b>▶ Play it with sound</b></a>, or download <a href="docs/gallery/hello.svg">hello.svg</a> (59 KB) and open it in any browser.</sub>

</div>

---

## Why

Video made by AI usually ends up as a pile of files: frames, an MP3, an SRT, a project file. Change one word of the narration and everything is rendered again.

tinyreel keeps the whole thing as **text in one file**. A model writes a few lines; the compiler produces an SVG where every shape is a named `<g>`, every motion is a CSS keyframe on one timeline, every subtitle is `<text>`, and the sound, voice included, is an `<audio-code>` block of numbers you can read, diff and edit. A 7 KB player inside the file keeps picture and sound in sync.

<table>
<tr><th>You (or a model) write: 27 lines</th><th>You get: one SVG that plays</th></tr>
<tr>
<td valign="top">

```
reel 640x360 6.6s bg=#0e1726 poster=2.4
rect board 200,140 240x120 r=10 fill=#14664a
rect chip 270,168 84x64 r=4 in=board fill=#1c1f24
circle led 410,166 8 in=board fill=#3a3f46
path wave1 "M462 186 A18 18 0 0 1 462 214" stroke=#3cff9a
…
move  board 0s..0.9s from=0,70
color led   1.4s #3a3f46>#3cff9a
pulse wave1 1.5s..6.6s period=1.2s
sfx 1.4s chime
say 0.4s "Hello. This little scene is a single SVG file."
```

</td>
<td valign="top">

```xml
<g id="board"><g class="a" style="animation-name:k2">…
<g class="a sub" style="animation-name:u0">
  <text …>Hello. This little scene is a single SVG file.</text>
<audio-code sr="16000" hop="512" samples="105600">
<track id="s1" kind="voice" at="0.400s" text="Hello. …">
<g at="0.000s" gainDb="29">
<cosine at="0.096s" gainOffsetDb="-1" bins="21:5,0,-9,-8 …"/>
…
<script>/* 7 KB player: click to play */</script>
```

</td>
</tr>
</table>

Full source: [`examples/hello.reel`](examples/hello.reel) → [`docs/gallery/hello.svg`](docs/gallery/hello.svg).

## Gallery

Every scene below is one `.reel` file and one SVG. Click a picture to hear it in the playground.

| | |
|:-:|:-:|
| <a href="https://muskec06.github.io/tinyreel/?ex=ohms-law"><img src="docs/gallery/ohms-law.preview.svg" width="400" alt="Ohm's law explainer: a circuit draws itself"></a><br>**Explainer**: a circuit draws itself, current flows, the formula lands · [`ohms-law.reel`](examples/ohms-law.reel) | <a href="https://muskec06.github.io/tinyreel/?ex=app-tap"><img src="docs/gallery/app-tap.preview.svg" width="400" alt="App demo: a tap, a ripple and a toast"></a><br>**Product demo**: tap, ripple, toast, click sound · [`app-tap.reel`](examples/app-tap.reel) |
| <a href="https://muskec06.github.io/tinyreel/?ex=data-story"><img src="docs/gallery/data-story.preview.svg" width="400" alt="Bar chart growing quarter by quarter"></a><br>**Data story**: bars grow, the narrator gives the number · [`data-story.reel`](examples/data-story.reel) | <a href="https://muskec06.github.io/tinyreel/?ex=jingle"><img src="docs/gallery/jingle.preview.svg" width="400" alt="Equalizer bars and a check mark"></a><br>**Music**: a melody and a chord written as notes · [`jingle.reel`](examples/jingle.reel) |

## Benchmark

What a model has to write for the same scene. The right column is the compiler's own SVG + CSS for **picture and motion only** (already compact, so this is a lower bound); the sound is not counted there, because nobody writes it by hand.

| scene | .reel tokens | SVG + CSS tokens | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit | 773 | 3,562 | 4.6× | 59.6 KB |
| app-tap | 762 | 2,158 | 2.8× | 45.7 KB |
| data-story | 651 | 1,894 | 2.9× | 50.4 KB |
| hello | 579 | 2,063 | 3.6× | 58.8 KB |
| jingle | 668 | 2,248 | 3.4× | 30.6 KB |
| ohms-law | 746 | 2,652 | 3.6× | 54.4 KB |
| **total** | **4,179** | **14,577** | **3.5×** | |

Tokenizer o200k_base. The whole language guide, [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md), is about 1,200 tokens and is read once per conversation. Reproduce: `npm run bench`.

## How sound becomes text

```
PCM 16 kHz ──► MDCT, 64 ms window, 32 ms hop ──► per frame: strongest coefficients ──► q9 integers
                                                └─► the rest: noise level per band ──► <band knots="…">
```

- **Frames.** 512 real coefficients per 32 ms. Bin *k* sits at (k + 0.5) × 15.6 Hz.
- **Gains.** Every 16 frames share a `gainDb`; each frame stores a whole-dB `gainOffsetDb`.
- **q9.** A coefficient becomes `round(9·√(|c|/A))` with its sign: −9…9, finer steps for quiet parts, about a 38 dB range. Runs are written as `start:q,q,q`.
- **Noise bands.** What is left is stored as 11 band levels every 128 ms and filled back with seeded noise, so the browser and Node decode the same samples.

The decoder is 60 lines of JavaScript and lives inside every file. Details: [`spec/CODEAUDIO.md`](spec/CODEAUDIO.md).

## Quick start

```bash
git clone https://github.com/muskec06/tinyreel && cd tinyreel && npm install
sudo apt install espeak-ng            # optional: offline voices for `say` (robotic)
node bin/tinyreel.js build examples/hello.reel -o out/hello.svg
node bin/tinyreel.js check my-scene.reel        # "file:line: message" errors
node bin/tinyreel.js stats out/hello.svg        # picture / sound / player sizes
node bin/tinyreel.js audio voice.wav -o voice.xml   # any WAV as a codeaudio track
node tools/render.mjs out/hello.svg -o out/hello.mp4   # frame-exact MP4 (Chrome + ffmpeg)
```

Without espeak-ng the build still works: subtitles are timed by an estimate and the player speaks `say` lines with the browser's own voice.

**Natural voice (optional, offline):** [Piper](https://github.com/OHF-Voice/piper1-gpl) runs as a separate program, so its GPL license does not touch tinyreel or your SVGs. The LJSpeech voice is trained on public-domain recordings.

```bash
pipx install piper-tts                # or: pip install piper-tts
base=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ljspeech/medium
curl -LO $base/en_US-ljspeech-medium.onnx -LO $base/en_US-ljspeech-medium.onnx.json
export TINYREEL_PIPER_MODEL=$PWD/en_US-ljspeech-medium.onnx
node bin/tinyreel.js build examples/hello.reel -o out/hello.svg   # picks Piper; --voice espeak|piper|none to choose
```

Other Piper voices: `say 1s "Hi." voice=piper:en_GB-alan-low` loads `en_GB-alan-low.onnx` from the same folder (check each voice's model card license). Piper is not bit-exact between runs, so rebuild with `--reuse old.svg` to keep voices byte-identical.

## Use it with an AI

Give your model [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md) and ask for a scene. Coding agents (Claude Code, Codex, Cursor) can follow [`AGENTS.md`](AGENTS.md): write, `check`, build, look at a still, render.

## Honest limits

- **Not a compression format.** Sound costs about 6 KB per second as text, roughly three times Opus at similar quality. The point is that it is editable, diffable and lives in the same file.
- **The voice is only as good as the engine.** espeak-ng is robotic, Piper sounds natural; any engine that returns 16 kHz samples can be plugged in (`compile(src, { voice })`). The gallery uses Piper (LJSpeech).
- **16 kHz.** Fine for speech and effects; music above 8 kHz is cut.
- **Flat shapes.** No bitmaps, filters or 3D yet.

## Credits

The idea of keeping sound as frame-wise cosine coefficients next to SVG drawings comes from the *Qwen-SVG* technical report (Qwen team, 2026, arXiv:2612.15631), which describes the format but releases no code. tinyreel is an independent, open implementation of that idea with its own scene language, encoder, decoder and player.

## License

[Apache-2.0](LICENSE) © 2026 Mustafa Keceli. **What you make is yours:** SVG and video files produced by tinyreel, including the player embedded in them, can be used under any terms, without attribution (output exception in [NOTICE](NOTICE)).
