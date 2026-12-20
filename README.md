<div align="center">

<a href="https://muskec06.github.io/tinyreel/media/banner.mp4"><img src="https://muskec06.github.io/tinyreel/media/banner.webp" width="100%" alt="tinyreel: picture, motion, words and sound in one SVG. Four shapes turn into a waveform."></a>

**Picture, motion, subtitles and sound in one self-contained SVG.**<br>
A tiny scene language for AI models: a narrated video in about **600 tokens**, **6.9× fewer** than writing the SVG + CSS by hand, and the voice comes for free.

[![CI](https://github.com/muskec06/tinyreel/actions/workflows/ci.yml/badge.svg)](https://github.com/muskec06/tinyreel/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![dependencies](https://img.shields.io/badge/runtime_dependencies-0-brightgreen.svg)](package.json)
[![Playground](https://img.shields.io/badge/try_it-playground-3cff9a.svg)](https://muskec06.github.io/tinyreel/)

[**Playground**](https://muskec06.github.io/tinyreel/) · [One file](#one-file-for-picture-motion-words-and-sound) · [Gallery](#gallery) · [Benchmark](#benchmark) · [Sound as text](#sound) · [Language](docs/LANGUAGE.md) · [AI prompt](ai/SYSTEM_PROMPT.md) · [Format spec](spec/CODEAUDIO.md)

</div>

## Six scenes, one file each

Each is one hand-written `.reel` file compiled to one SVG; click a poster for the MP4. [Full gallery](#gallery) · [try one in the playground](https://muskec06.github.io/tinyreel/)

| | | |
|:-:|:-:|:-:|
| <a href="https://muskec06.github.io/tinyreel/media/seasons.mp4"><img src="https://muskec06.github.io/tinyreel/media/seasons.jpg" width="260" alt="The Earth with its tilted axis going round the Sun"></a><br>**Science**: why summer is warm: the tilt, not the distance · [`.reel`](examples/seasons.reel) | <a href="https://muskec06.github.io/tinyreel/media/neural-net.mp4"><img src="https://muskec06.github.io/tinyreel/media/neural-net.jpg" width="260" alt="A 3-4-2 network lights up layer by layer and picks cat"></a><br>**AI**: a neural network's forward pass, weight by weight · [`.reel`](examples/neural-net.reel) | <a href="https://muskec06.github.io/tinyreel/media/dns.mp4"><img src="https://muskec06.github.io/tinyreel/media/dns.jpg" width="260" alt="A message dot visits the root, .com and name servers"></a><br>**Computing**: how a name finds its address, trip by trip · [`.reel`](examples/dns.reel) |
| <a href="https://muskec06.github.io/tinyreel/media/supply-demand.mp4"><img src="https://muskec06.github.io/tinyreel/media/supply-demand.jpg" width="260" alt="Supply and demand lines cross; demand shifts right and the price rises"></a><br>**Economics**: demand moves and the price follows · [`.reel`](examples/supply-demand.reel) | <a href="https://muskec06.github.io/tinyreel/media/doppler.mp4"><img src="https://muskec06.github.io/tinyreel/media/doppler.jpg" width="260" alt="A car with a siren passes a listener; the rings bunch up ahead of it"></a><br>**Sound**: a siren written as notes drops in pitch as the car passes · [`.reel`](examples/doppler.reel) | <a href="https://muskec06.github.io/tinyreel/media/agent-edit.mp4"><img src="https://muskec06.github.io/tinyreel/media/agent-edit.jpg" width="260" alt="A scene changes after a two-line edit"></a><br>**Edit by agent**: "make it orange, call it Ready": two lines change · [`.reel`](examples/agent-edit.reel) |

```bash
git clone https://github.com/muskec06/tinyreel && cd tinyreel && npm install
node bin/tinyreel.js build examples/hello.reel -o out/hello.svg   # open it in a browser and click
```

More commands: [Quick start](#quick-start).

## Overview

Video made by AI usually ends up as a pile of files: frames, an MP3, an SRT, a project file. Change one word of the narration and everything is rendered again.

tinyreel keeps the whole thing as **text in one file**. A model writes a few lines of `.reel`; the compiler produces an SVG where every shape is a named `<g>`, every motion is a CSS keyframe on one timeline, every subtitle is `<text>`, and the sound, voice included, is an `<audio-code>` block of numbers you can read, diff and edit. A 14 KB player inside the file keeps picture and sound in sync. Open it in any browser, or render a frame-exact MP4.

The file is also readable without eyes: screen readers get its title and voice script, and the player works from the keyboard. Every MP4 gets its subtitles beside it as a `.vtt` (the playground saves one too), and `--no-subs` leaves them out of the picture for sites that show captions themselves.

The sound aims to stay close to its source, not to be small: voices are kept at 22,050 Hz with a band error of 2.54 dB against their Piper original, clicks and drum hits are coded with short windows so they stay sharp, and every voice plays at the same level. Hear each effect against its source on the [listening page](https://muskec06.github.io/tinyreel/playground/listen.html), or read [how close each kind of sound is](docs/SOUND.md).

## One file for picture, motion, words and sound

<a href="https://muskec06.github.io/tinyreel/media/code-to-video.mp4"><img src="https://muskec06.github.io/tinyreel/media/code-to-video.webp" width="100%" alt="Left: the hello scene's source, each line typed when it takes effect. Right: the scene playing."></a>

<sub>Left, the scene's own source; right, what it compiles to. Each motion and sound line is typed the moment it takes effect. Made by [`tools/split.mjs`](tools/split.mjs) from [`hello.reel`](examples/hello.reel) · [▶ MP4 with sound](https://muskec06.github.io/tinyreel/media/code-to-video.mp4) · [open the SVG](docs/gallery/code-to-video.svg)</sub>

### Editing changes a line or two

<a href="https://muskec06.github.io/tinyreel/media/agent-edit.mp4"><img src="https://muskec06.github.io/tinyreel/media/agent-edit.webp" width="100%" alt="A request: make the button orange and call it Ready. Two lines of the scene change, and the result follows."></a>

Because the video is source code, an agent edits it like code: "make the button orange and call it Ready" is two changed lines; over MCP the agent sends just those as one `tinyreel_build` call with two `{old, new}` edits, and the same call rebuilds. Voices whose text did not change are reused byte for byte. [▶ MP4](https://muskec06.github.io/tinyreel/media/agent-edit.mp4) · [`agent-edit.reel`](examples/agent-edit.reel)

Measured: four models got 40 change requests on twenty-seven example scenes, one pass each ("add a fifth quarter", "add French", "make the electrons twice as slow", "make the pitch drop three semitones"). 146 of 160 changes landed; the median edit took out 3 lines and put in 3.5. Every edit, before and after: [docs/EDITS.md](docs/EDITS.md) · scores: [`bench/EDIT.md`](bench/EDIT.md).

### Picture

Shapes are `rect circle ellipse line path poly text code icon image shot chart`, each with an id; `in=parent` nests one shape in another so they move together. `icon` draws one of 44 built-in line icons (server, cloud, database, user…); `image` embeds a small PNG/JPG/SVG. `chart id x,y WxH bars 12,18,9 labels=A,B,C` (or `line`) draws plain shapes named `id-1…`, so `scale id-1 1s..2s 0..1` grows a bar from its base. `shot` plays a 3D moment: a [tinythree](https://github.com/muskec06/tinythree) scene rendered to frames by `tools/shot3d.mjs` (WebGL in headless Chromium, about 40 KB a second as WebP frames), on the reel's timeline.

```
rect board 200,140 240x120 r=10 fill=#14664a
circle led 410,166 8 in=board fill=#3a3f46
code src 40,60 "rect box 10,10 50x20\nsay 0.5s \"Hi.\"" size=12
```

### Motion

Every motion sits on one absolute timeline: `move fade scale spin color pulse draw show hide type`.

```
move  board 0s..0.9s from=0,70        # slide in
color led   1.4s #3a3f46>#3cff9a      # LED on
draw  wave1 1.5s..2s                  # stroke draws itself
type  src   0.2s..3s cursor           # code typed letter by letter
```

### Words

`say` speaks a line and shows it as a subtitle timed to the real voice; `sub` adds a subtitle without voice. When a voice starts up to half a second early, the compiler moves it after the one before and says so; a larger overlap is a warning that says where to move it. `reel … sub=words` lights each word as it is spoken (timed by syllables, about 300 bytes of CSS per second of speech, `npm run bench`); long lines wrap onto two rows.

```
say 0.4s "Hello. This little scene is a single SVG file."
```

Longer videos come in parts: `reel 640x360 auto`, then `part 8s intro` lines. Inside a part every time starts at 0 and its shapes show only during it, so a model never adds up seconds; `part 9s login in=slide` (or `fade`, `wipe`) brings a part in ([`passwords.reel`](examples/passwords.reel), 36 s in four parts).

One scene can carry several languages: `reel … langs=tr,de`, then `tr="…" de="…"` on `say`, `sub`, `text` and `code` lines, and `tinyreel build --lang tr`. Each language gets its own voice ([`greeting.reel`](examples/greeting.reel): [English](https://muskec06.github.io/tinyreel/media/greeting.mp4) · [Türkçe](https://muskec06.github.io/tinyreel/media/greeting.tr.mp4) · [Deutsch](https://muskec06.github.io/tinyreel/media/greeting.de.mp4)).

### Sound

Voice, effects (`sfx chime`), notes and chords (`notes 2s C5,E5+G5`), drum beats (`drums 1s..5s "khsh"`) and audio files (`clip`) all become `<audio-code>` text inside the SVG. These five scenes explain how, and are tinyreel scenes themselves, generated from real codec data (the hello voice; a snare hit) by [`tools/explainers.mjs`](tools/explainers.mjs) (to hear every effect, drum and note against its source, made in your browser: [listen](https://muskec06.github.io/tinyreel/playground/listen.html); how close each kind of sound is to its source, on one page: [docs/SOUND.md](docs/SOUND.md)):

| | |
|:-:|:-:|
| <a href="https://muskec06.github.io/tinyreel/media/explain-windowing.mp4"><img src="https://muskec06.github.io/tinyreel/media/explain-windowing.jpg" width="400" alt="Windowing"></a><br>**1 · Windowing**: 46 ms sine windows, 23 ms apart; each is one `<cosine>` line | <a href="https://muskec06.github.io/tinyreel/media/explain-cosines.mp4"><img src="https://muskec06.github.io/tinyreel/media/explain-cosines.jpg" width="400" alt="Cosines"></a><br>**2 · Cosines**: one window is a sum of cosines, each a bin and a digit |
| <a href="https://muskec06.github.io/tinyreel/media/explain-ladder.mp4"><img src="https://muskec06.github.io/tinyreel/media/explain-ladder.jpg" width="400" alt="The q9 ladder"></a><br>**3 · The q9 ladder**: amplitude = A·(q/9)², finer steps for quiet parts | <a href="https://muskec06.github.io/tinyreel/media/explain-reconstruction.mp4"><img src="https://muskec06.github.io/tinyreel/media/explain-reconstruction.jpg" width="400" alt="Reconstruction"></a><br>**4 · Reconstruction**: the voice you hear, rebuilt from those numbers |
| <a href="https://muskec06.github.io/tinyreel/media/explain-attacks.mp4"><img src="https://muskec06.github.io/tinyreel/media/explain-attacks.jpg" width="400" alt="Attacks"></a><br>**5 · Attacks**: one long window smears a snare hit before it starts (pre-echo); eight short windows keep it sharp | |

```xml
<audio-code sr="22050" hop="512" samples="180810">
<track id="s1" kind="voice" at="0.400s" text="Hello. …" voice="piper:en_US-ljspeech-medium" rate="150" frames="146">
<g at="0.000s" gainDb="35">
<cosine at="0.023s" gainOffsetDb="-12" bins="9:4,5,-4,-6,0,4,-3,-4,2 20:2,5,5,0,-4,0,4,0,-6,-5,3,4,5,8,9 …"/>
```

- **Frames.** 512 real coefficients per 23 ms at 22,050 Hz (MDCT, sine window). Bin *k* sits at (k + 0.5) × 21.5 Hz. Files built before 0.56 (and `audio=small`) use 16 kHz: 32 ms, 15.6 Hz.
- **Gains.** Every 16 frames share a `gainDb`; each frame stores a whole-dB `gainOffsetDb`.
- **q9.** A coefficient becomes `round(9·√(|c|/A))` with its sign: −9…9. Runs are written as `start:q,q,q`.
- **Noise bands.** What is left is stored as 11 band levels every 128 ms and filled back with seeded noise, so the browser and Node decode the same samples.

The decoder is 60 lines of JavaScript and lives inside every file. Details: [`spec/CODEAUDIO.md`](spec/CODEAUDIO.md).

**Size vs quality:** `reel … audio=small|speech|music` picks an encoder preset; the format stays the same. Measured by `node tools/quality.mjs` in [`bench/QUALITY.md`](bench/QUALITY.md): `small` saves about a third of the voice bytes for +0.5 dB band error, `music` halves the error on notes and chords; effects and drums get a noise level per frame (drums 6.9 → 2.2 dB for a third more bytes).

## Gallery

Every scene is one `.reel` file and one SVG. Click a poster for the MP4, or open the SVG and click it to play in the browser (keyboard: Space or Enter plays and pauses, the arrows seek 2 s, PageUp and PageDown jump between the parts of a long scene; screen readers get its title and voice script). The [playground](https://muskec06.github.io/tinyreel/) saves the SVG and, for a scene with subtitles, its captions as `.vtt`.

| | |
|:-:|:-:|
| <a href="https://muskec06.github.io/tinyreel/media/ohms-law.mp4"><img src="https://muskec06.github.io/tinyreel/media/ohms-law.jpg" width="400" alt="Ohm's law explainer: a circuit draws itself"></a><br>**Explainer**: a circuit draws itself, current flows · [`.reel`](examples/ohms-law.reel) · [SVG](docs/gallery/ohms-law.svg) | <a href="https://muskec06.github.io/tinyreel/media/app-tap.mp4"><img src="https://muskec06.github.io/tinyreel/media/app-tap.jpg" width="400" alt="App demo: a tap, a ripple and a toast"></a><br>**Product demo**: tap, ripple, toast, click · [`.reel`](examples/app-tap.reel) · [SVG](docs/gallery/app-tap.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/data-story.mp4"><img src="https://muskec06.github.io/tinyreel/media/data-story.jpg" width="400" alt="Bar chart growing quarter by quarter"></a><br>**Data story**: bars grow, the narrator gives the number · [`.reel`](examples/data-story.reel) · [SVG](docs/gallery/data-story.svg) | <a href="https://muskec06.github.io/tinyreel/media/jingle.mp4"><img src="https://muskec06.github.io/tinyreel/media/jingle.jpg" width="400" alt="Equalizer bars and a check mark"></a><br>**Music**: a melody, a chord and a drum beat written as text · [`.reel`](examples/jingle.reel) · [SVG](docs/gallery/jingle.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/atom-3d.mp4"><img src="https://muskec06.github.io/tinyreel/media/atom-3d.jpg" width="400" alt="A 3D atom turning next to its labels"></a><br>**3D shot**: a tinythree atom inside a narrated reel · [`.reel`](examples/atom-3d.reel) · [`.t3`](examples/atom.t3) · [SVG](docs/gallery/atom-3d.svg) |<a href="https://muskec06.github.io/tinyreel/media/binary-search.mp4"><img src="https://muskec06.github.io/tinyreel/media/binary-search.jpg" width="400" alt="Binary search finds 37 among fifteen sorted numbers in three looks"></a><br>**Algorithm**: binary search, narrated, in two parts · [`.reel`](examples/binary-search.reel) · [SVG](docs/gallery/binary-search.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/request-flow.mp4"><img src="https://muskec06.github.io/tinyreel/media/request-flow.jpg" width="400" alt="A request travels from user to server to database"></a><br>**Diagram**: a request flows through icons · [`.reel`](examples/request-flow.reel) · [SVG](docs/gallery/request-flow.svg) | <a href="https://muskec06.github.io/tinyreel/media/greeting.mp4"><img src="https://muskec06.github.io/tinyreel/media/greeting.jpg" width="400" alt="Greeting in three languages"></a><br>**Languages**: one scene, English, Turkish and German · [`.reel`](examples/greeting.reel) · [SVG](docs/gallery/greeting.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/passwords.mp4"><img src="https://muskec06.github.io/tinyreel/media/passwords.jpg" width="400" alt="How passwords are stored, in four parts"></a><br>**Parts**: a 36-second explainer in four parts, each timed from 0 · [`.reel`](examples/passwords.reel) · [SVG](docs/gallery/passwords.svg) |<a href="https://muskec06.github.io/tinyreel/media/git-branch.mp4"><img src="https://muskec06.github.io/tinyreel/media/git-branch.jpg" width="400" alt="A git branch splits off main, gets two commits and merges back, with the commands typed beside it"></a><br>**Developers**: git branch and merge, with the commands typed beside it · [`.reel`](examples/git-branch.reel) · [SVG](docs/gallery/git-branch.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/hello.mp4"><img src="https://muskec06.github.io/tinyreel/media/hello.jpg" width="400" alt="A board wakes up and says hello"></a><br>**Hello**: a board wakes up and says hello · [`.reel`](examples/hello.reel) · [SVG](docs/gallery/hello.svg) | <a href="https://muskec06.github.io/tinyreel/media/banner.mp4"><img src="https://muskec06.github.io/tinyreel/media/banner.jpg" width="400" alt="Banner: shapes become a waveform"></a><br>**Banner**: the loop at the top of this page · [`.reel`](examples/banner.reel) · [SVG](docs/gallery/banner.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/countdown.mp4"><img src="https://muskec06.github.io/tinyreel/media/countdown.jpg" width="400" alt="A countdown pops 3, 2, 1 and the release goes live"></a><br>**Countdown**: one `count … pop` line pops 3, 2, 1 on the beat · [`.reel`](examples/countdown.reel) · [SVG](docs/gallery/countdown.svg) | <a href="https://muskec06.github.io/tinyreel/media/sound-check.mp4"><img src="https://muskec06.github.io/tinyreel/media/sound-check.jpg" width="400" alt="Four tiles light up in turn: drums, click and pop, notes, voice"></a><br>**Sound check**: drums, a click, notes and a voice, with what to listen for · [`.reel`](examples/sound-check.reel) · [SVG](docs/gallery/sound-check.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/pythagoras.mp4"><img src="https://muskec06.github.io/tinyreel/media/pythagoras.jpg" width="400" alt="Four right triangles slide inside a square: the space c² becomes a² and b²"></a><br>**Everyone**: a proof of a² + b² = c² by sliding four triangles, no code on screen · [`.reel`](examples/pythagoras.reel) · [SVG](docs/gallery/pythagoras.svg) | <a href="https://muskec06.github.io/tinyreel/media/compound-interest.mp4"><img src="https://muskec06.github.io/tinyreel/media/compound-interest.jpg" width="400" alt="Stacked bars for 1,000 at 7 % over 30 years: deposit, interest, and interest on interest"></a><br>**Money**: 1,000 at 7 % for 30 years, the interest on interest taking over · [`.reel`](examples/compound-interest.reel) · [SVG](docs/gallery/compound-interest.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/moon-phases.mp4"><img src="https://muskec06.github.io/tinyreel/media/moon-phases.jpg" width="400" alt="The Moon goes round the Earth, always half lit, and beside it the phase seen from Earth"></a><br>**Science**: why the Moon has phases, its orbit beside the view from Earth · [`.reel`](examples/moon-phases.reel) · [SVG](docs/gallery/moon-phases.svg) | <a href="https://muskec06.github.io/tinyreel/media/water-cycle.mp4"><img src="https://muskec06.github.io/tinyreel/media/water-cycle.jpg" width="400" alt="Vapour rises from the sea, a cloud forms and drifts over a mountain, rain falls and a river runs back"></a><br>**School**: the water cycle, each stage named as it happens with one `words` line · [`.reel`](examples/water-cycle.reel) · [SVG](docs/gallery/water-cycle.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/sound-waves.mp4"><img src="https://muskec06.github.io/tinyreel/media/sound-waves.jpg" width="400" alt="A speaker sends out rings; tall and short, close and far waves; a wave reaches an ear"></a><br>**Physics**: how sound travels, rings that repeat from one `repeat=` line each · [`.reel`](examples/sound-waves.reel) · [SVG](docs/gallery/sound-waves.svg) | <a href="https://muskec06.github.io/tinyreel/media/pendulum-clock.mp4"><img src="https://muskec06.github.io/tinyreel/media/pendulum-clock.jpg" width="400" alt="A pendulum swings, an escape wheel steps one tooth a tick, gears turn the clock hands"></a><br>**How things work**: a pendulum clock, ticking along with one `swing=` and one `repeat=` line · [`.reel`](examples/pendulum-clock.reel) · [SVG](docs/gallery/pendulum-clock.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/heartbeat.mp4"><img src="https://muskec06.github.io/tinyreel/media/heartbeat.jpg" width="400" alt="A heart beats, blood dots circle the lungs and the body, a monitor trace draws, 75 beats a minute"></a><br>**Biology**: the heartbeat, a pump that beats in time with its drum from one `swing=` line · [`.reel`](examples/heartbeat.reel) · [SVG](docs/gallery/heartbeat.svg) | <a href="https://muskec06.github.io/tinyreel/media/delivery-route.mp4"><img src="https://muskec06.github.io/tinyreel/media/delivery-route.jpg" width="400" alt="A van follows the road round its corners on a small map and lights up three stops"></a><br>**Map**: a van drives its route, stopping at each house: one `follow … turn` line per leg · [`.reel`](examples/delivery-route.reel) · [SVG](docs/gallery/delivery-route.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/projectile.mp4"><img src="https://muskec06.github.io/tinyreel/media/projectile.jpg" width="400" alt="A ball thrown at 30, 60 and 45 degrees on real parabolas; 30 and 60 land together, 45 goes furthest"></a><br>**Physics**: one throw at three angles, the ball and its arrow on each parabola with `follow … turn` · [`.reel`](examples/projectile.reel) · [SVG](docs/gallery/projectile.svg) || <a href="https://muskec06.github.io/tinyreel/media/orbits.mp4"><img src="https://muskec06.github.io/tinyreel/media/orbits.jpg" width="400" alt="Mercury, Venus, Earth and Mars circling the Sun at their real period ratios, the Moon circling the Earth, a counter of Earth years"></a><br>**Astronomy**: four inner planets at their real pace, `follow … repeat=` on circular paths · [`.reel`](examples/orbits.reel) · [SVG](docs/gallery/orbits.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/seasons.mp4"><img src="https://muskec06.github.io/tinyreel/media/seasons.jpg" width="400" alt="The Earth with its tilted axis going round the Sun: in June the north leans toward the Sun, in December away; closest in early January"></a><br>**Science**: why summer is warm, the tilt and not the distance; the axis stays put as `follow` carries the Earth · [`.reel`](examples/seasons.reel) · [SVG](docs/gallery/seasons.svg) || <a href="https://muskec06.github.io/tinyreel/media/tides.mp4"><img src="https://muskec06.github.io/tinyreel/media/tides.jpg" width="400" alt="Seen from above the North Pole, the Moon stretches the ocean into two bulges and a harbour on the turning Earth passes two high and two low tides"></a><br>**Science**: two tides a day; the Earth turns with `spin … repeat=`, its harbour `in=` it, a label in step with `words` · [`.reel`](examples/tides.reel) · [SVG](docs/gallery/tides.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/eclipse.mp4"><img src="https://muskec06.github.io/tinyreel/media/eclipse.jpg" width="400" alt="A solar eclipse: from the side the Moon's shadow falls on a small patch of the Earth; from the ground the Moon covers the Sun, the sky goes dark and the corona shows"></a><br>**Science**: a solar eclipse in two parts, from the side and from the ground; the sky darkens with `color` · [`.reel`](examples/eclipse.reel) · [SVG](docs/gallery/eclipse.svg) || <a href="https://muskec06.github.io/tinyreel/media/refraction.mp4"><img src="https://muskec06.github.io/tinyreel/media/refraction.jpg" width="400" alt="A light ray entering water at 45 degrees bends to about 32 and slows down; a straw in a glass looks broken at the surface"></a><br>**Physics**: why light bends; the ray is drawn with `draw` and a photon `follow`s it, slower in water · [`.reel`](examples/refraction.reel) · [SVG](docs/gallery/refraction.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/lever.mp4"><img src="https://muskec06.github.io/tinyreel/media/lever.jpg" width="400" alt="A seesaw tips toward a 2 kg weight until a 1 kg weight moves out to twice the distance and it balances; a crowbar lifts a rock"></a><br>**Physics**: the lever rule, weight times distance; weights ride the beam with `in=` and one `spin` tips it all · [`.reel`](examples/lever.reel) · [SVG](docs/gallery/lever.svg) | <a href="https://muskec06.github.io/tinyreel/media/doppler.mp4"><img src="https://muskec06.github.io/tinyreel/media/doppler.jpg" width="400" alt="A car with a siren drives past a listener; wave rings bunch up ahead of it and spread out behind, and the siren drops in pitch as it passes"></a><br>**Physics, with sound**: the Doppler effect; a two-tone siren written with `notes` drops two semitones as the car passes · [`.reel`](examples/doppler.reel) · [SVG](docs/gallery/doppler.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/dns.mp4"><img src="https://muskec06.github.io/tinyreel/media/dns.jpg" width="400" alt="A browser asks a resolver for example.com; a message dot visits the root, the .com servers and the site's name server, and the address comes back into a cache"></a><br>**Computing**: how a name finds its address; one dot makes every trip with `move`, the answer changes with one `words` line · [`.reel`](examples/dns.reel) · [SVG](docs/gallery/dns.svg) | <a href="https://muskec06.github.io/tinyreel/media/photosynthesis.mp4"><img src="https://muskec06.github.io/tinyreel/media/photosynthesis.jpg" width="400" alt="Sunlight falls on a leaf; carbon dioxide comes in from the air and water rises from the roots; sugar forms inside and oxygen leaves"></a><br>**Biology**: photosynthesis; light rays drawn with `draw`, molecules move in as steps, sugar pops in with `scale` · [`.reel`](examples/photosynthesis.reel) · [SVG](docs/gallery/photosynthesis.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/supply-demand.mp4"><img src="https://muskec06.github.io/tinyreel/media/supply-demand.jpg" width="400" alt="A falling demand line and a rising supply line cross at five dollars; demand moves right and the crossing rises to six dollars"></a><br>**Economics**: supply and demand; lines drawn with `draw`, one `move` shifts demand and the price follows · [`.reel`](examples/supply-demand.reel) · [SVG](docs/gallery/supply-demand.svg) | <a href="https://muskec06.github.io/tinyreel/media/bubble-sort.mp4"><img src="https://muskec06.github.io/tinyreel/media/bubble-sort.jpg" width="400" alt="Five bars sorted pass by pass; a yellow frame compares two neighbours and the bigger one swaps right until all bars are green"></a><br>**Algorithms**: bubble sort; step `move`s swap the bars, `words` counts the swaps and the passes, `color` marks a sorted bar · [`.reel`](examples/bubble-sort.reel) · [SVG](docs/gallery/bubble-sort.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/half-life.mp4"><img src="https://muskec06.github.io/tinyreel/media/half-life.jpg" width="400" alt="Sixteen yellow atoms; each half-life half of those left turn grey while a green curve halves from 16 to 1"></a><br>**Physics**: half-life; `color` on a list of atoms decays them, `words` counts what is left, `draw` traces the halving curve · [`.reel`](examples/half-life.reel) · [SVG](docs/gallery/half-life.svg) | <a href="https://muskec06.github.io/tinyreel/media/neural-net.mp4"><img src="https://muskec06.github.io/tinyreel/media/neural-net.jpg" width="400" alt="A 3-4-2 network: input features light up, strong weights glow yellow layer by layer and the cat output wins with 92 percent"></a><br>**AI**: a neural network's forward pass; `fade` to levels shows each unit's activation, `color prop=stroke` lights the strong weights · [`.reel`](examples/neural-net.reel) · [SVG](docs/gallery/neural-net.svg) |
| <a href="https://muskec06.github.io/tinyreel/media/gradient-descent.mp4"><img src="https://muskec06.github.io/tinyreel/media/gradient-descent.jpg" width="400" alt="A yellow ball steps down a loss valley in shrinking steps while the loss falls; a red ball with too big a step jumps from side to side"></a><br>**AI**: gradient descent; chained `follow … to=%` steps a ball down a drawn `path`, `words` shows the loss, step `move`s make the jumps · [`.reel`](examples/gradient-descent.reel) · [SVG](docs/gallery/gradient-descent.svg) | <a href="https://muskec06.github.io/tinyreel/media/binary-count.mp4"><img src="https://muskec06.github.io/tinyreel/media/binary-count.jpg" width="400" alt="Four bit lamps worth 8, 4, 2 and 1 count from 0 to 15 beside the decimal number; the carry from 7 to 8 is slowed down"></a><br>**Computing**: counting in binary; `show`/`hide` chains light the bits, `words` cue lists flip their digits and the decimal · [`.reel`](examples/binary-count.reel) · [SVG](docs/gallery/binary-count.svg) |

No network at hand? The silent previews in [`docs/gallery/`](docs/gallery/) (`*.preview.svg`) are plain SVG images that loop anywhere.

Putting a video in your own page, blog or README: [docs/EMBED.md](docs/EMBED.md) shows each way (inline, `<object>`, `<iframe>`, `<img>`, Markdown) and what it keeps (player, sound, subtitles, a screen-reader name), checked in a browser.

## Benchmark

What a model has to write for the same scene. The right column is the compiler's own SVG + CSS for **picture and motion only** (already compact, so this is a lower bound); the sound is not counted, because nobody writes it by hand. Generated scenes (split, explainers, banner) are left out.

| scene | .reel tokens | SVG + CSS tokens | fewer tokens | final file (with sound) |
| --- | ---: | ---: | ---: | ---: |
| agent-edit | 856 | 4,030 | 4.7× | 175.2 KB |
| app-tap | 764 | 2,080 | 2.7× | 117.4 KB |
| binary-count (33 s, `sub=words`) | 1,493 | 9,259 | 6.2× | 432.7 KB |
| binary-search (30 s, parts, `sub=words`) | 906 | 9,288 | 10.3× | 425.0 KB |
| bubble-sort (27 s, `sub=words`) | 1,403 | 8,602 | 6.1× | 391.0 KB |
| compound-interest (24 s, `sub=words`) | 778 | 8,295 | 10.7× | 388.1 KB |
| countdown | 452 | 2,396 | 5.3× | 82.8 KB |
| data-story | 431 | 2,707 | 6.3× | 131.9 KB |
| delivery-route (19.5 s, `sub=words`) | 787 | 4,610 | 5.9× | 282.1 KB |
| dns (27 s, `sub=words`) | 850 | 7,071 | 8.3× | 463.9 KB |
| doppler (24 s, `sub=words`) | 1,331 | 7,274 | 5.5× | 549.7 KB |
| eclipse (28 s, parts, `sub=words`) | 679 | 8,140 | 12.0× | 448.4 KB |
| git-branch (21 s, parts, `sub=words`) | 827 | 5,748 | 7.0× | 323.4 KB |
| gradient-descent (26 s, `sub=words`) | 882 | 6,132 | 7.0× | 434.7 KB |
| greeting | 371 | 1,175 | 3.2× | 97.6 KB |
| half-life (30 s, `sub=words`) | 817 | 7,805 | 9.6× | 414.6 KB |
| heartbeat (22.5 s, `sub=words`) | 814 | 9,245 | 11.4× | 398.5 KB |
| hello | 579 | 1,848 | 3.2× | 159.5 KB |
| jingle | 679 | 2,024 | 3.0× | 108.3 KB |
| lever (25 s, `sub=words`) | 649 | 5,866 | 9.0× | 439.4 KB |
| moon-phases (30 s, `sub=words`) | 1,100 | 6,580 | 6.0× | 302.1 KB |
| neural-net (27 s, `sub=words`) | 1,791 | 9,955 | 5.6× | 447.4 KB |
| ohms-law | 746 | 2,518 | 3.4× | 147.2 KB |
| orbits (25.5 s, `sub=words`) | 921 | 6,812 | 7.4× | 523.8 KB |
| passwords (36 s, parts, `sub=words`) | 1,540 | 13,536 | 8.8× | 557.2 KB |
| pendulum-clock (21 s, `sub=words`) | 988 | 6,911 | 7.0× | 358.0 KB |
| photosynthesis (26 s, `sub=words`) | 896 | 6,743 | 7.5× | 452.8 KB |
| projectile (19.5 s, `sub=words`) | 745 | 5,399 | 7.2× | 354.1 KB |
| pythagoras (29 s, `sub=words`) | 1,103 | 6,869 | 6.2× | 493.6 KB |
| refraction (24.5 s, `sub=words`) | 719 | 6,103 | 8.5× | 423.0 KB |
| request-flow | 514 | 2,385 | 4.6× | 155.9 KB |
| seasons (27 s, `sub=words`) | 612 | 5,666 | 9.3× | 456.8 KB |
| sound-check | 819 | 2,575 | 3.1× | 151.1 KB |
| sound-waves (23 s, `sub=words`) | 1,067 | 7,487 | 7.0× | 377.9 KB |
| supply-demand (26 s, `sub=words`) | 727 | 5,569 | 7.7× | 430.0 KB |
| tides (29 s, `sub=words`) | 699 | 7,213 | 10.3× | 500.6 KB |
| water-cycle (18 s, `sub=words`) | 874 | 6,582 | 7.5× | 290.7 KB |
| **total** | **32,209** | **222,498** | **6.9×** | |

The `chart` shape took data-story from 651 to 407 tokens (431 since it also counts "+100%") (`chart q 80,70 480x240 bars 1.2,1.4,1.7,2.4 labels=Q1,Q2,Q3,Q4` replaces twelve shapes).

**Do models get it right?** Eight models each wrote 20 scenes from one-line briefs, given only [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md) (one pass, temperature 0): 155 of 160 answers compile (with the current compiler), all 20 for Claude Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol and Gemini 3.8 Flash. Telling models that a spoken word takes about 0.4 s cut warnings from 77 to 41, and those four models' warning-free answers went from 63 to 73 of 80. The compiler now also accepts forms models often write (`fade id 1s 0`, `color id 1s #f00`); with that and more room to think, Qwen 3.8 Flash went from 15 to 20 of 20. Long videos (six 30–50 s briefs): Claude Haiku/Sonnet/Opus 5.5, GPT-6.2 Sol and Gemini 3.8 Flash wrote 30 of 30 that compile, all in `part`s, 25 of 30 without warnings (the compiler moves voices that start up to 0.5 s early). The compiler also anchors titles models place at a margin but leave centred, which cut them off: 99 texts in 23 saved answers, among them most of GPT-6.2 Sol's long videos. With today's prompt (one motion line for many shapes, charts, parts), four models wrote 6 % fewer tokens a scene (450 → 423; Claude Haiku 5.5: 20 of 20 without warnings). Reading saved answers found mistakes that compiled but showed the wrong picture, because each of these lines multiplied with the next: a shape hidden and later shown again (135 of 1902 answers), faded to 0 and later brought back (23), `op=0` and then faded or shown in (489 shapes in 138 answers), and several `color` lines on one shape, where the last one won (82). `fade`, `show`, `hide` and `color` lines on one shape are now one timeline in time order, `op=0` means hidden until then, and a shape that never shows is a warning (21 answers left). 124 of 1902 answers build a counting number from a stack of texts that take turns (2.0 % of all answer tokens): `count id 1s..4s 0..100` is now one line for it, and with it in the prompt the four progress bars took 2,167 tokens (v9) and 850 with `count` (v10). An icon or text laid over other text is a warning too (40 answers; of 20 such pairs looked at by hand, 17 were mistakes; an icon on a centred text now moves the text beside it, with a note). Fresh runs of the same four models, all built with today's compiler: 69 (v6), 68 (v7), 66 (v8), 73 (v9), 67 (v10), 70 (v11), 73 (v13) and 72 (v14) of 80 without warnings (v9: the prompt's example puts an icon beside its text; v10: Gemini at 13 of 20, from 17; v13: v11's prompt run again, so two runs of one prompt differ by about 2; v14: the same prompt with its tables written as lists, 64 tokens shorter, not kept; v11: every next voice written `say +0.3s`, which never overlaps, and the reel waits up to 5 s for such a voice); every v13 answer, as a still you can open in the playground (with its repaired scene where one round fixed it): [docs/MODELS.md](docs/MODELS.md). Sent back once with their compiler messages, 11 of 11 failed or warned v13 answers then compile and 9 have no warning ([`bench/REPAIR.md`](bench/REPAIR.md)). The whole loop, write, check, fix once: 74 of 80 short v13 answers are clean in one pass and 78 after one repair (2 were empty); long scenes 13 and 18 of 24. The six long briefs again with the v20 prompt: 17 of 24 compile and 14 are clean (v13: 15 and 13); Claude Haiku 5.5 wrote whole-reel times inside parts in 4 of 6, which the compiler now reads that way with a note. All saved runs: $22.64 through OpenRouter. Answers and scores: [`bench/EVAL.md`](bench/EVAL.md), `node tools/eval.mjs`. What the compiler still warns about, by kind (voice overlaps over 0.5 s and shapes covering text are most of it): [`bench/WARNINGS.md`](bench/WARNINGS.md).

Tokenizer o200k_base. The whole language guide, [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md), is about 1,300 tokens and is read once per conversation. Reproduce: `npm run bench`.

## Quick start

```bash
git clone https://github.com/muskec06/tinyreel && cd tinyreel && npm install
sudo apt install espeak-ng            # optional: offline voices for `say` (robotic)
node bin/tinyreel.js build examples/hello.reel -o out/hello.svg
node bin/tinyreel.js check my-scene.reel        # "file:line: message" errors
node bin/tinyreel.js check --fix my-scene.reel  # first apply each "did you mean" (typos) in place
node bin/tinyreel.js stats out/hello.svg        # picture / sound / player sizes
node bin/tinyreel.js audio voice.wav -o voice.xml   # any WAV as a codeaudio track
node bin/tinyreel.js share my-scene.reel        # playground link with the scene in it (nothing uploaded)
node tools/render.mjs out/hello.svg -o out/hello.mp4   # frame-exact MP4 (Chrome + ffmpeg), subtitles beside it as out/hello.vtt
node tools/render.mjs out/hello.svg -o out/clean.mp4 --no-subs   # the same without drawn subtitles, for sites that show the .vtt as captions
node tools/split.mjs examples/hello.reel -o out/split.reel   # code → video side by side
```

Without a voice engine the build still works: subtitles are timed by an estimate and the player speaks `say` lines with the browser's own voice.

**Natural voice (optional, offline):** [Piper](https://github.com/OHF-Voice/piper1-gpl) runs as a separate program, so its GPL license does not touch tinyreel or your SVGs. The LJSpeech voice is trained on public-domain recordings.

```bash
pipx install piper-tts                # or: pip install piper-tts
base=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ljspeech/medium
mkdir -p ~/.local/share/tinyreel/voices && cd ~/.local/share/tinyreel/voices
curl -LO $base/en_US-ljspeech-medium.onnx -LO $base/en_US-ljspeech-medium.onnx.json && cd -
node bin/tinyreel.js voice                                         # voice: piper (…/en_US-ljspeech-medium.onnx)
node bin/tinyreel.js build examples/hello.reel -o out/hello.svg   # picks Piper; --voice espeak|piper|none to choose
```

The CLI and the MCP server look in that folder (or `$TINYREEL_VOICES`, or `$XDG_DATA_HOME/tinyreel/voices`) when `TINYREEL_PIPER_MODEL` names no model, `en_US` first. Other Piper voices: `say 1s "Hi." voice=piper:en_GB-alan-low` loads `en_GB-alan-low.onnx` from the same folder (check each voice's model card license). Piper is not bit-exact between runs, so rebuild with `--reuse old.svg` to keep voices byte-identical.

## Use it with an AI

Give your model [`ai/SYSTEM_PROMPT.md`](ai/SYSTEM_PROMPT.md) and ask for a scene. Coding agents (Claude Code, Codex, Cursor) can follow [`AGENTS.md`](AGENTS.md): write, `check`, build, look at a still, render. To change a video, ask for the change: the agent edits the lines, rebuilds with `--reuse`, and only new voice lines are synthesised.

**MCP server.** `bin/tinyreel-mcp.js` gives any MCP client five tools: `tinyreel_guide` (the language), `tinyreel_check` (`fix: true` mends typos and returns the scene), `tinyreel_build` (scene text, or `file`: a .reel path, or `edits`: `{old, new}` changes to the last build, → SVG file in `TINYREEL_OUT`, default `./tinyreel-out`; rebuilding the same name reuses unchanged voice lines; the result names the title a screen reader will say) and `tinyreel_still` (one frame as a PNG, through the local Chrome's own `--screenshot`, so the model can look at what it made) and `tinyreel_render` (an MP4 and its subtitles as .vtt next to the SVG, with `subs: false` an MP4 without drawn subtitles, when Chrome, ffmpeg and playwright-core are there; an 8-second scene takes about 14 s). No dependencies, stdio. For Claude Code:

```bash
claude mcp add tinyreel -- node /path/to/tinyreel/bin/tinyreel-mcp.js
```

For Claude Desktop and other clients, add `"tinyreel": { "command": "node", "args": ["/path/to/tinyreel/bin/tinyreel-mcp.js"] }` under `mcpServers`. `tools/mcp-demo.mjs` runs a model against the server: Claude Haiku 5.5 read the guide, wrote and built a 6-second narrated "what is a CPU cache" video in one build call, for $0.002. With `tinyreel_still` it then looked at two frames, moved a dot onto its connector and labels out of its path, and rebuilt: 6 turns, $0.007. Across 18 agent runs (three models, three briefs, with and without frames: [`bench/AGENT.md`](bench/AGENT.md)), every run ended with a built file; with frames, Haiku 5.5 and GPT-6.2 Sol rebuilt after looking in 5 of 6 runs, for 2.3–2.7× the cost. Does looking help? A judge model scored two frames of each final video (18 new runs): 3.56 of 5 without frames, 4.22 with them; GPT-6.2 Sol went from 2.67 to 4.56, mostly by seeing a title cut off at the edge. The compiler now fixes that kind of cut-off itself: the same three build-only GPT scenes, compiled again and judged again, score 4.56 with no extra turns. A recorded run where Claude Haiku 5.5 makes a narrated scene and then changes it with one `edits` call, every call and its cost listed ($0.005 in all): [docs/AGENT-DEMO.md](docs/AGENT-DEMO.md). To change a built scene, an agent sends `edits` (`{old, new}` pairs) with the same name instead of the whole scene: in 18 live runs every rebuild went that way, all clean, and cost per run fell 3–33 % (Gemini 3.8 Flash: 10.2 turns a run → 6.5).

## Honest limits

- **Not a compression format.** A voice costs about 18 KB per second as text ([`bench/QUALITY.md`](bench/QUALITY.md)), about eight times a 16 kbit/s Opus stream: it is encoded to stay close to the original voice ([`bench/VOICE-FIDELITY.md`](bench/VOICE-FIDELITY.md), effects and notes in [`bench/SFX-FIDELITY.md`](bench/SFX-FIDELITY.md); `node tools/listen.mjs --wav out/listen` writes source and decoded WAV pairs to hear it). The point is that it is editable, diffable and lives in the same file.
- **The voice is only as good as the engine.** espeak-ng is robotic, Piper sounds natural; any engine that returns samples at the asked rate (22,050 Hz by default) can be plugged in (`compile(src, { voice })`). The gallery uses Piper (LJSpeech).
- **22,050 Hz by default.** Sound above 11 kHz is cut; `audio=small` builds at 16 kHz (cut at 8 kHz) to save bytes.
- **Flat shapes.** No bitmaps, filters or 3D yet. Typing uses an estimated character width for proportional fonts.

## Credits

The idea of keeping sound as frame-wise cosine coefficients next to SVG drawings comes from the *Qwen-SVG* technical report (Qwen team, 2026, arXiv:2612.15631), which describes the format but releases no code. tinyreel is an independent, open implementation of that idea with its own scene language, encoder, decoder and player.

## Citation

```bibtex
@software{keceli2026tinyreel,
  author  = {Keceli, Mustafa},
  title   = {tinyreel: picture, motion, subtitles and sound in one self-contained SVG},
  year    = {2026},
  url     = {https://github.com/muskec06/tinyreel},
  license = {Apache-2.0}
}
```

Or use GitHub's "Cite this repository" ([`CITATION.cff`](CITATION.cff)).

[![Star History](https://api.star-history.com/svg?repos=muskec06/tinyreel&type=Date)](https://star-history.com/#muskec06/tinyreel&Date)

## License

[Apache-2.0](LICENSE) © 2026 Mustafa Keceli. **What you make is yours:** SVG and video files produced by tinyreel, including the player embedded in them, can be used under any terms, without attribution (output exception in [NOTICE](NOTICE)).
