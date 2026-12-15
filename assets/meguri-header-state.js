
/* Hero header state: transparent over the hero; readable solid header on content. */
(function () {
  const header = document.querySelector('.topbar');
  const hero = document.querySelector('.meguri-panorama');
  if (!header || !hero) return;
  let queued = false;
  function updateHeader() {
    queued = false;
    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle('is-solid', window.scrollY > 48);
  }
  function scheduleUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateHeader);
  }
  updateHeader();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
})();
