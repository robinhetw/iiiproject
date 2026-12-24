// 產生整個網站到 dist/：node build.mjs
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { site, works, clientDir, missing } from './content.mjs'; import { compress } from './images.mjs'; import templates from './templates.mjs';
const here = import.meta.dirname, src = p => path.join(here, 'src', p), DIST = path.join(here, 'dist');
const write = (p, d) => { const f = path.join(DIST, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, d); };

const jobs = [{ key: 'mask', file: src('img/mask.png') }, { key: 'chef-halftone', file: src('img/chef-halftone.webp') }, ...works.flatMap(w => Object.entries(w.files).map(([key, file]) => ({ key, file })))];
const img = await compress(jobs);
fs.rmSync(DIST, { recursive: true, force: true, maxRetries: 5 });
// 樣式與程式檔名帶內容代碼，更新後訪客不會讀到舊檔
const names = {}, asset = f => names[f] ||= (() => { const d = fs.readFileSync(src(path.extname(f).slice(1) + '/' + f)), n = `assets/${f.replace('.', '.' + createHash('sha1').update(d).digest('hex').slice(0, 8) + '.')}`; write(n, d); return n; })();
const t = templates({ img, asset });
write('index.html', t.home()); write('works/index.html', t.list()); works.forEach(w => write(`works/${w.id}/index.html`, t.work(w))); write('404.html', t.lost());
for (const o of Object.values(img)) for (const f of o.files) write('img/' + f[2], fs.readFileSync(path.join(here, 'img', f[2])));
for (const f of ['logo.svg', 'favicon.png', 'share.jpg', 'face.jpg']) write('img/' + f, fs.readFileSync(src('img/' + f)));
for (const c of site.熟客) write('img/clients/' + c.圖, fs.readFileSync(path.join(clientDir, c.圖)));
for (const w of works) write(`img/share-${w.id}.jpg`, fs.readFileSync(w.leadFile));
write('.nojekyll', '');
const base = site.網址 && site.網址.replace(/\/?$/, '/');
write('robots.txt', `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}sitemap.xml\n` : ''}`);
if (base) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'works/', ...works.map(w => `works/${w.id}/`)].map(p => `<url><loc>${base}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
const m = missing(); console.log(`完成：${works.length + 3} 頁，放在 site/dist/`); if (m.length) console.log('還沒補的資料：\n' + m.map(x => '  - ' + x).join('\n'));
