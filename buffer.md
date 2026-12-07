**JAVASCRIPT:**
/* shared/js/about-us.js
   Dos comportamientos de About Us que HTML/CSS no resuelven solos:
   1) High Commands: la portada pasa a video al pulsar play; en pantallas táctiles, un toque muestra la información de cada foto.
   2) Carrusel de Sub-High Commands: botones anterior/siguiente (el deslizamiento y el "snap" son CSS nativo).
   No hay animaciones ligadas al scroll. Cargado por: pages/about-us/about-us.html (con defer). */

(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. High Commands ---------- */
  const leaders = document.querySelector('[data-leaders]');
  if (leaders) {
    // Portada: al pulsar play se reemplaza por el video (ruta en data-video del .hcover) o por un aviso si aún no hay video
    const cover = leaders.querySelector('.hcover');
    cover.querySelector('.hcover__play').addEventListener('click', (e) => {
      const src = cover.dataset.video;            // Cuando haya video: data-video="../../assets/video/high-command.mp4"
      if (!src) { cover.querySelector('.hcover__note').hidden = false; return; }
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      cover.querySelector('.hcover__img').remove();
      e.currentTarget.remove();
      cover.append(video);
    });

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
    const slides = [...track.children];
    const prev = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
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

**HTML:**
<!DOCTYPE html>
<html lang="en" data-root="../../">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About Us | MUNIO XVII</title>
  <meta name="description" content="Meet the students behind MUNIO XVII: our mission, the High Command and the teams that run the model.">
  <meta name="theme-color" content="#FDFCF9">
  <link rel="icon" href="../../assets/logo-window.png" type="image/png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..600&family=Libre+Caslon+Text:ital,wght@0,400;1,400&display=swap">

  <!-- Orden: tokens -> base -> componentes globales -> página. Rutas desde pages/about-us/ -->
  <link rel="stylesheet" href="../../styles/variables.css">
  <link rel="stylesheet" href="../../styles/global.css">
  <link rel="stylesheet" href="../../shared/css/header.css">
  <link rel="stylesheet" href="../../shared/css/components.css">
  <link rel="stylesheet" href="../../shared/css/footer.css">
  <link rel="stylesheet" href="about-us.css">

  <script src="../../shared/js/include.js" defer></script>
  <script src="../../shared/js/header.js" defer></script>
  <script src="about-us.js" defer></script>
</head>

<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div data-include="shared/components/header.html" class="header-slot"></div>

  <main id="main" class="about">

    <!-- 1. What is MUNIO -->
    <section class="intro" aria-labelledby="intro-title">
      <div class="about__wrap">
        <h1 id="intro-title" class="intro__title">What is MUNIO?</h1>
        <div class="intro__grid">
          <p class="intro__text">MUNIO (Model United Nations at Instituto Oriente) is an academic experience that brings together students from different schools to debate, negotiate and build solutions to the world's most important challenges. Through dialogue, research and teamwork, we learn to think globally and act locally, just like real diplomats.</p>
          <img class="intro__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23DDE1F0'/%3E%3Ctext x='600.0' y='400.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3EMUNIO photo%3C/text%3E%3C/svg%3E" alt="Delegates at a MUNIO session (placeholder photo)" width="1200" height="800" decoding="async">
        </div>
      </div>
    </section>

    <!-- 2. High Commands: portada de video + texto de bienvenida, y 3 fotos 2:3 con texto al pasar el cursor.
         JS: shared/js/about-us.js (video y toque en pantallas táctiles) -->
    <section class="leaders about__wrap" aria-labelledby="leaders-title" data-leaders>
      <h2 id="leaders-title" class="title">High Commands</h2>

      <div class="leaders__intro">
        <div class="hcover" data-video="">
          <img class="hcover__img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'%3E%3Crect width='1600' height='900' fill='%23DDE1F0'/%3E%3Ctext x='800.0' y='450.0' text-anchor='middle' font-family='serif' font-size='54' fill='%23151B4F'%3EVideo cover%3C/text%3E%3C/svg%3E" alt="Cover of the High Commands introduction video (placeholder photo)" width="1600" height="900" decoding="async">
          <button class="hcover__play" type="button" aria-label="Play the High Commands introduction video"><svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false"><path d="M8.5 6v12l10-6z" fill="currentColor" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg></button>
          <p class="hcover__note" role="status" hidden>Introduction video coming soon.</p>
        </div>
        <div class="leaders__welcome">
          <p>We are the MUNIO's High Commands, we lead the model from the first idea to the closing ceremony. Together with our teams, we work all year so that every delegate lives three days of debate, friendship and learning.</p>
        </div>
      </div>

      <ul class="hcards">
          <li class="hcard" tabindex="0">
            <img class="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23DDE1F0'/%3E%3Ctext x='300.0' y='450.0' text-anchor='middle' font-family='serif' font-size='36' fill='%23151B4F'%3ESecretary General%3C/text%3E%3C/svg%3E" alt="Full Name One, Secretary General (placeholder photo)" width="600" height="900" loading="lazy" decoding="async">
            <div class="hcard__info"><p>I am discplined, talkative, outgoing, determined, committed, and empathetic. I love traveling around the world, laughing , and interacting with people, and I ejoy taking on challenges.</p></div>
            <p class="hcard__caption"><span class="hcard__role">Secretary General</span><span class="hcard__name">Fernanda García Dávila</span></p>
          </li>
          <li class="hcard" tabindex="0">
            <img class="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23DDE1F0'/%3E%3Ctext x='300.0' y='450.0' text-anchor='middle' font-family='serif' font-size='36' fill='%23151B4F'%3ESecretary for Committees%3C/text%3E%3C/svg%3E" alt="Full Name Two, Secretary for Committees (placeholder photo)" width="600" height="900" loading="lazy" decoding="async">
            <div class="hcard__info"><p>I am driven by challenge, energized by people, and always ready to find the humor in any moment. Sports have taught me discipline, resilience, and the value of pushing beyond what feels possible. As part of MUNIO, I aspire to lead my chairs and contribute to a model that grows into somehting truly meaningfull. <br> <br> "If you want to be the best, you have to do things that other people are not willing to do"</p></div>
            <p class="hcard__caption"><span class="hcard__role">Secretary for Committees</span><span class="hcard__name">Agustín Sanchez Peláez</span></p>
          </li>
          <li class="hcard" tabindex="0">
            <img class="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 900'%3E%3Crect width='600' height='900' fill='%23DDE1F0'/%3E%3Ctext x='300.0' y='450.0' text-anchor='middle' font-family='serif' font-size='36' fill='%23151B4F'%3ESecretary for Logistics%3C/text%3E%3C/svg%3E" alt="Full Name Three, Secretary for Logistics (placeholder photo)" width="600" height="900" loading="lazy" decoding="async">
            <div class="hcard__info"><p>I am a cheerful, curious, grateful, and loyal person. I firmly believe in empathetic leadership and I am confident of who I am. I face life with dischipline, creativity, and a sense of justice. I am noble and committed. I love singing and dancing, I love Mexico, and my family. <br><br> If you act with love and passion, life smiles at you</p></div>
            <p class="hcard__caption"><span class="hcard__role">Secretary for Logistics</span><span class="hcard__name">Ana Victoria Corona Neumaier</span></p>
          </li>
      </ul>
    </section>

    <!-- 3. Our Mission: solo texto, centrado -->
    <section class="mission" aria-labelledby="mission-title">
      <div class="about__wrap">
        <h2 id="mission-title" class="title">Our Mission</h2>
        <p class="mission__text">MUNIO seeks to transform the world through youth by fostering debate, discipline, empathy and teamwork. Through simulated United Nations debates, delegates raise awareness about global challenges and propose solutions. In this way, MUNIO goes beyond academics and inspires future generations.</p>
      </div>
    </section>

    <!-- 4. Sub-High Commands: carrusel -->
    <section class="subhc" aria-labelledby="subhc-title" data-carousel>
      <div class="about__wrap">
        <div class="subhc__head">
          <h2 id="subhc-title" class="title">Sub-High Commands</h2>
        </div>
        <div class="subhc__stage">
        <ul class="subhc__track" tabindex="0" aria-label="Sub-High Commands, scrollable">
        <li class="slide" aria-label="1 of 5">
          <img class="slide__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23DDE1F0'/%3E%3Ctext x='400.0' y='500.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3EDesign photo%3C/text%3E%3C/svg%3E" alt="Design team (placeholder photo)" width="800" height="1000" loading="lazy" decoding="async">
          <div class="slide__body">
            <h3 class="slide__team">Design</h3>
            <p class="slide__name">Alejandro González Pérez, Isabel Garcias Salmones Jean and Damián Anaya Sosa</p>
            <p class="slide__text">Builds the visual identity of the model: posters, social media, the website and everything delegates see during the three days.</p>
          </div>
        </li>
        <li class="slide" aria-label="2 of 5">
          <img class="slide__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23DDE1F0'/%3E%3Ctext x='400.0' y='500.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3ETreasury photo%3C/text%3E%3C/svg%3E" alt="Treasury team (placeholder photo)" width="800" height="1000" loading="lazy" decoding="async">
          <div class="slide__body">
            <h3 class="slide__team">Special Events</h3>
            <p class="slide__name">Elena Dionne Murillo and Valeria Cid Meléndez</p>
            <p class="slide__text">Designs the moments between debates: the opening ceremony, socials and every activity that makes the model memorable.</p>
          </div>
        </li>
        <li class="slide" aria-label="3 of 5">
          <img class="slide__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23DDE1F0'/%3E%3Ctext x='400.0' y='500.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3EStaff photo%3C/text%3E%3C/svg%3E" alt="Staff team (placeholder photo)" width="800" height="1000" loading="lazy" decoding="async">
          <div class="slide__body">
            <h3 class="slide__team">Foreign Affairs</h3>
            <p class="slide__name">Ana Camila Medellin Cortina and Carlos Solís Valderrábano</p>
            <p class="slide__text">Connects MUNIO with other schools, delegations and guests, and handles invitations, protocol and outside communication.</p>
          </div>
        </li>
        <li class="slide" aria-label="4 of 5">
          <img class="slide__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23DDE1F0'/%3E%3Ctext x='400.0' y='500.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3EForeign Affairs photo%3C/text%3E%3C/svg%3E" alt="Foreign Affairs team (placeholder photo)" width="800" height="1000" loading="lazy" decoding="async">
          <div class="slide__body">
            <h3 class="slide__team">Staff</h3>
            <p class="slide__name">Loretta Moro Barba and Rafael Muñozcano Garrido</p>
            <p class="slide__text">Runs the logistics on the ground: rooms, schedules and materials, and manage the staff team that supports chairs and delegates from the first session to the closing.</p>
          </div>
        </li>
        <li class="slide" aria-label="5 of 5">
          <img class="slide__photo" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Crect width='800' height='1000' fill='%23DDE1F0'/%3E%3Ctext x='400.0' y='500.0' text-anchor='middle' font-family='serif' font-size='48' fill='%23151B4F'%3ESpecial Events photo%3C/text%3E%3C/svg%3E" alt="Special Events team (placeholder photo)" width="800" height="1000" loading="lazy" decoding="async">
          <div class="slide__body">
            <h3 class="slide__team">Treasury</h3>
            <p class="slide__name">Natalia García Rubio and José Agustin Carrera Vega</p>
            <p class="slide__text">Plans the budget, manages registration fees and sponsorships, and makes sure every peso of the event is accounted for.</p>
          </div>
        </li>
        </ul>
        <div class="subhc__controls">
          <div class="subhc__btns">
            <button class="subhc__btn" type="button" data-prev aria-label="Previous slide"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg></button>
            <button class="subhc__btn" type="button" data-next aria-label="Next slide"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg></button>
          </div>
        </div>
        </div>
      </div>
    </section>

  </main>

  <div data-include="shared/components/footer.html" class="footer-slot"></div>
</body>
</html>

**CSS:**
/* pages/about-us/about-us.css
   Estilos exclusivos de About Us. Solo tokens de styles/variables.css.
   Reglas de M_17_Design.md sección 8: sin degradados, sin emojis, sin 3 tarjetas iguales,
   sin etiquetas sobre titulares, sin animaciones atadas al scroll. Fuentes: var(--font-serif) / var(--font-sans). */

.about { font-family: var(--font-serif); color: var(--munio-navy); }
.about__wrap { inline-size: min(100% - 2 * var(--gutter), var(--max-w)); margin-inline: auto; }
.about p { margin: 0; line-height: 1.65; }
.about img { display: block; inline-size: 100%; object-fit: cover; border-radius: var(--radius-btn); }
.title { margin: 0 0 1rem; font: 400 clamp(1.875rem, 4.5vw, 3rem)/1.1 var(--font-serif); }

/* ---------- 1. What is MUNIO (titular centrado; abajo texto a la izquierda y foto a la derecha) ---------- */
.intro { padding-block: clamp(1.25rem, 3vw, 2.5rem); background: rgb(21 27 79 / 0.05); }
.intro__title { margin: 0 0 clamp(1.5rem, 4vw, 2.5rem); font: 400 clamp(2.75rem, 7vw, 4.75rem)/1.05 var(--font-serif); letter-spacing: -0.01em; text-align: center; }
.intro__grid { display: grid; gap: 1.75rem; align-items: center; }
.intro__text { max-inline-size: 36rem; font-size: clamp(1.0625rem, 1.8vw, 1.25rem); color: var(--munio-muted); text-align: start; }
.intro__photo { aspect-ratio: 16 / 9; block-size: auto; }
@media (min-width: 48rem) {
  .intro__grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(2rem, 5vw, 4.5rem); }
}

/* ---------- 2. High Commands ---------- */
.leaders { padding-block: clamp(3rem, 8vw, 5.5rem); }
.leaders .title { margin-block-end: clamp(1.25rem, 3vw, 2rem); }

/* Portada de video (izquierda) + texto de bienvenida (derecha) */
.leaders__intro { display: grid; gap: 1.5rem; align-items: center; margin-block-end: clamp(2rem, 5vw, 3.5rem); }
.hcover { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 0.125rem; background: var(--munio-navy); }
.hcover__img { position: absolute; inset: 0; block-size: 100%; border-radius: 0; }
.hcover video { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; background: var(--munio-navy); }
.hcover::after { content: ""; position: absolute; inset: 0; background: rgb(21 27 79 / 0.25); pointer-events: none; }
.hcover__play {
  position: absolute; z-index: 1; inset: 0; margin: auto; display: grid; place-items: center;
  inline-size: 7rem; block-size: 7rem; padding: 0 0 0 0.4rem; border: 0; background: none;
  color: var(--munio-paper); cursor: pointer; transition: color 0.2s ease;
}
.hcover__play svg { inline-size: 6rem; block-size: 6rem; }
.hcover__play:hover { color: var(--munio-navy); }
.hcover__play:focus-visible { outline: 2px solid var(--munio-paper); outline-offset: 2px; }
.hcover__note { position: absolute; z-index: 1; inset-inline: 0; inset-block-end: 0; padding: 0.75rem 1rem; background: var(--munio-navy); color: var(--munio-paper); text-align: center; }
.leaders__welcome { display: grid; gap: 1rem; max-inline-size: 34rem; font-size: clamp(1.1875rem, 2vw, 1.5rem); line-height: 1.6; }
@media (min-width: 48rem) {
  .leaders__intro { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(2rem, 5vw, 4rem); }
}

/* 3 fotos 2:3: puesto y nombre dentro de la imagen; al pasar el cursor, foco o toque aparece la información.
   Capa de color sólido (sin degradado) para que las letras se lean sobre cualquier foto */
/* Fotos de los High Commands (proporción 6:7, esquinas apenas redondeadas).
   Nombre y puesto dentro de la imagen, sin fondo ni capa. Color de las letras: cambia solo --hc-text
   (azul MUNIO: var(--munio-navy) | negro: #000 | blanco: var(--munio-paper)).
   Móvil: una debajo de otra (feed); la información se abre con un toque */
.hcards { --hc-text: var(--munio-navy); display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
.hcard { position: relative; aspect-ratio: 6 / 7; overflow: hidden; border-radius: 0.125rem; cursor: pointer; }
.hcard img { position: absolute; inset: 0; block-size: 100%; border-radius: 0; }
.hcard:focus-visible { outline: 2px solid var(--munio-navy); outline-offset: 3px; }

.hcard__caption { position: absolute; z-index: 2; inset-inline: 0; inset-block-end: 0; display: grid; gap: 0.2rem; padding: 1.5rem; color: var(--hc-text); transition: color 0.3s ease; }
.hcard__name { order: 1; font: 400 clamp(1.375rem, 2.2vw, 1.625rem)/1.2 var(--font-serif); }   /* nombre primero, puesto después (sin importar el orden del HTML) */
.hcard__role { order: 2; font: 400 1rem/1.3 var(--font-sans); }

/* Información: capa de color sólido que aparece con hover (escritorio), toque (móvil) o teclado; letras claras sobre la capa */
.hcard__info {
  position: absolute; z-index: 1; inset: 0; display: flex; align-items: center; padding: 1.5rem 1.5rem 6rem;
  background: rgb(21 27 79 / 0.94); color: var(--munio-paper); opacity: 0; transition: opacity 0.3s ease;
}
.hcard__info p { font-size: 1.0625rem; line-height: 1.55; }
.hcard.is-open .hcard__info, .hcard:focus-visible .hcard__info { opacity: 1; }   /* el clic con mouse no la deja abierta */
.hcard.is-open .hcard__caption, .hcard:focus-visible .hcard__caption { color: var(--munio-paper); }

/* Escritorio: 3 en fila, el Secretary General (1.º en la jerarquía) en medio */
@media (min-width: 48rem) {
  .hcards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .hcard { cursor: default; }
  .hcard:nth-child(1) { order: 2; }
  .hcard:nth-child(2) { order: 1; }
  .hcard:nth-child(3) { order: 3; }
  .hcard__info p { font-size: clamp(0.9375rem, 1.3vw, 1.0625rem); }
}
@media (hover: hover) {
  .hcard:hover .hcard__info { opacity: 1; }
  .hcard:hover .hcard__caption { color: var(--munio-paper); }
}

/* ---------- 3. Our Mission (solo texto, centrado) ---------- */
.mission { padding-block: clamp(3.5rem, 9vw, 7rem); background: rgb(21 27 79 / 0.05); text-align: center; }
.about .mission__text { max-inline-size: 44rem; margin-inline: auto; font-size: clamp(1.125rem, 2vw, 1.375rem); line-height: 1.7; }

/* ---------- 4. Sub-High Commands (carrusel) ---------- */
.subhc { padding-block: clamp(3.5rem, 9vw, 6.5rem); }
.subhc__head { margin-block-end: clamp(2rem, 5vw, 3.5rem); max-inline-size: 36rem; }
.subhc__head p { color: var(--munio-muted); font-size: 1.0625rem; }

.subhc__stage { position: relative; }
.subhc__track {
  display: flex; gap: 0.75rem; margin: 0; padding: 0; list-style: none;
  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain;
}
.subhc__track::-webkit-scrollbar { display: none; }
.subhc__track:focus-visible { outline: 2px solid var(--munio-navy); outline-offset: 4px; }

/* Móvil: una slide completa y la mitad de la siguiente (ancho = (contenedor - gap) / 1.5); imagen arriba y debajo los nombres */
.slide { flex: 0 0 calc((100% - 0.75rem) / 1.5); display: grid; gap: 0.6rem; align-content: start; scroll-snap-align: start; }
.slide__photo { aspect-ratio: 4 / 5; block-size: auto; }
.slide__team { margin: 0; font: 400 1.125rem/1.15 var(--font-serif); }
.slide__name { margin-block-start: 0.15rem; font-size: 0.875rem; font-style: italic; color: var(--munio-muted); }
.slide__text { display: none; }

/* Escritorio: 2 slides a la vez; cada slide = imagen a la izquierda, texto a la derecha */
@media (min-width: 48rem) {
  .subhc__track { gap: 2.5rem; }
  .slide { flex-basis: calc((100% - 2.5rem) / 2); grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 1.5rem; align-items: end; }
  .slide__team { font-size: clamp(1.5rem, 2.4vw, 2rem); }
  .slide__name { font-size: 1.0625rem; }
  .slide__text { display: block; margin-block-start: 0.9rem; padding-block-start: 0.9rem; border-block-start: 1px solid var(--munio-line); font-size: 1rem; color: var(--munio-muted); }
}

/* Flechas. Móvil: ligeras, a los costados y centradas con las imágenes (ancho de slide = (100vw - 2 gutters - gap) / 1.5; alto de imagen = ancho × 1.25) */
.subhc__controls { position: absolute; inset-block-start: calc((100vw - 2 * var(--gutter) - 0.75rem) / 1.5 * 0.625 - 1.125rem); inset-inline: 0; block-size: 0; pointer-events: none; }
.subhc__btns { display: block; }
.subhc__btn { position: absolute; display: grid; place-items: center; inline-size: 2.25rem; block-size: 2.25rem; padding: 0; border: 0; border-radius: var(--radius-btn); background: rgb(253 252 249 / 0.85); color: var(--munio-navy); cursor: pointer; pointer-events: auto; }
.subhc__btn[data-prev] { inset-inline-start: 0.25rem; }
.subhc__btn[data-next] { inset-inline-end: 0.25rem; }
.subhc__btn svg { inline-size: 1.25rem; block-size: 1.25rem; }
.subhc__btn:focus-visible { outline: 2px solid var(--munio-navy); outline-offset: 2px; }
.subhc__btn:disabled { opacity: 0; pointer-events: none; }

/* Escritorio: flechas con contorno, debajo del carrusel, a la derecha */
@media (min-width: 48rem) {
  .subhc__controls { position: static; display: flex; justify-content: flex-end; block-size: auto; margin-block-start: clamp(1.25rem, 3vw, 2rem); pointer-events: auto; }
  .subhc__btns { display: flex; gap: 0.5rem; }
  .subhc__btn { position: static; inline-size: 2.75rem; block-size: 2.75rem; border: 1px solid var(--munio-navy); background: transparent; }
  .subhc__btn svg { inline-size: 1.5rem; block-size: 1.5rem; }
  .subhc__btn:hover:not(:disabled) { background: var(--munio-navy); color: var(--munio-paper); }
  .subhc__btn:disabled { opacity: 0.35; }
}

@media (prefers-reduced-motion: reduce) {
  .hcard__info, .hcard__caption { transition: none; }
}