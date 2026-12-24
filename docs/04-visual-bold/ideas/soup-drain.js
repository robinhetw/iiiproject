// 來喝碗湯：往下捲，湯慢慢喝完，碗底露出聯絡方式
(() => {
  const end = document.querySelector('.end'), soup = end.querySelector('.fill'), left = end.querySelector('.left-over'), body = end.querySelector('.base');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // 不要動態的人直接看到碗底
  end.classList.add('drain');
  const word = soup.querySelector('b'), h2 = body.querySelector('h2');
  const align = () => { word.style.fontSize = getComputedStyle(h2).fontSize; word.style.top = h2.getBoundingClientRect().top - soup.getBoundingClientRect().top + 'px'; }; // 湯面上的白字和碗底的字疊在同一個位置
  let ticking = false;
  const draw = () => {
    ticking = false; const r = end.getBoundingClientRect(), span = r.height - innerHeight; if (r.top > innerHeight || r.bottom < 0) return;
    const p = Math.min(1, Math.max(0, -r.top / (span * .82))), k = p * p * (3 - 2 * p);
    // 液面縮小的同時往下沉，像把碗慢慢端起來
    soup.style.clipPath = `ellipse(${50.5 * (1 - k)}% ${50.5 * (1 - k * .98)}% at 50% ${50 + 38 * k * k}%)`;
    left.style.opacity = Math.min(1, Math.max(0, (p - .55) / .4));
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', () => { align(); ask(); }); align(); document.fonts.ready.then(align); draw();
  // 用鍵盤移到按鈕時，直接捲到見底
  body.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) document.querySelector('#contact').scrollIntoView(); });
})();
