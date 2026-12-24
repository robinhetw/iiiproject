// 讀取 content/ 裡的資料，並檢查有沒有寫錯
import fs from 'node:fs'; import path from 'node:path';
const dir = path.join(import.meta.dirname, 'content'), KINDS = ['電影', '插畫', '紙', '公共議題'], split = s => (s || '').split(/[、,，]\s*/).filter(Boolean);
export const site = JSON.parse(fs.readFileSync(path.join(dir, 'site.json'), 'utf8'));
site.網址 ||= process.env.SITE_URL || ''; // 自動發布時由 GitHub 提供
export const clientDir = path.join(dir, 'clients');
const pair = l => { const m = l.match(/^-\s*([^：:]+)[：:]\s*(.+)$/); return m && [m[1].trim(), m[2].trim()]; };

const read = id => {
  const d = path.join(dir, 'works', id), bad = m => { throw Error(`content/works/${id}/index.md：${m}`); };
  const m = fs.readFileSync(path.join(d, 'index.md'), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) || bad('開頭要有兩條 --- 包住的欄位');
  const f = {}; for (const l of m[1].split('\n')) { const i = l.search(/[:：]/); if (i > 0) f[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  const w = { id, dir: d, f, name: f.名稱, full: f.完整名稱 || f.名稱, sub: f.副標, year: f.年份, type: f.類型, kinds: split(f.分類), order: +f.順序 || 99, pick: f.首頁精選 === '是', color: f.顏色 || '#2e2420', on: f.文字色 || '#fff', bg: f.圖片底色 || '#fff', say: [], facts: [], shots: [], groups: [] };
  const img = n => { if (!n) return null; if (!fs.existsSync(path.join(d, n))) bad(`找不到圖片 ${n}`); return `works/${id}/${n.replace(/\.\w+$/, '')}`; }; w.files = {};
  const use = n => { const k = img(n); if (k) w.files[k] = path.join(d, n); return k; };
  if (!w.name) bad('缺少「名稱」'); if (!f.主視覺) bad('缺少「主視覺」'); if (!/^[a-z0-9-]+$/.test(id)) bad('資料夾名稱只能用小寫英文、數字和 -，會變成網址');
  if (!w.kinds.length) bad('缺少「分類」'); w.kinds.forEach(k => KINDS.includes(k) || bad(`沒有「${k}」這個分類，可用：${KINDS.join('、')}`));
  w.lead = use(f.主視覺); w.leadFile = path.join(d, f.主視覺); w.fit = f.主視覺顯示 || '完整'; w.list = use(f.列表圖 || f.主視覺); w.home = use(f.首頁圖) || w.list; w.listFit = f.列表圖顯示 || '';
  if (f.首屏) { const [n, bg, on] = f.首屏.split(/\s+/); w.hero = { n: +n, bg, on }; if (![bg, on].every(c => /^#[0-9a-f]{6}$/i.test(c))) bad('「首屏」要寫成：順序 底色 字色，例如 1 #c39a4e #17120e'); }
  let sec = '', g; for (const block of m[2].split('\n')) {
    const l = block.trim(); if (l.startsWith('## ')) { sec = l.slice(3).trim(); g = null; continue; }
    if (l.startsWith('### ')) { w.groupTitle = sec; w.groups.push(g = [l.slice(4).trim(), []]); continue; } if (!l) { if (!sec) w.say.push(''); continue; }
    if (!sec) { if (!w.say.length) w.say.push(''); w.say[w.say.length - 1] += l; } else if (sec === '圖片') { const p = l.match(/^!\[(.*?)\]\((.+?)\)$/) || bad(`圖片要寫成 ![說明](檔名)：${l}`); w.shots.push([use(p[2]), p[1]]); } else (g ? g[1] : w.facts).push(pair(l) || bad(`要寫成「- 項目：內容」：${l}`));
  }
  w.say = w.say.filter(Boolean); w.facts.unshift(['年份', w.year]); return w;
};
export const works = fs.readdirSync(path.join(dir, 'works'), { withFileTypes: true }).filter(e => e.isDirectory() && !e.name.startsWith('_')).map(e => read(e.name)).sort((a, b) => a.order - b.order);
export const missing = () => [
  ...works.flatMap(w => [!w.year && `${w.name}：年份`, !w.say.length && `${w.name}：作品說明`]), ...Object.entries(site.聯絡).map(([k, v]) => !v && `聯絡方式：${k}`), !site.社群.length && '聯絡方式：社群', !site.網址 && '網站網址（site.json 的「網址」）',
].filter(Boolean);
