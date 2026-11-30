// Transparent three-quarter renders of the 3D wolf from the model lab.
//   WOLFDECK_URL=http://localhost:3001 node tools/pechakucha/render-wolf.mjs
// Writes tools/out/pechakucha/wolf-<name>.png (facing right, trimmed).
import sharp from 'sharp';
import { launch, BASE } from '../verify/browser.mjs';

const OUT = 'tools/out/pechakucha';
// name → [anim, t]
export const FRAMES = [
  ['sit', 'sit', 1.0],
  ['idle', 'idle', 1.0],
  ...Array.from({ length: 8 }, (_, i) => [`walk${i}`, 'walk', +(2 + i * 0.11).toFixed(2)]),
];
const only = process.argv[2];
const { browser, page } = await launch({ width: 1600, height: 560 });
for (const [name, anim, t] of FRAMES) {
  if (only && !name.startsWith(only)) continue;
  await page.goto(`${BASE}/lab.html?m=wolf&t=${t}&anim=${anim}&pack=visual`);
  await page.waitForFunction(() => window.labReady, null, { timeout: 120000 });
  await page.addStyleTag({ content: 'html,body,#bar{background:transparent!important}#bar{visibility:hidden}.row{border:0!important}.label,.cell img{visibility:hidden}' });
  await page.waitForTimeout(900);
  const row = await page.evaluate(() => { const r = document.querySelector('.row').getBoundingClientRect(); return { y: r.top, h: r.height }; });
  const buf = await page.screenshot({ omitBackground: true, clip: { x: 800, y: row.y, width: 400, height: row.h } });
  const info = await sharp(buf).flop().trim().png().toFile(`${OUT}/wolf-${name}.png`);
  console.log(name, info.width, info.height);
}
await browser.close();
