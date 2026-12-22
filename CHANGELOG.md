# Changelog

## Unreleased
- Playground: "Natural voice" speaks new and changed English `say` lines with the gallery's own Piper voice, in the browser, after a click and one download of about 75 MB; the downloaded SVG then has their sound too. No GPL code (misaki-js for phonemes, D-146); nothing added to the npm package or to `npm install` (tools/vendor.mjs, run by the Pages workflow).
- Playground voices: a scene opened from a share link keeps the recorded voices (it never did: the voice name was not set, so the browser read every line). A new or changed `say` line is named under the editor and striped in the voice lane, and "One voice for all lines" lets the browser read the whole scene so the speaker does not change. A slow older build no longer replaces a newer one.
- bench/LOUDNESS.md measured again over all 47 gallery scenes: voices within 0.8 dB.

## 0.191.0 — 2026-12-20 (Ready to launch; release candidate)
- README: the first screen leads with six scenes, one each from science, AI, computing, economics, sound and agent editing, and a two-line start; the launch texts lead with the same six (a test keeps them in step).
- Pages: a new push no longer cancels a running build (they did, every time, since a media build outlasts the gap between pushes); the newest push waits and is built next. docs/launch/RELEASE.md: the owner's release checklist in order.
- CI: the `render --no-subs` test is skipped where ffmpeg is missing (GitHub CI was red since 2026-12-17). Pages media: long busy scenes step the WebP preview down to 8 or 6 fps at 480 px to stay under 1.5 MB (dns and neural-net broke the media build, so scenes since dns had no MP4 or poster online).

## 0.190.0 — 2026-12-20 (Cue lists, counted)
- Measured: `words` cue lists in 2,141 saved answers are right 93 of 96 times; the 3 misses (one time per word) are one model, so the rule stays (D-143).
- Playground: every example is in the menu (17 of 45 were), and a test keeps the list complete; opening a share link fetches only the gallery scenes whose voice lines it reuses, not all of them.

## 0.189.0 — 2026-12-20 (Agents edit binary count)
- Edit eval: two cases on binary-count (lit bits green, stop at 12); 7 of 8 land, all 146 of 160.

## 0.188.0 — 2026-12-20 (Counting in binary)
- New example `binary-count` (33 s): four bits worth 8, 4, 2 and 1 count 0 to 15; `show`/`hide` chains light the bits, `words` cue lists flip the digits and the decimal, the carry from 7 to 8 is slowed down. 1,493 tokens, 6.2× fewer than SVG + CSS.

## 0.187.0 — 2026-12-20 (Agents edit gradient descent)
- Edit eval: two cases on gradient-descent (final loss 0.4, two more steps); 8 of 8 land, all 139 of 152.

## 0.186.0 — 2026-12-20 (Gradient descent)
- New example `gradient-descent` (26 s): a ball steps down a loss valley with chained `follow … to=%`, the loss falls in a `words` cue list, a second ball with too big a step jumps across. 882 tokens, 7.0× fewer than SVG + CSS.

## 0.185.0 — 2026-12-20 (Agents edit neural-net)
- Edit eval: two cases on neural-net (dog wins, a fifth hidden unit); 7 of 8 land, all 131 of 144.

## 0.184.0 — 2026-12-20 (Many lines, measured)
- `tools/line-share.mjs`: how much of the saved reels are lines sharing an end point, and what a fan-out form would save (0.15 % of answers; not built, D-142).

## 0.183.0 — 2026-12-20 (Neural network)
- New example `neural-net` (27 s): a 3-4-2 network picks cat from three features; units fade to their activation, strong weights light up layer by layer. 1,791 tokens, 5.6× fewer than SVG + CSS (twenty lines make it the longest scene per second).

## 0.182.0 — 2026-12-20 (Agents edit half-life)
- Edit eval: two cases on half-life (decayed atoms red, half-lives of 4 s); 7 of 8 land, all 124 of 136.

## 0.181.0 — 2026-12-20 (Half-life)
- New example `half-life` (30 s): sixteen atoms, half of those left decay each half-life (`color` on a list), `words` counts what is left, `draw` traces the halving curve on a line chart. 817 tokens, 9.6× fewer than SVG + CSS.

## 0.180.0 — 2026-12-20 (Agents edit bubble sort)
- Edit eval: two cases on bubble-sort (sorted bars orange, every swap 0.8 s); 8 of 8 land, all 117 of 128.

## 0.179.0 — 2026-12-20 (Bubble sort)
- New example `bubble-sort` (27 s): five bars sorted in four passes; a frame lights each compare, step moves swap the bars, `words` counts swaps and passes, a sorted bar turns green. 1,403 tokens, 6.1× fewer than SVG + CSS.

## 0.178.0 — 2026-12-20 (Keep the form, asked in the edit)
- Edits keep the form: the edit eval message and the MCP build tool ask to change only what is asked (reel line, parts, ids kept). Edit eval rerun: 109 of 120 land (was 106), GPT-6.2 Sol 28 of 30 with no part splits (D-141).

## 0.177.0 — 2026-12-19 (Edits keep the form)
- `tools/edit-eval.mjs --dir <folder>`: a trial run answers into its own folder and is summed up there. Tried and not kept: an edit rule in the guide (D-140, evals/trials/phase-176); the recorded spend counts trial runs.

## 0.176.0 — 2026-12-19 (Agents edit photosynthesis and supply-demand)
- Edit eval: two cases on photosynthesis and supply-demand (a third CO2 molecule, demand falling to $4); 7 of 8 land, 106 of 120 overall.

## 0.175.0 — 2026-12-19 (Supply and demand)
- New example `supply-demand` (26 s): the price settles where demand and supply cross; demand moves right and the price rises from $5 to $6.

## 0.174.0 — 2026-12-19 (Photosynthesis)
- New example `photosynthesis` (26 s): light, carbon dioxide and water go into a leaf; sugar forms and oxygen leaves.

## 0.173.0 — 2026-12-19 (Agents edit doppler and dns)
- Edit eval: two cases on doppler and dns (a pitch drop of three semitones, a lookup of wikipedia.org); 8 of 8 land, 99 of 112 overall.

## 0.172.0 — 2026-12-19 (Off the frame on the way)

## 0.171.0 — 2026-12-19 (Moves that add up)
- A move written as places after the moves before it (`from=` = where they left the shape) is read as a step, with a note (D-138): 105 saved answers whose shapes flew off the frame now move as meant.

## 0.170.0 — 2026-12-19 (DNS lookup)
- New example `dns` (27 s): a name becomes an address; one message dot asks the resolver, the root, the .com servers and the name server, and the answer lands in a cache.

## 0.169.0 — 2026-12-19 (Doppler)
- New example `doppler` (24 s): a siren drives past a listener; wave rings bunch up ahead and spread out behind, and the two-tone siren (`notes`) drops two semitones as the car passes.

## 0.168.0 — 2026-12-19 (A closer voice estimate)
- Closer voice estimate without a voice engine: words, letters and pauses instead of 0.36 s a word; mean error against Piper 0.50 → 0.25 s (`tools/voice-estimate.mjs`). Saved answers rescored.

## 0.167.0 — 2026-12-19 (Agents edit refraction and lever)
- Edit eval: two cases on the new scenes, refraction in glass and the lever with the weight at 3 m; 91 of 104 changes land.

## 0.166.0 — 2026-12-19 (The lever)
- New example `lever` (25 s): a seesaw tips toward 2 kg until 1 kg moves out to twice the distance and balances it; a crowbar lifts a rock. Weights ride the beam with `in=`, so one `spin` tips everything.

## 0.165.0 — 2026-12-19 (Refraction)
- New example `refraction` (24.5 s): light entering water at 45° goes on at 32° and slows; a straw in a glass looks broken.

## 0.164.0 — 2026-12-19 (Clean without a voice)
- eclipse and passwords compile without warnings when voices are only estimated (no voice engine); a test keeps every example that way.

## 0.163.0 — 2026-12-19 (Agents edit the new scenes)
- Edit eval: four cases on orbits, seasons, tides and eclipse (24 cases, 85 of 96 landed).

## 0.162.0 — 2026-12-19 (Words the compiler skips)
- Warning: a word a motion line does not read (`move a 0s..1s 30,0` → did you mean to=30,0?).

## 0.161.0 — 2026-12-19 (Eclipse)
- New example `eclipse` (28 s, two parts): the Moon's shadow on a small patch of the Earth, then the same eclipse from the ground with the sky darkening and the corona.

## 0.160.0 — 2026-12-19 (Children placed as if relative)
- Warning: an `in=` child placed as an offset from its parent (`text label 100,30 in=btn`), with the reel position it may mean.

## 0.159.0 — 2026-12-19 (Turn about the shape)
- `spin` on a shape with `in=` children turns about the shape's own centre, so a planet `in=` a pivot orbits it (26 saved answers drew orbits this way and wobbled). tides drops its origin=.

## 0.158.0 — 2026-12-19 (Tides)
- New example `tides` (29 s): the Moon stretches the ocean into two bulges; a harbour on the turning Earth passes two high and two low tides a day.

## 0.157.0 — 2026-12-19 (Reel times in parts)
- A part whose times were written from the reel's start is read that way, with a note; a part with one such time gets a hint (`did you mean 4.5s?`). Long v20 answers: 14 of 24 clean (was 10).

## 0.156.0 — 2026-12-19 (Long scenes on v20)
- Eval: the six long briefs with the v20 guide: 17 of 24 compile, 10 clean (v13: 15 and 13).

## 0.155.0 — 2026-12-19 (The seasons)
- New example `seasons` (27 s): why summer is warm; the Earth's tilted axis stays put while `follow` carries it round the Sun, and the Earth is closest in January.

## 0.154.0 — 2026-12-19 (Lighter follow)
- `follow` writes far fewer keyframes for the same motion (within 0.25 px), and none after the reel ends: orbits 667 → 524 KB, projectile 394 → 354 KB.

## 0.153.0 — 2026-12-19 (Orbits)
- New example `orbits` (25.5 s): Mercury, Venus, Earth and Mars round the Sun at their real period ratios with `follow … repeat=`, the Moon round the Earth, a count of Earth years.

## 0.152.0 — 2026-12-19 (Past the end)
- A motion that ends after the reel is a warning (it would be cut off); a loop with `repeat=`, `swing=` or `steps=` may run on to the end.

## 0.151.0 — 2026-12-19 (Agents edit motion)
- Edit eval: six motion edits (20 cases, 73 of 80 landed). Fix: a `words` cue list inside a `part` is shifted time by time.

## 0.150.0 — 2026-12-19 (Throw and catch)
- New example `projectile` (19.5 s): one throw at 30°, 60° and 45° on real parabolas; the ball and its arrow follow each arc with `follow … turn`.

## 0.149.0 — 2026-12-19 (Follow in the guide)
- The guide (v20) has a `follow` row; 74 of 80 short answers clean (v19: 70), and all eight answers to two new path briefs use `follow`.

## 0.148.0 — 2026-12-19 (Stops along the way)
- `follow … to=40%`: a leg of a path; several `follow` lines on one shape now make one trip that waits between legs (they used to add up). delivery-route's van stops at each house.

## 0.147.0 — 2026-12-19 (Facing the way)
- New example `delivery-route` (17 s): a van drives a small map with one `follow … turn` line; the stops light up and a parcel counter rolls on the voice.
- `follow … turn`: the follower faces the way it goes (a car round a bend, a plane on its route).

## 0.146.0 — 2026-12-19 (Along a path)
- `follow id 0s..2s path=road`: a shape runs along a path (with `ease=`, `repeat=`, `swing=`). water-cycle's river now carries a drop to the sea. The bench counts a follow as the hand-written `offset-path` it replaces.

## 0.145.0 — 2026-12-19 (The heartbeat)
- New example `heartbeat` (22.5 s): a heart beats with one `swing=` line in time with a `drums` line, blood circles the lungs and the body (`spin … repeat=`), a monitor trace, `count` to 75 a minute.

## 0.144.0 — 2026-12-19 (Repeats in the guide)
- The guide (ai/SYSTEM_PROMPT.md, v19) names `repeat=`, `swing=` and `steps=`; 70 of 80 short answers clean (v18: 72 and 69).

## 0.143.0 — 2026-12-19 (Steps that add up)
- `steps=n every=1s` on a `move` or `spin`: the change happens n times and adds up, one step every `every=` (a ticking hand, stairs). pendulum-clock's second hand now ticks in step with the pendulum.

## 0.142.0 — 2026-12-19 (The pendulum clock)
- New example `pendulum-clock` (21 s): a pendulum swings (`swing=`), the escape wheel steps a tooth a tick (`repeat=`), the ticks are one `drums` line and gears turn the hands.

## 0.141.0 — 2026-12-19 (Back and forth)
- `swing=n` plays a move, fade, scale or spin span there and back in turn (a pendulum, a shake, a breath) in one line; sound-waves's cone shakes with it instead of jumping back.

## 0.140.0 — 2026-12-19 (How sound travels)
- New example `sound-waves` (23 s): how sound travels, from a shaking speaker cone to an ear; rings and the cone use `repeat=`, the label follows the voice.

## 0.139.0 — 2026-12-19 (Motion that repeats)
- `repeat=n` plays a move, fade, scale or spin span n times (rain, a blink, a bounce) without copying lines. water-cycle's rain uses it: 4 drops instead of 7, 1,011 → 864 tokens.

## 0.138.0 — 2026-12-19 (Words on cue)
- `words id 4.2s,7.5s "a,b,c"`: `words` takes its change times as well as a span, so a label follows the voice. water-cycle's narration now runs on `say +0.4s` with its label on the voices' start times (18 s, was 21 s).

## 0.137.0 — 2026-12-19 (The water cycle)
- Gallery: `water-cycle`, a 21 s narrated science explainer: vapour rises from the sea, a cloud forms and drifts over a mountain, rain falls, a river runs back; the stage named with one `words` line (954 tokens).

## 0.136.0 — 2026-12-19 (How noisy is the eval)
- The guide (ai/SYSTEM_PROMPT.md, 1,299 tokens) now has `words` and stacked bars (`3/1,2/2`), with shorter wording elsewhere (v18). The v16 guide run twice gave 75 and 68 of 80 clean short answers, so v18's 72 is within the noise; later guide changes are kept when at or above the lower of two runs of the guide they replace (D-119).

## 0.135.0 — 2026-12-18 (Room in the guide)
- Tried and measured, not kept: the guide with `words` and stacked bars (v18: 72 of 80 short answers clean against 75 for v16). With those lines, 3 of 4 models stacked bars and 2 of 4 used `words` in two new briefs (evals/prompts-turns.jsonl, `--set turns`). bench/EVAL.md, evals/NOTES.md.

## 0.134.0 — 2026-12-18 (Words that take turns)
- `words id 8s..24s "new moon,crescent,full moon"`: one text shows each word in turn, rolling up at its turn (0.2 s), the last at the span's end, like `count` with words. moon-phases uses it for its label (1,347 → 1,129 tokens; bench 1,318 → 1,100).

## 0.133.0 — 2026-12-18 (Moon phases)
- Gallery: `moon-phases`, a 30 s narrated science explainer: the Moon goes round the Earth always half lit (a `spin` around the Earth and an opposite `spin` of its lit half keep that half facing the Sun), and beside it the phase seen from Earth, named as it shows (1,318 tokens).

## 0.132.0 — 2026-12-18 (Stacked bars)
- `chart … bars 3/1,2/2 fill=#a,#b`: stacked bars in one line. Each value in parts, bottom to top, on one scale; parts `id-1`, `id-1b`, `id-1c`…, each growing from the top of the one below; the value shown is the total. Old charts compile byte-identical. compound-interest uses it (1,018 → 810 tokens; bench 935 → 778).

## 0.131.0 — 2026-12-18 (Money over time)
- Gallery: `compound-interest`, a 24 s narrated explainer: 1,000 at 7 % a year for 30 years, each bar stacked as the deposit, simple interest and interest on interest (935 tokens; three bar charts share one base and scale).
- pythagoras pulses its c² again at the end, now that a pulse rests at full opacity.

## 0.130.0 — 2026-12-18 (Pulse at rest)
- `pulse` rests at full opacity before and after its span (it sat at `min` until the pulse and after it); inside the span it dips from full to `min` and back, the period stretched to a whole number of dips. 243 of the 266 saved model answers with a pulse showed the pulsed shape outside its span.

## 0.129.0 — 2026-12-18 (A geometry proof)
- Gallery: `pythagoras`, a 29 s narrated proof of a² + b² = c² for everyone: four right triangles in a square of side a + b leave c², then slide to leave a² and b² (1,084 tokens, no code on screen).
- README numbers: a scene over 15 s counts as long (out of the short-scene mean and size range), as scenes in parts already did.

## 0.128.0 — 2026-12-18 (Draw without a dot)
- `draw` on a round- or square-capped stroke no longer shows a dot before its span: the dash array is `1 2` and the stroke waits at offset 1.5, wholly before the path (209 of 1,524 saved model answers drew such a stroke after 0 s). git-branch drops its two hiding fades (827 tokens).

## 0.127.0 — 2026-12-18 (A git explainer)
- Gallery: `git-branch`, a 21 s narrated explainer for developers: a feature branch splits off main, gets two commits while main moves on, and merges back, with `git switch -c`, `git commit` and `git merge` typed beside it (853 tokens).

## 0.126.0 — 2026-12-18 (Rows whose boxes move)
- Tried and measured, not kept: a guide line saying a row's boxes move on their own (v17: 70 of 80 short answers clean against 75 for v16; bench/EVAL.md, evals/NOTES.md).

## 0.125.0 — 2026-12-18 (Today's guide, measured live)
- The guide measured live with four models (v16): 75 of 80 short answers clean, against 74 for v13; the trimmed `say +0.3s` explanation is back (without it, v15: 68 of 80, more overlapping voices). bench/EVAL.md, evals/NOTES.md; three row briefs in evals/prompts-row.jsonl (`--set row`).
- The recorded spend counts every `evals/responses-*` folder.

## 0.124.0 — 2026-12-18 (A row in one line)
- New shape `row id x,y WxH labels=2,5,8`: a row of equal boxes, each with its label inside, as `id-1`… (one line for an array, a queue or memory cells). binary-search uses it: 1,283 → 927 tokens. The guide names it in one row and stays under 1,300 tokens (a few phrases shortened).

## 0.123.0 — 2026-12-18 (An algorithm explainer)
- Gallery: `binary-search`, a narrated algorithm explainer in two parts (30 s): low, mid and high close in on 37 among fifteen sorted numbers in three looks, then a chart of looks needed up to a million items. Voiced by the same Piper voice as the rest of the gallery.
- The short-scene numbers in README and the launch texts (mean tokens, file sizes) leave out every scene in parts, not only passwords by name.

## 0.122.0 — 2026-12-18 (A click during the warm-up)
- `node tools/long-check.mjs --slow` also times a click as soon as the player is ready (*cold* in bench/PHONE.md): 0.4–0.7 s at a quarter core, against 10–50 ms once the player has warmed up.

## 0.121.0 — 2026-12-18 (Warm when idle)
- The player warms up when the page is idle and the video is on screen, not only on hover or focus: a tap on a phone has no hover. On a quarter of one CPU core a click 0.5 s after load now sounds in 12–60 ms instead of 0.8–1.0 s; a video never played spends about 50 ms of worker time on it. The whole mix is decoded only once the video plays.

## 0.120.0 — 2026-12-18 (First play on a slow CPU)

## 0.120.0 — 2026-12-18 (First play on a slow CPU)
- Fix: since the last change a play's first sound source was not kept in the player's list, so a pause or seek left it playing to its end; a test now pauses and counts the sources still on.
- `node tools/long-check.mjs --slow` reports the main thread's own CPU time in its longest task (from a Chromium trace): 9–67 ms; the rest of that task's 0.4–0.9 s is the main thread waiting for the quarter core while the worker decodes.
- A play's first part is 1 s and each next part twice as long, up to 15 s: on a slow CPU the click waits for a short decode, and each part is decoded while the one before plays.
- Fix: a play from a time a hair (1e-15 s) before a part's first sample stopped with the label on "…" (the offset into the part was negative); it showed up in about 1 of 5 runs of three quick seeks with 1 s parts.

## 0.119.0 — 2026-12-18 (Long videos at phone speed)
- Cheaper frames: the player sets only the animations whose keyframes change between the last time shown and the new one, and no longer asks the page for its animations every frame; a seek's JavaScript is about 10× less (bench/PLAYER-COST.md), the picture the same (checked on every gallery file and a long scene, frame by frame).
- `node tools/long-check.mjs --slow` runs the long-video checks with Chromium given a quarter of one CPU core (Linux cgroup; DevTools CPU throttling does not slow workers) and writes bench/PHONE.md: click to sound 1.2–1.6 s there, no wait while playing.

## 0.118.0 — 2026-12-18 (Click to sound on long scenes)
- Faster first sound: a play's first part is 3 s instead of 15 s. A new worker decodes slowly until its code warms up (a 15 s part took 175 ms cold, 30 ms warm), so the click waits for less; the parts after it are 15 s as before.

## 0.117.0 — 2026-12-18 (Memory on long videos)
- Less memory on long videos: the player asks for parts at most about a minute ahead of the play position, and drops them once the whole mix plays.

## 0.116.0 — 2026-12-18 (Seeks while the whole mix decodes)
- A seek while the whole mix decodes plays at once: parts and the whole mix have a worker each, so a seek's part no longer waits behind the whole decode (it waited 1.5–2.1 s on a 10-minute scene). tools/slow-check.mjs now times the source a seek starts, not a later hand-over.

## 0.115.0 — 2026-12-18 (Long sounds in parts)
- A `drums` line longer than 8 s is written as parts of whole bars, about 4 s each: equal parts are written once (`same=`), and a player reading a long file that is still loading has its first part early. The 10-minute long scene went from 0.64 MB to 0.33 MB, and the bytes before its first sound from 562 KB to 196 KB (5-min scene); the sound stays as close to the synthesized drums (bench/PARTS.md, `node tools/parts-check.mjs`).

## 0.114.0 — 2026-12-18 (What a file costs to load)
- `tinyreel stats` (and `--json`) says how many tracks repeats wrote once and the bytes that saved, and how many bytes load before the first sound can play; the MCP build reply says the same in one line for scenes longer than 30 s. AGENTS.md: repeat a sound exactly to keep a long video small.

## 0.113.0 — 2026-12-18 (Warm before the click)
- Warm before the click: the player starts its worker and decodes the part a click would play first when the pointer enters the video or it gets keyboard focus, never on page load alone (tools/many-check.mjs checks that a page of untouched videos starts no worker). A click after a hover sounds in under 10 ms on the long scenes; without one, about 210 ms (bench/LONG.md "after a hover").

## 0.112.0 — 2026-12-18 (A faster first part)
- A faster first part: `decodeModel(model, [from, to])` makes only that stretch, byte-identical to the whole decode there. Frames that do not reach it skip the inverse MDCT, and their noise draws are skipped in one step (the generator adds a constant per draw, so n draws are one addition). The player's worker decodes each part this way: a 15 s part of the long scene decodes in about half the time, and click to sound at 5 and 10 min is ~250 ms instead of ~300 (bench/LONG.md, bench/SPREAD.md margin 1.4× → 1.7×). Player 13 KB.

## 0.111.0 — 2026-12-18 (Checks that do not flake)
- Checks that do not flake: tools/check-spread.mjs runs each timed check of scripts/check.sh N times and reports min / median / max against its limit (bench/SPREAD.md). long-check now judges click to sound on the median of three fresh pages (one click once measured 506 ms against 500); a player made 1.5 s slower still fails. damage-fuzz prints its longest page answer.

## 0.110.0 — 2026-12-18 (Compressed on the wire)
- Sent compressed: tools/slow-check.mjs `--gzip` serves the same files with `Content-Encoding: gzip` (bench/SLOW-GZIP.md). The browser still hands the player the tracks as they arrive: at 1.6 Mbit/s the 10-minute scene without repeats (8.9 MB file) plays after 1.3 s and is in after 14 s instead of 46 s; gallery files play within 0.7 s. docs/EMBED.md "Serving": MIME type, compression, caching and how to check a host (GitHub Pages and raw.githubusercontent.com send the gallery SVGs gzipped, checked with curl).

## 0.109.0 — 2026-12-18 (Repeated sounds once)
- A repeated sound is written once: a track whose coded data and attributes equal an earlier track's becomes `<track … same="id"></track>` (codeaudio v0.3, spec/CODEAUDIO.md; older files decode as before, a v0.2 reader hears such a track as silence). The 10-minute long scene, whose drum bar and notes repeat every part, goes from 12.4 MB to 0.64 MB (gzip 3.4 MB to 158 KB); countdown 89 → 81 KB. The player sends a referenced track along with a part; a reference to no earlier full track is damaged data (silent). tools/long-check.mjs `longScene(min, { vary })` makes a scene without repeated drums, used by the slow-connection seek pass and the loading test. Player 13 KB.

## 0.108.0 — 2026-12-18 (Seeking while it loads)
- Seeking while it loads is checked: tools/slow-check.mjs plays the 10-minute scene at 1.6 Mbit/s and jumps on the bar to 8:00 (not loaded: "…" until its data arrives, then sound there), back to 1:00 and PageDown (sound in under 0.5 s), then checks the hand-over to the whole mix at load keeps the position (bench/SLOW.md). A wait for a play that was stopped or moved now ends instead of asking the worker for parts nobody will play. A player test streams a 3-minute scene from a local server in pieces: the first sound and the next part start while it loads, the whole mix takes over after.

## 0.107.0 — 2026-12-18 (Play before the whole file arrives)
- A video plays before its file has finished loading: the compiler writes the player before `<audio-code>` and the tracks in start order (spec/CODEAUDIO.md "Order"; older files decode as before). Clicked while loading, the player plays 15 s parts from the tracks already in, one after another on exact samples, then the whole mix once the file is in; if a part is late it waits from there and the label shows "…". At 1.6 Mbit/s the first sound of a 10-minute scene comes 3.9 s after opening instead of 64 s, with no wait in 25 s of play (bench/SLOW.md). Player 12 KB.

## 0.106.0 — 2026-12-18 (The picture before the sound)
- On a slow connection the picture comes first: tools/slow-check.mjs serves gallery files and 5- and 10-minute scenes behind 1.6 Mbit/s, 150 ms latency in Chromium, opened directly and inline; the poster shows within 0.3 s (0.7 s at 10 min) because the shapes are written before the sound data; the player is ready only when the whole file is in (64 s for the 12 MB 10-minute scene). bench/SLOW.md, a line in docs/EMBED.md, and a test that keeps the order (shapes, sound data, player).

## 0.105.0 — 2026-12-18 (Putting a video in a page)
- Putting a video in a page: docs/EMBED.md shows inline, `<object>`, `<iframe>`, `<img>` and Markdown, with a table of what each keeps (picture, motion, player, sound, subtitles, screen-reader name) generated by tools/embed-check.mjs in Chromium (part of scripts/check.sh: the page cannot drift). The player build now holds its poster frame in CSS (a negative `animation-delay` the player takes off), so `<img src="scene.svg">` shows the poster instead of an often empty 0 s frame. README links the page; tools/readme-run.mjs runs its commands too.

## 0.104.0 — 2026-12-18 (Many videos on one page)
- Many videos on one page: tools/many-check.mjs pastes three gallery SVGs inline into one HTML page (plus `<img>`, `<object>`, `<iframe>`); bench/MANY.md, part of scripts/check.sh. Inline, they shared 21 keyframe names, one `.a` clock (every video ran 36 s) and the title id. The compiler now prefixes keyframes, referenced ids, the title and desc ids with a hash of the video (`r` + 5 characters; same scene, same bytes) and scopes the `.a`/`.w` rules to the root's id; shape ids stay as written. `tinyreel_build` and tools/svg-check read the title by its element, not its id.

## 0.103.0 — 2026-12-18 (Fast first sound)
- Fast first sound: the player's worker first decodes only the tracks that sound in the 15 s after the play position, plays that part and switches to the whole mix (0.1 s ahead on the audio clock) when it is ready; the part has the same samples as the whole mix there (a test). Click to sound at 10 min: 2,128 → 439 ms; seeking while the rest decodes keeps sound. tools/long-check.mjs fails above 500 ms. Player 11,703 bytes ("11 KB").

## 0.102.0 — 2026-12-18 (Long videos)
- Long videos: tools/long-check.mjs builds 1, 3, 5 and 10 minute scenes and measures build time, size, click to sound, the longest main-thread task and heap; bench/LONG.md (5 min in scripts/check.sh). The player decoded on the main thread: a click held the page 1.1 s at 5 min and 2.2 s at 10 min. It now sends the `<audio-code>` text to a worker that reads and decodes it (samples identical, a test and the tool check it): no task over 100 ms at 10 min. Player 10,642 bytes ("10 KB").

## 0.101.0 — 2026-12-18 (The README runs as written)
- The README runs as written: tools/readme-run.mjs runs every command in the `bash`/`sh` blocks of README.md, AGENTS.md and docs/*.md in a fresh local clone (14 run, all pass; 7 skipped with the reason: network, system installs, Claude Code) and checks the 102 relative links and their anchors (none broken); bench/README-RUN.md, part of scripts/check.sh.

## 0.100.0 — 2026-12-18 (The player for everyone)
- The player for everyone: tools/a11y-check.mjs checks keyboard use (Tab, visible focus, Space/Enter, arrows), the name and description a screen reader gets, play state announcements, reduced motion and subtitle contrast (worst 10 % of glyph pixels) on three gallery videos, and the playground's control names; bench/A11Y.md, part of scripts/check.sh. Fixed: play and pause were not announced; the player now exposes the SVG as a group named by its title and described by its speech, with a status line that says "playing" or "paused". Player 9,703 bytes.

## 0.99.0 — 2026-12-18 (Damaged files)
- Damaged files: tools/damage-fuzz.mjs damages built SVGs 12 ways (cut short, changed sound data, a track removed or doubled, bad header numbers, no player) and checks `stats`, `wav`, `vtt`, `decodeModel` and the page; bench/DAMAGE-FUZZ.md, part of scripts/check.sh. Before, 6 of 28 copies threw in the player and edited bins gave the CLI "Cannot read properties of undefined". Now the decoder rejects a bad header with "damaged sound data: …", skips a track that cannot fit and reads unreadable values as silence; the player plays the picture without sound and says "sound damaged". Valid files decode exactly as before (all 21 gallery tracks byte-identical); the player is 9,334 bytes (+386). spec/CODEAUDIO.md: Damaged data.

## 0.98.0 — 2026-12-18 (The playground under bad input)
- The playground under bad input: tools/playground-fuzz.mjs pastes a 1 MB scene, control characters, a 20,000-character line, 5,000 shapes and an all-error scene, and opens broken, empty and 2 MB share links; bench/PLAYGROUND-FUZZ.md, part of scripts/check.sh. Fixed: Share and the problem list threw on big scenes, a broken share link threw or said nothing (now a warning, and the example opens), the page froze 84 s on a 1 MB scene (it builds up to 256 KB and says so). The text-cover check in the compiler was quadratic: a 1 MB scene took 102 s with `tinyreel build`, now 2.4 s; cover warnings stop at 50.

## 0.97.0 — 2026-12-18 (The CLI under bad input)
- The CLI under bad input: tools/cli-fuzz.mjs runs every command with 56 kinds of bad input; bench/CLI-FUZZ.md. Fixed the 12 it found: `build -o` onto the input replaced the .reel with its SVG (now refused; a scene without the .reel extension builds to `<name>.svg` beside it, and `wav` never writes over its input); a flag without its value, an unknown flag, `--reuse` of a missing file and a bad `--sr` were ignored (now errors); `check`, `tokens`, `share`, `stats`, `wav` and `vtt` without a file, and `stats`/`wav`/`vtt` on a file that is not a compiled SVG, exited 0 (now an error that says what to do).

## 0.96.0 — 2026-12-18 (The MCP server under bad input)
- The MCP server under bad input: tools/mcp-fuzz.mjs sends 267 bad requests (wrong types, 1 MB strings, path tricks, malformed edits, lines that are not JSON); bench/MCP-FUZZ.md. Fixed what it found: a line holding JSON `null` crashed the server (now an invalid-request answer); a 1 MB unknown word took 7.4 s in did-you-mean (names far off in length are skipped: 16 ms); an error line over 500 characters is cut. Now every request is answered, none over 5 s, no exit, no file written outside TINYREEL_OUT and the named .reel files.

## 0.95.0 — 2026-12-18 (A neural voice without settings)
- A neural voice without settings: with no `TINYREEL_PIPER_MODEL`, the CLI and the MCP server use a Piper voice (an .onnx with its .onnx.json) from `$TINYREEL_VOICES`, `$XDG_DATA_HOME/tinyreel/voices` or `~/.local/share/tinyreel/voices`, `en_US` first; other languages come from the same folder. `tinyreel voice` prints the voice a build would use and why. README shows the folder; nothing is downloaded by tinyreel.

## 0.94.0 — 2026-12-18 (Package check before release)
- Package check before release: tools/pack-check.mjs packs the package, installs the tarball offline in an empty project and from there builds with the CLI, fixes a typo with `check --fix`, drives the MCP server (tools/list, `reel`, `edits`, `file`, `fix`) and checks that every relative import resolves inside the package. All 10 pass (47 files, 116.8 KB packed); it runs in scripts/check.sh (about 1 s); bench/PACK.md.

## 0.93.0 — 2026-12-18 (An agent demo you can repeat)
- An agent demo you can repeat: tools/mcp-demo.mjs `--edit`, `--save` and `--from … --write` record a model making a scene over MCP and then changing it, and write docs/AGENT-DEMO.md (every call, shortened arguments, playground links before and after). Claude Haiku 5.5 made a CPU-cache video in 4 turns and changed it (orange title, a closing line) with one `edits` call: $0.005 in all.

## 0.92.0 — 2026-12-18 (The agent-edit scene shows edits)
- The agent-edit scene shows edits: after the two changed lines, the gallery video types the agent's one `tinyreel_build` call with two `{old, new}` edits and the reply `applied 2 edits · wrote scene.svg`; the new voice line is Piper like the rest. Same length (11.5 s); README says how an agent sends the change.

## 0.91.0 — 2026-12-18 (Edits without tools)
- Edits without tools: tools/edit-eval.mjs `--edits` asks for a change as {old, new} pairs instead of the whole scene (evals/edits-pairs, $0.20). Haiku wrote 54 % fewer tokens, Qwen 33 %, Gemini 24 %, all 14 changes landed; GPT-6.2 Sol kept to the system prompt's "output only .reel code" and gave a usable list in 2 of 14. Chat edits keep the whole scene (D-086); bench/EDIT.md.

## 0.90.0 — 2026-12-18 (Edit and build in one call)
- Do edits in the build save turns: tools/agent-eval.mjs `--edits`; 18 live runs (evals/agent-v8, $0.41), all clean. Against the runs that sent the whole scene, cost per run fell for every model (Haiku 3 %, GPT 7 %, Gemini 33 %; Gemini's turns 10.2 → 6.5), so AGENTS.md and the build tool's description now lead with `edits` (D-085); bench/AGENT.md, evals/AGENT-V8-NOTES.md.
- Edit and build in one call: MCP `tinyreel_build` takes `edits`, a list of `{old, new}` applied in order (each old exactly once) to the last build of that name in the session, or to `file` (which is written), then builds. A failed edit changes and builds nothing, and says which edit, how often its text occurs, or the closest line.

## 0.89.0 — 2026-12-18 (Do agents rebuild by path)
- Do agents rebuild by path: tools/agent-eval.mjs `--files` gives the agent `write_file` and `edit_file` and asks it to build by path. In 18 live runs (evals/agent-v7, $0.57) every build went by path and every run built clean, but turns and cost per run went up (an edit and a build are two calls), so `reel` stays first (D-084); bench/AGENT.md, evals/AGENT-V7-NOTES.md.

## 0.88.0 — 2026-12-18 (Build from a file over MCP)
- Build from a file over MCP: `tinyreel_build` and `tinyreel_check` take `file`, a path to a .reel, in place of `reel` (the SVG takes the file's name; `fix: true` writes the mended scene back to the file). An agent edits the scene with its own file tools and rebuilds by path. In saved agent runs that would have sent 22 % fewer tokens over 28 rebuilds (53–83 % for agents that change a line or two); bench/MCP-FILE.md.

## 0.87.0 — 2026-12-18 (Time to first sound)
- Time to first sound: tools/start-time.mjs opens each gallery SVG in Chromium and times the player's start and the first decode of its audio (at a click), at normal speed and with the CPU slowed 4×; bench/START-TIME.md. The slowest, passwords (550 KB, 36 s), sounds about 0.7 s after opening when slowed 4×.

## 0.86.0 — 2026-12-18 (A smaller player)
- A smaller player: every SVG now embeds the player minified (src/player.min.js, made by `node tools/player-min.mjs --write-src` with terser, a pinned devDependency; src/runtime.js stays the source). 12,819 → 8,948 bytes, 30.2 % less (gzip 19 %); bench/PLAYER-SIZE.md. Gallery rebuilt; the player is 9 KB.

## 0.85.0 — 2026-12-18 (A seek bar you can see)
- A seek bar you can see: while the pointer is over the seek strip, or dragging on it, the player's bar grows to about 8 screen px over a faint full-width track; stills and MP4 frames are unchanged. Gallery rebuilt; the player is 13 KB.

## 0.84.0 — 2026-12-18 (The player on a touch screen)
- The player seeks with the pointer: press, or touch and drag, along an invisible strip at the bottom (about 28 screen px high at any shown size); a sideways touch drag no longer scrolls the page (`touch-action: pan-y pinch-zoom` on the root). A tap or click elsewhere still plays and pauses. tools/touch-check.mjs (in scripts/check.sh) checks it as an iPhone 13; a player test checks mouse drags. The player is now 12 KB (was 11); the gallery is rebuilt.

## 0.83.0 — 2026-12-18 (The listening page on a phone)
- The listening page on a phone: table cells wrap and the listen buttons stack, so nothing runs off a 390 px screen. `node tools/playground-still.mjs --phone listen` checks it; the phone checks now measure against the screen width (a mobile browser widens its layout to fit wide content, which hid the overflow) and the local server serves `.mjs` as JavaScript.

## 0.82.0 — 2026-12-17 (The playground on a phone)
- The playground on a phone (under 600 px): the header and footer wrap as whole items, buttons never break, the picture comes before the editor, the page scrolls down instead of sideways. `node tools/playground-still.mjs --phone` checks it as an iPhone 13.

## 0.81.0 — 2026-12-17 (Playground fixes you can undo)
- Playground: a fix edits only its line through the browser's text input, so Ctrl+Z takes it back; Alt+Enter applies the fix for the cursor's line; each problem in the list is focusable and Enter selects its line. tools/playground-still.mjs checks the key and the undo.

## 0.80.0 — 2026-12-17 (Every word documented)
- docs/LANGUAGE.md names every word the parser knows: new `shot` and `clip` entries, and `fit=cover` (image), `lang=none` (code), `values=` (chart), `lang=` (reel). A test keeps every command in `COMMANDS` and key in `KEYS` documented, and the forms given for files and rarer keys compile.

## 0.79.0 — 2026-12-17 (Build time)
- tools/build-time.mjs (bench/BUILD-TIME.md): a rebuild with voices reused takes 13–116 ms per gallery scene in Node and 15–116 ms in Chromium (median of 5); a lint check at most 28 ms. The playground waits 450 ms after a keystroke, so build time is not what an edit waits for.

## 0.78.0 — 2026-12-17 (Fix through MCP)
- MCP `tinyreel_check` takes `fix: true`: it applies every `did you mean` first and replies with the changes and the mended scene in a reel block, then the check of that scene. The CLI and MCP share one loop, `fixScene(src, check)` (src/near.js, exported).

## 0.77.0 — 2026-12-17 (One-click fix)
- One-click fix: `quickFix(src, message)` (src/near.js, exported) applies a `did you mean`; the playground shows a "fix" button on such problems; `tinyreel check --fix a.reel` applies them in place (up to 20, rechecking after each) and prints each change. In the fuzz, `--fix` turns 1,017 of 1,140 typo scenes (89 %) back into the original. AGENTS.md step 3 uses it.

## 0.76.0 — 2026-12-17 (What models reach for)
- tools/reach.mjs (bench/REACH.md): in 1,446 saved model answers, the commands, keys and values tinyreel does not have, and why answers fail. No unknown word comes from two models, so nothing is added (D-080). `duplicate id`, the most common failure, now names the line that has the id and a new name (`e.g. num2`).

## 0.75.0 — 2026-12-17 (Did you mean)
- Did you mean: a misspelt command, motion id, `in=` id, icon, sfx, wave, ease, `audio=` or part transition names the nearest known word (src/near.js, edit distance with swaps; words under 3 letters get no guess). An unknown `key=` and an `anchor`/`cap`/`join`/`sub` value that is not one of its words are lint warnings (they were silently ignored); over every example and saved model answer (1,417 scenes) the new warnings fire only on 8 real mistakes. bench/FUZZ.md: 90 % of 1,140 typo scenes name the word that was meant.
- tools/fix-eval.mjs freezes its sample in evals/fix/sample.json, so later message changes do not move it.

## 0.74.0 — 2026-12-17 (Do examples help repair)
- tools/fix-eval.mjs (bench/FIX.md): 30 broken scenes from the fuzz, each sent once to one cheap model with the 0.72.0 message and with the `e.g.` message. Both fix every line (100 % clean); with the examples 24 of 30 answers keep the rest of the scene (21 before) and 15 put the original line back (12): a small lean, not proof. Cost $0.06.

## 0.73.0 — 2026-12-17 (Errors that show the fix)
- Errors show a line that works: every command has one example line (`EXAMPLE` in src/parse.js, each tested to compile), and the common errors (unknown id, bad number or time, missing arguments, x,y pair, WxH size, unclosed quote, bad id) end with `e.g. …`. In the fuzz, 99 % of errors that name their line now show the expected form (3 % before); bench/FUZZ.md groups them by kind.

## 0.72.0 — 2026-12-17 (Errors that always name a line)
- Every broken line the fuzz found now fails with an error that names its line and what is expected: a reel length of 0 or less, a `pulse` period under 0.05 s (it hung the compiler), a tone length or note step of 0 or less (or over 60 s), a bpm outside 20–400, a bad note name. bench/FUZZ.md: 0 crashes, 0 hangs in 5,777 broken scenes.
- tools/fuzz.mjs (bench/FUZZ.md): every line of every hand-written example broken in fixed ways and compiled; a failing compile must name its line. Found: a negative `pulse` period hangs the compiler, negative note lengths and a negative reel length crash, a bad note name has no line.

## 0.71.0 — 2026-12-17 (Player cost per frame)
- tools/player-cost.mjs (bench/PLAYER-COST.md): the player's work per frame on every gallery scene with the CPU slowed 4×: at most about 2 ms a frame (passwords, 174 animations), 60 frames a second throughout.

## 0.70.0 — 2026-12-17 (Parts as chapters)
- Parts are chapters: a scene in parts carries its part starts and names (`data-parts` on the root), the player shows a tick per part on its progress bar and PageUp/PageDown jump between parts, and `tinyreel vtt --chapters` (and `tools/render.mjs`, beside each MP4) writes WebVTT chapters. The player grows to about 11 KB.

## 0.69.0 — 2026-12-17 (Even voices)
- Voices with sharp peaks reach the common level: a look-ahead peak limiter brings down only the peaks that would clip at −19 dBFS before a voice is encoded (bench/VOICE-PEAKS.md: band error unchanged, SNR −0.1 dB on the lines it touches). Voice level across the gallery: 0.7 dB spread, from 2.4. The gallery is re-voiced.

## 0.68.0 — 2026-12-17 (The first screen, sound)
- README overview and the launch posts say what the sound is now (22,050 Hz voices close to their original, short windows for attacks, one level for every voice) and link the listening page; reddit-webdev had stale file sizes (30–75 KB, now 80–160 KB) and decoder length. These numbers are checked by tools/readme-numbers.mjs.

## 0.67.0 — 2026-12-17 (A fifth explainer, attacks)
- A fifth codec explainer, `explain-attacks`: a snare hit coded with one long window and with eight short ones, drawn from the decoded data, pre-echo marked (−11 → −25 dB) and narrated. Generated by tools/explainers.mjs.

## 0.66.0 — 2026-12-17 (The sound, on one page)
- docs/SOUND.md: what happens to a sound line and how close it is to its source, on one page; its numbers come from the bench files and `tools/readme-numbers.mjs --check` checks them.

## 0.65.0 — 2026-12-17 (Loudness across scenes)
- The mix is levelled: every voice plays at −19 dBFS (6 dB spread across the gallery → 2.4 dB), and in a scene with a voice, effects and music play at half level, under it. Fixed: `vol=` was applied twice (`vol=0.5` played at a quarter). Format unchanged.
- tools/loudness.mjs (bench/LOUDNESS.md): the level of the voice and of effects and music in every gallery scene as the player plays it. Voices differ by 6 dB between scenes, and effects are often louder than the voice.

## 0.64.0 — 2026-12-17 (A listening page)
- A listening page, playground/listen.html: every effect, drum and note line is made in the browser, encoded as the compiler encodes it and decoded, with source / coded / A-B buttons, bytes per second, band error and pre-echo (the numbers of bench/SFX-FIDELITY.md). Linked from the playground header and the README sound section. The measures moved to tools/fidelity.mjs (no Node imports).

## 0.63.0 — 2026-12-17 (Faster encoding and a sound showcase)
- New gallery scene `sound-check`: drums, a click and a pop, a note line and a voice, with captions that say what to listen for. The bench now counts eleven hand-written scenes (4.9× fewer tokens than SVG + CSS; 5.1× for the ten before it).
- The encoder computes its MDCT by folding the windowed frame to M samples and a DCT-IV through an FFT instead of a plain sum: over 100× faster (36 s of sound: 2.3 s → 20 ms), so builds and clips dropped in the playground encode sooner. Coefficients within 1e-9 of before; every gallery file is byte-identical. Encode-time rows in bench/DECODE-SPEED.md.

## 0.62.0 — 2026-12-17 (Faster decoding)
- The embedded decoder computes each inverse MDCT through an N/2-point complex FFT instead of a plain sum: 10–50× faster in Node (36 s of sound in 39 ms instead of 1.8 s), so the first sound comes sooner on phones. Output within 1e-5 of before. The player grows to about 10.5 KB. `tools/decode-speed.mjs` (bench/DECODE-SPEED.md).

## 0.61.0 — 2026-12-17 (A fair band error)
- tools/quality.mjs `bandError` no longer counts frames more than 40 dB below the signal's loudest as loud ones (a quiet frame just before an onset scored 22 dB for a chime with short windows); bench/QUALITY.md, SFX-FIDELITY.md, SHORT-WINDOWS.md and VOICE-FIDELITY.md regenerated.
- tone and notes tracks use short frames for attacks too: pre-echo before note onsets −29 → −42 dB on average, band error unchanged (+0.03 dB), bytes −0.8 %.

## 0.60.0 — 2026-12-17 (Short windows in the format)
- codeaudio v0.2: a frame that holds an attack may be written `<cosine short="8" gainOffsetDb="a,…,h">`: 8 short MDCTs of 64 coefficients with their own gains; the long frames next to it use start and stop windows (block switching). Files without short frames decode exactly as before, and every file carries its own decoder.
- The encoder uses short frames for attacks in voice, sfx, drums and clip tracks: pre-echo before a click −11.8 → −24.0 dB, a snare −10.9 → −25.3 dB, a kick −24.9 → −38.7 dB; voices 12.2 → 13.0 dB SNR against the original. tone and notes keep long frames. The player grows to about 8.6 KB. Gallery voiced again.

## 0.59.0 — 2026-12-17 (Sharper attacks, a proposal)
- `tools/short-windows.mjs` (bench/SHORT-WINDOWS.md, spec/proposals/short-windows.md): block switching prototyped outside the codec. Coding the frame that holds an attack as 8 short MDCTs removes the pre-echo the attack does not mask (click −17.6 → below −99 dB from 30 to 6 ms before it) at no byte cost. Adopted for the next phase (D-074); no format change yet.

## 0.58.0 — 2026-12-17 (Notes and a listening pack)
- tone and notes tracks are encoded like voices (64 coefficients within 45 dB, noise level every frame) unless `audio=small`: mean band error against the synth 3.0 → 1.2 dB (triangle 5.4 → 1.6). No format change.
- `tools/listen.mjs --wav out/listen`: source and decoded WAV pairs of a Piper voice (when installed), every sfx, the drums and a note line per wave, with an index of band errors.

## 0.57.0 — 2026-12-17 (Effects and music against their source)
- sfx and drum tracks keep up to 128 coefficients within 50 dB (`HITS`), unless the scene asks for `audio=small`: hits keep their peak (hi-hat −3.8 → +0.6 dB, click −4.2 → −1.4 dB) and band error falls from about 2.6 to 1.5 dB. Short hits cost little in a scene (jingle 67 → 88 KB). No format change.
- `tools/sfx-fidelity.mjs` (bench/SFX-FIDELITY.md): every sfx, drum hit and note wave against its synth source: band error, peak, pre-echo, added sound after the tail. Nothing is added after tails; pre-echo before sharp attacks (about −12 dB in the 30 ms before a click) is a limit of the format's 46 ms windows.

## 0.56.0 — 2026-12-17 (Voices at 22 kHz)
- Sound is built at 22,050 Hz by default (Piper's and espeak-ng's own rate): against the original voice the band error falls 16.2 → 2.7 dB and the 8–11 kHz sibilants are kept, for about 37 % more voice text. `audio=small` scenes build at 16 kHz. Files built earlier carry `sr="16000"` and play as before. Gallery voiced again.
- `compile(src, { sr })` and `tinyreel build --sr 16000|22050`: synths, track times and the voice and clip loaders (`{ sr }`) follow the rate; a reused voice is never taken from a file of another rate.

## 0.55.0 — 2026-12-17 (Above 8 kHz, measured)
- `resample` (src/node.js) is a windowed-sinc low-pass (Kaiser, 64 zero crossings): tones above 8 kHz now leave below −90 dB instead of folding back at −4 dB; 1 kHz passes at 101 dB SNR. Gallery voiced again; the codec now gets 13.9 dB SNR against the original voice (was 12.4).
- `tools/above-8k.mjs` (bench/ABOVE-8K.md): the resampler that brings 22,050 Hz voices (Piper, espeak-ng) to 16 kHz did not filter: a tone above 8 kHz came through at about −4 dB, folded down to 5–7.5 kHz, sound the original does not have. 7.7 % of a Piper voice lies above 8 kHz.

## 0.54.0 — 2026-12-17 (Voice fidelity)
- Voices keep 64 coefficients within 45 dB of each frame's peak (was 28 within 32), unless the scene asks for `audio=small`: band error against the original 3.1 → 2.4 dB, waveform SNR 9.2 → 12.4 dB, the share of 0–4 kHz left to noise fill 5.6 → 2.9 %; a voice is about 13 KB per second of text. `VOICE` in src/codeaudio.js; gallery voiced again.
- Voices: the noise-band level is now set every frame (as for sfx and drums): pauses between words stay near the original instead of filling with noise; band error against the original 6.6 → 3.1 dB, voice text about 44 % larger. No format change; the gallery was voiced again with Piper (`TINYREEL_REVOICE=1 npm run build`).
- `tools/voice-fidelity.mjs` (bench/VOICE-FIDELITY.md): voices against their Piper original. No sound is added in silence (about −115 dBFS), but the pauses between words come out about 8 dB louder than the original: the noise bands are set every 4 frames and carry speech into the gaps; set every frame, the gap is about 2 dB.
- The compact frame form (phase 52) is not adopted: small files are not the goal (D-069).

## 0.53.0 — 2026-12-17 (A compact frame form, measured)
- `tools/compact-frames.mjs` (bench/COMPACT-FRAMES.md) and spec/proposals/compact-frames.md: a lossless compact form for voice tracks would cut their text by 23.2 %; a proposal for the owner, the codec is unchanged.

## 0.52.0 — 2026-12-17 (Where voice bytes go)
- `tools/voice-bytes.mjs` (bench/VOICE-BYTES.md): the gallery's 733 KB of voice text by part: cosine markup 24.6 %, values 21.5 %, run starts 17.5 %, noise bands 16.6 %; 58 % of kept coefficients are below 1 kHz.

## 0.51.0 — 2026-12-17 (The first screen)
- README overview and the Show HN post say what the file gives people without eyes and video sites (title and script, keyboard, `.vtt`, `--no-subs`).

## 0.50.0 — 2026-12-17 (Narration you can hear)
- `tools/media.mjs` (Pages) reads each MP4's peak level and fails when a scene with voices peaks below −30 dB; media/index.json has `peakDb`.

## 0.49.0 — 2026-12-17 (One voice per language)
- `tools/svg-check.mjs` fails when gallery scenes of one language use different voices (the old countdown: espeak-ng among Piper scenes).

## 0.48.0 — 2026-12-17 (No silent narration)
- `npm run build` (gallery) stops before writing a scene whose new voice line no engine spoke, and says how to get Piper; rebuilds with every voice reused still work with `TINYREEL_VOICE=none`.
- `tools/svg-check.mjs` fails on a gallery voice with no sound (`frames="0"`); the old countdown would have failed with all four lines.

## 0.47.0 — 2026-12-17 (Smaller voices)
- Gallery: countdown is narrated (its four voices were silent since it was added: built without a voice engine).
- `tools/speech-sweep.mjs` (bench/SPEECH-SWEEP.md): speech preset bytes against quality on fresh Piper voices; nothing saves 15 % within 0.2 dB of today's error (best: 9 %).

## 0.46.0 — 2026-12-17 (A smaller player)
- The player is embedded without its comment lines and indentation: 8.3 → 7.5 KB in every SVG, same behaviour (gallery rebuilt).

## 0.45.0 — 2026-12-17 (Room in the prompt)
- Eval v14 (the draft prompt, $0.41): 71 of 80 clean against 74 (v13), so the prompt keeps its tables (D-067).
- `tools/prompt-usage.mjs` (bench/PROMPT-USAGE.md): which prompt features 184 saved answers use; a draft prompt `ai/SYSTEM_PROMPT.trim.md` with the same lines as lists, 1,298 → 1,234 tokens.

## 0.44.0 — 2026-12-17 (A clean video for platforms)
- MCP: `tinyreel_render` takes `subs: false` for that clean MP4; AGENTS.md and README say when to use it.
- `tools/render.mjs --no-subs`: an MP4 (or still) without the drawn subtitles, for sites that show the .vtt as captions; the .vtt is still written.
- `tools/render.mjs` no longer hangs when ffmpeg stops early, and tells ffmpeg the frames are JPEG (small renders failed to probe).

## 0.43.0 — 2026-12-17 (Captions in the playground)
- Playground: a "Captions .vtt" button beside Download SVG saves the scene's subtitles (the same text as `tinyreel vtt`); hidden when the scene has none. `tools/playground-still.mjs` checks it, and test/playground.test.js runs that check (skipped without Chrome).

## 0.42.0 — 2026-12-17 (Agents hand over captions)
- MCP: `tinyreel_render` names the .vtt it wrote beside the MP4; `tinyreel_build` says the SVG's title (what a screen reader says first) and how to set it; README and the render tool's description say so.

## 0.41.0 — 2026-12-17 (Captions travel)
- tools/render.mjs writes `<name>.vtt` beside every MP4 of a scene with subtitles (so the Pages media get them too); AGENTS.md says to hand both over.
- `tinyreel vtt <in.svg> [-o out.vtt]`: the compiled subtitles as WebVTT, with the times the build gave them (src/vtt.js, `toVtt`).

## 0.40.0 — 2026-12-17 (Calm by request)
- tools/svg-check.mjs also checks the committed gallery: role and title on every SVG, a description where there is a voice, the reduced-motion rule on every preview (38 files, all pass).
- Preview SVGs (`--preview`, the silent loops in the README) hold the poster frame under `prefers-reduced-motion: reduce`.

## 0.39.0 — 2026-12-17 (Readable without eyes)
- Player: Enter plays and pauses like Space, Left and Right seek 2 s (also while playing); the SVG says it is a video and lists its keys (`aria-roledescription`, `aria-keyshortcuts`). test/player.test.js drives it in headless Chrome (skipped without Chrome).
- SVG output: `role="img"`, a `<title>` (`reel … title="…"`, else the first text line) and a `<desc>` with the voice script in time order, for screen readers; about 0.2 KB a scene.

## 0.38.0 — 2026-12-17 (Write, check, fix)
- docs/MODELS.md shows eval v13 (the current prompt's newest run) and, for the 4 answers one repair made clean, the repaired still beside the first.
- bench/REPAIR.md has the loop, write, check, fix once: 74 → 78 of 80 short v13 answers clean (2 empty), long 13 → 18 of 24; README and Show HN say so, checked.

## 0.37.0 — 2026-12-17 (Warnings that say where)
- tools/repair-eval.mjs `--covers N`: today's covered-text message fixes 12 of 12 short answers in one round, content kept ($0.055).

## 0.36.0 — 2026-12-17 (One round of repair)
- tools/repair-eval.mjs: every failed or warned v13 answer sent back once with its compiler messages; 11 of 11 then compile, 9 clean, $0.18 (bench/REPAIR.md); the README and the Show HN post say so, checked by readme-numbers.

## 0.35.0 — 2026-12-17 (Long videos today)
- Eval: the six long briefs on four models with today's prompt ($0.32): 15 of 24 valid, 13 clean, every answer in parts; the failures are seven different one-line slips (evals/NOTES.md).

## 0.34.0 — 2026-12-17 (Launch texts that stay true)
- Launch posts: the model eval (155 of 160 compile; 74 of 80 without warnings for the four rerun models), the edit eval and one-line counters, all checked; r/LocalLLaMA no longer says the eval is still to come.
- tools/readme-numbers.mjs also checks the launch posts in docs/launch (bench totals, scene count, player size, prompt and scene tokens); the stale bench totals and player size there are fixed.

## 0.33.0 — 2026-12-17 (Room to answer)
- tools/eval.mjs `--think N` caps a model's thinking (OpenRouter `reasoning.max_tokens`). Qwen with 6,000: no empty answer, but 14 clean of 20 against 18; not the default (D-064).

## 0.32.0 — 2026-12-17 (A countdown in the gallery)
- Gallery: examples/countdown.reel, a release countdown in one `count … pop` line with a tone on each beat and a last voice written `say +0.5s`; also in the playground's example menu.

## 0.31.0 — 2026-12-17 (A fresh look)
- Eval v13: v11's prompt run again, 74 of 80 without warnings (v11 with today's compiler: 72), $0.41; README lists every run built with today's compiler. What is left is sorted in evals/NOTES.md (no compiler fix).

## 0.30.0 — 2026-12-17 (What still covers text)
- Compiler: the icon-beside-text fix also applies when icon and text move only with the same parent (an error card that shakes); covers-text answers 42 → 25 (D-063). tools/covers-causes.mjs sorts what is left by cause.

## 0.29.0 — 2026-12-17 (Icons beside words)
- Compiler: an icon laid on a centred text puts the text beside it (`anchor=start` after the icon, or `end` before it) with a note, when both are still and it fits; covers-text answers 78 → 42 (D-062).

## 0.28.0 — 2026-12-17 (Countdowns in one line)
- Language: `count id 0s..2s 3..1 pop`: each value, the first too, scales in at its turn (a countdown that pops on each beat); 28 of 46 saved countdowns popped every digit with its own `scale` line. Eval v12 ($0.40) with `pop` in the prompt: no countdown used it (0 of 4), 64 of 80 without warnings (v11: 69); the prompt keeps v11's text (D-061).
- tools/counter-count.mjs `--effects`: what each value of a faked counter gets (pop, colour, pulse, sound).

## 0.27.0 — 2026-12-17 (Voices that wait their turn)
- Prompt: every voice after the first is `say +0.3s` (style line and a two-line example), 1,298 tokens. Eval v11 ($0.46): `say +` in 13 answers (v10: 0), answers with overlapping voices 5 → 3, 69 of 80 without warnings (v10: 65). docs/MODELS.md shows v11.
- A last voice written `say +…` lengthens the reel by up to 5 s (absolute times: 1.5 s, D-042), so a chain of voices is not cut off.
- Errors instead of a crash: a motion span that ends before it starts (`pulse a 4.4s..1.0s`), and a pulse with an empty span.
- tools/overlap-causes.mjs, evals/VOICE-NOTES.md: all 115 saved voice overlaps had absolute times; 97 % left less than the prompt's 0.4 s a word.

## 0.26.0 — 2026-12-17 (Counting, measured)
- Eval v10 ($0.43, evals/NOTES.md): with `count` in the prompt, all four progress bars use it (2,167 → 850 tokens); countdowns still stack digits that each pop in. 65 of 80 without warnings (v9 71): Gemini back at its usual 12 of 20 from v9's 18; nothing traced to the cut phrases. docs/MODELS.md shows v10.
- Fix: tools/counter-count.mjs read visibility as the compiler does (each `scale` holds its first value; texts in different parts never pair), and counts only fade/show/hide lines as saved. Two numbers at once: 0 answers, not 10; README, notes and D-058 corrected.

## 0.25.0 — 2026-12-17 (Numbers that count)
- Language: `count id 1s..4s 0..100 [step=5]`: the number in a text counts to the second value by the end of the span, keeping the words around it (`"0%"` → `"40%"`, `"T-3"` counts down). One text and one keyframe animation, whatever the count. Prompt row added (1,297 tokens); docs/LANGUAGE.md section; data-story counts "+100%" as the narrator says "doubled".
- tools/counter-count.mjs, evals/COUNTER-NOTES.md: 74 of 821 saved answers fake a counter with stacked texts (3.2 % of answer tokens). (A first count also said 10 show two numbers at once; that was the tool ignoring `scale` and `part`s, corrected in 0.26.0: none do.)

## 0.24.0 — 2026-12-17 (The note, live)
- Fix: a `show`, `hide` or fade point at or after the reel's end wrote a second keyframe at 100 %, which turned the switch before it into a fade over the whole reel (`show x 5s` in a 5 s reel showed x faintly from the start). Keyframes now end on the value the shape has at the end. A shape that is only shown at the end is a warning (`it shows at 5s, the end of the 5s reel`); one more saved answer has it (never-seen 4 → 5). Gallery: the last frame of the pulsed words in hello and greeting keeps its peak.
- Agent eval v6b complete (evals/agent-v6b): Gemini 3.8 Flash re-run on progress and steps with the drop note; all three runs end on the whole scene without warnings, $0.17 with the judge.

## 0.23.0 — 2026-12-17 (The note, checked offline)
- tools/note-replay.mjs: replays saved agent builds through the MCP drop note. It fires in 2 of 19 runs, both where the scene had shrunk to a test, and never where a small test grew into the scene; the threshold stays (D-056).

## 0.22.0 — 2026-12-17 (Agents that keep the scene)
- MCP: a build that drops most of the last build's shapes, or all its voices, says so in its result ("since the last build of …: 11 shapes → 1 …; build the whole scene again before you finish"). AGENTS.md step 4 mentions it. One re-run (Gemini, login) ended on the full scene (evals/agent-v6b).
- Agent eval v6 (evals/agent-v6, bench/AGENT.md): 18 build-only runs that keep every build and what it holds (shapes, voices, text), $0.42 with the judge. All end without warnings; one run (Gemini, login, as in phase 20) ended on a three-line test scene after replacing an 11-shape scene to debug one effect.

## 0.21.0 — 2026-12-17 (Covered words, fixed)
- Prompt: the example puts an icon beside its text (`anchor=start`), 1,298 tokens. Eval v9 ($0.46): 71 of 80 without warnings (v8: 66), covered texts in 5 answers (7). docs/MODELS.md shows v9.
- Agent eval v5 (evals/agent-v5, bench/AGENT.md): nine build-only runs on compare, login and steps, $0.32 with the judge. All ended without warnings; the two builds with a covered text were fixed in the next build. One run (Gemini, login) reached zero warnings by cutting the scene to a blank button (judge 1.33). tools/agent-eval.mjs records `covers` per build.

## 0.20.0 — 2026-12-17 (Shapes on top of words)
- Warning: an icon or text that covers part of another text while both show (`icon "x" covers text "msg" … anchor=start after the icon, or move one`). Estimated from the source where shapes rest; 96 % of its pairs are also found by measuring in the browser. Clean saved answers drop where it fires (v8 73 → 66 of 80); README and bench tables follow.
- tools/overlap-count.mjs: icons and text that cover other text, measured in the browser over each saved scene. 140 pairs in 62 of 752 scenes (8 of 80 v8 answers); of 20 looked at by hand, 17 are mistakes (evals/OVERLAP-NOTES.md).

## 0.19.0 — 2026-12-17 (Today's prompt, measured)
- docs/MODELS.md shows the v8 answers (77 stills); README names v6, v7 and v8 clean counts, checked by tools/readme-numbers.mjs.
- Eval v8 with the prompt after phase 17 ($0.44): 77 of 80 compile, 73 without warnings (v7: 78, 72); 427 tokens per scene (431). README pattern counts and spend ($9.79) follow the new answers.

## 0.18.0 — 2026-12-17 (Edits that follow through)
- `chart … bars … trend=#color`: a dashed `id-trend` line over the bar tops, laid out with the bars, so it follows when the data changes (data-story uses it). In the edit eval, "add a fifth quarter" went from judge scores 2, 2, 2, 3 (hand-placed arrow) to 5, 5, 5, 5. Prompt names it (1,299 tokens).
- Fix: `draw` on a `dash=` path wrote `stroke-dasharray` twice, so the SVG did not open at all (18 of 729 saved scenes); now the dashes draw in through a mask. tools/svg-check.mjs checks every kept scene for repeated attributes (check.sh, CI).
- Edit judge (tools/edit-judge.mjs): one judge model rates whether the rest of the scene still fits each of the 48 edits, from frames before and after ($0.27). 32 score 5, 8 score 3 or lower: four are a chart arrow placed by fixed points that no edit of the chart moves, three come from a case whose request contradicts its own scene. bench/EDIT.md gets judge columns and a causes table; recorded spend $9.26.

## 0.17.0 — 2026-12-17 (Edits, measured)
- docs/EDITS.md: every edit-eval case with the scene before, each model's edit after (stills on Pages, media/edits/) and the lines out and in; tools/edits-page.mjs `--check` in check.sh and CI. README states the measured edit numbers (checked by tools/readme-numbers.mjs). tools/poster-stills.mjs shared by the two still pages.
- Edit eval (tools/edit-eval.mjs, evals/edits.jsonl, bench/EDIT.md; `--check` in check.sh and CI): 12 change requests on six examples, four models, one pass, $0.25. All 48 edits compiled and landed; median 2 lines rewritten; one new warning (a voice placed over the one before). Recorded spend now counts these runs ($8.99).

## 0.16.0 — 2026-12-17 (Show what models make)
- tools/readme-numbers.mjs `--check` (check.sh, CI): 18 README numbers worked out from their sources (bench, eval tables, saved runs' recorded spend, patterns in saved answers). Fixed on the way: 154 → 155 of 160 compile, Haiku v5 19 → 20 clean, spend $8.55 → $8.74 recorded, the silent-mistake counts now from a script (they were from one-off measures), the Opus comparison reduced to bitrates.
- docs/MODELS.md: every eval-v7 answer (four models × 20 briefs, none picked) as a still at its poster frame with tokens, warnings and a playground link. tools/models-page.mjs writes and checks the page (check.sh, CI); Pages renders the stills to media/models/.

## 0.15.0 — 2026-12-17 (Fixes in the loop)
- Playground: a voice lane under the editor, one bar per `say` on the reel's clock (red when it talks over the one before); a click selects the line. `compile()` voices carry `abs` times.
- Agent eval v4 (evals/agent-v4, bench/AGENT.md): three voice-heavy briefs, three models, build only, $0.25. All nine runs ended without warnings; the two with overlaps fixed them in one rebuild. `tools/agent-eval.mjs --plain` and per-build overlap counts.

## 0.14.0 — 2026-12-17 (Silent mistakes)
- Eval v7 (four models, 20 briefs, $0.44): 72 of 80 without warnings (v6 re-scored 71). No one-pass answer used `say +`; the overlap warning suggests it for fixes.
- `say +0.3s "…"` starts a voice 0.3 s after the voice before it ends (in a part, never before the part), so lines cannot overlap whatever their real length or language. Of 83 overlapping voices in saved answers, 40 started at no motion and could use it. The overlap warning suggests it. Prompt: the line on voices names it; the easing default and "end before the reel" went to stay under 1,300 tokens.
- `fade`, `show` and `hide` lines on one id are one opacity timeline in time order (each goes from where the last left the shape), and `op=0` means "hidden until the first of them". This replaces the separate show/hide and op=0 rules of 0.13.0: a first `fade x 0s..1s 0..0` no longer holds x at 0 after a later fade or show (22 more saved answers). Part windows and part transitions stay separate.
- New warning: a shape that is never visible during the reel, with the reason (op=0 and nothing brings it in, op= that multiplies its fades down to ~1 %, or the lines that keep it at 0). 4 saved answers have one.

## 0.13.0 — 2026-12-17 (Fewer warnings left)
- Eval v6 (four models, 20 briefs, $0.46): 72 of 80 without warnings; earlier answers re-scored 414 → 420 of 474. evals/NOTES.md, bench/EVAL.md.
- `op=0` on a shape that a `fade`, `show` or `pulse` brings in is dropped, with a note. `op=` multiplies with motions, so those shapes stayed hidden for the whole reel: 100 shapes in 28 of 487 saved answers.
- A voice warning now comes with a `voice times:` line (CLI `build`, MCP `tinyreel_build` and `tinyreel_check`): each `say` line's real start and end after nudges, from its part's start inside a part. `compile()` returns `voices`.
- `show`/`hide` lines on one id are a state: the last switch wins. `hide x 0s` then `show x 1s` used to keep x hidden for the whole reel (each switch multiplied); 45 of 485 saved answers wrote that (countdowns, traffic lights, progress steps). A part's own window still gates its shapes. Files with one switch per id are byte-identical.
- No `poster=` and nothing visible at the middle frame: the poster is the frame where the most shows (ties nearest the middle), with a note. With `poster=` the warning names that time. "Nothing is visible at any time" is its own warning (4 saved answers, all hide-then-show traps).
- Several `color` lines on one shape and property chain in time order (green → amber → red), holding between them; a one-colour form starts from the colour before it. Overlapping spans are warned about. The 6 saved answers with "a second color" warnings now compile clean; single-colour files are byte-identical.

## 0.12.0 — 2026-12-16 (Voices that fit)
- bench/WARNINGS.md: warning kinds over all saved answers, regenerated by `node tools/warning-counts.mjs --write` and checked in check.sh and CI.
- Agent eval v3 (evals/agent-v3, bench/AGENT.md): build-only 4.38, with frames 4.04 of 5. Phase 9's cut-off GPT scenes compiled with today's compiler: 2.67 → 4.56, the same as looking at frames. $0.66.
- `compile(src, { lint: true })`: warnings, notes and timing without audio encoding (25× faster); tools/warning-counts.mjs uses it.
- tools/warning-counts.mjs `--sizes`: voice overlaps and late voices by size. Overlaps over 0.5 s stay warnings (D-043).
- A voice that ends up to 1.5 s after the reel lengthens it to the voice end + 0.3 s (the last part in an `auto` reel), with a note; the scene is compiled again with the same voices. 45 of 49 saved answers with that warning were within 1.5 s; short answers without warnings 395 → 409. app-tap was 0.08 s short with the Piper voice and is now 7.4 s.

## 0.11.0 — 2026-12-16 (Catch what frames catch)
- npm package: only the tools users run (render, share, shot3d, split) plus docs/LANGUAGE.md; 51 → 38 files, 96.8 → 81.7 kB. Tested by installing the tarball into an empty folder.
- A centred `text` that runs past an edge but fits when anchored at that side is anchored there, with a note (99 texts in 23 saved answers, mostly titles at a left margin); other texts past the frame are warnings with the fix. tools/warning-counts.mjs counts each warning kind over saved answers and agent runs.
- Warning when nothing can be seen at the poster frame (every shape faded, hidden or scaled to 0), or when a scene has no shapes at all. 10 saved answers and 1 agent run get it; the frames checked were empty. Saved short answers without warnings: 404 → 395.

## 0.10.0 — 2026-12-16 (Share and check)
- `tinyreel share scene.reel`: a playground link that carries the scene (deflate + base64url in the hash, same as the Share button; tools/share.mjs). Gallery scenes: 665–1,985 characters. docs/LANGUAGE.md: an "Open in the playground" link under every still.
- Agent runs keep their last built scene; tools/agent-judge.mjs scores two frames with a judge model. 18 new runs (evals/agent-v2): 3.56 → 4.22 of 5 with frames (bench/AGENT.md); $0.72.
- Playground: line numbers with error, warning and note marks; warnings and notes are listed too (before, only errors were), and clicking one selects its line. tools/playground-still.mjs checks a broken line gets its mark.
- tools/stagger-savings.mjs also measures `prefix-*` wildcards: 0.24 % of answer tokens, so they were not added (D-036).

## 0.9.0 — 2026-12-16 (Even fewer tokens)
- One motion line for many shapes: `fade a,b,c 0s..0.5s stagger=0.2` (each next id 0.2 s later). tools/stagger-savings.mjs: in 439 saved eval answers it would save 825 lines, 8,080 tokens (3.3 %). request-flow uses it (577 → 514 tokens).
- Player: the time pill fades out 0.8 s after play starts and comes back on pause or when the pointer moves, so it no longer covers long subtitles (player 7.9 KB).
- docs/LANGUAGE.md: every command with a small scene and its still (tools/language-stills.mjs, built into Pages media/lang/; a test compiles every block).
- Eval v5: four models on the 20 short briefs with today's prompt write 6 % fewer tokens (450 → 423 mean); Haiku 20/20 clean; $0.46 (bench/EVAL.md).

## 0.8.0 — 2026-12-16 (Fewer round trips)
- tools/agent-eval.mjs and bench/AGENT.md: agent runs over MCP with and without frames. MCP treats `null` tool arguments as none (a Gemini run crashed on it).
- MCP `tinyreel_render`: MP4 through tools/render.mjs; clear messages when ffmpeg or playwright-core is missing.
- Playground: "Copy prompt" button, help names `part … in=`, `sub=words`; it now reuses the gallery's Piper voices (it had fallen back to silent tracks); tools/playground-still.mjs checks it in CI.
- A voice up to 0.5 s early is moved after the previous one (`notes` in the result, `note:` in the CLI, "notes (fixed for you)" over MCP); bigger overlaps stay warnings. Saved eval answers: 360 → 367 clean.

## 0.7.0 — 2026-12-16 (Agent loop)
- `part 8s name in=fade|slide|wipe`: the part's shapes come in over 0.4 s; wipe slides a cover in the background colour away.
- An id from an earlier part may name a new shape in a later part (`title` in every part). Long-video eval: 6 briefs, 6 models.
- Visual check: tools/stills-check.mjs compares two frames per gallery scene with bench/stills.json (CI and check.sh).
- MCP `tinyreel_still`: a frame as PNG via headless Chrome `--screenshot` (no extra packages); tools/mcp-demo.mjs passes frames to the model.

## 0.6.0 — 2026-12-16 (Longer videos)
- `part 8s name` and `reel … auto`: longer videos in parts whose times start at 0; shapes made in a part show only in it.
- `chart id x,y WxH bars|line 12,18,9 labels=…`: parts `id-1…`, `id-l1…`, `id-v1…`, `id-axis`; bars grow from their base. data-story 651 → 407 tokens.
- `sub=words` (also `sub=dark,words`): karaoke-style word highlight from syllable timing. Subtitles too wide for the frame wrap; a subtitle ends when the next starts.
- `rect … 40,20` and `circle … r=8` compile. Eval set for long videos (`--set long`).

## 0.5.0 — 2026-12-16 (Reach)
- Compiler accepts more forms models write: `color id 1s #f00` (from the shape's own fill), `sfx click 1s`, `say 1s en="…"`.
- Eval v3 (`--max-tokens`): Qwen 3.8 Flash 20/20; four weaker models 69 → 73 of 80.
- Playground: language picker for `langs=` scenes, 3D shots from examples/.
- Effects and drums keep a noise level per frame: drums 6.9 → 2.2 dB band error (format unchanged).
- npm-ready package (76 kB); `tinyreel-mcp` now starts through npx. Not published yet (owner, last).

## 0.4.0 — 2026-12-16 (Integrations)
- MCP server `bin/tinyreel-mcp.js` (tinyreel_guide, tinyreel_check, tinyreel_build; stdio, no dependencies); tools/mcp-demo.mjs.
- 3D shots: tools/shot3d.mjs renders a tinythree scene to WebGL frames (or SVG paths); new shape `shot … [at=] [loop]`; example atom-3d.
- Music: chords `C4+E4+G4` in tone/notes, `drums 1s..5s "khsh" bpm=120`; jingle has a beat.
- Prompt: speech timing hint (warnings 77 → 41 over 8 models); `fade`/`scale` accept one value and one time.
- Eval: `--tag` runs, prompt hashes, prompts kept in evals/system-prompts/.

## 0.3.0 — 2026-12-16 (Scenarios)
- Encoder presets `reel … audio=small|speech|music` (encoder only, format unchanged); tools/quality.mjs → bench/QUALITY.md.
- Languages: `langs=tr,de` and `tr="…"` translations on say/sub/text/code; `build --lang`; one SVG per language.
- Shapes `icon` (44 own line icons) and `image` (embedded data URI); warning for a second `color` on one object.
- Model eval: 20 briefs, tools/eval.mjs (offline scorer + OpenRouter client), 8 models scored in bench/EVAL.md (151/160 compile).
- New scenes: greeting (three languages), jingle with `audio=music`, request-flow. Benchmark 3.6× over eight hand-written scenes.

## 0.2.0 — 2026-12-16 (Showcase)
- License changed to Apache-2.0 with an output exception for produced files (NOTICE).
- Piper neural voice backend (offline, subprocess); `build --voice espeak|piper|none`; gallery voiced with Piper LJSpeech.
- New shape `code` (monospace, .reel syntax colours) and motion `type` (letter-by-letter reveal with cursor).
- Warnings for overlapping `say` lines and voices that run past the reel; subtitle end = encoded voice length, so rebuilds are byte-identical.
- tools/split.mjs (code → video side by side), tools/explainers.mjs (four codec explainers from real data), tools/media.mjs (MP4, WebP, GIF, posters on GitHub Pages).
- New scenes: agent-edit, code-to-video, banner, four explain-* scenes. README showcase, CITATION.cff, social preview, launch texts.
- Benchmark: 3.5× fewer tokens than SVG + CSS over six hand-written scenes (generated scenes excluded).

## 0.1.0 — 2026-12-16
- `.reel` language: 7 shapes, 9 motions, 5 sound commands, subtitles.
- codeaudio encoder/decoder (MDCT, q9, noise bands) and the embedded player (audio-clocked, seekable).
- CLI: build, check, stats, audio, wav, tokens. MP4/PNG renderer, gallery builder, token benchmark.
- Playground with live build, voice reuse, audio drop and share links.
- Five example scenes; benchmark: 3.2× fewer tokens than SVG + CSS for picture and motion.
