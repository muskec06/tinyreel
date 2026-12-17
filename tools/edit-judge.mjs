#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Does the rest of the scene follow an edit? For each saved edit of the edit eval (evals/edits/<model>/<id>.txt), one
// judge model sees the request, the lines out and in, and two frames (poster, 80 %) before and after, and rates 1–5
// how well the rest of the scene follows the change, naming one cause when it does not. Stored next to the answer as
// <id>.judge.json { follow, cause, note, model, cost }; edits already judged are skipped.
//   NODE_USE_ENV_PROXY=1 node tools/edit-judge.mjs [--judge anthropic/claude-sonnet-5.5] [--max-usd 1]
import { existsSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { compile } from '../src/index.js';
import { extractReel } from './eval.mjs';
import { loadCases, lineChanges } from './edit-eval.mjs';

export const CAUSES = ['none', 'position', 'color', 'timing', 'text', 'other'];
export const RUBRIC = `You check an edit to a short animated video. The video is made from a text scene; someone asked for one change and the scene was edited. You get the request, the scene lines taken out (-) and put in (+), and four frames: before at the poster frame, before at 80 % of the length, after at the poster frame, after at 80 % (player controls hidden; subtitles are part of the video).
Do not judge whether the change itself was made (that is checked elsewhere). Judge whether the REST of the scene follows it: shapes that point at, label, surround or sit next to what changed still fit; nothing became hard to see or read; the timing still works.
Rate "follow" from 1 (something else is now clearly wrong because of the edit) to 5 (everything still fits). If below 5, name the main cause: "position" (a shape placed by coordinates no longer lines up with what changed), "color" (contrast or color now wrong), "timing" (motions or voices out of step), "text" (words now stale or wrong), "other".
Answer with JSON only: {"follow":n,"cause":"none|position|color|timing|text|other","note":"one short sentence"}`;

const a = process.argv.slice(2), opt = (f, d) => (a.includes(f) ? a[a.indexOf(f) + 1] : d);
const JUDGE = opt('--judge', 'anthropic/claude-sonnet-5.5'), MAX = +opt('--max-usd', 1);

if (process.argv[1] && process.argv[1].endsWith('edit-judge.mjs')) {
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const page = await browser.newPage({ deviceScaleFactor: 1 }), tmp = join(tmpdir(), `tinyreel-edit-judge-${process.pid}.svg`);
  const frames = async (src) => {
    writeFileSync(tmp, (await compile(src, { voice: null, lint: true })).svg);
    await page.goto(pathToFileURL(resolve(tmp)).href);
    await page.waitForFunction(() => window.tinyreel);
    const { w, h, times } = await page.evaluate(() => {
      const v = document.documentElement.viewBox.baseVal, d = tinyreel.duration, p = parseFloat(document.documentElement.getAttribute('data-poster') || 'NaN');
      tinyreel.hideUi();
      return { w: v.width, h: v.height, times: [Number.isFinite(p) ? p : d / 3, +(d * 0.8).toFixed(2)] };
    });
    await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
    const out = [];
    for (const t of times) {
      await page.evaluate((s) => tinyreel.seek(s), t);
      await page.waitForTimeout(50);
      out.push((await page.screenshot({ type: 'png' })).toString('base64'));
    }
    return out;
  };
  let spent = 0;
  const cases = loadCases(), before = {};
  outer: for (const m of readdirSync('evals/edits').sort()) for (const c of cases) {
    const f = join('evals/edits', m, `${c.id}.txt`), jf = join('evals/edits', m, `${c.id}.judge.json`);
    if (!existsSync(f) || existsSync(jf)) continue;
    if (spent >= MAX) { console.error(`spend limit $${MAX} reached`); break outer; }
    const orig = readFileSync(c.file, 'utf8'), src = extractReel(readFileSync(f, 'utf8'));
    const { minus, plus } = lineChanges(orig, src);
    before[c.id] ||= await frames(orig);
    let after;
    try { after = await frames(src); } catch (e) { console.error(`${m}/${c.id}: does not compile`); continue; }
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: JUDGE, temperature: 0, max_tokens: 1200, usage: { include: true }, messages: [
        { role: 'system', content: RUBRIC },
        { role: 'user', content: [{ type: 'text', text: `Request: ${c.request}\n\nLines out and in:\n${[...minus.map((l) => `- ${l}`), ...plus.map((l) => `+ ${l}`)].join('\n')}\n\nFrames: before (poster), before (80 %), after (poster), after (80 %).` },
          ...[...before[c.id], ...after].map((b) => ({ type: 'image_url', image_url: { url: `data:image/png;base64,${b}` } }))] },
      ] }),
    });
    const j = await res.json();
    if (!j.choices) { console.error(`${m}/${c.id}: ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
    const cost = j.usage?.cost || 0, mm = /\{[\s\S]*\}/.exec(j.choices[0].message.content || '');
    spent += cost;
    let s;
    try { s = JSON.parse(mm[0]); } catch { console.error(`${m}/${c.id}: unreadable answer: ${(j.choices[0].message.content || "").slice(0, 300)}`); continue; }
    s.follow = Number(s.follow);
    if (!(s.follow >= 1 && s.follow <= 5) || !CAUSES.includes(s.cause)) { console.error(`${m}/${c.id}: answer out of range`); continue; }
    writeFileSync(jf, JSON.stringify({ follow: s.follow, cause: s.cause, note: String(s.note ?? ''), model: JUDGE, cost: +cost.toFixed(5) }, null, 1) + '\n');
    console.error(`${m}/${c.id}: ${s.follow} ${s.cause} — ${s.note} $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
  }
  rmSync(tmp, { force: true });
  await browser.close();
  console.error(`spent $${spent.toFixed(3)}`);
}
