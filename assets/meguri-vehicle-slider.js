
(function () {
  const slider = document.getElementById('format-slider');
  const cards = Array.from(slider.querySelectorAll('.format-card'));
  const counter = document.getElementById('format-counter');
  const reduced = window.matchMedia('(prefers-reduced-motion:reduce)');
  function updateControls() {
    const max = slider.scrollWidth - slider.clientWidth;
    const step = cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(slider).gap) || 0);
    const position = Math.min(cards.length, Math.round(slider.scrollLeft / step) + 1);
    if (counter) counter.textContent = String(position).padStart(2,'0') + ' / ' + String(cards.length).padStart(2,'0');
  }
  function advance(direction) {
    const step = cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(slider).gap) || 0);
    slider.scrollBy({left:direction * step,behavior:reduced.matches ? 'auto' : 'smooth'});
  }
  slider.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); advance(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  slider.addEventListener('scroll', updateControls, {passive:true});
  new ResizeObserver(updateControls).observe(slider);
  updateControls();
})();
