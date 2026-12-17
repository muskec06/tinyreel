// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Mustafa Keceli
//
// Render each compiled SVG at its poster frame (else the middle) as a JPEG, player UI hidden. Needs Chrome
// (CHROME_PATH or a usual install path). Used by the docs pages whose stills are made in Pages CI, never committed.
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

/** items: [{ svg, file }] → out/<file>; returns how many were written. */
export async function posterStills(items, out) {
  const { chromium } = await import('playwright-core');
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/pw-browsers/chromium'].find((p) => p && existsSync(p));
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const pg = await browser.newPage(), tmp = join(tmpdir(), `tinyreel-stills-${process.pid}.svg`);
  mkdirSync(out, { recursive: true });
  let n = 0;
  for (const x of items) {
    writeFileSync(tmp, x.svg);
    await pg.goto(pathToFileURL(resolve(tmp)).href);
    await pg.waitForFunction(() => window.tinyreel);
    const { w, h } = await pg.evaluate(() => {
      const v = document.documentElement.viewBox.baseVal, r = document.documentElement;
      tinyreel.hideUi(); tinyreel.seek(parseFloat(r.getAttribute('data-poster') || String(tinyreel.duration / 2)));
      return { w: v.width, h: v.height };
    });
    await pg.setViewportSize({ width: Math.round(w), height: Math.round(h) });
    await pg.waitForTimeout(50);
    await pg.screenshot({ path: join(out, x.file), type: 'jpeg', quality: 80 });
    n++;
  }
  rmSync(tmp, { force: true });
  await browser.close();
  return n;
}
