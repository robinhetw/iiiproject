// 還沒有內頁或資料的連結：按下時說明，不讓人點了沒反應
document.addEventListener('click', e => {
  const a = e.target.closest('[data-wip]'); if (!a) return; e.preventDefault();
  const b = a.querySelector('.btn') || a, t = b.dataset.t ||= b.textContent;
  b.textContent = a.dataset.wip || '內頁製作中'; clearTimeout(b.to); b.to = setTimeout(() => b.textContent = t, 1800);
});
