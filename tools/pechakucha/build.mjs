// Builds the 20 Pecha Kucha JPGs (1024×768, 72 dpi) into
// RawSources/PechaKucha/Output/ from tools/pechakucha/slides.mjs.
//   node tools/pechakucha/build.mjs [id …]      (e.g. 3b 7a; default = all)
// Needs the wolf renders from render-wolf.mjs (tools/out/pechakucha/wolf-*.png).
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import sharp from 'sharp';
import { launch } from '../verify/browser.mjs';
import { SLIDES } from './slides.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SRC = `${ROOT}/RawSources/PechaKucha`;
const OUT = `${SRC}/Output`;
const TMP = `${ROOT}/tools/out/pechakucha`;
const W = 1024, H = 768, BAND = 160, IMG_H = H - BAND;
const TRACK_L = 70, TRACK_R = W - 70, GROUND = BAND - 16, WOLF_SCALE = 96 / 290;
const furl = (p) => pathToFileURL(p).href;
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

const fontDir = `${ROOT}/node_modules/@fontsource/nunito/files`;
const fonts = [800, 900].flatMap((w) => ['latin', 'latin-ext'].map((sub) => `@font-face{font-family:Nunito;font-weight:${w};src:url(${furl(`${fontDir}/nunito-${sub}-${w}-normal.woff2`)}) format('woff2');unicode-range:${sub === 'latin' ? 'U+0000-00FF,U+2000-206F,U+20AC' : 'U+0100-02AF,U+1E00-1EFF'}}`)).join('\n');

const CSS = `${fonts}
*{box-sizing:border-box}
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#f5f1e8;font-family:Nunito,sans-serif;color:#2f3431}
#stage{position:absolute;left:0;top:0;width:${W}px;height:${IMG_H}px;overflow:hidden;background:#2f3431}
#blur{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(26px) brightness(.62) saturate(.9)}
#pic{position:absolute;background-size:100% 100%;box-shadow:0 6px 30px rgba(0,0,0,.45)}
.box{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;line-height:1.08;overflow:visible}
.box span{display:block;max-width:100%}
.impact{color:#fff;text-transform:uppercase;-webkit-text-stroke:.16em #000;paint-order:stroke fill;letter-spacing:.01em}
.dark,.cover{color:#1d1f1e}
.cover{background:#fff;border-radius:40%}
.quote{color:#fff;font-weight:800;line-height:1.22;text-shadow:0 2px 14px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.8)}
.left{justify-content:flex-start;text-align:left}
#shade{position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(transparent,rgba(20,24,22,.78))}
#band{position:absolute;left:0;top:${IMG_H}px;width:${W}px;height:${BAND}px;background:#f5f1e8;border-top:4px solid #d9ccb2}
#cap{position:absolute;left:0;right:0;top:9px;height:40px;display:flex;align-items:center;justify-content:center;gap:12px;font-weight:800;font-size:25px;white-space:nowrap}
#num{background:#6d7a6c;color:#fbf8f1;font-weight:900;font-size:18px;padding:3px 11px;border-radius:12px}
#track{position:absolute;left:0;top:0}
#wolf{position:absolute}`;

const SMILEY = `<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="48" fill="#ffd23f" stroke="#2f3431" stroke-width="3"/>
<ellipse cx="34" cy="40" rx="6" ry="9" fill="#2f3431"/><ellipse cx="66" cy="40" rx="6" ry="9" fill="#2f3431"/>
<path d="M26 60 Q50 86 74 60" fill="none" stroke="#2f3431" stroke-width="5" stroke-linecap="round"/></svg>`;

function band(i) {
  const n = SLIDES.length - 1;
  const xAt = (k) => TRACK_L + (k / n) * (TRACK_R - TRACK_L);
  const x = xAt(i);
  const frame = i === 0 || i === n ? 'sit' : `walk${(i * 3) % 8}`;
  const dots = SLIDES.map((_, k) => `<circle cx="${xAt(k)}" cy="${GROUND}" r="${k <= i ? 5 : 4}" fill="${k <= i ? '#6d7a6c' : '#d9ccb2'}"/>`).join('');
  const flag = `<g transform="translate(${TRACK_R + 26},${GROUND})"><line x1="0" y1="0" x2="0" y2="-58" stroke="#5d4a35" stroke-width="4" stroke-linecap="round"/><path d="M2-58 L34-48 L2-38Z" fill="#b98a86"/></g>`;
  return { x, frame, svg: `<svg id="track" width="${W}" height="${BAND}">
    <line x1="${TRACK_L}" y1="${GROUND}" x2="${TRACK_R}" y2="${GROUND}" stroke="#d9ccb2" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
    <line x1="${TRACK_L}" y1="${GROUND}" x2="${x}" y2="${GROUND}" stroke="#6d7a6c" stroke-width="4" stroke-linecap="round"/>
    ${dots}${flag}<ellipse cx="${x}" cy="${GROUND + 2}" rx="34" ry="6" fill="rgba(47,52,49,.22)"/></svg>` };
}

async function html(slide, i) {
  const file = `${SRC}/${slide.img}`;
  const m = await sharp(file).metadata();
  const k = slide.fit === 'cover' ? Math.max(W / m.width, IMG_H / m.height) : Math.min(W / m.width, IMG_H / m.height);
  const w = Math.round(m.width * k), h = Math.round(m.height * k);
  const boxes = (slide.boxes ?? []).map((b) => {
    const [x, y, bw, bh] = b.at;
    if (b.kind === 'smiley') return `<div class="box" style="left:${x}%;top:${y}%;width:${bw}%;height:${bh}%">${SMILEY}</div>`;
    return `<div class="box ${b.kind}${b.align === 'left' ? ' left' : ''}" data-max="${b.max ?? 64}" style="left:${x}%;top:${y}%;width:${bw}%;height:${bh}%;${b.rot ? `transform:rotate(${b.rot}deg)` : ''}"><span>${esc(b.text)}</span></div>`;
  }).join('');
  const t = band(i);
  const wm = await sharp(`${TMP}/wolf-${t.frame}.png`).metadata();
  const ww = wm.width * WOLF_SCALE, wh = wm.height * WOLF_SCALE;
  return `<!doctype html><meta charset="utf-8"><style>${CSS}</style>
<div id="stage"><div id="blur" style="background-image:url('${furl(file)}')"></div>
<div id="pic" style="left:${(W - w) / 2}px;top:${(IMG_H - h) / 2}px;width:${w}px;height:${h}px;background-image:url('${furl(file)}')">${slide.boxes?.some((b) => b.kind === 'quote') ? '<div id="shade"></div>' : ''}${boxes}</div></div>
<div id="band">${t.svg}<div id="cap"><span id="num">${parseInt(slide.id, 10)}</span><span>${esc(slide.caption)}</span></div>
<img id="wolf" src="${furl(`${TMP}/wolf-${t.frame}.png`)}" style="left:${t.x - ww / 2}px;top:${GROUND - wh + 3}px;width:${ww}px;height:${wh}px"></div>
<script>
document.fonts.ready.then(() => {
  for (const box of document.querySelectorAll('.box[data-max]')) {
    const span = box.firstChild; let fs = +box.dataset.max;
    const fits = () => span.offsetHeight <= box.clientHeight && span.scrollWidth <= box.clientWidth;
    for (box.style.fontSize = fs + 'px'; !fits() && fs > 9; box.style.fontSize = fs + 'px') fs -= 1;
  }
  window.ready = true;
});
</script>`;
}

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(`${TMP}/html`, { recursive: true });
const only = process.argv.slice(2);
const { browser, page } = await launch({ width: W, height: H });
for (const [i, slide] of SLIDES.entries()) {
  if (only.length && !only.includes(slide.id)) continue;
  const name = `${String(i + 1).padStart(2, '0')}-${slide.id}`;
  const f = `${TMP}/html/${name}.html`;
  fs.writeFileSync(f, await html(slide, i));
  await page.goto(furl(f));
  await page.waitForFunction(() => window.ready);
  await page.waitForTimeout(150);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).resize(W, H).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).withMetadata({ density: 72 }).toFile(`${OUT}/${name}.jpg`);
  console.log(`${name}.jpg`);
}
await browser.close();
