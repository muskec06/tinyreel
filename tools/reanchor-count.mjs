// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
// Would re-anchoring fix an icon that covers a centred text? For every covered-text warning in saved answers where an
// icon covers a text with anchor=middle (the default), the text line is rewritten to start just after the icon
// (anchor=start at the icon's right edge + 0.15 × its size; anchor=end before it when the icon is on the right) and the
// answer is compiled again. Counts where that pair's warning goes away with no new warning, and where the text stays
// inside its parent (`in=` rect). The compiler does the geometry, so the count matches what a fix would do.
// Usage: node tools/reanchor-count.mjs [--json] [--list N]
import { compile, parse } from '../src/index.js';
import { answers } from './warning-counts.mjs';

const RE = /^line (\d+): icon "([^"]+)" covers text "([^"]+)" \(line (\d+)\)/;

/** The answer with text line `ln` re-anchored beside icon `ic`, or null when it cannot be (not centred, no position). */
export function reanchor(src, icon, text) {
  const xy = (o) => String(o.args[0]).split(',').map(Number);
  if ((text.kw.anchor ?? 'middle') !== 'middle') return null;
  const [cx] = xy(icon), [tx] = xy(text), size = +(icon.kw.size ?? 48), gap = size * 0.15;
  const right = cx <= tx, x = Math.round(right ? cx + size / 2 + gap : cx - size / 2 - gap);
  const lines = src.split('\n'), i = text.ln - 1, [, ty] = xy(text);
  let l = lines[i].replace(`${text.args[0]}`, `${x},${ty}`);
  l = / anchor=\w+/.test(l) ? l.replace(/ anchor=\w+/, ` anchor=${right ? 'start' : 'end'}`) : `${l} anchor=${right ? 'start' : 'end'}`;
  lines[i] = l;
  return { src: lines.join('\n'), side: right ? 'start' : 'end', x };
}

/** Text box estimate (0.58 em a character) inside its parent rect, if it has one. */
function insideParent(ast, text, side, x) {
  const p = ast.objects.find((o) => o.id === text.kw.in);
  if (!p || p.kind !== 'rect') return true;
  const [px] = String(p.args[0]).split(',').map(Number), [pw] = String(p.args[1]).split('x').map(Number);
  const w = String(text.args[1] ?? '').length * +(text.kw.size ?? 16) * 0.58;
  return side === 'start' ? x + w <= px + pw + 1 : x - w >= px - 1;
}

export async function count(list = answers()) {
  const out = [];
  for (const { where, src } of list) {
    let r;
    try { r = await compile(src, { voice: null, lint: true }); } catch { continue; }
    const ast = parse(src);
    for (const w of r.warnings) {
      const m = RE.exec(w);
      if (!m) continue;
      const icon = ast.objects.find((o) => o.id === m[2]), text = ast.objects.find((o) => o.id === m[3]);
      if (!icon || !text) continue;
      const fix = reanchor(src, icon, text);
      if (!fix) { out.push({ where, icon: m[2], text: m[3], centred: false }); continue; }
      let r2;
      try { r2 = await compile(fix.src, { voice: null, lint: true }); } catch { out.push({ where, icon: m[2], text: m[3], centred: true, compiles: false }); continue; }
      const before = new Set(r.warnings), gone = !r2.warnings.some((x) => x.includes(`"${m[2]}" covers text "${m[3]}"`) || x.includes(`covers text "${m[3]}"`) && x.includes(m[2]));
      const added = r2.warnings.filter((x) => !before.has(x) && !/no voice engine/.test(x));
      out.push({ where, icon: m[2], text: m[3], centred: true, side: fix.side, gone, added, inside: insideParent(ast, text, fix.side, fix.x), fixed: fix.src });
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const c = await count(), a = process.argv.slice(2);
  if (a.includes('--json')) { console.log(JSON.stringify(c.map(({ fixed, ...x }) => x), null, 1)); process.exit(0); }
  const cen = c.filter((x) => x.centred), ok = cen.filter((x) => x.gone && !x.added.length && x.inside);
  console.log(`icon-on-text warnings ${c.length} in ${new Set(c.map((x) => x.where)).size} answers · text centred ${cen.length} (icon left ${cen.filter((x) => x.side === 'start').length}, right ${cen.filter((x) => x.side === 'end').length})`);
  console.log(`re-anchored: warning gone ${cen.filter((x) => x.gone).length} · with no new warning ${cen.filter((x) => x.gone && !x.added.length).length} · and inside its parent ${ok.length} (${Math.round((100 * ok.length) / Math.max(1, cen.length))} % of centred)`);
  const kinds = {};
  for (const x of cen.filter((x) => x.added?.length)) for (const w of x.added) { const k = w.replace(/^line \d+: /, '').replace(/"[^"]*"/g, '""').replace(/[\d.]+s?/g, 'N').slice(0, 50); kinds[k] = (kinds[k] || 0) + 1; }
  console.log('new warnings:', Object.entries(kinds).sort((x, y) => y[1] - x[1]).slice(0, 5));
}
