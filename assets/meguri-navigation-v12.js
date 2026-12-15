/* MEGURI v1.2 shared navigation — static destinations remain in HTML. */
(() => {
  const header = document.querySelector('.topbar');
  const toggle = document.querySelector('.mobile-menu-toggle');
  const panel = document.getElementById('mobile-nav-panel');
  if (!header || !toggle || !panel) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  function setOpen(open, restoreFocus = false) {
    open = Boolean(open && mobile.matches);
    panel.hidden = !open;
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉網站選單' : '開啟網站選單');
    if (!open && restoreFocus && toggle.getClientRects().length) toggle.focus({preventScroll:true});
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden, !panel.hidden));
  panel.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false, true); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) setOpen(false, true); });
  document.addEventListener('click', event => { if (!panel.hidden && !header.contains(event.target)) setOpen(false); });
  mobile.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
  setOpen(false);
})();
