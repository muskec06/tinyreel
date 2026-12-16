# The tinyreel language

A `.reel` file is one command per line. This page shows each command with a small scene; every picture is a still
rendered from the code block above it (`node tools/language-stills.mjs`, published with the gallery media).
Models get the same rules in about 1,300 tokens: [`ai/SYSTEM_PROMPT.md`](../ai/SYSTEM_PROMPT.md).

Basics: `# ` starts a comment (`#fff` is a colour). Numbers are px, seconds (`2` = `2s`) or degrees. A span is
`1s..2.5s`, a pair `x,y`, a size `WxH`. Options are `key=value`; text is `"quoted"`.

Build any block: save it as `a.reel`, then `node bin/tinyreel.js build a.reel` (or `npx tinyreel build` once published) and open `a.svg`.

## Scene

### reel
The first line: size, length, background. `poster=` is the still frame; `sub=dark` for light backgrounds,
`sub=words` lights the spoken word; `audio=small|speech|music`.

```reel
reel 320x180 2s bg=#fdf6e3 poster=1 sub=dark
text t 160,80 "Light background" size=22 fill=#333 anchor=middle
sub 0.2s..1.8s "Dark subtitles on light"
```
![reel](https://muskec06.github.io/tinyreel/media/lang/reel.png)

## Shapes: `kind id geometry [options]`

Later lines draw on top. Paint: `fill= stroke= width= op= dash=4,6 cap=round join=round`.

### rect
`rect id x,y WxH`, `r=` rounds the corners.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
rect a 40,50 100x80 fill=#38bdf8
rect b 180,50 100x80 r=16 fill=none stroke=#f472b6 width=4 dash=8,6
```
![rect](https://muskec06.github.io/tinyreel/media/lang/rect.png)

### circle, ellipse, line
`circle id cx,cy r`, `ellipse id cx,cy rx,ry`, `line id x1,y1 x2,y2`.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
circle c 70,90 40 fill=#facc15
ellipse e 170,90 50,30 fill=#34d399
line l 240,40 290,140 stroke=#f472b6 width=6 cap=round
```
![circle](https://muskec06.github.io/tinyreel/media/lang/circle.png)

### path, poly
`path id "SVG path data"`, `poly id "x,y x,y …"`.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
path wave "M30 120 C80 40 120 40 160 90 S240 140 290 60" fill=none stroke=#38bdf8 width=5
poly tri "200,140 250,140 225,100" fill=#f97316
```
![path](https://muskec06.github.io/tinyreel/media/lang/path.png)

### text
`text id x,y "text"` with `size= weight= anchor=start|middle|end font=mono`. `x,y` is the middle of the
baseline unless `anchor=` says otherwise.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
text h 160,80 "Big title" size=32 weight=700 anchor=middle fill=#fff
text m 160,115 "monospace, smaller" size=14 font=mono anchor=middle fill=#94a3b8
```
![text](https://muskec06.github.io/tinyreel/media/lang/text.png)

### code
`code id x,y "line\nline"`: monospace lines, `size=14 lh=1.5`.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
rect box 30,40 260x100 r=10 fill=#1d2b4a
code c 50,75 "const a = 1;\nconsole.log(a + 1);" size=14 fill=#e2e8f0
```
![code](https://muskec06.github.io/tinyreel/media/lang/code.png)

### icon
`icon id cx,cy name size=48`, drawn with `stroke=`. Names: check x plus minus arrow-right arrow-left arrow-up
arrow-down play pause user phone laptop server cloud database lock key mail chat bell star heart home gear search
clock chart battery wifi bolt file folder code cpu globe sun moon camera cart flag pin warning info.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
icon u 70,90 user size=56 stroke=#38bdf8
icon a 160,90 arrow-right size=40 stroke=#94a3b8
icon s 250,90 server size=56 stroke=#34d399
```
![icon](https://muskec06.github.io/tinyreel/media/lang/icon.png)

### image
`image id x,y WxH "a.png"` places a small picture (embedded in the SVG). No still here: it needs a file.

### chart
`chart id x,y WxH bars 3,5,2 labels=A,B,C` (or `line`). It expands to `id-axis`, `id-1`… (bars), `id-line`,
labels and values, so each part can move on its own: bars grow with `scale id-1 0s..0.5s 0..1`.

```reel
reel 320x180 2s bg=#0e1726 poster=1.9
chart q 40,30 240x120 bars 3,5,2,6 labels=Q1,Q2,Q3,Q4 fill=#38bdf8
scale q-1,q-2,q-3,q-4 0s..0.5s 0..1 stagger=0.3
```
![chart](https://muskec06.github.io/tinyreel/media/lang/chart.png)

### in= (groups)
`in=parent` nests a shape in an earlier one: it moves, fades and scales with it.

```reel
reel 320x180 2s bg=#0e1726 poster=1.5
rect card 90,50 140x80 r=12 fill=#1d2b4a
text t 160,97 "inside" size=20 anchor=middle fill=#fff in=card
move card 0s..1s from=0,60
```
![in](https://muskec06.github.io/tinyreel/media/lang/in.png)

## Motion: `kind id time [args] [options]`

A motion holds its first value before its span and its last after it (`fade id 1s..2s` hides until 1 s).
Motions on one id combine; one `color` per id and property. Easing: `ease=linear|in|out|inout|back`
(move and scale default to `out`, the rest to `linear`).

### move
Offset from the shape's place: `move id 0s..1s from=dx,dy to=dx,dy` (`to=0,0` by default).

```reel
reel 320x180 2s bg=#0e1726 poster=0.4
circle a 160,90 24 fill=#38bdf8
move a 0s..1s from=-120,0 ease=back
```
![move](https://muskec06.github.io/tinyreel/media/lang/move.png)

### fade
`fade id 0s..1s [from..to]`; one number fades to it.

```reel
reel 320x180 2s bg=#0e1726 poster=0.5
rect a 40,60 60x60 fill=#38bdf8
rect b 130,60 60x60 fill=#38bdf8
rect c 220,60 60x60 fill=#38bdf8
fade b 0s..1s 1..0
fade c 0s..1s 0.2
```
![fade](https://muskec06.github.io/tinyreel/media/lang/fade.png)

### scale
`scale id 0s..1s 0..1 [axis=x|y] [origin=x,y]`, from the centre by default.

```reel
reel 320x180 2s bg=#0e1726 poster=0.4
rect a 60,60 60x60 fill=#facc15
rect bar 180,60 100x60 fill=#34d399
scale a 0s..0.8s 0..1 ease=back
scale bar 0s..0.8s 0..1 axis=x origin=180,90
```
![scale](https://muskec06.github.io/tinyreel/media/lang/scale.png)

### spin
`spin id 0s..2s 360 [origin=x,y]`, in degrees.

```reel
reel 320x180 2s bg=#0e1726 poster=0.3
icon g 160,90 gear size=80 stroke=#94a3b8
spin g 0s..2s 360
```
![spin](https://muskec06.github.io/tinyreel/media/lang/spin.png)

### color
`color id 1s #a>#b` (instant) or `1s..2s` (blend); `prop=stroke` changes the stroke.

```reel
reel 320x180 2s bg=#0e1726 poster=0.75
circle a 110,90 36 fill=#38bdf8
circle b 210,90 36 fill=none stroke=#38bdf8 width=6
color a 0.5s..1s #38bdf8>#f472b6
color b 0.5s..1s #38bdf8>#facc15 prop=stroke
```
![color](https://muskec06.github.io/tinyreel/media/lang/color.png)

### pulse
`pulse id 1s..5s period=1 min=0.2`: blinks between full and `min` opacity.

```reel
reel 320x180 3s bg=#0e1726 poster=0.5
circle dot 140,90 12 fill=#ef4444
text t 160,96 "REC" size=18 weight=700 anchor=start fill=#fff
pulse dot 0s..3s period=1 min=0.2
```
![pulse](https://muskec06.github.io/tinyreel/media/lang/pulse.png)

### draw
`draw id 0s..1s`: the stroke draws itself.

```reel
reel 320x180 2s bg=#0e1726 poster=0.6
path p "M30 130 L110 60 L190 110 L290 40" fill=none stroke=#34d399 width=5 cap=round join=round
draw p 0s..1s
```
![draw](https://muskec06.github.io/tinyreel/media/lang/draw.png)

### show, hide
`show id 2s` and `hide id 2s` switch instantly.

```reel
reel 320x180 2s bg=#0e1726 poster=1.2
text a 160,80 "first" size=24 anchor=middle fill=#94a3b8
text b 160,120 "then this" size=24 anchor=middle fill=#fff
hide a 1s
show b 1s
```
![show](https://muskec06.github.io/tinyreel/media/lang/show.png)

### type
`type id 1s..3s cursor`: text appears letter by letter, once per id.

```reel
reel 320x180 3s bg=#0e1726 poster=1.2
code c 40,95 "npm install tinyreel" size=16 fill=#e2e8f0
type c 0s..2s cursor
```
![type](https://muskec06.github.io/tinyreel/media/lang/type.png)

### Many shapes, one line: stagger
Give several ids with commas; `stagger=` starts each next one that much later.

```reel
reel 320x180 2s bg=#0e1726 poster=0.6
circle a 80,90 20 fill=#38bdf8
circle b 160,90 20 fill=#38bdf8
circle c 240,90 20 fill=#38bdf8
fade a,b,c 0s..0.4s
move a,b,c 0s..0.6s from=0,40 stagger=0.25
```
![stagger](https://muskec06.github.io/tinyreel/media/lang/stagger.png)

## Sound: `kind start args [vol=0..1]`

Sound has no picture; the stills show the subtitles it makes. Hear it in the [playground](https://muskec06.github.io/tinyreel/).

### say
`say 0.5s "Text to speak."` adds a voice and its subtitle (`voice=en-us rate=150 nosub`). Speech takes about
0.4 s a word; a voice that starts up to 0.5 s early is moved after the previous one.

```reel
reel 320x180 4s bg=#0e1726 poster=1.5 sub=words
icon m 160,70 chat size=56 stroke=#38bdf8
say 0.3s "Every line you write is spoken."
```
![say](https://muskec06.github.io/tinyreel/media/lang/say.png)

### sub
`sub 1s..3s "text"`: a subtitle without a voice.

```reel
reel 320x180 3s bg=#0e1726 poster=1.5
sub 0.5s..2.5s "A quiet caption"
```
![sub](https://muskec06.github.io/tinyreel/media/lang/sub.png)

### sfx, tone, notes, drums
- `sfx 1s chime`: `chime beep pop click whoosh success error`
- `tone 2s C5 0.4 wave=sine`: one note, length in seconds
- `notes 2s C5,E5,G5,-,C6 0.2 wave=tri`: a melody, one note per step, `-` rests, `C4+E4` is a chord
- `drums 2s..6s "khsh" bpm=120`: `k` kick, `s` snare, `h` hat, `.` rest

Waves: `sine tri square saw bell`. Use `audio=music` on `reel` for notes and drums.

```reel
reel 320x180 4s bg=#0e1726 poster=1 audio=music
icon n 160,80 bell size=56 stroke=#facc15
sfx 0s pop
notes 0.5s C5,E5,G5,-,C6 0.2 wave=bell
drums 1.5s..4s "k.h.s.h." bpm=120 vol=0.5
```
![sfx](https://muskec06.github.io/tinyreel/media/lang/sfx.png)

## Languages
`langs=tr,de` on `reel`, then `tr="…" de="…"` on `say`, `sub`, `text` and `code`. One file holds every language;
the player and the build pick one.

```reel
reel 320x180 3s bg=#0e1726 poster=1.5 langs=tr
text t 160,80 "Hello" tr="Merhaba" size=30 anchor=middle fill=#fff
sub 0.5s..2.5s "One file, many languages" tr="Tek dosya, birçok dil"
```
![langs](https://muskec06.github.io/tinyreel/media/lang/langs.png)

## Long videos: parts
Over about 15 s, write `reel … auto` and split it into `part Ns name [in=fade|slide|wipe]`. Inside a part, times
start at 0 and its shapes show only in that part; shapes before the first part are shared. An id from an earlier
part may be used again for a new shape.

```reel
reel 320x180 auto bg=#0e1726 poster=2.3
text title 16,26 "Two parts" size=14 anchor=start fill=#94a3b8
part 2s one
text h 160,95 "Part one" size=26 anchor=middle fill=#fff
part 2s two in=slide
text h 160,95 "Part two" size=26 anchor=middle fill=#38bdf8
```
![parts](https://muskec06.github.io/tinyreel/media/lang/parts.png)
