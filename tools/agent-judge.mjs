#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Score the last scene of each agent run (tools/agent-eval.mjs) with one judge model: two frames (poster and 80 %)
// and the brief go to the judge, which rates three things 1–5 with a fixed rubric. The result is stored in the run as
// `judge` { layout, text, brief, score, note, model, cost }. Runs already judged are skipped.
//   NODE_USE_ENV_PROXY=1 node tools/agent-judge.mjs [--dir evals/agent-v2] [--judge anthropic/claude-sonnet-5.5] [--max-usd 0.3]
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { compile } from '../src/index.js';

const a = process.argv.slice(2), opt = (f, d) => (a.includes(f) ? a[a.indexOf(f) + 1] : d);
const DIR = opt('--dir', 'evals/agent-v2'), JUDGE = opt('--judge', 'anthropic/claude-sonnet-5.5'), MAX = +opt('--max-usd', 0.3);
const briefs = Object.fromEntries(readFileSync('evals/prompts.jsonl', 'utf8').trim().split('\n').map((l) => JSON.parse(l)).map((b) => [b.id, b.brief]));

export const RUBRIC = `You judge a short animated video made from a brief. You see two frames: the poster frame and one at 80 % of the length (player controls hidden; subtitles are part of the video).
Rate each from 1 (bad) to 5 (good):
- layout: nothing overlaps by mistake, nothing is cut off at the edges, the frame is balanced and readable.
- text: all text is legible, sized well and inside its boxes; subtitles do not cover content.
- brief: the frames show what the brief asks for.
Answer with JSON only: {"layout":n,"text":n,"brief":n,"note":"one short sentence"}`;

const runs = readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();
const { chromium } = await import('playwright-core');
const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage({ deviceScaleFactor: 1 }), tmp = join(tmpdir(), `tinyreel-judge-${process.pid}.svg`);
let spent = 0;
for (const f of runs) {
  const r = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  if (r.judge || !r.reel) continue;
  if (spent >= MAX) { console.error(`spend limit $${MAX} reached`); break; }
  writeFileSync(tmp, (await compile(r.reel, { voice: null })).svg);
  await page.goto(pathToFileURL(resolve(tmp)).href);
  await page.waitForFunction(() => window.tinyreel);
  const { w, h, times } = await page.evaluate(() => {
    const v = document.documentElement.viewBox.baseVal, d = tinyreel.duration, p = parseFloat(document.documentElement.getAttribute('data-poster') || 'NaN');
    tinyreel.hideUi();
    return { w: v.width, h: v.height, times: [Number.isFinite(p) ? p : d / 3, +(d * 0.8).toFixed(2)] };
  });
  await page.setViewportSize({ width: Math.round(w), height: Math.round(h) });
  const images = [];
  for (const t of times) {
    await page.evaluate((s) => tinyreel.seek(s), t);
    await page.waitForTimeout(50);
    images.push((await page.screenshot({ type: 'png' })).toString('base64'));
  }
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST', headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || 'proxy-injected'}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: JUDGE, temperature: 0, max_tokens: 400, usage: { include: true }, messages: [
      { role: 'system', content: RUBRIC },
      { role: 'user', content: [{ type: 'text', text: `Brief: ${briefs[r.brief]}` }, ...images.map((b) => ({ type: 'image_url', image_url: { url: `data:image/png;base64,${b}` } }))] },
    ] }),
  });
  const j = await res.json();
  if (!j.choices) { console.error(`${f}: ${JSON.stringify(j.error || j).slice(0, 200)}`); continue; }
  const cost = j.usage?.cost || 0, m = /\{[\s\S]*\}/.exec(j.choices[0].message.content || '');
  spent += cost;
  let s;
  try { s = JSON.parse(m[0]); } catch { console.error(`${f}: unreadable answer`); continue; }
  for (const k of ['layout', 'text', 'brief']) s[k] = Number(s[k]);
  if (![s.layout, s.text, s.brief].every((v) => v >= 1 && v <= 5)) { console.error(`${f}: scores out of range`); continue; }
  const score = +((s.layout + s.text + s.brief) / 3).toFixed(2);
  r.judge = { layout: s.layout, text: s.text, brief: s.brief, score, note: String(s.note ?? ''), model: JUDGE, at: times, cost: +cost.toFixed(5) };
  writeFileSync(join(DIR, f), JSON.stringify(r, null, 1) + '\n');
  console.error(`${f}: ${score} (${s.layout}/${s.text}/${s.brief}) ${r.judge.note} $${cost.toFixed(4)} (total $${spent.toFixed(3)})`);
}
await browser.close();
