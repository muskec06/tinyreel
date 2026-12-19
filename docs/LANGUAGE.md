# The tinyreel language

A `.reel` file is one command per line. This page shows each command with a small scene; every picture is a still
rendered from the code block above it (`node tools/language-stills.mjs`, published with the gallery media).
Models get the same rules in about 1,300 tokens: [`ai/SYSTEM_PROMPT.md`](../ai/SYSTEM_PROMPT.md).

Basics: `# ` starts a comment (`#fff` is a colour). Numbers are px, seconds (`2` = `2s`) or degrees. A span is
`1s..2.5s`, a pair `x,y`, a size `WxH`. Options are `key=value`; text is `"quoted"`.

An error names its line and shows a line that works (`e.g. fade box 0s..0.5s`); a misspelt command, id, key or value
names the nearest known one (`did you mean "fill"?`); an unknown `key=` is a warning, not silence.

Build any block: save it as `a.reel`, then `node bin/tinyreel.js build a.reel` (or `npx tinyreel build` once published) and open `a.svg`.

## Scene

### reel
The first line: size, length, background. `poster=` is the still frame (default: the middle, or the fullest frame when the middle is empty); `sub=dark` for light backgrounds,
`sub=words` lights the spoken word; `audio=small|speech|music`. `title="…"` names the video for screen readers (default: the
first text line); the voice script, in time order, is its description. A `--preview` build (a silent loop) holds the poster
frame for people whose system asks for less motion.

```reel
reel 320x180 2s bg=#fdf6e3 poster=1 sub=dark
text t 160,80 "Light background" size=22 fill=#333 anchor=middle
sub 0.2s..1.8s "Dark subtitles on light"
```
![reel](https://muskec06.github.io/tinyreel/media/lang/reel.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FcxNCoMwEAbQvaf4iNsS8gPiJrsue4mkGTWYmpIZQXr64jvA60QV3pnLzgaOkdYwLnmZyOPbWKgHCz5TyLHvg9AlENjJPGYD9SrrJkjxva-9nUdW4PKj4ByWUmsYvfeIx3trPXxKzpUGPhOMdqy11TNDPWPf716KVGK0A_U-1fAH)

## Shapes: `kind id geometry [options]`

Later lines draw on top. Paint: `fill= stroke= width= op= dash=4,6 cap=round join=round`. `op=0` on a shape that a
`fade`, `show`, `hide` or `pulse` brings in means "hidden until then" (with a note); other `op=` values multiply.

### rect
`rect id x,y WxH`, `r=` rounds the corners.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
rect a 40,50 100x80 fill=#38bdf8
rect b 180,50 100x80 r=16 fill=none stroke=#f472b6 width=4 dash=8,6
```
![rect](https://muskec06.github.io/tinyreel/media/lang/rect.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=TcpBDoMgEAXQvaf4iVvTDIg4mzmMlKGaEmmApB6_Czd961dVM2ZLl2GCaQgvGUnNaj0-pXWtQo9lqPrs2OBoWgiG6GJCOnKWceYQE98hwPD_qGL83c5yKlqv5a0yJrfa4PE9Yt_FIW5tF5788AM)

### circle, ellipse, line
`circle id cx,cy r`, `ellipse id cx,cy rx,ry`, `line id x1,y1 x2,y2`.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
circle c 70,90 40 fill=#facc15
ellipse e 170,90 50,30 fill=#34d399
line l 240,40 290,140 stroke=#f472b6 width=6 cap=round
```
![circle](https://muskec06.github.io/tinyreel/media/lang/circle.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=NcpNDoMgEAbQPaf4ErakGX7UsuAwimNLOhEDmvb4XTR969eYBd7Rx94JtmN5JE1sJzfiqP3klug2qFxaFkbGRCYSAmErIklvc852UCxSjs5g2F8YyPj_8WH1MSopO0PgAplAcJGMDYR-tvripLcwuWXEu6znM43I85FavfZVfQE)

### path, poly
`path id "SVG path data"`, `poly id "x,y x,y …"`.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
path wave "M30 120 C80 40 120 40 160 90 S240 140 290 60" fill=none stroke=#38bdf8 width=5
poly tri "200,140 250,140 225,100" fill=#f97316
```
![path](https://muskec06.github.io/tinyreel/media/lang/path.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=NYy9DoMgAAZ3n-KLrqb5AEEdmDp36hNoxGpKxCCp7ds39me6W-6icx5K8ikaQmzob7agE7U0WMOWXLQ86Wzt0oS9ezjkF0UISZwbovrqAUO0xFUeXhGyJQxzjLP3dgmLw5ZiuDtbqKYfxgb7PKTJ6mwN_oUUZ-SSLD-p_lHqUvD_KMa2VsJkbw)

### text
`text id x,y "text"` with `size= weight= anchor=start|middle|end font=mono`. `x,y` is the middle of the
baseline unless `anchor=` says otherwise. An icon laid on a centred text (both still, or moving only with the same parent, like a card that shakes) moves the
text beside it, `anchor=start` after the icon (or `end` before it), when it still fits its frame or
parent; a note says so. Other texts under an icon or text stay a warning.

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
text h 160,80 "Big title" size=32 weight=700 anchor=middle fill=#fff
text m 160,115 "monospace, smaller" size=14 font=mono anchor=middle fill=#94a3b8
```
![text](https://muskec06.github.io/tinyreel/media/lang/text.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=bcw5DoMwEAXQPqf4ghZFM-wp3OQmBsZgycbIthSU00dZyvRPL4o4NDWdPBI4YVpVScJD3eMIKUtUdO0uWc6MDdxTNRKKu12RbXZSINmnqKbGQ-y6ZTUQQe_zFqLydlmcwFjnVGmM-Sb-kzB3KHzYQzr0LBWS185J_HXcwoQ9qzf4u91a3Uzj5QU)

### code
`code id x,y "line\nline"`: monospace lines, `size=14 lh=1.5`, coloured as code (`lang=none` for plain text).

```reel
reel 320x180 1s bg=#0e1726 poster=0.5
rect box 30,40 260x100 r=10 fill=#1d2b4a
code c 50,75 "const a = 1;\nconsole.log(a + 1);" size=14 fill=#e2e8f0
```
![code](https://muskec06.github.io/tinyreel/media/lang/code.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=LcxBCoMwEAXQfU7x0U1LRWZiooLkJt1oHEUIRpIspKcvhS7f5iWRgE7TzSOBM5bd1SQ86B5XzEWSo9aqJL5giTc6agxB93QzEZJjwnaE4Gpe9WJm5eMq8LDUDBaVj2cumOHA0_v8KQZpQ9wfM17g51QhHx9xbP6LaBk3Ul8)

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
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=bcw9DsIwDEDhvaew1BWQ89tmyGESakoEIshOAXF6pBYxsb_vMdEVjMaXGhGUQJ5jj6QG7eFepRFHPLiuHOsNFhhwFxAWIQYpb4rOgzSuF4q9GfN0GrcwgfJrmZjrc89lPrcNWPyBYJPJXyCg3QqE-PFvbicTQvcB)

### image
`image id x,y WxH "a.png"` places a small picture (embedded in the SVG), whole inside the box (`fit=cover` fills the box
and crops). No still here: it needs a file.

### shot
`shot id x,y WxH "atom.shot.svg" at=1s loop` plays a 3D shot made by `tools/shot3d.mjs` (a strip of frames from a
[tinythree](https://github.com/muskec06/tinythree) scene) from `at=` on (default 0), once, or to the end with `loop`.
No still here: it needs a file.

### chart
`chart id x,y WxH bars 3,5,2 labels=A,B,C` (or `line`). It expands to `id-axis`, `id-1`… (bars), `id-line`,
labels and values, so each part can move on its own: bars grow with `scale id-1 0s..0.5s 0..1`.
`values=` replaces the numbers shown over the bars (`values=1.2k,1.4k,…`, or `values=none`).
`trend=#color` (bars) adds `id-trend`, a dashed line over the bar tops and their values. It is laid out with the
bars, so when the data changes it follows; a `path` drawn by hand over a chart does not.

```reel
reel 320x180 2s bg=#0e1726 poster=1.9
chart q 40,30 240x120 bars 3,5,2,6 labels=Q1,Q2,Q3,Q4 fill=#38bdf8 trend=#3cff9a
scale q-1,q-2,q-3,q-4 0s..0.5s 0..1 stagger=0.3
draw q-trend 1.4s..1.8s
```
![chart](https://muskec06.github.io/tinyreel/media/lang/chart.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=HcxBjsIwDAXQfU_xpW4dy04ClEUO0SOkbVqQImYSV4LjI_EO8HopFcHLRyeBNyxHGqXozV_x_2dn6Un5PqyP3E80RKEg8FE-6gVL7oZAF_J0Rc1LqZZmpdnTHGiO2J-1pjFMy7ZPOHt5bWkM677f82BrrgXNKTXnqblAzUWIMQtfDMKssDMfR-lJOAxbz28090ugHI1ZebLhCw)

Stacked bars: write each value in parts, bottom to top (`bars 3/1,2/2`, every bar with the same number of parts)
and one color per part (`fill=#a,#b`). The bar is `id-1`, its next parts `id-1b`, `id-1c`…, all on one scale; a
part grows from the top of the one below it, and the value shown is the bar's total.

```reel
reel 320x180 3s bg=#0e1726 poster=2.8
chart s 40,30 240x120 bars 3/1,3/2,3/4 labels=1,2,3 fill=#5c6b8a,#f78c6c
scale s-1,s-2,s-3 0s..0.4s 0..1 stagger=0.3
scale s-1b,s-2b,s-3b 1.3s..1.7s 0..1 stagger=0.3
```
![chart-stack](https://muskec06.github.io/tinyreel/media/lang/chart-stack.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=bcs9DoMwDEDhnVNYYjXGPxSy5DBJFGilSK1iBo5fMXXp8qbv9VobmPIlgcEc8hFHrrLpCp-3n7VHpTCUZ-onOCyMxqALX6IMOXUHmwVtVrR5gZZybR4FFQ32V2txfJQ1h4TjvoWylsFLahV8EvRJ0ScDdiKmxYGJBPxMx1F7ZLKfzTe-YxmEzImEtj_DFw)

### row
`row id x,y WxH labels=2,5,8` draws equal boxes of WxH from x,y to the right, 4 px apart (`gap=`), each with its
label centered inside (`size=`, `text=` for its color, `font=mono`; `fill=`, `r=` (default 6), `stroke=` for the
boxes). The boxes are `id-1`…, their labels `id-l1`… inside them, so a box moves, fades or changes color with its
label; the row as a whole is `id`. `n=5` without `labels=` gives empty boxes. One line for an array, a queue or a
strip of memory cells.

```reel
reel 320x180 2s bg=#0e1726 poster=1.9
row a 40,70 36x40 labels=3,8,13,21,34,55
fade a 0s..0.4s
color a-4 0.8s #1d2b4a>#1f7a4d
move a-6 1s..1.4s to=0,40
```
![row](https://muskec06.github.io/tinyreel/media/lang/row.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=BcExDoMwDAXQPaf4Emuw7MQFOqR3MSV0oUoVo5bj971e64Gc-JKFkRzrqwxcZU4TPs3P2ovQPfT2g0E5zow8Xco4bK2HlxyXKDkmiVnj7RZ22yoM7ERM6uHZjtZho4JpcQyypVXtMcg-m27h3b4VNk4QJxJSx9kKR-XwBw)

### in= (groups)
`in=parent` nests a shape in an earlier one: it moves, fades and scales with it. Its position is still in reel coordinates (a label in a button at 220,150 is written at about 320,186, not 100,36); a child far from its parent that would sit near it read from the parent is a warning.

```reel
reel 320x180 2s bg=#0e1726 poster=1.5
rect card 90,50 140x80 r=12 fill=#1d2b4a
text t 160,97 "inside" size=20 anchor=middle fill=#fff in=card
move card 0s..1s from=0,60
```
![in](https://muskec06.github.io/tinyreel/media/lang/in.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=Lc1bCoMwEEbh96ziR19FZlKvD7MYNZM2ELUkoUhXX0q7gPOdpBpxs3TxRLAZ611qUh7tgOeZiybhtjdJt4JtSQ4zNT2BO7omQhK28CFGqdnZtVtM0auggAdq5hFVOHJwWiGHt4olLMf2OJPswbmo_9J7j3DIVzf7-dLfh3LbcoZP5y7UDGQ-)

## Motion: `kind id time [args] [options]`

A motion holds its first value before its span and its last after it (`fade id 1s..2s` hides until 1 s).
`fade`, `show` and `hide` lines on one id chain in time order: each goes from where the last one left the shape
(a fade with `a..b` jumps to `a` first). `color` lines chain the same way; other motions combine. Easing: `ease=linear|in|out|inout|back`
(move and scale default to `out`, the rest to `linear`).

### move
Offset from the shape's place: `move id 0s..1s from=dx,dy to=dx,dy` (`to=0,0` by default). Moves on one id add up: write each next one as a step from where the last left it (`to=0,80`). A later move whose `from=` is exactly where the moves before left the shape is read as places, with a note (D-138). A word a motion line does not read (`move id 0s..1s 30,0`) is a warning.

```reel
reel 320x180 2s bg=#0e1726 poster=0.4
circle a 160,90 24 fill=#38bdf8
move a 0s..1s from=-120,0 ease=back
```
![move](https://muskec06.github.io/tinyreel/media/lang/move.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FclBCsMgEAXQvaf4kG0q4ySkdjGHUTOWUIPFKaXHL3nbN1QbFqZfiAQ25KdMpOHOG97dPjqE_OrKMUpTJISN5geBV9SjNZmWmPca3dm_15J5Hwx19FNugWkmaDKVnMrL_QE)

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
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=fcoxCsMwEETR3qcYcBuW0cpR1OgwlrwyAUGC5MLHT2FSJu37v5s1eOXpIqEDeU8zzT004P0ah_VEuU_dyoEVC2-BCDwDUZ-tpdnHvNV49Qzn_w4Fqr-Gum6GDA4RN-BEeFH5EkWnDw)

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
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=Vc3BDoIwEIThe59iEq6m2VKscOjDLHUhjY2YLoc-PkE96Pn_MlNFCnxPzY2EXjGvsSNxtz7gtekuNZIdTJW0gxHoEgiBWiAsuZTYLZySu376zBVufBNHP8YPdz9NRhMXAYPUWrKjgqx1EFaJM6fHt58j_4Jb1tiw1bzmZzwPJjIH)

### spin
`spin id 0s..2s 360 [origin=x,y]`, in degrees, about the shape's centre; its `in=` children turn with it, so a planet `in=` a small pivot circle orbits the pivot.

```reel
reel 320x180 2s bg=#0e1726 poster=0.3
icon g 160,90 gear size=80 stroke=#94a3b8
spin g 0s..2s 360
```
![spin](https://muskec06.github.io/tinyreel/media/lang/spin.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FcpBCsMgEAXQvaf4kG2QrwZrFh7GlEEkoYqTRenpQ9_6TZELwfPrEuEVR80Lxb18xOh6y8y0wbR3_6DCRa47UaVMaPtJToTes5-Sl30r4UhGR_tPqrVeESLNAw)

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
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=bcyxDsIgFEbhvU_xJ6yGXKgFHPBdCr1VIikEmujjO2gHE-fz5TTmjFHTSzmC7gg3L4iV1Qa19J2bJ2mnIaYWM2OGUnS6EEaDNeXsxejCsrqjB-jfvpWN0fdWHnxYPNOy370ZYsmlYQbJqUupOr7gKtaz1eEA4R-YY1QTaivVf-7DGw)

### pulse
`pulse id 1s..5s period=1 min=0.2`: dips from full to `min` opacity and back, once a period (stretched to fit the span); full before and after it.

```reel
reel 320x180 3s bg=#0e1726 poster=0.5
circle dot 140,90 12 fill=#ef4444
text t 160,96 "REC" size=18 weight=700 anchor=start fill=#fff
pulse dot 0s..3s period=1 min=0.2
```
![pulse](https://muskec06.github.io/tinyreel/media/lang/pulse.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=LcxLDoIwEADQfU8xgS1ppqXyWczKeAFvgDCFJpWSdozE07vQd4CXmSO0Fk8zILQFHivVyKa3HRypCGdCfVFzyHNkWJKAcdiMCMaCDzFSzd4555TwKSBgOmzGDqr77VpBCR8mM8Cbw7oJ9Ygw7fOWMhWZsvwD7706XrH8eixatwUOziEtZOAZdkJt1Rc)

### draw
`draw id 0s..1s`: the stroke draws itself. A dashed stroke (`dash=`) keeps its dashes while it draws.

```reel
reel 320x180 2s bg=#0e1726 poster=0.6
path p "M30 130 L110 60 L190 110 L290 40" fill=none stroke=#34d399 width=5 cap=round join=round
draw p 0s..1s
```
![draw](https://muskec06.github.io/tinyreel/media/lang/draw.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=JcZBDsIgFAXAPad4affkAxVlwQ3qIVDQogQIYOrxTeNqpoWQoCR9xYUgO25PO1MQZ6lRSx-hWeKaVTc2VExXRRCKsApB0IeGcHyVhrDQhEdMyeaSA_po5R3srBavjMEe_djsCXdXbSuf7PEqMf_LfHM7KqhzLjr7AQ)

### show, hide
`show id 2s` and `hide id 2s` switch instantly. With other `fade`/`show`/`hide` lines on the same id
they chain in time order, so `hide x 0s` then `show x 1s` shows x from 1 s. A `show` at the reel's last moment
(`show x 5s` in a 5 s reel) is never seen and is a warning; the last frame keeps what was on screen.

```reel
reel 320x180 2s bg=#0e1726 poster=1.2
text a 160,80 "first" size=24 anchor=middle fill=#94a3b8
text b 160,120 "then this" size=24 anchor=middle fill=#fff
hide a 1s
show b 1s
```
![show](https://muskec06.github.io/tinyreel/media/lang/show.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=fc1BDsIgEEDRPaeY0K0xA20qLjgMyCCTYDEMiY2nN9W9B3j_d6IKs8XdOAQrEO9-QjIXu8KzyaDuzdmqQfuAAGbFk0PQmbsMDcJv8naBsN1K6_7BKVWCzLX66bqEObofjF9oLIIehTYYheW_zjmrwomOpygp7XVERH0A)

### type
`type id 1s..3s cursor`: text appears letter by letter, once per id.

```reel
reel 320x180 3s bg=#0e1726 poster=1.2
code c 40,95 "npm install tinyreel" size=16 fill=#e2e8f0
type c 0s..2s cursor
```
![type](https://muskec06.github.io/tinyreel/media/lang/type.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FctBDsIgEAXQPaf4abeGDFRru-AwFqeGZATCYGI9venbv8YsmDx93UKYFNsrjMTu7mfUop1bcNabWJ6MiCtd1huGXN9IWftDBD3lozHLAE0_Dm7GnkTCyJ6XnUw_6hlJrfWK-GlamvkD)

### count
`count id 1s..4s 0..100`: the number in a text counts from the first value to the second, reaching it at the end of
the span; the words around it stay (`"0%"` → `"40%"`). It counts by 1 (by 0.1 if a value has one decimal), or by
`step=5`. One text and one line for any counter: no stack of texts taking turns. `count n 0s..2s 3..1` counts down;
add `pop` and each value, the first one too, scales in at its turn (a countdown that pops on each beat).

```reel
reel 320x180 3s bg=#0e1726 poster=1.5
text p 160,100 "0%" size=40 weight=700 fill=#38bdf8
count p 0s..2.5s 0..100 step=5
```
![count](https://muskec06.github.io/tinyreel/media/lang/count.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FctBCoMwEAXQfU4xKN2V4SdpNJu5jO1oA6GKE6n09MW3f7tqpRhw-gyKRtMiPdSPYaBttaa7eE6u6dloIz_g7gHqcOvIyk_lAfpqWd5NRoDmUqv0MU-vObvnenyuBGMOnIzAfGVruklyfw)

### words
`words id 8s..24s "new moon,crescent,full moon"`: the text shows each word in turn, like `count` with words: the first
from before the span, each next one rolling up in at its turn (evenly spaced), the last from the span's end. One text
and one line for a label that changes: no stack of texts with fades.
Or give the change times, one per word after the first, to follow the voice: `words id 4.2s,7.5s "a,b,c"` (`a` until
4.2 s).

```reel
reel 320x180 4s bg=#0e1726 poster=3.5
text s 160,100 "draft" size=32 weight=700 fill=#38bdf8
words s 0.5s..3s "draft,review,done"
```
![words](https://muskec06.github.io/tinyreel/media/lang/words.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=LctBCsMgEAXQfU7xMVuRUZvEjYdpcEwFaYojMfT03fTtX2Ou8I5uGwgPwX7EmdhubsXnlM4terNMne8OgV1JWyKo1J65K0j5cvQOg8vx6nEjQi61xtmHPeUwjbMlgYDMIsZ4-Ufd-Co8dDrfrKYf)

### follow
`follow id 0s..2s path=road` moves a shape so its centre runs along an earlier `path`, start to end, then holds there;
`ease=`, `repeat=` and `swing=` work as on `move`.

```reel
reel 320x180 3s bg=#0e1726 poster=1.3
path road "M40 140 Q160 -20 280 140" stroke=#334155 width=3 fill=none
circle ball 40,140 10 fill=#facc15
follow ball 0.3s..2.3s path=road ease=inout
```
![follow](https://muskec06.github.io/tinyreel/media/lang/follow.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=JY1BDoMgEEX3nGKi25bMAFo3HKGLHgFxrKREDNDY4zfq9v2X_zJzBK3wRwOCLjC-bYtMD9XDlkrlbElqsbm6QE5uguZpEMggvKhHuCsENZyggVJz-rBttTbUdbCHqS5WwxxitGtaWfiQfWQYXYxg8Ha8EF57OzvvqRNzijHtl4JSFymV1AWOvj377ArbsKZvFX8)
Add the word `turn` and it also faces the way it goes (draw it facing right):

```reel
reel 320x180 4s bg=#0e1726 poster=1.6
path road "M30 140 C120 140 90 40 170 40 S260 140 300 90" stroke=#334155 width=10 fill=none cap=round
poly car "-14,-7 10,-7 16,0 10,7 -14,7" fill=#38bdf8
follow car 0.2s..3.2s path=road turn ease=inout
```
![follow-turn](https://muskec06.github.io/tinyreel/media/lang/follow-turn.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=JY6xjsMgGIP3PIWVrC36f6AhHZhuvqlPQBvSRkUQAVHv3r5KstjWZ1ly9j5ASfrjgaAL7k_bkWcjeyypVJ8ti75ZXH0hJzei_VUE1oQflke4EjSBzW432R9U0da0KDWnt7edUpovF3zmsb4sE6Y5BBtT9Hi4xea0xrFZUvjHw2W0Z9answHTrv2JtmiwYdMe204N93EamimFkD77jIQsQighC7bDdj9c1xzhXfF2jmmtzRc)
`to=40%` stops it part of the way; the next `follow` on that shape goes on from there (`from=` to choose), and it
waits in between: one line per leg of a trip.

### repeat
`repeat=3` on `move`, `fade`, `scale` or `spin` plays the span that many times back to back, each from its start; after
the last it holds the end. Rain, a bounce or a ticking hand is one line.

```reel
reel 320x180 3s bg=#0e1726 poster=1.3
line drop 160,30 156,44 stroke=#9fd0ff width=3 cap=round
move drop 0.2s..0.8s to=-8,110 repeat=4 ease=in
```
![repeat](https://muskec06.github.io/tinyreel/media/lang/repeat.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=Lcs9EsIgEAbQnlN8M2mR2YUYY7GHQdloxhgYwJ_j2_j6V1U3BE9fngmh4XKTgZRPfkLJrWsVdsFs665INRfwRDYQ-DjZcUTrNT9UhvOSaFnwWVO_S8A1Fqn5tSfzzO9_JOebc-Tmhp7lMFtmQtWiscsIjU1l3c0P)

`swing=4` plays it there and back in turn (start→end, end→start, …) with no jump, and holds where the last ends: a
pendulum, a shake or a breath is one line.

```reel
reel 320x180 3s bg=#0e1726 poster=1.2
line rod 160,20 160,120 stroke=#94a3b8 width=3
circle bob 160,128 12 fill=#facc15 in=rod
spin rod 0s..0.6s -30 origin=160,20
spin rod 0.6s..1.2s 60 swing=4 ease=inout origin=160,20
```
![swing](https://muskec06.github.io/tinyreel/media/lang/swing.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=XY1LjsIwEAX3OcWTsh2stg0mLPow-TShhWUjd1Dm-CMxLBCr2lS910QyYqBfPxCiYVq5J_HnkPCotklj70KXtQhaXeAT_QR6wQeCba3ehfvLcYzTgF2X7caxm7XNWTDV6W0O8AFXzZn76zjP_gQt3OrS2UPLa5jMOXLJcIiE2nTVwv9nH45L5px3wZAItmtZ-QgZTVhLfW5f3R8)

`steps=5` on a `move` or `spin` makes the change happen five times and add up, one step every `every=` (the span's
length by default): a ticking hand or stairs climbed.

```reel
reel 320x180 4s bg=#0e1726 poster=3.6
circle face 160,90 70 fill=none stroke=#94a3b8 width=3
line hand 160,90 160,30 stroke=#f87171 width=3 cap=round
spin hand 0.5s..0.65s 30 steps=6 every=0.5s origin=160,90
```
![steps](https://muskec06.github.io/tinyreel/media/lang/steps.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=PY1LDoQgEAX3nqITtxPSiIIu-jCIrZIhYMD53X7iGGf1FlWVl5kDqAbfskdoC4wL1cjSNBq2VHbOpISunM8uMMzWMUiNtwHBIMw-BIopMpQ9pztTPbRWjT28_LSvpKrgI8Nq43RFxyj863NvpJGXDs5ulNMjTlXZfDxDFF0RAoXuCvxK3gpp4CfnDx0QUvaLj3Q-VF8)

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
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=fc6xCsMgFEbh3af4IavI1VhrBx9GjUrAYPGG0scvFDoUStfzLWeW0rEaempPMIzUwkJFX43DffBZZiDlRN5n7gURnuSNYAh17z0sq09b9R9O0O6fZxj702vcCqJMMoNYKVKWxTEe380x6hxHIGkJfMbW3nPmIl4)

## Sound: `kind start args [vol=0..1]`

Sound has no picture; the stills show the subtitles it makes. The mix is levelled for you: every voice plays at the same level, and in a scene with a voice, effects and music play under it (at half their level); `vol=` scales a line on top of that. Hear it in the [playground](https://muskec06.github.io/tinyreel/).

### say
`say 0.5s "Text to speak."` adds a voice and its subtitle (`voice=en-us rate=150 nosub`). Speech takes about
0.4 s a word (without a voice engine the compiler estimates it from the words, letters and pauses, D-137); a voice that starts up to 0.5 s early is moved after the previous one. `say +0.3s "…"` starts 0.3 s
after the voice before it ends (in a part, never before the part starts), so lines never overlap whatever their length.
A last voice that ends after the reel lengthens it by up to 1.5 s, or up to 5 s when it is written `say +…`.
A motion that ends after the reel (one play of its span; `repeat=`, `swing=` and `steps=` may run on to the end) is a warning: it would be cut off.

```reel
reel 320x180 6s bg=#0e1726 poster=1.5 sub=words
icon m 160,70 chat size=56 stroke=#38bdf8
say 0.3s "Every line you write is spoken."
say +0.3s "The next one waits its turn."
```
![say](https://muskec06.github.io/tinyreel/media/lang/say.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=JcpNDoIwEAbQPaf4AksNaSEUNl16Ay_AzygN2CGdIuDpDbp4uxeIZpSF2nWjYATd02aKdF0YLCyRgtV5BVk7u3EYJHE9e7ygjbrWCv3YRoj7kK0MJAaeyGZl0w2PJpH2gMpLQXp7UzgwO084eMUWXCQ4gSw8kc_TX738730keNoj2BO21kXBKa7hjF8)

### sub
`sub 1s..3s "text"`: a subtitle without a voice.

```reel
reel 320x180 3s bg=#0e1726 poster=1.5
icon m 160,75 info size=48 stroke=#94a3b8
sub 0.5s..2.5s "A quiet caption"
```
![sub](https://muskec06.github.io/tinyreel/media/lang/sub.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=BcFBDoMgEAXQPaf40W1DBhClCxY9ipixIW3BMpg0Pb3vNeY3nKWfCQQnSM84EpvFzjiqdG7RaK_yVgs-MDPdFo9c9grJf45TgPRWXxzH-7S6FJScCaS9aG21FwwPfM_MHdt69FzLoC4)

### sfx, tone, notes, drums
- `sfx 1s chime`: `chime beep pop click whoosh success error`
- `tone 2s C5 0.4 wave=sine`: one note, length in seconds
- `notes 2s C5,E5,G5,-,C6 0.2 wave=tri`: a melody, one note per step, `-` rests, `C4+E4` is a chord
- `drums 2s..6s "khsh" bpm=120`: `k` kick, `s` snare, `h` hat, `.` rest
- `clip 1s intro.wav`: a recorded sound from a file (the CLI reads WAV; in the playground, drop the file on the editor)

Waves: `sine tri square saw bell`. Use `audio=music` on `reel` for notes and drums.

```reel
reel 320x180 4s bg=#0e1726 poster=1 audio=music
icon n 160,80 bell size=56 stroke=#facc15
sfx 0s pop
notes 0.5s C5,E5,G5,-,C6 0.2 wave=bell
drums 1.5s..4s "k.h.s.h." bpm=120 vol=0.5
```
![sfx](https://muskec06.github.io/tinyreel/media/lang/sfx.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=FcxNDoIwEAbQfU_xBbd1MkWLbLoyxnMADkL4acMAEk9vfAd4i8iIS86HKxlXRf0OJxZ3ywukqKsswaHaXn0M06Z9Y_omzpjhCrYlo5ZxhPZfCb6ArkscJJzaqmmcN9oeYEWKycxxFQWTV9y9fXj79PZs7wWYcnyqXcI_Mq9lmxSOvBJdFdlAHSl1lKFOU3A5Y49jYPLmBw)

## Languages
`lang=` on `reel` names the language of the plain text (default `en`). `langs=tr,de` on `reel`, then `tr="…" de="…"` on `say`, `sub`, `text` and `code`. One file holds every language;
the player and the build pick one.

```reel
reel 320x180 3s bg=#0e1726 poster=1.5 langs=tr
text t 160,80 "Hello" tr="Merhaba" size=30 anchor=middle fill=#fff
sub 0.5s..2.5s "One file, many languages" tr="Tek dosya, birçok dil"
```
![langs](https://muskec06.github.io/tinyreel/media/lang/langs.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=Jc0xCoMwGIbh3VN8xFVComhdsncpXXqBWH81GE3JH0F7oR6kFyvY-YXnjUQeVal23SpUjG40uSJ9KRu8AieKRssa3q4jmxSzRHtCgm5U0SqIK3kfBFI04kZxsp0VYPcmUynY9TmFaBbX954wOO9NPgxDxlsHJWuWspQ1Q9zXs1KBxa7HudrsSPxnHzSjD3zYAp2L30-Y0Tsvsh8)

## Long videos: parts
Over about 15 s, write `reel … auto` and split it into `part Ns name [in=fade|slide|wipe]`. Inside a part, times
start at 0 and its shapes show only in that part; shapes before the first part are shared. An id from an earlier
part may be used again for a new shape. In the player each part is a chapter: a tick on the progress bar, and
PageUp/PageDown jump between them; `tinyreel vtt --chapters` writes them as WebVTT chapters.
A part whose times were all written from the reel's start (some past the part's length, all inside the part when read that way) is read that way, with a note.

```reel
reel 320x180 auto bg=#0e1726 poster=2.3
text title 16,26 "Two parts" size=14 anchor=start fill=#94a3b8
part 2s one
text h 160,95 "Part one" size=26 anchor=middle fill=#fff
part 2s two in=slide
text h 160,95 "Part two" size=26 anchor=middle fill=#38bdf8
```
![parts](https://muskec06.github.io/tinyreel/media/lang/parts.png)
[Open in the playground](https://muskec06.github.io/tinyreel/playground/#z=fcxBDsIgEEDRfU8xabeNKVCRLriDCy9AZbAkCA2MaePpTWN1ZVz_n5cRAwjerUx1YB6UYLzppkN24hLmVAiz5gdREa4E5CkgMNlyCfVlSTCbTKWG4p-oWQ8mXqeUdSGTCZwPQTdDb8Soqm0EXiBFfFMTMNm1wxHq85ZSxJ3h8sPcvbUBd8c590VoSeCjLsHb3xot6b8m1Gidql4)
