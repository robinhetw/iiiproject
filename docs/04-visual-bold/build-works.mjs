// 產生六件作品內頁。改文字或圖片：改下面的資料，再執行 node build-works.mjs
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
const P = '../../images/projects/', X = P + 'index_projects/index_800_525_', B = P + 'ingmarbergman/ingmarbergman_800_525_', T = null;
const G = P + 'goldenhorse54/';
const works = [
  { id: 'goldenhorse54', t: '金馬 54 邀請卡', full: '金馬 54 典禮暨影展 系列邀請卡', en: '第五十四屆金馬獎', c: '#b98a3a', on: '#17120e', bg: '#0d0d0d', img: G + '2017goldenhorse.jpg', cover: 1, mid: 1,
    f: [['年份', '2017'], ['客戶', '台北金馬影展執行委員會'], ['項目', '邀請卡設計'], ['主視覺', '究方社'], ['平面設計', '黃梵真'], ['攝影', '深夜名堂 Justin Hsieh'], ['印刷', '晶華']],
    say: '2017 年末，非常高興有一個機會可以設計金馬系列的邀請卡。金馬委員會非常支持設計師的構想與嘗試，例如第一次可以在黑紙上印金印銀、大膽地挑選心中想要搭配的紙張，甚至選擇較少機會使用的後加工。</p><p>這次設計時很想重新讓所有有機會接觸實體的人，了解紙張、印刷、尺寸與手感的相互影響是如何鑲嵌、如何緊密。',
    s: [[G + 'invationcard4.jpg', '影展系列邀請卡'], [G + 'invationcard2.jpg', '惜別酒會（深灰）與入圍酒會（紅）邀請卡'], [G + 'invationcard3.jpg', '系列邀請卡封套'], [G + 'invationcard1.jpg', '頒獎典禮邀請卡'], [G + 'invationcard5.jpg', '開幕片邀請卡'], [G + 'invationcard6.jpg', '影展暨典禮工作證']],
    make: [['影展系列', [['開幕影片', '大亞 慕尼黑 245g'], ['開幕酒會', '大亞 慕尼黑 245g'], ['閉幕影片', '長瑩 環保再生百帶紙 250（純白）']]], ['頒獎典禮系列', [['頒獎典禮', '佳域 富麗卡 255g'], ['入圍酒會', '長瑩 環保再生百帶紙 250（深紅）'], ['惜別酒會', '長瑩 環保再生百帶紙 250（深灰）']]], ['創投會議系列', [['開幕歡迎酒會', '長瑩 環保再生百帶紙 250（純白）'], ['閉幕酒會', '長瑩 環保再生百帶紙 250（純白）']]], ['信封', [['全系列', '大亞 京都元素 151g（灰）']]]] },
  { id: 'bergman', t: '金馬柏格曼影展', full: '柏格曼百年 紀念影展', en: 'Ingmar Bergman: The Centennial Retrospective', c: '#5a1026', on: '#fff', bg: '#2a1a18', img: B + '4_b.jpg', cover: 1,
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

const cls = w => w.cover ? (w.mid ? 'pic' : 'pic tl') : 'pic fit', v = w => `--c:${w.c};--on:${w.on};--bg:${w.bg}`;
const head = readFileSync(at('works.html'), 'utf8').replace(/\r\n/g, '\n').split('<body')[0].replace('</head>', '<link rel="stylesheet" href="work.css">\n</head>');
mkdirSync(at('lead/'), { recursive: true });
works.forEach((w, i) => {
  const n = works[(i + 1) % works.length];
  // 內嵌主視覺，直接開啟檔案時水面特效也能讀取
  writeFileSync(at(`lead/${w.id}.js`), `// 自動產生：主視覺水面特效用的圖片\nwindow.SOUP={lead:'data:image/jpeg;base64,${readFileSync(at(w.img)).toString('base64')}'};\n`);
  writeFileSync(at(`work-${w.id}.html`), head.replaceAll('全部作品｜', w.t + '｜').replace(/(property="og:image" content=")[^"]*/, '$1' + w.img) + `<body class="past work">
<header><a href="index.html"><img src="../../images/logooffical.svg" alt="湯湯水水設計工作所"></a><nav><a href="works.html" aria-current="true">作品</a><a href="index.html#about">關於</a><a href="index.html#contact">聯絡</a></nav></header>
<main>
<section class="lead" style="${v(w)}"><div class="l"><h1>${w.full.split(' ').map(x => `<span>${x}</span>`).join(' ')}</h1><p>${w.en}</p></div><div class="${cls(w)}"><img src="${w.img}" alt="${w.t}主視覺"></div><i class="flow"></i></section>
<section class="info"><dl>${w.f.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${w.say ? `<div class="words"><p>${w.say}</p></div>` : '<p class="none">［作品說明待補］</p>'}</section>
${w.s.length ? `<section class="shots">${w.s.map(([s, c]) => `<figure><img width="800" height="525" loading="lazy" decoding="async" src="${s}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</section>\n` : ''}${w.make ? `<section class="make"><h2>紙材與印刷</h2>${w.make.map(([h, l]) => `<div><h3>${h}</h3><dl>${l.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`).join('')}</section>\n` : ''}<a class="next" href="work-${n.id}.html" style="${v(n)}"><div class="l"><p>下一件作品</p><h2>${n.t}</h2><span class="btn">看作品</span></div><div class="${cls(n)}"><img loading="lazy" decoding="async" src="${n.img}" alt=""></div><i class="flow"></i></a>
<p class="back"><a href="works.html">回全部作品</a></p>
</main>
<footer><span>© 湯湯水水設計工作所</span><span>品牌形象、平面視覺、印刷物、插畫</span></footer>
<script src="lead/${w.id}.js"></script><script src="picks.js"></script>
</body>
</html>
`);
});
