// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
// Why do the covered-text warnings left cover text? Every "covers" warning in saved answers is sorted by cause from the
// two shapes' lines: an icon on a centred text the compiler could not move beside it, an icon on a start/end text,
// a text on a text at the same anchor point (a stack), a text on a text placed apart (a long line running into the
// next), and a pair that moves apart. A pair inside one moving parent (a card that shakes) is sorted the same way, tagged. Prints counts of warnings and answers per cause.
// Usage: node tools/covers-causes.mjs [--list cause] [--json]
import { compile, parse } from '../src/index.js';
import { answers } from './warning-counts.mjs';

const RE = /^line (\d+): (\w+) "([^"]+)" covers (\w+) "([^"]+)" \(line (\d+)\) at ([\d.]+)s/;
const xy = (o) => String(o.args[0]).split(',').map(Number);

/** The cause of one covers warning, from the covering shape `c` and covered text `b`. */
export function cause(ast, c, b) {
  const byId = Object.fromEntries(ast.objects.map((o) => [o.id, o]));
  const moved = (o, d = 0) => [...(ast.motions.some((m) => m.kind === 'move' && m.id === o.id) ? [o.id] : []), ...(o.kw.in && byId[o.kw.in] && d < 20 ? moved(byId[o.kw.in], d + 1) : [])];
  const mc = moved(c).sort().join(), mb = moved(b).sort().join();
  if (mc !== mb) return 'moves-apart';
  const tag = mc ? '-in-moving-parent' : '';
  if (c.kind === 'icon') return (b.kw.anchor ?? 'middle') === 'middle' ? 'icon-centred' + tag : 'icon-anchored' + tag;
  const [cx, cy] = xy(c), [bx, by] = xy(b);
  if (Math.abs(cx - bx) <= 4 && Math.abs(cy - by) <= 4) return 'stack' + tag;
  if (Math.abs(cy - by) <= 4) return 'same-row' + tag;
  return 'rows-touch' + tag;
}

export async function causes(list = answers()) {
  const out = [];
  for (const { where, src } of list) {
    let r;
    try { r = await compile(src, { voice: null, lint: true }); } catch { continue; }
    const ast = parse(src), byId = Object.fromEntries(ast.objects.map((o) => [o.id, o]));
    for (const w of r.warnings) {
      const m = RE.exec(w);
      if (!m || !byId[m[3]] || !byId[m[5]]) continue;
      out.push({ where, c: m[3], b: m[5], t: +m[7], cause: cause(ast, byId[m[3]], byId[m[5]]), lines: [byId[m[3]].ln, byId[m[5]].ln].map((n) => src.split('\n')[n - 1]) });
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = await causes(), a = process.argv.slice(2);
  if (a.includes('--json')) { console.log(JSON.stringify(all, null, 1)); process.exit(0); }
  const by = {};
  for (const x of all) (by[x.cause] ||= []).push(x);
  console.log(`covers warnings: ${all.length} in ${new Set(all.map((x) => x.where)).size} answers`);
  for (const [k, v] of Object.entries(by).sort((p, q) => q[1].length - p[1].length)) console.log(`${k}: ${v.length} warnings, ${new Set(v.map((x) => x.where)).size} answers`);
  const i = a.indexOf('--list');
  if (i >= 0) for (const x of by[a[i + 1]] || []) console.log(`${x.where} @${x.t}s\n  ${x.lines.join('\n  ')}`);
}
