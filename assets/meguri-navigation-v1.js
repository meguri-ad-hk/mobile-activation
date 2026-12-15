/* Mobile navigation behavior */
(() => {
  const header = document.querySelector('.topbar');
  const toggle = document.querySelector('.mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav-panel');
  if (!header || !toggle || !panel) return;
  function setOpen(open) {
    panel.hidden = !open;
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉網站選單' : '開啟網站選單');
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
  document.addEventListener('click', (event) => { if (!panel.hidden && !header.contains(event.target)) setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 640) setOpen(false); });
})();