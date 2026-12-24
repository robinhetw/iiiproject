// 湯頭配方：漂在湯裡的料，點一下就沉進去，只留下那一類作品。每樣料有自己的碗底花紋
(() => {
  const $ = s => document.querySelector(s), ns = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const works = [...document.querySelectorAll('.wk')], shop = $('.shop'), broth = $('.broth'), all = $('.allb'), count = $('.count'), dock = $('.dock');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 768px)');
  // x、y 是一開始的位置（碗的半徑為 1）
  const items = [
    { n: '公共議題', h: '公共<br>議題', c: '#d93f25', x: -.4, y: -.42 }, { n: '電影', c: '#5a1026', x: .41, y: -.39 },
    { n: '紙', c: '#6b4a1c', x: .4, y: .42 }, { n: '插畫', c: '#0f4a2e', x: -.41, y: .39 },
  ];
  const petal = 'M100 78C78 60 80 28 100 16C120 28 122 60 100 78Z';
  const art = { // 碗底花紋，之後可換成設計師手繪
    全部: '<g opacity=".42" stroke-width="2.4">' + ns(9, j => ns(6, i => { const x = i * 40 + (j % 2) * 20 - 10, y = j * 24 + 14; return [18, 12, 6].map(r => `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0"/>`).join(''); })) + '</g>',
    電影: '<g opacity=".4"><circle cx="100" cy="100" r="86" stroke-width="2"/><circle cx="100" cy="100" r="66" stroke-width="2"/>' + ns(28, i => `<rect x="96" y="19" width="8" height="10" rx="2" fill="#fff" stroke="none" transform="rotate(${i * 360 / 28} 100 100)"/>`) + ns(5, i => `<circle cx="100" cy="66" r="15" stroke-width="2.6" transform="rotate(${i * 72} 100 100)"/>`) + '<circle cx="100" cy="100" r="9" fill="#fff" stroke="none"/></g>',
    插畫: '<g opacity=".45">' + ns(8, i => `<g transform="rotate(${i * 45} 100 100)"><path d="${petal}" fill="#fff" stroke="none"/><path d="M100 70V34" stroke="#0f4a2e" stroke-width="3"/><path d="${petal}" transform="rotate(22.5 100 100) translate(50 9) scale(.5)" stroke-width="5"/></g>`) + '<circle cx="100" cy="100" r="13" stroke-width="5"/></g>',
    紙: '<g opacity=".5" stroke-width="2.2" stroke-linejoin="round">' + ns(4, i => `<g transform="rotate(${i * 90} 100 100)"><path d="M100 100L100 30L135 65Z" fill="#fff" fill-opacity=".55"/><path d="M100 30L170 30L135 65Z" fill="#fff" fill-opacity=".18"/><path d="M100 100L170 30" stroke-dasharray="5 5"/></g>`) + '<circle cx="100" cy="100" r="6" fill="#fff" stroke="none"/><circle cx="100" cy="100" r="92" stroke-dasharray="7 7"/></g>',
    公共議題: '<g stroke-width="9" opacity=".8">' + ['#f6b73c', '#f4e27a', '#57b56c', '#4aa6d8', '#8a63b8'].map((c, i) => `<circle cx="100" cy="100" r="${86 - i * 11}" stroke="${c}" stroke-dasharray="${26 - i * 2} 14" transform="rotate(${i * 17} 100 100)"/>`).join('') + '</g>',
  };
  let R = 0, on = null, seen = false, bloom;

  const has = (w, o) => !o || w.dataset.k.split(' ').includes(o.n);
  const add = (o, parent, html) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', !o); b.style.setProperty('--c', o ? o.c : '#2e2420'); b.innerHTML = html; if (o) b.setAttribute('aria-label', `${o.n} ${o.k} 件`); parent.append(b); return b; };
  const allDock = add(null, dock, '全部');
  items.forEach(o => { o.k = works.filter(w => has(w, o)).length; o.vx = o.vy = 0; o.r = .39; o.b = add(o, broth, `<i></i><span>${o.h || o.n}<small>${o.k} 件</small></span>`); o.b.onclick = () => pick(o); });
  ['電影', '插畫', '紙', '公共議題'].forEach(n => { const o = items.find(o => o.n === n); o.d = add(o, dock, o.h || o.n); o.d.onclick = () => pick(o, true); });
  all.onclick = () => pick(null); allDock.onclick = () => pick(null, true);

  // 還漂著的料平均分配位置，各自慢慢漂回去
  const homes = () => {
    const f = items.filter(o => o !== on), n = f.length, at = o => Math.atan2(o.y, o.x), s = f.map(o => [at(o), o]).sort((a, b) => a[0] - b[0]);
    let sx = 0, sy = 0; s.forEach(([a], i) => { const d = a - i * 2 * Math.PI / n; sx += Math.cos(d); sy += Math.sin(d); }); const base = Math.atan2(sy, sx), q = n === 4 ? .575 : .53;
    s.forEach(([, o], i) => { const a = base + i * 2 * Math.PI / n; o.hx = Math.cos(a) * q; o.hy = Math.sin(a) * q; });
  };
  const size = () => { R = broth.clientWidth / 2; items.forEach(o => { const d = o.r * R * 2; o.b.style.width = o.b.style.height = d + 'px'; o.b.style.fontSize = d * .235 + 'px'; }); };
  const place = () => items.forEach(o => o.b.style.transform = `translate(${(1 + o.x - o.r) * R}px,${(1 + o.y - o.r) * R}px) rotate(${(o.x - o.hx) * 40}deg)`);
  const paint = () => {
    const old = bloom; bloom = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); bloom.setAttribute('viewBox', '0 0 200 200'); bloom.setAttribute('class', 'bloom'); bloom.setAttribute('aria-hidden', 'true'); bloom.innerHTML = art[on ? on.n : '全部']; broth.prepend(bloom);
    if (!old) return; if (calm) { old.remove(); return; }
    old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.25)' }], { duration: 500, easing: 'ease-out', fill: 'forwards' }).onfinish = () => old.remove();
    bloom.animate([{ opacity: 0, transform: 'scale(.6) rotate(-24deg)' }, { opacity: 1, transform: 'none' }], { duration: 1100, delay: 220, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
  };
  const pick = (o, fromDock) => {
    if (o !== on) {
      on = o; items.forEach(p => { p.b.classList.toggle('in', p === o); p.b.setAttribute('aria-pressed', p === o); p.d.setAttribute('aria-pressed', p === o); });
      all.setAttribute('aria-pressed', !o); allDock.setAttribute('aria-pressed', !o); homes(); paint();
      for (const e of [broth, dock]) o ? e.style.setProperty('--b', o.c) : e.style.removeProperty('--b');
      const show = works.filter(w => !(w.hidden = !has(w, o))); count.textContent = `${o ? o.n : '全部'}，${show.length} 件作品`;
      if (!calm) {
        show.forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: i * 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
        if (o) for (let i = 0; i < 3; i++) { const g = document.createElement('span'); g.className = 'ring'; g.style.left = (1 + o.x) * R + 'px'; g.style.top = (1 + o.y) * R + 'px'; broth.append(g); g.animate([{ transform: 'scale(.6)', opacity: .8 }, { transform: `scale(${R / 26})`, opacity: 0 }], { duration: 1500, delay: 260 + i * 190, easing: 'ease-out', fill: 'both' }).onfinish = () => g.remove(); }
      } else { for (let i = 0; i < 300; i++) step(0); place(); }
    }
    // 換類別後從第一件看起：桌機的碗固定在左邊；手機從底部選單點才需要捲
    const top = shop.getBoundingClientRect().top;
    if (fromDock) count.scrollIntoView({ behavior: 'instant', block: 'start' }); else if (wide.matches && top < 0) scrollTo({ top: scrollY + top, behavior: 'instant' });
  };
  const step = t => {
    items.forEach((o, i) => {
      if (o === on) return;
      o.vx += (o.hx - o.x) * .0014 + Math.cos(t * .0007 + i * 2.1) * .00003; o.vy += (o.hy - o.y) * .0014 + Math.sin(t * .0009 + i * 1.7) * .00003; o.vx *= .95; o.vy *= .95; o.x += o.vx; o.y += o.vy;
      const d = Math.hypot(o.x, o.y), m = .985 - o.r; if (d > m) { o.x *= m / d; o.y *= m / d; }
    });
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const a = items[i], b = items[j]; if (a === on || b === on) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, g = a.r + b.r - d; if (g > 0) { const nx = dx / d * g * .2, ny = dy / d * g * .2; a.x -= nx; a.y -= ny; b.x += nx; b.y += ny; } }
  };
  count.textContent = `全部，${works.length} 件作品`; homes(); size(); paint(); for (let i = 0; i < 300; i++) step(i * 16); place();
  addEventListener('resize', () => { size(); place(); });

  // 手機：整碗湯捲出畫面後，選單沉到底部；看完作品就收起來
  let potIn = true, listIn = false; const dockState = () => dock.classList.toggle('up', !potIn && listIn);
  new IntersectionObserver(([e]) => { potIn = e.isIntersecting || e.boundingClientRect.top > 0; dockState(); }, { rootMargin: '-62px 0px 0px' }).observe($('.pot'));
  new IntersectionObserver(([e]) => { listIn = e.isIntersecting; dockState(); }, { rootMargin: '0px 0px -140px' }).observe($('.right'));

  if (calm) return;
  let last = 0; const loop = t => { if (!seen) return; const n = Math.min(3, Math.max(1, Math.round((t - last) / 16.7))); if (t - last > 12) { for (let i = 0; i < n; i++) step(t); place(); last = t; } requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !seen) { seen = true; requestAnimationFrame(loop); } else seen = v; }).observe(broth);
})();
