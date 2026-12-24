// 全站版型：每一種頁面長什麼樣子
import { site, works } from './content.mjs';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), TODO = '［待補］', br = a => a.map(esc).join('<br>');
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

export default ({ img, asset }) => {
  // root：從這一頁回到網站根目錄的路徑
  const pic = (root, key, sizes, alt = '', attr = 'loading="lazy" decoding="async"') => { const f = img[key].files, b = f.at(-1); return `<img ${attr} src="${root}img/${b[2]}"${f.length > 1 ? ` srcset="${f.map(x => `${root}img/${x[2]} ${x[0]}w`).join(', ')}" sizes="${sizes}"` : ''} width="${b[0]}" height="${b[1]}" alt="${esc(alt)}">`; };
  const url = (root, key) => root + 'img/' + img[key].files.at(-1)[2];
  const mail = site.聯絡.Email, contact = root => mail ? `<a class="btn" href="mailto:${esc(mail)}">洽談合作</a>` : `<a class="btn" href="${root}#contact" data-wip="Email 待補">洽談合作</a>`;

  // 只下載這一頁用到的字，中文字型才不會太大。程式動態顯示的字也要算進來
  const fonts = html => { const t = [...new Set((html.replace(/<(svg|style)[\s\S]*?<\/\1>/g, '') + '全部件作品電影插畫紙公共議題待補內頁製作中，').replace(/\s/g, ''))].filter(c => c > '~').sort().join(''), ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join(''); return ['Noto+Sans+TC:wght@400;500', 'Noto+Serif+TC:wght@600;900'].map(f => `<link href="https://fonts.googleapis.com/css2?family=${f}&display=swap&text=${encodeURIComponent(ascii + t).replace(/'/g, '%27')}" rel="stylesheet">`).join('\n'); };

  const page = ({ root, path, title, desc = site.介紹, share = 'share.jpg', body = '', cls = '', here, css = [], js = [], data, main, after = '', robots }) => {
    const full = title ? `${title}｜${site.名稱}` : site.名稱, abs = site.網址 && site.網址.replace(/\/?$/, '/'), home = root || './', top = path === '' ? '' : home;
    const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">${robots ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:locale" content="zh_TW"><meta property="og:image" content="${(abs || root) + 'img/' + share}"><meta name="twitter:card" content="summary_large_image">${abs && !robots ? `\n<link rel="canonical" href="${abs + path}"><meta property="og:url" content="${abs + path}">` : ''}
<link rel="icon" type="image/png" href="${root}img/favicon.png"><link rel="apple-touch-icon" href="${root}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
@@FONTS@@
${css.map(f => `<link rel="stylesheet" href="${root}${asset(f)}">`).join('\n')}
<noscript><style>h1{opacity:1!important}</style></noscript>
</head>
<body${cls ? ` class="${cls}"` : ''}>
<header><a href="${path === '' ? '#top' : home}"><img src="${root}img/logo.svg" width="200" height="42" alt="${esc(site.名稱)}"></a><nav aria-label="主選單"><a href="${root}works/"${here ? ` aria-current="${here}"` : ''}>作品</a><a href="${top}#about">關於</a><a href="${top}#contact">聯絡</a></nav></header>
${main}${after}
<footer><span>© ${esc(site.名稱)}</span><span>${esc(site.頁尾)}</span></footer>
${data ? `<script>window.SOUP=${json(data)}</script>\n` : ''}${[...js, ...(mail ? [] : ['ui.js'])].map(f => `<script src="${root}${asset(f)}"></script>`).join('')}
</body>
</html>
`;
    return html.replace('@@FONTS@@', () => fonts(html));
  };

  const card = (root, w, key, span = '', sizes) => `<li class="wk${span}" data-k="${w.kinds.join(' ')}"><a href="${root}works/${w.id}/"><span class="pic${key === w.list ? { 靠左上: ' tl', 融入底色: ' mul' }[w.listFit] || '' : ''}">${pic(root, key, sizes)}</span><span class="cap"><span><strong>${esc(w.name)}</strong><small>${esc(w.year || '年份待補')}｜${esc(w.type)}</small></span><span class="btn">看作品</span></span></a></li>`;

  const home = () => {
    const hero = works.filter(w => w.hero).sort((a, b) => a.hero.n - b.hero.n), spans = [7, 5, 5, 7, 6, 6], picks = works.filter(w => w.pick);
    return page({ root: '', path: '', css: ['site.css'], js: ['soup.js', 'reflect.js', 'picks.js', 'halftone.js', 'float.js'],
      data: { hero: hero.map(w => [w.name, [w.year, w.type].filter(Boolean).join('｜'), w.hero.bg, w.hero.on, `works/${w.id}/`]), works: hero.map(w => url('', w.list)), mask: url('', 'mask'), face: 'img/face.jpg' },
      main: `<main id="top">
<section class="soup"><div class="stage">
  <div class="still" aria-hidden="true"></div>
  <canvas aria-hidden="true"></canvas>
  <h1><span>湯湯</span><span>水水</span></h1>
  <svg class="drop" viewBox="0 0 20 28" aria-hidden="true"><path d="M10 0C12 7 20 13 20 19a10 9 0 0 1-20 0C0 13 8 7 10 0z"/></svg>
  <div class="bar"><p class="now"></p><a class="down" href="#say">往下看<svg viewBox="0 0 14 20" aria-hidden="true"><path d="M7 0V18M1 12 7 18 13 12"/></svg></a><p class="hint">攪一攪，或點一下，讓水滴落下</p></div>
  <a class="dive" href="works/${hero[0].id}/"><small></small><strong></strong><span>看這件作品</span></a>
</div></section>

<section class="say" id="say"><h2>${site.標語.map(l => `<span>${esc(l)}</span>`).join('')}</h2><canvas aria-hidden="true"></canvas><p>${br(site.標語說明)}</p></section>

<section class="picks" id="works"><h2>精選作品</h2>
  <ul class="feat">
    ${picks.map((w, i) => card('', w, w.home, ' s' + spans[i % 6], '(max-width: 767px) 92vw, 56vw')).join('\n    ')}
  </ul>
  <a class="all" href="works/">看全部作品<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M0 10H31M22 1.5 31 10 22 18.5"/></svg></a>
</section>

<section class="guests"><h2>熟客</h2><ul>
  ${site.熟客.map(c => `<li><img src="img/clients/${c.圖}" alt="${esc(c.名稱)}"></li>`).join('')}
</ul></section>

<section class="chef" id="about"><div class="face">${pic('', 'chef-halftone', '50vw', '掌廚的設計師，網點印刷風格的照片')}</div>
  <div class="who"><h2>掌廚的人</h2><p>${br(site.掌廚的人)}</p></div>
  <div class="reach" id="contact"><h2>聯絡方式</h2><dl>${Object.entries(site.聯絡).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${!v ? TODO : k === 'Email' ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : k === '電話' ? `<a href="tel:${esc(v.replace(/[^\d+]/g, ''))}">${esc(v)}</a>` : esc(v)}</dd>`).join('')}<dt>社群</dt><dd>${site.社群.map(s => `<a href="${esc(s.網址)}">${esc(s.名稱)}</a>`).join('、') || TODO}</dd></dl>${contact('')}</div>
</section>
</main>` });
  };

  const list = () => page({ root: '../', path: 'works/', title: '全部作品', cls: 'past', here: 'page', css: ['site.css'], js: ['recipe.js'],
    main: `<main>
<section class="shop">
  <div class="left"><div class="stick">
    <h1>全部作品</h1><p class="tip">挑一樣料，看那一類作品。<button type="button" class="allb" aria-pressed="true">全部 ${works.length} 件</button></p>
    <div class="pot"><div class="broth"></div><div class="steam" aria-hidden="true"><svg viewBox="0 0 420 420"><path d="M120 400C70 320 190 280 130 190S180 80 150 20"/></svg><svg viewBox="0 0 420 420"><path d="M230 400C290 310 180 270 240 180S210 90 250 30"/></svg><svg viewBox="0 0 420 420"><path d="M330 400C290 330 380 290 330 210S370 130 340 80"/></svg></div></div>
  </div></div>
  <div class="right"><p class="count" aria-live="polite"></p><ul class="list">
    ${works.map(w => card('../', w, w.list, '', '(max-width: 767px) 92vw, 50vw')).join('\n    ')}
  </ul></div>
</section>
</main>`, after: `\n<nav class="dock" aria-label="挑一樣料"></nav>\n<section class="invite"><p>有想做的事？</p>${mail ? contact('../') : '<a class="btn" href="../#contact">洽談合作</a>'}</section>` });

  const fit = w => ({ 滿版: 'pic', 滿版靠左上: 'pic tl' })[w.fit] || 'pic fit', vars = w => `--c:${w.color};--on:${w.on};--bg:${w.bg}`;
  const dl = l => `<dl>${l.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${b ? b.split(' / ').map(esc).join('<br>') : TODO}</dd>`).join('')}</dl>`;
  const work = w => {
    const r = '../../', n = works[(works.indexOf(w) + 1) % works.length], s = '(max-width: 767px) 100vw, 58vw';
    return page({ root: r, path: `works/${w.id}/`, title: w.name, desc: w.say[0] ? w.say[0].slice(0, 90) + (w.say[0].length > 90 ? '…' : '') : `${w.full.replaceAll(' ', '')}，${w.type}。${site.名稱}作品。`, share: `share-${w.id}.jpg`, cls: 'past work', here: 'true', css: ['site.css', 'work.css'], js: ['picks.js'],
      main: `<main>
<section class="lead" style="${vars(w)}"><div class="l"><h1>${w.full.split(' ').map(x => `<span>${esc(x)}</span>`).join(' ')}</h1>${w.sub ? `<p>${esc(w.sub)}</p>` : ''}</div><div class="${fit(w)}">${pic(r, w.lead, s, w.name + '主視覺', 'fetchpriority="high"')}</div><i class="flow"></i></section>
<section class="info">${dl(w.facts)}${w.say.length ? `<div class="words">${w.say.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : '<p class="none">［作品說明待補］</p>'}</section>
${w.shots.length ? `<section class="shots">${w.shots.map(([k, c], i) => `<figure>${pic(r, k, i % 3 ? '(max-width: 767px) 92vw, 44vw' : '(max-width: 767px) 92vw, 60vw', c)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</section>\n` : ''}${w.groups.length ? `<section class="make"><h2>${esc(w.groupTitle)}</h2>${w.groups.map(([h, l]) => `<div><h3>${esc(h)}</h3>${dl(l)}</div>`).join('')}</section>\n` : ''}${n !== w ? `<a class="next" href="../${n.id}/" style="${vars(n)}"><div class="l"><p>下一件作品</p><h2>${esc(n.name)}</h2><span class="btn">看作品</span></div><div class="${fit(n)}">${pic(r, n.lead, s)}</div><i class="flow"></i></a>\n` : ''}<p class="back"><a href="../">回全部作品</a></p>
</main>` });
  };
  // 404 可能出現在任何一層網址，所以用完整路徑
  const lost = () => { const root = site.網址 ? new URL(site.網址.replace(/\/?$/, '/')).pathname : '/'; return page({ root, path: '404', title: '找不到這一頁', cls: 'past work', robots: true, css: ['site.css', 'work.css'], main: `<main><section class="lost"><h1>找不到這一頁</h1><p>網址可能打錯了，或這一頁已經搬走。</p><p><a class="btn" href="${root}">回首頁</a> <a class="btn" href="${root}works/">看全部作品</a></p><i class="flow"></i></section></main>` }); };
  return { home, list, work, lost };
};
