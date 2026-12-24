// 產生四頁 wireframe：node docs/02-wireframe/build.mjs
import { writeFileSync } from 'node:fs';
const dir = new URL('./', import.meta.url);
const ph = (t, c = '') => `<div class="ph ${c}"><span>${t}</span></div>`;
const works = [
  ['金馬 54 典禮暨影展系列邀請卡', '2017', '主視覺'], ['2018 金馬柏格曼影展', '2018', '主視覺 展場'], ['飛魚愛南澳 飛在 Aynomi', '2018', '主視覺 插畫'],
  ['2019 世界體育之都', '2018', '主視覺'], ['泳敢改變 唐聖捷', '2018', '品牌 公共議題'], ['帶我回家吧 不流浪音樂會', '年份待補', '主視覺 插畫 公共議題'],
  ['金馬 53 影展暨典禮視覺延伸', '2016', '主視覺'], ['王道銀行 彩虹聯名卡', '2017', '品牌 公共議題'], ['再見瓦城 海報 Redesign', '2018', '插畫'],
];
const card = (i, c = '') => { const [t, y, g] = works[i]; return `<a class="card ${c}" href="work-detail.html" data-tags="${g}">${ph('作品圖：' + t)}<h3>${t}</h3><p class="sub">${y}｜${g.replaceAll(' ', '、')}</p></a>`; };
const page = (file, title, cur, main) => {
  const nav = [['works.html', '作品'], ['about.html', '關於'], ['#contact', '聯絡']].map(([h, t]) => `<a href="${h}"${t === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  writeFileSync(new URL(file, dir), `<!DOCTYPE html>
<html lang="zh-Hant">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Wireframe｜${title}</title><link rel="stylesheet" href="wireframe.css"></head>
<body>
<header><a class="logo" href="index.html">LOGO</a><nav>${nav}</nav></header>
<main>${main}</main>
<section class="contact" id="contact" data-k="共用 聯絡區"><div class="in">
<div><h2>有設計需求，歡迎聊聊</h2><a class="btn" href="#contact">洽談合作</a></div>
<dl><dt>Email</dt><dd>［待補］</dd><dt>電話</dt><dd>［待補］</dd><dt>時間</dt><dd>週一至週五 9:00–18:00</dd><dt>地址</dt><dd>大安區臥龍街 151 巷 27 號（連到地圖）</dd><dt>社群</dt><dd>［待補］</dd></dl>
</div></section>
<footer><span>© 湯湯水水設計工作所</span><span>品牌形象、平面視覺、印刷物、插畫</span></footer>
</body></html>
`);
};
const clients = ['台北金馬影展', '時代力量', '王道銀行', '金馬創投會議', '新光影城', '深夜名堂', '台北市政府', 'MOCA 台北', 'HIVSTORY', 'Homey cafe', '流浪動物花園', '不流浪'];
page('index.html', '首頁', '', `
<section class="hero" data-k="首頁 A 首屏"><div>${ph('Logo 圖形', 'mark')}<h1>為影展、品牌與公共議題<br>做視覺設計</h1><a class="btn fill" href="#works">看作品</a></div><p class="v">湯湯水水</p></section>
<section id="works" data-k="首頁 B 精選作品"><div class="head"><h2>精選作品</h2><a href="works.html">看全部作品</a></div><div class="feat">${card(0, 's7')}${card(1, 's5')}${card(7, 's5')}${card(2, 's7')}${card(5, 's6')}${card(8, 's6')}</div></section>
<section data-k="首頁 C 服務項目"><div class="head"><h2>服務項目</h2></div><ul class="svc">${[['主視覺', '影展、活動、演出'], ['品牌', '形象統籌、商標識別'], ['插畫', '海報、廣告、書封'], ['展場', '展場與視覺延伸']].map(([a, b]) => `<li><h3>${a}</h3><p class="sub">${b}</p></li>`).join('')}</ul></section>
<section data-k="首頁 D 合作客戶"><div class="head"><h2>合作客戶</h2></div><div class="cli">${clients.map(c => ph(c)).join('')}</div></section>
<section data-k="首頁 E 簡短介紹"><div class="intro">${ph('照片')}<div><h2>努力記得自己在改變什麼、成為什麼，<br>為世界做出什麼樣的提案。</h2><p style="margin-top:16px"><a href="about.html">認識湯湯水水</a></p></div></div></section>`);
page('works.html', '作品列表', '作品', `
<section data-k="列表 A 篩選＋作品牆"><h1>作品</h1><div class="tags">${['全部', '主視覺', '品牌', '插畫', '展場', '公共議題'].map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="grid">${works.map((_, i) => card(i)).join('')}</div></section>
<script>
const b=[...document.querySelectorAll('.tags button')];
b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));document.querySelectorAll('.grid .card').forEach(c=>c.hidden=x.textContent!=='全部'&&!c.dataset.tags.split(' ').includes(x.textContent))});
</script>`);
const make = [['影展系列', ['開幕影片｜大亞 慕尼黑 245g', '開幕酒會｜大亞 慕尼黑 245g', '閉幕影片｜長瑩 環保再生百帶紙 250（純白）']], ['頒獎典禮系列', ['頒獎典禮｜佳域 富麗卡 255g', '入圍酒會｜長瑩 環保再生百帶紙 250（深紅）', '惜別酒會｜長瑩 環保再生百帶紙 250（深灰）']], ['創投會議系列', ['開幕歡迎酒會｜長瑩 環保再生百帶紙 250（純白）', '閉幕酒會｜長瑩 環保再生百帶紙 250（純白）']]];
page('work-detail.html', '作品內頁', '作品', `
<section class="full">${ph('內頁 A 主圖（全寬）：金馬 54 主視覺')}</section>
<section data-k="內頁 B 專案資訊＋C 設計說明"><div class="info"><div><h1 style="font-size:clamp(26px,2.6vw,36px)">金馬 54 典禮暨影展系列邀請卡</h1><dl><dt>客戶</dt><dd>台北金馬影展執行委員會</dd><dt>年份</dt><dd>2017</dd><dt>項目</dt><dd>邀請卡設計</dd><dt>主視覺</dt><dd>究方社</dd><dt>平面設計</dt><dd>黃梵真</dd><dt>攝影</dt><dd>深夜名堂 Justin Hsieh</dd><dt>印刷</dt><dd>晶華</dd></dl></div>
<div class="text"><p>2017 年末，非常高興有一個機會可以設計金馬系列的邀請卡。金馬委員會非常支持設計師的構想與嘗試，例如第一次可以在黑紙上印金印銀、大膽地挑選心中想要搭配的紙張，甚至選擇較少機會使用的後加工。</p><p>這次設計時很想重新讓所有有機會接觸實體的人，了解紙張、印刷、尺寸與手感的相互影響是如何鑲嵌、如何緊密。</p></div></div></section>
<section data-k="內頁 D 作品圖"><div class="shots">${ph('典禮邀請卡', 'w')}${ph('惜別酒會、入圍酒會邀請卡')}${ph('系列邀請卡封套')}${ph('系列邀請卡', 'w')}${ph('開幕片邀請卡')}${ph('工作證')}</div></section>
<section data-k="內頁 E 製作細節（有資料才顯示）"><div class="head"><h2>紙材與印刷</h2></div><div class="make">${make.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></section>
<section data-k="內頁 F 下一件作品"><a class="next" href="work-detail.html"><div><p class="sub">下一件作品</p><h2>2018 金馬柏格曼影展</h2></div>${ph('作品圖')}</a></section>`);
const exp = [['2018', ['2018 金馬奇幻影展｜展場暨視覺延伸設計', '2018 臺中同志大遊行｜主視覺設計', '2018 高雄同志大遊行｜周邊商品設計', '2018 臺北電影節插畫合作：再見瓦城｜海報 Redesign', '2018 金馬柏格曼｜主視覺統籌暨展場設計', '泳敢改變唐聖捷｜泳協改選形象設計', '時代力量 新北黨部選戰｜新北候選人視覺設計統籌', '時代力量 唐聖捷｜候選人視覺設計統籌', '飛魚愛南澳 飛在 Aynomi｜主視覺設計、插畫', '2018 街大歡囍／當代美術館｜年度街區藝術計畫主視覺設計', '彩虹起義｜募資海報設計', '2019 世界體育之都 候選城市／北市體育局｜主視覺設計']],
['2017', ['2017 金馬奇幻影展｜展場暨視覺延伸設計', '火修厝：臺灣文資建物自燃單年展｜策展人', '微媒體愛關懷 兩岸公民研習營｜主視覺設計', '真心話大冒險 小型演唱會｜主視覺設計', '金馬 54｜典禮暨影展系列邀請卡設計', '華麗島軼聞：鍵｜書封設計', '蔡康永：男子甜點俱樂部｜宣傳影片 2D 插畫設計', '台北男子／實驗劇場｜設計統籌', '王道銀行 彩虹聯名卡競圖｜優勝', '三寸紅 蓮霧小農品牌形象｜品牌形象統籌設計', '全家便利商店 蛋黃哥點數贈品｜廣告 2D 插畫', '深耕在地心媒體 兩岸公民研習營｜主視覺設計', '現在就偉大／符瓊音｜數位單曲主視覺設計、插畫']],
['2016', ['法律白話文：婚姻平權闢謠三大報頭版募資計劃｜設計統籌', '多維視點：建築 x 藝術 x 設計 創作方法聯展｜參展暨主題對談', '金馬 53｜影展暨典禮視覺延伸設計', '索多瑪的貓｜電影主視覺設計（前期）、宣傳設計（後期）', '讓我平權像個人類｜標語設計（2016 同志大遊行）', '許不了的愛｜舞劇設計統籌']]];
page('about.html', '關於', '關於', `
<section class="phil" data-k="關於 A 設計理念＋B 個人介紹"><div>${ph('照片')
  .replace('class="ph "', 'class="ph" style="width:280px;height:340px"')}<p style="margin-top:20px">輔仁大學應用美術學系<br>視覺傳達組肄業</p></div><p class="v">努力記得<br>自己在改變什麼<br>成為什麼<br>為世界<br>做出什麼樣的提案</p></section>
<section data-k="關於 C 完整經歷"><div class="head"><h2>經歷</h2></div><div class="year"><h3>2019–</h3><p>［待補：2019 年後的經歷］</p></div>${exp.map(([y, l]) => `<div class="year"><h3>${y}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</section>`);
