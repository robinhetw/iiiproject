// 作品內頁概念圖：同一套版型，顏色取自每件作品。執行 node build.mjs 產生頁面
import { writeFileSync } from 'node:fs';
const P = '../../images/projects/', X = P + 'index_projects/index_800_525_', B = P + 'ingmarbergman/ingmarbergman_800_525_', T = null;
const works = [
  { id: 'bergman', t: '金馬柏格曼影展', full: '柏格曼百年紀念影展', en: 'Ingmar Bergman: The Centennial Retrospective', c: '#5a1026', on: '#fff', bg: '#2a1a18', img: B + '4_b.jpg', cover: 1,
    f: [['年份', '2018'], ['客戶', '台北金馬影展執行委員會'], ['項目', '主視覺統籌、展場設計、製作物'], ['主視覺', '黃梵真'], ['平面設計', '黃梵真'], ['印刷', '晶華'], ['展期', '08.03–08.23 台北新光影城（西門）<br>08.16–08.27 台中凱擘影城']],
    say: '這次負責了整個影展的主視覺以及相關的延伸設計與佈置，在執行過程中也透過設計海報牆面複習了一次柏格曼幾乎所有拍攝過的作品，在一個畫面、一次行走的過程當中可以體會這樣時光的流逝，機會難有，體驗特別。',
    s: [[B + '1.jpg', '秋光奏鳴曲：記憶和創傷'], [B + '2.jpg', '柏格曼電影的戲劇、宗教與家庭'], [B + '3.jpg', '當柏格曼遇上莫札特']] },
  { id: 'obank', t: '王道彩虹聯名卡', full: '王道銀行：彩虹聯名卡', en: 'Love is equal.', c: '#d93f25', on: '#fff', bg: '#e1e1e1', img: X + '8.jpg',
    f: [['年份', '2017'], ['客戶', '王道銀行'], ['項目', '主視覺設計']], say: T, s: [] },
  { id: 'nanao', t: '飛魚愛南澳', full: '飛魚愛南澳 飛在 Aynomi', en: 'The Brand New Festival of Nan-Ao', c: '#1d6b2c', on: '#fff', bg: '#fff', img: X + '1_b.jpg',
    f: [['年份', '2018'], ['活動', '南澳飛魚觀光季'], ['項目', '主視覺、插畫']], say: T, s: [[X + '1.jpg', '主視覺插畫局部']] },
  { id: 'homeys', t: '帶我回家吧', full: '帶我回家吧', en: 'Homey&#39;s 不流浪音樂會', c: '#e9b872', on: '#2e2420', bg: '#fff', img: X + '6_b.jpg',
    f: [['年份', '［待補］'], ['活動', 'Homey&#39;s 不流浪音樂會'], ['項目', '主視覺設計、插畫']], say: T, s: [] },
  { id: 'mandalay', t: '再見瓦城', full: '再見瓦城 海報 Redesign', en: 'The Road to Mandalay', c: '#123f63', on: '#fff', bg: '#0d2c47', img: X + '9_b.jpg',
    f: [['年份', '2018'], ['合作', '2018 臺北電影節插畫合作'], ['項目', '插畫、海報 Redesign']], say: T, s: [[X + '9.jpg', '插畫局部']] },
];
const css = `:root{--rose:#d6c1b6;--ink:#2e2420;--drop:#73c8e3;--serif:"Noto Serif TC","PMingLiU",serif;--pad:clamp(22px,5vw,80px)}
*{box-sizing:border-box}body{margin:0;color:var(--ink);font:400 16px/1.9 "Noto Sans TC","Microsoft JhengHei",sans-serif}h1,h2,p,dl,dd,figure{margin:0}h1,h2{font-family:var(--serif);font-weight:900}img{display:block;width:100%}a{color:inherit;text-decoration:none}
header{height:76px;padding:0 var(--pad);display:flex;align-items:center;justify-content:space-between;font-weight:500}header img{width:200px}nav{display:flex;gap:36px}nav [aria-current]{border-bottom:2px solid}
.lead{position:relative;display:grid;grid-template-columns:42% 1fr;height:724px;background:var(--c);color:var(--on)}.lead .l{padding:0 3vw 60px var(--pad);display:flex;flex-direction:column;justify-content:center}.lead h1{font-size:clamp(40px,5vw,80px);line-height:1.2;text-wrap:balance}.lead h1 span{display:inline-block}.lead p{margin-top:18px;font-size:18px;line-height:1.6}
.lead .r{background:var(--bg);display:grid;place-items:center;overflow:hidden}.lead .r img{max-width:820px;padding-bottom:30px}.lead .r.cover img{max-width:none;height:100%;object-fit:cover;object-position:0 0;padding:0}
.wave{position:absolute;left:0;bottom:-1px;width:100%;height:54px}.wave path:first-child{fill:var(--drop);opacity:.75}.wave path:last-child{fill:#fff}
.info{padding:76px var(--pad) 90px;display:grid;grid-template-columns:1fr 1fr;gap:6vw}.info dl{display:grid;grid-template-columns:88px 1fr;gap:6px 16px;align-content:start}.info dt{font-weight:500;color:#7a5a45}.say{font:600 clamp(20px,1.75vw,27px)/1.85 var(--serif)}.say.none{color:#8a7468;border:2px dashed #cdb8ac;padding:34px 36px;font-size:19px;border-radius:14px}
.shots{padding:0 var(--pad) 110px;display:grid;grid-template-columns:repeat(12,1fr);gap:56px 28px}.shots figure{grid-column:span 6}.shots figure:nth-child(3n+1){grid-column:3/span 8}figcaption{margin-top:10px;font-size:14px}
.next{position:relative;display:grid;grid-template-columns:42% 1fr;background:var(--c);color:var(--on);height:400px}.next .l{padding:40px 3vw 0 var(--pad);display:flex;flex-direction:column;justify-content:center;align-items:flex-start}.next h2{font-size:clamp(32px,3.6vw,56px);line-height:1.3;margin:2px 0 20px}.btn{background:#fff;color:var(--ink);font-weight:500;font-size:15px;line-height:1.6;padding:9px 24px;border-radius:99px}.next .r{overflow:hidden;background:var(--bg)}.next .r img{height:100%;object-fit:cover;object-position:0 0}.next .r.fit img{object-fit:contain;object-position:center;padding:46px 0 10px}
.next .wave{bottom:auto;top:-1px;transform:scaleY(-1)}
.back{padding:26px var(--pad);text-align:center;font-weight:500}.back a{border-bottom:2px solid var(--drop);padding-bottom:4px}footer{background:var(--ink);color:#cdbdb4;font-size:14px;display:flex;justify-content:space-between;padding:22px var(--pad)}
@media(max-width:767px){header{height:62px}header img{width:132px}nav{gap:18px;font-size:15px}.lead{display:flex;flex-direction:column;height:auto}.lead .l{padding:44px 22px 36px}.lead p{font-size:16px;margin-top:12px}.lead .r{height:320px}.wave{height:34px}.info{display:flex;flex-direction:column-reverse;gap:36px;padding:44px 22px 56px}.say.none{padding:22px;font-size:17px}.shots{display:flex;flex-direction:column;gap:32px;padding-bottom:70px}.next{display:flex;flex-direction:column-reverse;height:auto}.next .l{padding:26px 22px 34px}.next .r{height:230px}footer{flex-direction:column}}`;
const wave = '<svg class="wave" viewBox="0 0 1440 54" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22C240 -6 480 46 760 20S1240 -4 1440 24V54H0Z"/><path d="M0 36C260 58 500 14 760 34S1220 56 1440 30V54H0Z"/></svg>';
const v = w => `--c:${w.c};--on:${w.on};--bg:${w.bg}`;
works.forEach((w, i) => { const n = works[(i + 1) % works.length];
writeFileSync(new URL(`work-${w.id}.html`, import.meta.url), `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${w.t}｜湯湯水水設計工作所</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@600;900&display=swap" rel="stylesheet"><style>${css}</style></head><body>
<header><img src="../../images/logooffical.svg" alt="湯湯水水設計工作所"><nav><span aria-current="page">作品</span><span>關於</span><span>聯絡</span></nav></header>
<section class="lead" style="${v(w)}"><div class="l"><h1>${w.full.split(' ').map(x => `<span>${x}</span>`).join(' ')}</h1><p>${w.en}</p></div><div class="r${w.cover ? ' cover' : ''}"><img src="${w.img}" alt="${w.t}主視覺"></div>${wave}</section>
<section class="info"><dl>${w.f.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${w.say ? `<p class="say">${w.say}</p>` : '<p class="say none">［作品說明待補］兩三句就好：為什麼做、想傳達什麼、做的時候最在意的事。</p>'}</section>
${w.s.length ? `<section class="shots">${w.s.map(([s, c]) => `<figure><img src="${s}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</section>` : ''}
<a class="next" href="work-${n.id}.html" style="${v(n)}"><div class="l"><p>下一件作品</p><h2>${n.t}</h2><span class="btn">看作品</span></div><div class="r${n.cover ? '' : ' fit'}"><img src="${n.img}" alt=""></div>${wave}</a>
<p class="back"><a href="../04-visual-bold/works.html">回全部作品</a></p><footer><span>© 湯湯水水設計工作所</span><span>品牌形象、平面視覺、印刷物、插畫</span></footer></body></html>
`); });
