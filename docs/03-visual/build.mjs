// 產生視覺稿：node docs/03-visual/build.mjs
import { writeFileSync } from 'node:fs';
const I = '../../images/', P = I + 'projects/', G = P + 'goldenhorse54/', X = P + 'index_projects/index_800_525_';
const page = (file, title, cur, main) => writeFileSync(new URL(file, import.meta.url), `<!DOCTYPE html>
<html lang="zh-Hant">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}｜湯湯水水設計工作所</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500&family=Noto+Serif+TC:wght@600;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="visual.css"></head>
<body>
<header><a href="index.html"><img src="${I}logooffical.svg" alt="湯湯水水設計工作所"></a><nav><a href="index.html#works"${cur ? ' aria-current="page"' : ''}>作品</a><a href="index.html#about">關於</a><a href="#contact">聯絡</a></nav></header>
<main>${main}</main>
<section class="contact" id="contact"><img src="../../css/img/studio.jpg" alt="工作室一角"><div class="in"><h2>有設計需求，歡迎聊聊</h2>
<dl><dt>Email</dt><dd>［待補］</dd><dt>電話</dt><dd>［待補］</dd><dt>時間</dt><dd>週一至週五 9:00–18:00</dd><dt>地址</dt><dd>大安區臥龍街 151 巷 27 號</dd><dt>社群</dt><dd>［待補］</dd></dl><a class="btn" href="#contact">洽談合作</a></div></section>
<footer><span>© 湯湯水水設計工作所</span><span>品牌形象、平面視覺、印刷物、插畫</span></footer>
</body></html>
`);
const card = (c, img, t, m, href = '#works', k = '') => `<a class="card ${c}" href="${href}"><div class="im"><img class="${k}" src="${img}" alt="${t}"></div><h3>${t}</h3><p>${m}</p></a>`;
const logos = [['goldenhorse', '台北金馬影展執行委員會'], ['newpowerparty', '時代力量'], ['obank', '王道銀行'], ['goldenhorse2', '金馬創投會議'], ['customer', '新光影城'], ['customer1', '深夜名堂'], ['customer2', '台北市政府'], ['customer3', 'MOCA 台北'], ['customer4', 'HIVSTORY'], ['customer5', 'Homey cafe'], ['customer6', '流浪動物花園'], ['customer7', '不流浪']];
page('index.html', '首頁', 0, `
<section class="hero"><img class="mark" src="${I}blogo.png" alt=""><p class="name">湯湯水水</p><div><h1>為影展、品牌與公共議題<br>做視覺設計</h1><a class="btn" href="#works">看作品</a></div></section>
<section id="works"><div class="head"><h2>精選作品</h2><a class="more" href="#works">看全部作品</a></div><div class="feat">
${card('s7', G + 'invationcard4.jpg', '金馬 54 典禮暨影展系列邀請卡', '2017｜主視覺', 'work-goldenhorse54.html')}
${card('s5', P + 'ingmarbergman/ingmarbergman_800_525_4.jpg', '2018 金馬柏格曼影展', '2018｜主視覺、展場', '#works', 'tl')}
${card('s5', X + '8.jpg', '王道銀行 彩虹聯名卡', '2017｜品牌、公共議題')}
${card('s7', X + '1.jpg', '飛魚愛南澳 飛在 Aynomi', '2018｜主視覺、插畫')}
${card('s6', X + '6.jpg', '帶我回家吧 不流浪音樂會', '年份待補｜主視覺、插畫、公共議題', '#works', 'mul')}
${card('s6', X + '9.jpg', '再見瓦城 海報 Redesign', '2018｜插畫')}
</div></section>
<section class="svc"><div class="head"><h2>服務項目</h2></div><ul>${[['主視覺', '影展、活動與演出的整體視覺'], ['品牌', '形象統籌、商標識別'], ['插畫', '海報、廣告、書封'], ['展場', '展場設計與視覺延伸']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></section>
<section class="cli"><div class="head"><h2>合作客戶</h2></div><ul>${logos.map(([f, a]) => `<li><img src="${I}customers/${f}.png" alt="${a}"></li>`).join('')}</ul></section>
<section class="intro" id="about"><div><img src="../../css/img/person.jpg" alt="設計師照片"><a class="more" href="#about">認識湯湯水水</a></div><p class="v">努力記得<br>自己在改變什麼<br>成為什麼<br>為世界<br>做出什麼樣的提案</p></section>`);
const fig = (n, t, c = '') => `<figure class="${c}"><img src="${G}invationcard${n}.jpg" alt="${t}"><figcaption>${t}</figcaption></figure>`;
const make = [['影展系列', [['開幕影片', '大亞 慕尼黑 245g'], ['開幕酒會', '大亞 慕尼黑 245g'], ['閉幕影片', '長瑩 環保再生百帶紙 250（純白）']]], ['頒獎典禮系列', [['頒獎典禮', '佳域 富麗卡 255g'], ['入圍酒會', '長瑩 環保再生百帶紙 250（深紅）'], ['惜別酒會', '長瑩 環保再生百帶紙 250（深灰）']]], ['創投會議系列', [['開幕歡迎酒會', '長瑩 環保再生百帶紙 250（純白）'], ['閉幕酒會', '長瑩 環保再生百帶紙 250（純白）']]], ['信封', [['全系列', '大亞 京都元素 151g（灰）']]]];
page('work-goldenhorse54.html', '金馬 54 典禮暨影展系列邀請卡', 1, `
<section class="lead"><img src="${G}2017goldenhorse.jpg" alt="第五十四屆金馬獎頒獎典禮主視覺"></section>
<section class="info"><div><h1>金馬 54 典禮暨影展系列邀請卡</h1><dl><dt>客戶</dt><dd>台北金馬影展執行委員會</dd><dt>年份</dt><dd>2017</dd><dt>項目</dt><dd>邀請卡設計</dd><dt>主視覺</dt><dd>究方社</dd><dt>平面設計</dt><dd>黃梵真</dd><dt>攝影</dt><dd>深夜名堂 Justin Hsieh</dd><dt>印刷</dt><dd>晶華</dd></dl></div>
<div class="text"><p>2017 年末，非常高興有一個機會可以設計金馬系列的邀請卡。金馬委員會非常支持設計師的構想與嘗試，例如第一次可以在黑紙上印金印銀、大膽地挑選心中想要搭配的紙張，甚至選擇較少機會使用的後加工。</p><p>這次設計時很想重新讓所有有機會接觸實體的人，了解紙張、印刷、尺寸與手感的相互影響是如何鑲嵌、如何緊密。</p></div></section>
<section class="shots">${fig(4, '影展系列邀請卡', 'w')}${fig(2, '惜別酒會（深灰）與入圍酒會（紅）邀請卡')}${fig(3, '系列邀請卡封套')}${fig(1, '頒獎典禮邀請卡', 'w')}${fig(5, '開幕片邀請卡')}${fig(6, '影展暨典禮工作證')}</section>
<section class="make"><div class="head" style="display:block;border:0;padding:0"><h2>紙材與印刷</h2></div>${make.map(([h, l]) => `<div><h3>${h}</h3><ul>${l.map(([a, b]) => `<li><span>${a}</span>${b}</li>`).join('')}</ul></div>`).join('')}</section>
<a class="next" href="index.html#works"><div><p>下一件作品</p><h2>2018 金馬柏格曼影展</h2></div><img src="${P}ingmarbergman/ingmarbergman_800_525_4.jpg" alt=""></a>`);
