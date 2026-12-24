// 熟客：捲到時，標誌像湯料一樣一個個浮上來，只播一次
(() => {
  const sec = document.querySelector('.guests'); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  sec.classList.add('under'); sec.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', (i * 5) % 12)); // 打散順序，不要像排隊
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); sec.classList.add('rise'); } }, { threshold: .25 }).observe(sec);
})();
