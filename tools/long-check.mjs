#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Long videos: generated scenes of 1, 3, 5 and 10 minutes (a part every 30 s with moving shapes, a say line every
// 6 s, notes and drums all the way). Voice none, so the sound in the file is the music bed; the say lines become
// subtitles and the browser's own speech. Build time and size in Node; in Chromium the time from a click to the
// first sound (AudioBufferSourceNode.start), the longest main-thread task in that span, and the JS heap after it.
// Fails when a click blocks the page for more than 1 s.
//   node tools/long-check.mjs [1 3 5 10] [--write]   (--write: bench/LONG.md)
//   --slow: Chromium gets a quarter of one CPU core (a Linux cgroup CPU quota, Linux and root only), counts the frames
//   the player waits ("…") in 20 s of play, and --write writes bench/PHONE.md. DevTools CPU throttling is not used: it
//   slows only the page's main thread, not the worker that decodes (phase 118).
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { compile } from '../src/index.js';

/** A scene of `min` minutes; `vary`: a different drum tempo in every part, so no track repeats when compiled with wholeLines (phases 108, 114). */
export function longScene(min, { vary = false } = {}) {
  const L = ['reel 640x360 auto audio=music', 'rect floor 0,300 640x60 fill=#16213a'], M = ['C5,E5,G5,-,A4,C5', 'D5,F5,A5,-,G5,E5', 'E5,G5,B5,-,A5,F5'];
  for (let p = 0; p < min * 2; p++) {
    L.push(`part 30s p${p} in=fade`, `text t${p} 320,60 "Part ${p + 1}" size=28 fill=#e8eef7`, `circle c${p} 120,180 30 fill=#7c5cff`, `rect r${p} 420,150 80x60 r=8 fill=#3cff9a`);
    L.push(`move c${p} 0s..12s from=0,0 to=380,0`, `move r${p} 10s..28s from=0,0 to=-300,40`, `drums 0s..30s "khsh" bpm=${vary ? 100 + p : 110} vol=0.5`);
    for (let s = 0; s < 30; s += 6) L.push(`say ${s + 0.5}s "This is sentence ${s / 6 + 1} of part ${p + 1}, spoken over a moving picture."`);
    for (let s = 0; s < 30; s += 4) L.push(`notes ${s}s ${M[(p + s) % 3]} 0.3s wave=tri vol=0.5`);
  }
  return L.join('\n') + '\n';
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mins = process.argv.slice(2).filter((x) => /^\d+$/.test(x)).map(Number), write = process.argv.includes('--write'), slow = process.argv.includes('--slow');
  const dir = mkdtempSync(join(tmpdir(), 'tinyreel-long-')), rows = [];
  const { chromium } = await import('playwright-core');
  let chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
  if (slow) {
    // the browser and every process it starts run in a cgroup allowed 2.5 ms of CPU every 10 ms
    const v1 = '/sys/fs/cgroup/cpu', g = existsSync(`${v1}/cpu.cfs_quota_us`) ? `${v1}/tinyreel-slow` : '/sys/fs/cgroup/tinyreel-slow';
    try {
      mkdirSync(g, { recursive: true });
      if (g.startsWith(v1)) { writeFileSync(`${g}/cpu.cfs_period_us`, '10000'); writeFileSync(`${g}/cpu.cfs_quota_us`, '2500'); } else writeFileSync(`${g}/cpu.max`, '2500 10000');
    } catch (e) { console.error(`--slow needs a writable cgroup CPU controller (Linux, root): ${e.message}`); process.exit(2); }
    const wrap = join(dir, 'chrome.sh');
    writeFileSync(wrap, `#!/bin/sh\necho $$ > ${g}/cgroup.procs\nexec "${chrome}" "$@"\n`); chmodSync(wrap, 0o755);
    chrome = wrap;
  }
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-precise-memory-info'] });
  try {
    for (const min of mins.length ? mins : [1, 3, 5, 10]) {
      const t0 = Date.now(), r = await compile(longScene(min), { voice: null }), build = Date.now() - t0, file = join(dir, `long-${min}.svg`);
      writeFileSync(file, r.svg);
      const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
      const open = async (pg, hover, before, cold) => {
        await pg.addInitScript(() => {
          window.__long = []; window.__start = 0;
          new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true });
          const s = AudioBufferSourceNode.prototype.start;
          AudioBufferSourceNode.prototype.start = function (...a) { window.__starts = (window.__starts || 0) + 1; if (!window.__start) window.__start = performance.now(); return s.apply(this, a); };
          addEventListener('pointerdown', () => { window.__click = performance.now(); }, true);
          // frames in which the player shows "…" after its first sound, until __stop is set (--slow)
          window.__waits = 0;
          const look = () => { const l = document.querySelector('[data-ui] text'); if (window.__start && !window.__stop && l && l.textContent.startsWith('…')) window.__waits++; requestAnimationFrame(look); };
          requestAnimationFrame(look);
        });
        await pg.goto(pathToFileURL(file).href);
        await pg.waitForFunction(() => window.tinyreel, null, { timeout: 120000 });
        if (!cold) await pg.waitForTimeout(500);
        // hover: the pointer rests on the video for 0.8 s first (the player warms up on pointerenter, phase 112)
        if (hover) { await pg.mouse.move(480, 200); await pg.waitForTimeout(800); }
        if (before) await before();
        await pg.mouse.click(480, 200);
        await pg.waitForFunction(() => window.__start, null, { timeout: 120000 });
      };
      // --slow: a Chromium trace from the click on gives the main thread's own CPU time in its longest task (phase 119:
      // the longest task's wall time is mostly the main thread waiting for the quarter core while the worker decodes)
      const trace = join(dir, 'trace.json');
      await open(page, false, slow ? () => browser.startTracing(page, { path: trace, categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline'] }) : null);
      let cpu = 0;
      if (slow) {
        await page.waitForTimeout(20000); await page.evaluate(() => { window.__stop = 1; });
        await browser.stopTracing();
        const ev = JSON.parse(readFileSync(trace, 'utf8')).traceEvents, main = new Set(ev.filter((e) => e.name === 'thread_name' && e.args.name === 'CrRendererMain').map((e) => `${e.pid}.${e.tid}`));
        for (const e of ev) if (e.name === 'RunTask' && e.ph === 'X' && main.has(`${e.pid}.${e.tid}`)) cpu = Math.max(cpu, (e.tdur || 0) / 1000);
      }
      // seeking while the rest decodes: three steps ahead at once, sound starts again from the new place
      await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(400);
      const seekOk = await page.evaluate(() => window.__starts >= 2 && /❚❚/.test(document.querySelector('[data-ui] text').textContent));
      // after sound starts: keep watching the main thread while the rest decodes (if it is done in slices)
      await page.waitForTimeout(Math.min(20000, 1500 + min * 1500));
      const m = { seekOk, cpu, ...(await page.evaluate(() => ({ toSound: window.__start - window.__click, longest: Math.max(0, ...window.__long.filter(([s, d]) => s + d >= window.__click).map(([, d]) => d)), heap: performance.memory ? performance.memory.usedJSHeapSize : 0, waits: window.__waits, playing: /❚❚/.test(document.querySelector('[data-ui] text').textContent) }))) };
      // the worker's samples are the ones the page would decode itself (a fresh page decodes without the worker)
      const sum = () => { const p = window.tinyreel.decode().pcm, u = new Uint32Array(p.buffer, p.byteOffset, p.length); let h = 2166136261; for (const v of u) h = Math.imul(h ^ v, 16777619); return h >>> 0; };
      const viaWorker = await page.evaluate(sum);
      await page.close();
      const plain = await browser.newPage();
      await plain.goto(pathToFileURL(file).href);
      await plain.waitForFunction(() => window.tinyreel, null, { timeout: 120000 });
      m.same = viaWorker === (await plain.evaluate(sum));
      await plain.close();
      // click to sound is judged on the median of 3 fresh pages: one click is too thin a sample (bench/SPREAD.md)
      const clicks = [m.toSound];
      for (let k = 1; k < 3; k++) { const q = await browser.newPage({ viewport: { width: 960, height: 540 } }); await open(q); clicks.push(await q.evaluate(() => window.__start - window.__click)); await q.close(); }
      m.clicks = clicks; m.toSound = clicks.slice().sort((a, b) => a - b)[1];
      const hv = await browser.newPage({ viewport: { width: 960, height: 540 } }); await open(hv, true); m.hovered = await hv.evaluate(() => window.__start - window.__click); await hv.close();
      // cold: a click as soon as the player is ready, before its idle warm-up (phase 121); median of 3
      const cold = [];
      for (let k = 0; k < 3; k++) { const q = await browser.newPage({ viewport: { width: 960, height: 540 } }); await open(q, false, null, true); cold.push(await q.evaluate(() => window.__start - window.__click)); await q.close(); }
      m.cold = cold.sort((a, b) => a - b)[1];
      rows.push({ min, build, kb: r.svg.length / 1024, gz: gzipSync(r.svg).length / 1024, ...m });
      const x = rows[rows.length - 1];
      console.log(`${min} min: build ${build} ms, ${x.kb.toFixed(0)} KB (gzip ${x.gz.toFixed(0)} KB), click to sound ${Math.round(x.toSound)} ms (median of ${x.clicks.map(Math.round).join(', ')}; after a hover ${Math.round(x.hovered)} ms; cold ${Math.round(x.cold)} ms), longest task ${Math.round(x.longest)} ms${slow ? ` (main thread CPU ${Math.round(x.cpu)} ms)` : ''}, heap ${(x.heap / 1048576).toFixed(0)} MB${slow ? `, waits in 20 s ${x.waits}` : ''}${x.playing ? '' : ', NOT PLAYING'}${x.same ? ', samples identical' : ', SAMPLES DIFFER'}${x.seekOk ? '' : ', SEEK LOST SOUND'}`);
    }
  } finally { await browser.close(); rmSync(dir, { recursive: true, force: true }); }
  const bad = rows.filter((r) => r.longest > 1000 || r.toSound > 500 || !r.playing || !r.same || !r.seekOk || (slow && r.waits));
  console.log(`long videos${slow ? ' at a quarter core' : ''}: ${rows.length} lengths, ${bad.length} fail (sound over 0.5 s, a task over 1 s, a lost seek or different samples${slow ? ', a wait while playing' : ''})`);
  if (write && slow) {
    const n = (x) => Math.round(x).toLocaleString('en');
    writeFileSync('bench/PHONE.md', `# Long videos on a slow CPU

Generated by \`node tools/long-check.mjs --slow --write\` (Linux, root). The scenes and checks of [LONG.md](LONG.md), with Chromium and every process it starts given a quarter of one CPU core (a cgroup CPU quota of 2.5 ms every 10 ms): one core 4× slower than this machine's, shared by the page, the worker and the browser. That is stricter than a phone, which has several slower cores; DevTools CPU throttling is not used because it slows only the page's main thread, not the worker that decodes. *Waits* counts the frames in which the player showed "…" in the 20 s after its first sound. Passing: as in LONG.md, and no wait while playing.

| length | click to sound | clicks | after a hover | cold | longest task | its CPU | waits in 20 s | samples |
|---|---:|---|---:|---:|---:|---:|---:|---|
${rows.map((r) => `| ${r.min} min | ${n(r.toSound)} ms | ${r.clicks.map(n).join(', ')} | ${n(r.hovered)} ms | ${n(r.cold)} ms | ${n(r.longest)} ms | ${n(r.cpu)} ms | ${r.waits} | ${r.same ? 'identical' : '**differ**'} |`).join('\n')}

Found in phase 118 (Chromium tracing at a quarter core): the click waits for the worker's first job, about 1 s here as the worker starts cold on the same quarter core as the page and the browser; the longest task is the first frame after the click, which lays out the whole SVG (Layout 0.5–0.7 s on the 10-min scene). Each later frame cost 80–270 ms until phase 118 made the player set only the animations that change (D-105); the click and the first layout are left for phase 119. Phase 119: the worker's start was 60–170 ms and its first decode most of the rest (a 3 s part 489 ms, a 1 s part 250 ms); the first part is now 1 s and each next one twice as long (D-106): click to sound 1.2–1.5 s → 0.8–1.1 s, after a hover 0.3–0.5 s → 0.06–0.12 s, still no wait while playing. The longest task is not layout work: in the trace the first frame's Layout is about 2 ms of CPU, and the rest of its wall time the main thread waits for the quarter core while the worker decodes (on a phone the worker has a core of its own). *Its CPU* is the main thread's own CPU time in its longest task from the click on, from a Chromium trace: this machine's time, so about 4× that on a 4× slower core. Phase 120: the player warms up when the page is idle (D-108), so a click 0.5 s after the player is ready finds the first part decoded: click to sound 0.8–1.0 s → 12–60 ms; a click before the warm-up ends still waits as in phase 119. *Cold* (phase 121) is a click as soon as the player is ready, median of 3: 0.4–0.7 s over runs, the worker's own cold start and first decode on the shared quarter core; starting the warm-up at once instead of when idle did not change it (0.46–0.76 s), so the idle warm-up stays (D-109).

${bad.length ? `${bad.length} of ${rows.length} fail.` : 'All lengths pass.'}
`);
  }
  if (write && !slow) {
    const n = (x) => Math.round(x).toLocaleString('en');
    writeFileSync('bench/LONG.md', `# Long videos

Generated by \`node tools/long-check.mjs --write\` (Chromium through Playwright, one machine; compare rows, not machines). Each scene has a part every 30 s with two moving shapes, a say line every 6 s and notes and drums throughout; voice none, so the sound in the file is that music bed and the say lines are subtitles (spoken by the browser). *Click to sound* is from the pointer press to \`AudioBufferSourceNode.start\`, the median of three fresh pages; *after a hover* is one more page where the pointer rested on the video for 0.8 s first (the player starts its worker and decodes the first part on pointerenter or focus, phase 112); *longest task* is the longest main-thread task (Long Tasks API) from the click until a few seconds after sound starts; *heap* is the JS heap then. After the click, three ArrowRight presses seek 6 s ahead while the rest still decodes. Passing: sound within 500 ms of the click, no task over 1 s, sound again after the seek, and the samples decoded in the worker equal (FNV hash of the bits) those a fresh page decodes on its own.

| length | build | SVG | gzip | click to sound | after a hover | longest task | heap | samples |
|---|---:|---:|---:|---:|---:|---:|---:|---|
${rows.map((r) => `| ${r.min} min | ${n(r.build)} ms | ${n(r.kb)} KB | ${n(r.gz)} KB | ${n(r.toSound)} ms | ${n(r.hovered)} ms | ${n(r.longest)} ms | ${(r.heap / 1048576).toFixed(0)} MB | ${r.same ? 'identical' : '**differ**'} |`).join('\n')}

${bad.length ? `${bad.length} of ${rows.length} fail.` : 'All lengths pass.'}

History. Until phase 101 the player decoded on the main thread when first played: the click held the page for the whole decode, 755 ms at 3 min, 1,120 ms at 5 min and 2,189 ms at 10 min. Phase 101 moved decoding to a worker that is sent the \`<audio-code>\` text (sending the parsed model cost 0.7 s of copying): no freeze, but sound still waited for the whole decode (2,128 ms at 10 min). Phase 102 first sends only the tracks that sound in the 15 s after the play position (picked from their attributes), plays that part, and switches to the whole mix 0.1 s ahead on the audio clock when it is ready; tracks are decoded on their own and summed in order, so the part has the same samples as the whole mix there (test/player.test.js), unless the whole mix needs the peak scaling (none of the gallery or these scenes do). Phase 108 writes a repeated track once (\`same=\`): these scenes repeat their drum bar and notes every part, so the 10-minute file went from 12.4 MB to 0.64 MB; phase 114 writes a drums line longer than 8 s as parts of about 4 s, which repeat too: 0.33 MB. Phase 117 makes a play's first part 3 s instead of 15 s: a new worker runs the decoder slowly until its code warms up (a 15 s part took 175 ms cold, 30 ms warm), so click to sound went from about 300 to under 100 ms. Phase 119 makes it 1 s, each next part twice as long up to 15 s, for slower CPUs ([PHONE.md](PHONE.md)). Phase 120 warms the worker once the file is in, the video is on screen and the page is idle (the first 1 s part only; the whole mix waits for a play): these clicks come 0.5 s after the player is ready, so they find it warm; a page never played spends about 50 ms of worker CPU and 0.5 MB of heap on it.
`);
  }
  process.exit(bad.length ? 1 : 0);
}
