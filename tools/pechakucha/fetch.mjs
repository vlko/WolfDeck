// Downloads the meme templates (imgflip) and free photos (Wikimedia Commons)
// used by the Pecha Kucha slides into RawSources/PechaKucha/sources/.
//   node tools/pechakucha/fetch.mjs
import fs from 'fs';

const DIR = 'RawSources/PechaKucha/sources';
const UA = { 'User-Agent': 'slide-builder/1.0' };

// local name → imgflip template name
const MEMES = {
  batman: 'Batman Slapping Robin',
  brain: 'Expanding Brain',
  rollsafe: 'Roll Safe Think About It',
  fine: 'This Is Fine',
  exit: 'Left Exit 12 Off Ramp',
  changemind: 'Change My Mind',
  boyfriend: 'Distracted Boyfriend',
  pigeon: 'Is This A Pigeon',
  anakin: 'Anakin Padme 4 Panel',
  gru: "Gru's Plan",
  monkey: 'Monkey Puppet',
  spiderman: 'Spider Man Triple',
  fry: 'Futurama Fry',
  boromir: 'One Does Not Simply',
};
// local name → direct imgflip URL (templates outside the API's top 100)
const DIRECT = {
  uncleben: ['uncle ben spiderman', 'https://i.imgflip.com/aicc4.jpg'],
  lisa: ['Lisa Simpson Presents in HD', 'https://i.imgflip.com/3jff9f.jpg'],
};
// local name → Wikimedia Commons file title
const PHOTOS = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));

fs.mkdirSync(DIR, { recursive: true });
const save = async (url, base) => {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const ext = url.split('?')[0].split('.').pop().toLowerCase();
  const file = `${DIR}/${base}.${ext === 'jpeg' ? 'jpg' : ext}`;
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  return file;
};

const credits = [];
const { data } = await (await fetch('https://api.imgflip.com/get_memes', { headers: UA })).json();
for (const [base, name] of Object.entries(MEMES)) {
  const m = data.memes.find((x) => x.name === name);
  if (!m) { console.log('MISSING template', name); continue; }
  console.log(await save(m.url, base), `${m.width}x${m.height}`);
  credits.push(`- ${base}: meme template "${name}" via imgflip (${m.url})`);
}
for (const [base, [name, url]] of Object.entries(DIRECT)) {
  console.log(await save(url, base));
  credits.push(`- ${base}: meme template "${name}" via imgflip (${url})`);
}
for (const [base, title] of Object.entries(PHOTOS)) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600&titles=${encodeURIComponent(title)}`;
  const page = Object.values((await (await fetch(api, { headers: UA })).json()).query.pages)[0];
  const ii = page.imageinfo?.[0];
  if (!ii) { console.log('MISSING photo', title); continue; }
  const strip = (s) => (s ?? '').replace(/<[^>]+>/g, '').trim();
  console.log(await save(ii.thumburl, base));
  credits.push(`- ${base}: "${title}" — ${strip(ii.extmetadata.Artist?.value)}, ${strip(ii.extmetadata.LicenseShortName?.value)} (${ii.descriptionurl})`);
}
const cf = `${DIR}/CREDITS.md`;
const old = fs.existsSync(cf) ? fs.readFileSync(cf, 'utf8').split('\n').filter((l) => l.startsWith('- ')) : [];
const key = (l) => l.split(':')[0];
const merged = [...old.filter((l) => !credits.some((c) => key(c) === key(l))), ...credits].sort();
fs.writeFileSync(cf, `# Zdroje obrázkov\n\n${merged.join('\n')}\n`);
