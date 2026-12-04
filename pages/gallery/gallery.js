/* shared/js/gallery.js
   Carrusel de carpetas por día: scroll horizontal normal + arrastre con mouse (el touch ya hace scroll nativo).
   Sin botones, sin scroll infinito, sin animaciones atadas al scroll. Solo corre en la página Gallery. */
(() => {
  const view = document.querySelector('[data-reel]');
  if (!view) return;

  let down = false, startX = 0, startLeft = 0, moved = false;
  view.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = view.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; view.classList.add('is-dragging'); }
    if (moved) view.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false; view.classList.remove('is-dragging');
  });
  // Si fue arrastre, no abrir el enlace
  view.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
})();