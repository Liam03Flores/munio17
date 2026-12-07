/* pages/about-us/about-us.js
   Dos comportamientos de About Us que HTML/CSS no resuelven solos:
   1) High Commands: en pantallas táctiles, un toque muestra la información de cada foto.
      (El video de YouTube es un iframe en el HTML: no necesita JS.)
   2) Carrusel de Sub-High Commands: botones anterior/siguiente (el deslizamiento y el "snap" son CSS nativo).
   No hay animaciones ligadas al scroll. Cargado por: pages/about-us/about-us.html (con defer). */

(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. High Commands ---------- */
  const leaders = document.querySelector('[data-leaders]');
  if (leaders) {
    // Táctil: un toque muestra/oculta la información de cada foto (en escritorio basta hover o foco)
    if (matchMedia('(hover: none)').matches) {
      leaders.querySelectorAll('.hcard').forEach((card) => {
        card.addEventListener('click', () => card.classList.toggle('is-open'));
      });
    }
  }

  /* ---------- 2. Carrusel ---------- */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const track = carousel.querySelector('.subhc__track');
        const prev = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    // Solo cuentan las tarjetas visibles (en móvil la del video está oculta)
    const visible = () => [...track.children].filter((el) => el.offsetParent !== null);
    const step = () => {
      const list = visible();
      return list.length > 1 ? list[1].offsetLeft - list[0].offsetLeft : track.clientWidth;
    };
    const update = () => {
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
    };
    const go = (dir) => track.scrollBy({ left: dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }
})();