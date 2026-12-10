# MUNIO 17 - Design System & Brand Guidelines

> **Proyecto:** Sitio web de MUNIO 17 (Modelo de las Naciones Unidas del Instituto Oriente, Puebla, 17ª edición)
> **Cliente:** Estudiantes organizadores del modelo
> **Propósito de este documento:** Fuente de verdad (design system y contexto maestro) para alimentar a otras IAs y desarrolladores en fases futuras. Leído junto con `architecture.md`, debe bastar para construir una subpágina nueva con la misma identidad.
> **Estado:** Home, Header, Footer, página de mantenimiento, error 404, About Us, Gallery y Committees publicados (About Us, Gallery y Committees con contenido placeholder). How to MUN, Register y Sign In: parte se trabajó en otra conversación y su estado real no está registrado aquí; al unir los documentos, actualizar esta línea, la sección 6 y la 5.
> **Última actualización:** 7 de diciembre de 2026
> **Versión:** 1.8
> **Nota sobre colores:** Los HEX del logo son estimaciones visuales sobre imágenes aplanadas. Verificar con el archivo vectorial original antes de producción.

---

## 0. Resumen en 60 segundos (para quien construya una página nueva)

- **Idea:** un periódico diplomático, pero **sobrio y moderno**: fondo casi blanco, tinta azul marino, filetes finos, mucho aire. Lo "periódico" vive en la tipografía serif, los filetes y la jerarquía, **no** en texturas ni en adornos.
- **Colores:** `#FDFCF9` (fondo), `#151B4F` (tinta/acento), `#4B5078` (texto secundario), filete `rgb(21 27 79 / .32)`. Sin rojo, sin degradados, sin sombras pesadas.
- **Tipografía:** Libre Caslon Text (titulares y cuerpo) + Inter (menú, botones, etiquetas, enlaces, footer). Máximo 3 familias; blackletter solo opcional en mastheads. Se probó otra sans (Hanken Grotesk) y se rechazó: se mantiene Inter.
- **Forma:** esquinas casi rectas (botones `0.25rem`, fotos y tarjetas `0.125rem`), filetes de 1 px, nada de píldoras.
- **Videos:** una portada con icono de play que abre el video en YouTube en una pestaña nueva (`.vcover`). Los videos llevan música y YouTube no permite incrustarlos.
- **Copy del sitio:** en inglés.
- **No hacer:** etiquetas pequeñas en mayúsculas sobre los títulos ("eyebrow/kicker"), emojis, degradados, texturas de papel, recolorear el logo, más de 3 familias, animaciones atadas al scroll, tres tarjetas idénticas en una fila fija, `!important`. Ver sección 8.
- **Alineación:** los títulos y textos van a la izquierda, con excepciones deliberadas y puntuales (el título de "What is MUNIO" y el texto de "Our Mission" en About Us van centrados; en móvil, el título y el logo del hero de Committees).
- **Técnica:** HTML → CSS → JS mínimo; rutas relativas; `data-root` correcto; el JS de página va en la carpeta de su página; ver `architecture.md` sección 11.

---

## 1. Concepto y Temática Central

### 1.1 Contexto del evento
- **Evento:** MUNIO 17, Modelo de las Naciones Unidas del Instituto Oriente (preparatoria, Puebla, México), 17ª edición.
- **Contexto del copy:** regresa tras cinco años; fechas en el hero: "Puebla, Mexico · Feb 8th, 9th & 10th" (2027, a confirmar con el cliente).
- **Audiencia:** estudiantes de preparatoria de distintas instituciones.
- **Idioma:** el sitio se escribe en **inglés**. Los pósters de referencia mezclan español e inglés.

### 1.2 Concepto central
**"Edición de prensa diplomática"**: el evento se comunica como un periódico ("Munio News", "Breaking News", "Special Edition") con titulares, columnas, filetes y fichas de corresponsales. Une el mundo ONU (diplomacia y prensa) con una identidad editorial, solemne y reconocible. En el sitio esa idea se traduce a un lenguaje **limpio y contemporáneo** (sección 2), no a una imitación literal de papel impreso.

### 1.3 Lema y valores
- **Lema oficial:** "Together for a stronger tomorrow"
- **Valores (banda de About Us):** Leadership · Diplomacy · Teamwork · Change
- **Mensaje de fondo:** la juventud se une para analizar, proponer y transformar el mundo.
- **Eslóganes secundarios:** "Prepárate para vivir una experiencia única"; "Enjoy the moment. This day only happens once a year."
- **Temática oficial de la edición:** _[pendiente]_

### 1.4 Tono y voz
- Formal pero cercano, inspiracional, en segunda persona.
- Vocabulario: debate, diplomacia, trabajo en equipo, desafíos globales, voz de la juventud.
- Biografías de delegados en primera persona, breves y positivas.
- Frases cortas; titulares que dicen algo ("Confidently move forward with smart answers" es el tipo de tono del wireframe de FAQ).

### 1.5 Pilares de marca
1. Diplomacia y debate
2. Juventud con voz propia
3. Aprendizaje y trabajo en equipo
4. Tradición editorial (prensa) como lenguaje visual

---

## 2. Dirección de Arte y Estética Visual

### 2.1 Jerarquía de referencias
1. **El logo "MUNIO XVII" y sus colores** (indicación del cliente): es lo más importante de la identidad.
2. **Reporter y The New Yorker** (referencias web): definen la **capa visual del sitio** (limpieza, tipografía, header, hero, filetes).
3. **Los pósters en blanco y negro (Imágenes 1 y 2)** y **las fichas de About Us y Committees**: aportan **espíritu editorial, estructura y lenguaje de periódico**, no color ni textura en el sitio web.
4. **MUNIO 16th**: solo contenido y código; **nunca** estilo.
5. **Referencias de interfaz para About Us y Gallery** (sección 4.5) y **wireframes de Committees** (sección 4.6): aportan patrones de layout; siempre se adaptan a esta identidad (sin degradados, sin píldoras, sin brillos).

### 2.2 Paleta (implementada en `styles/variables.css`)

| Token | HEX | Uso |
|-------|-----|-----|
| `--munio-navy` | `#151B4F` | Tinta: texto, filetes oscuros, botones, footer (fondo), celdas de texto del bento, card de sección activa, acentos |
| `--munio-paper` | `#FDFCF9` | Fondo de todas las páginas (casi blanco cálido, sin textura) |
| `--munio-muted` | `#4B5078` | Texto secundario, bajadas, metadatos |
| `--munio-line` | `rgb(21 27 79 / 0.32)` | Filetes finos (1 px) |
| Tinte plano | `rgb(21 27 79 / 0.05)` | Fondo de secciones destacadas (Intro y Mission de About Us); `0.08` en recuadros de foto sin cargar |
| Placeholder | `#DDE1F0` / `#E6E8F2` y variantes cercanas | Fondos de imágenes provisionales (SVG integrados, con un texto centrado: `LOGO MUNIO`, `CHAIR PHOTO`, `LOGO`, `Video cover`, nombre de la foto) |
| Texto invertido | `#FFFFFF` / paper | Sobre el footer azul marino, botones rellenos y celdas navy |

- Los colores vivos de las fotos (naranja, amarillo, rojo) vienen del entorno fotografiado, **no** son paleta de marca.
- **No** hay acento rojo (el de Reporter y The New Yorker no se toma). El énfasis se logra con peso, tamaño y espacio.
- **Contraste:** azul marino sobre `#FDFCF9` supera AA con holgura; `--munio-muted` solo para texto no esencial y de tamaño legible (≥ 1rem).
- **Colores de las fichas originales (pergamino `#E6D9C6`, plata `#DAD6D3`, crema `#F4ECDD`, carbón `#3B332B`)**: se conservan como **referencia** para cuando el cliente pida una página con tratamiento de ficha. No están en tokens y **no** se usan por defecto.
- **Variables locales de color de texto sobre fotos:** `--hc-text` (tarjetas de High Command), `--gl-text` (tarjetas de Gallery) y `--cm-text` (fotos pequeñas de Committees), hoy en azul marino. Se cambian en un solo lugar (`#000` o `var(--munio-paper)`) cuando haya fotos reales.

```css
:root {
  --munio-navy:  #151B4F;
  --munio-paper: #FDFCF9;
  --munio-muted: #4B5078;
  --munio-line:  rgb(21 27 79 / 0.32);
  --font-serif:  "Libre Caslon Text", Georgia, "Times New Roman", serif;
  --font-sans:   "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --gutter:      clamp(1rem, 4vw, 2rem);
  --max-w:       75rem;
  --header-h:    4.25rem;           /* 4.75rem desde 56rem */
  --header-offset: calc(var(--header-h) + 1px);
  --radius-btn:  0.25rem;           /* en shared/css/components.css */
}
```

### 2.3 Tipografía

**Restricción del cliente: máximo 3 familias.** Decisión vigente:

| Rol | Familia | Se usa en |
|-----|---------|-----------|
| Titulares y cuerpo | **Libre Caslon Text** (regular y cursiva) | `h1`–`h3`, párrafos, bajadas, citas, preguntas del FAQ, títulos de sección, títulos de tarjetas, títulos y descripciones de topics |
| Interfaz | **Inter** (400–600) | Menú, botones, enlaces del header y footer, metadatos, fechas, subtítulos de tarjetas, texto pequeño de celdas, cards de sección y nombres de la mesa en Committees |
| Masthead (opcional) | Blackletter (UnifrakturCook o similar) | **Solo** cabeceras tipo periódico, si el cliente lo pide. No usar en texto largo |

- La sans condensada de los pósters (Anton/League Gothic/Bebas) se **pospone**: no está en el sitio.
- **Decisión (nov 2026):** se probó reemplazar Inter por Hanken Grotesk; el cliente lo rechazó porque quita el aire de periódico. Se revirtió: Libre Caslon + Inter es la definitiva.
- Carga: un solo `<link>` a Google Fonts con `Inter:wght@400..600` y `Libre+Caslon+Text:ital,wght@0,400;1,400` y `display=swap`.
- Escala fluida con `clamp()`; el h1 del hero de Home es el elemento más grande de la página. Los h1 de subpáginas son más pequeños (Gallery: `clamp(2rem, 4vw, 3rem)`, para titulares largos como "Moments & Smiles").
- **Patrones de la serif:** titulares en mayúsculas o frase normal según el bloque; cursiva para bajadas y eslóganes; versalitas/mayúsculas con tracking amplio solo en bandas decorativas (valores, idioma), **nunca** como etiqueta sobre un título.
- Títulos largos: `text-wrap: balance` para evitar una palabra suelta en la última línea.

### 2.4 Estilo gráfico (lenguaje visual implementado)

- **Filetes finos** de 1 px (`--munio-line`) para separar bloques; el header lleva un filete inferior. Es el recurso "periódico" más importante.
- **Alineación a la izquierda** en títulos y textos, con las excepciones deliberadas indicadas en la sección 0.
- **Aire:** secciones con mucho padding vertical; contenido en `max-width: 75rem` con `--gutter`.
- **Fotos:** a color, esquinas casi rectas (`0.125rem`), sin marcos ni sombras; proporciones fijas (3:2, 4:3, 4:5, 3:4, 6:7, 16:9) con `aspect-ratio` y `object-fit: cover`.
- **Texto sobre foto sin placa:** en las tarjetas de High Command, de Gallery y las fotos pequeñas de Committees el texto va **dentro de la imagen, sin fondo opaco ni degradado**, con color controlado por `--hc-text` / `--gl-text` / `--cm-text`. Hay que revisar el contraste cuando entren fotos reales.
- **Capas planas permitidas (no son degradados):** tinte `rgb(21 27 79 / 0.05)` de fondo en secciones, sombreado plano `0.25` sobre las portadas de video, y la capa navy `0.94` que aparece sobre una tarjeta de High Command para mostrar su descripción.
- **Botones:** rectángulo casi recto (`--radius-btn: 0.25rem`). Primario relleno azul marino; el secundario con contorno todavía está en píldora (999px) y **debe actualizarse** a `--radius-btn`.
- **Sin sombras, sin degradados, sin texturas, sin iconografía decorativa.** Iconos solo funcionales y siempre SVG en línea (redes sociales, lupa, "+", flechas del carrusel, botón de play). **Nunca emojis.** El triángulo de play tiene las esquinas redondeadas y no lleva círculo alrededor.
- **Movimiento:** discreto y siempre con `prefers-reduced-motion`. Existen: acordeón del FAQ, marquesinas (sponsors, banderas), un leve zoom al pasar el mouse sobre las tarjetas de Gallery y los logos de Committees, y el cambio de color del icono de play. **Prohibido** todo lo que se active con el scroll (ver sección 8).
- **Sin "eyebrow":** el cliente no quiere etiquetas pequeñas en mayúsculas sobre los títulos. Quedan algunas heredadas en Home (`card__meta`) que pueden retirarse.
Las tarjetas de recursos de How to MUN usan esquina de 0.5rem (--res-radius), decisión del desarrollador, para no verse tan planas.
### 2.5 Logo y emblemas
- **Logo principal "MUNIO XVII":** letras altas y condensadas con cortes internos (art déco), arco de globo con meridianos, rayos de sol, corona de laurel y "XVII" en serif. Azul marino. Posible acento en la U ("MÚNIO"): **verificar con el original**.
- **Emblema compacto** con laurel (playeras, Imagen 2). **Emblema por comité**: circular, laurel y globo + imagen + "[COMITÉ] MUNIO" (p. ej. "UNICEF MUNIO"). En Committees, el logo de cada comité se muestra en su foto pequeña y se descarga con el botón Logo (para los Position Papers).
- En el sitio hoy: `logo-16.png` provisional en el header; versión blanca en el footer (fondo azul marino); el hero de Committees muestra un placeholder `LOGO MUNIO`.
- **Reglas:** nunca recolorear (salvo la versión blanca oficial sobre azul marino); respetar espacio libre; usar SVG cuando exista; el logo del header lleva al Home.
- **Material pendiente del cliente:** logo completo, logo completo en blanco y logo solo letras, en SVG, PDF vectorial o PNG transparente de 2000 px o más.

### 2.6 Estilo fotográfico
- **Sitio (nuevo):** fotografía a color, natural, de eventos y delegados; recortes uniformes por sección. Sin tratamiento blanco y negro (queda como recurso de los pósters).
- **Committees (Imagen 4):** grupo a color con traje formal, enmarcado en blanco amplio en la ficha original. En el sitio, la foto de la mesa de cada comité (3 personas) es 3:2.
- **About Us (Imagen 3):** retrato vertical, fondo neutro, marco crema en la ficha original.
- **High Command (About Us):** retratos verticales de cuerpo medio con fondo limpio, uno por persona. **Sub-High Command:** retratos verticales, uno por área.
- **Gallery:** portada vertical 3:4 por cada día del modelo; fotos del equipo y del modelo en celdas de proporciones variadas.
- **Peso:** WebP/JPG ~1600 px, 100–300 KB. Placeholders SVG mientras no haya fotos reales.
- **Formato que entrega el cliente:** JPG o PNG originales, mínimo 1600 px por el lado largo (2400 px para portadas), nunca por WhatsApp normal (comprime); nombres en minúsculas con guiones (`secretary-general.jpg`, `secretary-for-committees.jpg`, `secretary-for-logistics.jpg`, `design.jpg`, `treasury.jpg`, `staff.jpg`, `foreign-affairs.jpg`, `special-events.jpg`).
- **Video:** MP4 1080p subido a YouTube como "No listado" y se comparte solo el link. En el sitio se muestra como **portada con icono de play que abre YouTube** (`.vcover`), no incrustado: los videos llevan música y YouTube bloquea los embeds. La portada puede ser un placeholder, una imagen del repo o la miniatura de YouTube. Google Drive solo sirve para que el cliente entregue archivos.

### 2.7 Header, Hero y secciones (implementado)

**Header (sticky):** logo (Home) a la izquierda · Gallery · How to MUN · About Us · Committees al centro, **separados por puntos "·"** · lupa + botón Sign In a la derecha · filete fino inferior. Sans (Inter) pequeña. Menú móvil con `popover` nativo; en el menú móvil van también Instagram y TikTok (icono + `@munio.official`). La página actual se marca con `aria-current` (subrayado discreto); en la página de mantenimiento ninguna se subraya.

**Hero de Home:** imagen a la izquierda (3:2, hoy placeholder) y bloque de texto a la derecha centrado verticalmente: titular serif, byline con lugar y fechas, bajada breve; filete inferior. Inspirado en The New Yorker. Hay una banda de redes sociales (Follow us) grande en laptop. **No tiene video ni JavaScript** (se descartó en dic 2026).

**Secciones de Home, en orden:**
1. Hero.
2. Franja de redes (Instagram y TikTok).
3. **More about our model:** título a la izquierda, grilla editorial de tarjetas (en laptop mezcla tamaños; en teléfono 1-2-2). Inspirada en la maqueta de revista polaca y en "Top News" de Reporter.
4. **Register CTA:** texto + botón centrado, sin foto.
5. **Mission / Vision:** dos columnas, 3 oraciones cada una.
6. **FAQs:** título y texto a la izquierda, acordeón a la derecha con "+" que gira a "×", animación suave en CSS.
7. **Our sponsors:** título grande y marquesina de **9 logos en 3 niveles de patrocinio, mostrados por tamaño**: posiciones 1, 4, 7 los más grandes; 2, 5, 8 medianos; 3, 6, 9 los más chicos (variables `--logo-lg: 4rem`, `--logo-md: 3rem`, `--logo-sm: 2rem` al inicio de `.sponsors`). El nivel lo marca la posición (`:nth-child(3n + 1)` y `3n + 2`), así que cada grupo debe tener siempre un múltiplo de 3 logos (el segundo grupo es la copia `aria-hidden` del primero). Los logos se centran verticalmente; la marquesina dura 70 s.
8. Footer.

**Footer:** fondo azul marino, partido en dos mitades (MUNIO: logo blanco, Instagram, TikTok, aviso de privacidad | Instituto Oriente: logo, Instagram, Facebook, aviso de privacidad); iconos sin círculo; menos alto en laptop; en teléfono, más ancho y menos alto. Misma tipografía sans del sitio.

**Maintenance:** header y footer normales; fila de 20 banderas que se desplaza a la derecha, texto centrado con redes y botón "Motion to continue browsing", segunda fila de banderas que se desplaza a la izquierda; el footer queda debajo del primer pantallazo.

**Error 404:** texto a la izquierda y ilustración/foto a la derecha (en teléfono: texto primero, imagen al 85 %); mismo botón; sin "ERROR 404" en etiqueta.

**About Us (construida, contenido placeholder):** se construyó a partir de un wireframe del desarrollador y de una referencia de carrusel (sección 4.5), no con las fichas de pergamino de la Imagen 3. Secciones, en orden:
1. **What is MUNIO:** título centrado, debajo texto a la izquierda y foto 16:9 a la derecha; fondo con tinte plano `0.05`.
2. **High Commands:** título "High Commands" sin bajada. A la izquierda, una **portada de video 16:9** (`.vcover`): imagen con un icono de play grande centrado (triángulo de esquinas redondeadas, sin círculo, color paper) y sombreado plano `0.25`; al pulsarla **se abre el video en YouTube** en una pestaña nueva (sin reproductor incrustado, sin aviso). A su lado, el texto de bienvenida ("We are the MUNIO's High Commands, we lead the model..."). Debajo, **3 tarjetas** de proporción 6:7 con nombre y cargo dentro de la foto, sin fondo; al pasar el mouse, al enfocar con teclado o al tocar en móvil aparece una capa navy con la descripción (un clic de mouse no la deja abierta). Jerarquía: 1 Secretary General, 2 Secretary for Committees, 3 Secretary for Logistics. En escritorio el Secretary General va en el centro; en móvil las tarjetas se apilan en orden de jerarquía, como un feed.
3. **Our Mission:** solo texto centrado (ancho máximo 44rem), fondo con tinte plano `0.05`. No hay Vision.
4. **Sub-High Commands:** carrusel de **6 tarjetas** con `scroll-snap`: la primera es el **video** (portada `.vcover` que abre YouTube) y después Design, Special Events, Foreign Affairs, Staff y Treasury. Cada tarjeta de equipo = foto 4:5 + nombre del equipo, integrantes y, en tablet y escritorio, descripción.
   - **Teléfono:** una tarjeta y media (se ve la mitad de la siguiente), flechas claras sobre las imágenes; el video **no es una tarjeta**: va como portada de ancho completo arriba del carrusel.
   - **Tablet (desde 48rem):** una tarjeta a la vez (ancho máximo 44rem) y se asoma la siguiente; foto a la izquierda y texto a la derecha, sin que el texto se apriete. Botones con contorno abajo a la derecha.
   - **Escritorio (desde 80rem):** dos tarjetas a la vez.
   - Todas las tarjetas miden lo mismo (la de la más alta) y su fila ocupa ese alto: las fotos y los títulos quedan al mismo nivel. La portada de la tarjeta de video mide lo mismo que las fotos (cálculo con `cqw` en el CSS, comentado; si cambian los gaps o las columnas hay que ajustarlo).
   - Sin barra de progreso ni numeración.

Nombres y fotos son placeholders ("Full Name One/Two/Three", bloques SVG), salvo los nombres reales de los High Command y de los equipos ya entregados.

**Gallery (construida, contenido placeholder):** una sola portada seguida de un bloque de contenido; no son dos heros apilados.
1. **Portada** (en escritorio ocupa el 75 % de la pantalla contando el header): a la izquierda el título (será "Moments & Smiles") y una bajada breve; a la derecha, un carrusel horizontal de **8 tarjetas** 3:4, una por día o evento, que sangra hasta el borde derecho. Cada tarjeta lleva solo dos textos dentro de la foto, sin placa: título y, debajo, subtítulo con fecha y cantidad de fotos. Cada una enlaza a la carpeta de fotos de ese día (`href="#"` por ahora). Scroll horizontal normal (rueda/trackpad, dedo, arrastre con mouse); **sin flechas y sin scroll infinito**.
2. **Thanks to our staff and Photography team:** título en una sola línea (con `text-wrap: balance`) y un **bento grid** de 8 celdas (4 columnas × 3 filas en escritorio, 2 columnas en móvil):
   ```
   a a b c
   d e f c
   h h f g
   ```
   Celdas de foto (a, c, e, f, g) y tres celdas navy planas con texto: Photography (b), Acknowledgments con lista de nombres (d) y Video team (h). Filas de `clamp(9rem, 12vw, 11rem)`. La sección mide cerca del 70 % de lo que medía en su primera versión. Con la portada al 75 %, el título y el inicio del bento asoman bajo el pliegue.

**Committees (construida, contenido placeholder):** 13 comités en 4 secciones. Se construyó a partir de 3 wireframes del desarrollador (sección 4.6).
1. **Hero:** título "Committees", texto de ~4 líneas y logo MUNIO (placeholder `LOGO MUNIO`). En escritorio: logo a la izquierda (columnas 2fr/3fr, más grande y desplazado a la derecha) y título y texto a la derecha, centrados verticalmente; hero + cards llenan el primer pantallazo. En móvil: título centrado, debajo el logo centrado y luego el texto.
2. **Cards de sección (4):** Main Organs (4 comités), Cmts. in English (5), Comités en Español (3), Comités en Français (1). Rectángulos de contorno de 1 px; la card activa va en azul marino con texto paper. El contador "X committees" solo se ve en escritorio. En escritorio, el filete bajo las cards lo dibuja cada card y **queda abierto justo debajo de la activa**. **Al cargar ninguna card está activa**: el escenario muestra el video de presentación de las mesas. Pulsar otra vez la card activa regresa al video.
3. **Escenario** (el bloque bajo las cards): en **escritorio mide siempre lo mismo**, 2/3 de la altura de la pantalla (`max(66.667svh, 30rem)`), sin importar la sección ni el número de comités; solo la lista de topics tiene scroll interno si no cabe. En **móvil** crece con su contenido (solo hay el scroll normal de la página). Contenido:
   - **Video inicial:** portada `.vcover` que llena el bloque (mismo alto que un comité) y abre el video en YouTube.
   - **No hay una vista de cuadrícula de comités.** Al elegir una sección se muestra **un comité al azar** (distinto del actual a partir de la segunda visita) directamente en formato detalle.
   - **Detalle (escritorio):** a la izquierda, la foto de la mesa (`CHAIR PHOTO`, 3:2; su ancho es la variable `--main-photo-w`, alto = ancho / 1.5), a su derecha el nombre completo y los nombres de la mesa (3 personas), y debajo los topics (título, descripción de 2 renglones y a la derecha los botones **Background** y **Logo**, uno debajo del otro; Logo descarga el logo del comité para los Position Papers). El pie de los topics queda alineado con el pie de la última foto pequeña y la parte superior de la foto con la de la primera.
   - **Riel de comités (derecha, escritorio):** los demás comités de la sección como fotos pequeñas con **el logo del comité y su abreviación** (no la foto de la mesa ni el nombre completo; esos solo aparecen en el comité seleccionado). Su ancho se calcula para que llenen exactamente la altura del bloque; al elegir una foto pequeña, ese comité pasa al detalle. English usa menos separación vertical (0.5rem) para que sus 4 fotos sean más grandes.
   - **Excepción deliberada (mala práctica, caso único):** en Comités en Español el comité seleccionado **también aparece en el riel** (3 fotos, la actual con borde navy) para mantener el balance con las otras secciones. No copiar en otras páginas.
   - **Contenido de los topics:** General Assembly tiene 2 topics sin descripción; el resto, 1 topic con descripción. Comités en Français abre directo, sin riel.
   - **Móvil:** orden = nombre y mesa, topics (texto a todo el ancho y botones debajo), foto de la mesa al 75 % del ancho y, debajo, las fotos pequeñas (3 por fila; English, sus 4 en una sola fila, y sin abreviación en las de English si no caben).
   - **Variables ajustables** al inicio de `committees.css`: `--main-photo-w` (tamaño de la foto principal en escritorio), `--topic-text-size` (letra de la descripción en móvil), `--rail-gap` y `--cm-text`.
   - **Comités y abreviaciones (placeholder):** Main Organs: General Assembly (GA), Security Council (SC), Economic and Social Council (ECOSOC), International Court of Justice (ICJ). English: Human Rights Council (HRC), World Health Organization (WHO), United Nations Environment Programme (UNEP), UNWOMEN, International Criminal Police Organization (INTERPOL). Español: Cámara de Senadores (abreviación `PLACEHOLDER`), Suprema Corte de Justicia (SCJN, por confirmar), DAPCP (nombre largo por confirmar). Français: Fonds des Nations unies pour l'enfance (UNICEF).
   **Sign In (construida):** banderas arriba y abajo (3:2, esquina 0.125rem, 72 px desde 48rem). Escritorio y tablet: título, textos, horario (placeholder sin título) y mapa a la izquierda, formulario a la derecha; móvil: título, formulario, horario y mapa, centrado. Formulario sobre tinte plano muy ligero (`rgba(7, 11, 26, 0.02)`), campos solo con línea inferior, errores sin rojo (línea de 3 px y texto), selects con las 13 siglas de comités sin repetir. Variable local `--field-placeholder: #3A56B8`.
   **How to MUN (construida):** dos columnas desde 48rem. Izquierda: título, introducción y tres pasos numerados con filetes. Derecha: tarjetas de recursos con acordeón nativo (`name="resources"`, una abierta a la vez): Special Guides, Protocols, Special Protocols e Isologotype. Cabecera de cada tarjeta con el azul de los placeholders (`--res-bg`, `rgb(221 225 240 / 0.55)`) y cuerpo en fondo paper. Cada documento es una fila con descarga; mientras el enlace sea `href="#"` se ve en gris con "Coming soon". Sin imágenes ni JS.
### 2.8 Lecciones de layout (para páginas nuevas)
- Con zoom al 80 % o menos (pantallas anchas), los márgenes laterales de un layout centrado van en el contenedor, no como padding de una columna del grid; si no, la columna de texto se aplasta.
- Una regla de reseteo de la página (`.about p { margin: 0 }`) puede anular un `margin-inline: auto`; usar `.about .mission__text`.
- Las imágenes dentro de celdas de grid con altura automática se posicionan en absoluto (`inset: 0`) para no estirar las filas.
- **El atributo `hidden` pierde** contra una regla `display` de igual especificidad que venga después: dar más especificidad a `.x[hidden]` o poner `:not([hidden])` en la regla de display. Nunca `!important`.
- **Bloques de altura fija que se ven igual con cualquier zoom** (como el escenario de Committees): `container-type: size` y unidades `cqh` / `cqw` para fotos y textos. En móvil el bloque solo tiene `min-height` y crece.
- **Tarjetas hermanas al mismo nivel** (carrusel de Sub-High Commands): que todas midan lo de la más alta y que su fila ocupe todo el alto (`grid-template-rows: 1fr` y `align-items: end`); si cada tarjeta dimensiona su propia fila, las fotos quedan desniveladas.
- Cuando una tarjeta necesita ordenar sus piezas distinto en móvil (Committees), se usa `display: contents` y `order` sobre las piezas.
- Un video con música no se puede incrustar: usar siempre la portada con play (`.vcover`) que abre YouTube.

---

## 3. Catálogo de componentes (reutilizables)

| Componente | Clases clave | Cuándo reutilizarlo |
|------------|--------------|---------------------|
| Botón primario | `.btn-primary` (`components.css`) | Cualquier acción principal |
| Botón contorno | `.btn-outline` (pendiente pasar a `--radius-btn`) | Acción secundaria (Sign In) |
| Filete | `border-top: 1px solid var(--munio-line)` | Separar bloques |
| Título de sección | `h2` serif a la izquierda, sin etiqueta encima | Cada sección |
| Tarjeta con foto | foto con `aspect-ratio` + título serif + texto muted | Listas de contenido |
| Acordeón | `<details>` + `<summary>` con "+" y `::details-content` | FAQ y contenido plegable |
| Marquesina | lista duplicada con segunda copia `aria-hidden`, pausa en hover/focus | Logos, banderas |
| Marquesina por niveles | `.sponsors__item` con `:nth-child(3n + 1)` / `3n + 2` y variables `--logo-lg/md/sm` | Patrocinadores con niveles mostrados por tamaño |
| Banda de redes | iconos Instagram/TikTok con enlace externo (`rel="noopener"`) | Cierre de secciones o páginas |
| Portada de video | `.vcover`, `.vcover__img`, `.vcover__play` (`components.css`) | Cualquier video: imagen con icono de play que abre YouTube en pestaña nueva (los videos llevan música) |
| Tarjeta de persona | `.hcard` (6:7, nombre y cargo dentro de la foto, capa de descripción al hover / `:focus-visible` / toque) | Equipos y jerarquías (High Command) |
| Carrusel con snap | `.subhc__track` + botones prev/next; `scroll-snap`; tarjetas del mismo alto | Series de 4 o más elementos (Sub-High Commands) |
| Carrusel de carpetas | `.reel__track`, `.card` (3:4, texto dentro de la foto), scroll horizontal normal y arrastre con mouse, sin flechas | Colecciones de álbumes (Gallery) |
| Bento grid | `.bento` con `grid-template-areas`, `.tile`, `.tile--text` (navy plano) | Mosaicos de fotos con celdas de texto |
| Cards de sección (tabs) | `.ctabs`, `.ctab` (`role="tab"`, activa en navy, filete abierto bajo la activa en escritorio) | Elegir entre pocas secciones que cambian un mismo bloque (Committees) |
| Escenario de altura fija | `.cstage` (`container-type: size` en escritorio, `min-height` en móvil) con paneles `.cpanel` | Bloque que no debe cambiar de tamaño (Committees) |
| Comité con riel | `.committee.is-selected` (detalle) + `.committee__pick` (foto pequeña con logo y abreviación), `.topic` con `.topic__actions` | Un elemento proyectado con los demás como miniaturas (Committees) |
| Formulario con líneas | `.panel`, `.field`, `.field__control`, `.form__group` (`sign-in`) | Formularios de una columna con campos de línea inferior |
| Tarjeta de recursos | `.res`, `.res__title`, `.res__desc`, `.res__body` (`how-to-mun`) | Grupos de documentos con acordeón nativo |
| Fila de documento | `.docs`, `.doc` (`how-to-mun`) | Descargas; "Coming soon" automático con `href="#"` |

Reglas de accesibilidad comunes: un `h1` por página, enlace "skip to content", `alt` en imágenes, foco visible, `prefers-reduced-motion`, contraste AA, área táctil ≥ 44 px. Los carruseles son regiones enfocables (`tabindex="0"`, `role="region"`, `aria-label`). Los enlaces que abren otra pestaña (portadas de video) llevan un `aria-label` que lo dice.

---

## 4. Comprensión de las imágenes de referencia

Cada referencia se explica con **qué es**, **qué entendimos** y **cómo se aplica**.

### 4.1 Pósters en blanco y negro (Home)

**Imagen 1 — "Munio News" (vertical 3:4, B/N).** Cabecera con "MUNIO 17" y "2027"; masthead blackletter con "MUNIO" en script; filete; dos columnas separadas por regla vertical: izquierda con etiqueta negra "NOTICIA EXCLUSIVA", titular condensado "GRAN EVENTO", eslogan en cursiva y foto enmarcada de banderas; derecha con tres párrafos justificados en español invitando a la 17ª edición tras cinco años.
- **Entendimos:** la identidad es de **periódico**: masthead, etiqueta, titular, columnas con regla vertical.
- **Se aplica:** estructura de columnas con filetes, jerarquía titular → bajada → cuerpo, banderas como motivo (maintenance usa banderas). **No** se toman: blackletter por defecto, etiqueta negra, justificado.

**Imagen 2 — "Breaking News / Special Edition · ORIENTE" (B/N).** Header preferido por el cliente: "Special Edition" en cursiva a la izquierda y "ORIENTE" a la derecha entre filetes; masthead blackletter; doble filete; fila 1: dos fotos apiladas y titular condensado "THE BEST MUNIO EVER SEEN"; fila 2: texto a la izquierda y foto a la derecha (playeras con logo de laurel); barra negra de ancho completo en el pie con frase en cursiva.
- **Entendimos:** al cliente le gusta la **alternancia imagen/texto** y el **pie** con frase de cierre.
- **Se aplica:** alternar lado de la foto entre bloques consecutivos; cerrar con una franja de color sólido (el footer azul marino cumple ese papel). El header de Reporter sustituyó al de esta imagen.

### 4.2 Fichas del logo (colores y espíritu)

**Imagen 3 — Ficha de integrante (About Us).** Papel pergamino, banda superior "LEADERSHIP · DIPLOMACY · TEAMWORK · CHANGE" entre filetes, nombre en negrita cursiva, biografía en primera persona, logo "MUNIO XVII", retrato vertical con marco crema tipo polaroid y lema "TOGETHER FOR A STRONGER TOMORROW".
- **Entendimos:** de aquí salen **los colores y la forma del logo**; la ficha es una **tarjeta con banda superior, texto a la izquierda, foto a la derecha y lema al pie**.
- **Se aplica:** los colores del logo ya son los del sitio. La composición de ficha **no** se usó en la versión actual de About Us (ver 2.7 y 4.5); queda disponible como idea para una futura página con tratamiento de ficha.

**Imagen 4 — Ficha de comité UNICEF (Committees).** Papel plata arrugado, banda "FRANÇAIS · FRANÇAIS ·" (idioma de trabajo, estilo teletipo), título con filetes, foto grupal a color en marco blanco, dos emblemas (MUNIO XVII y UNICEF MUNIO) y lema.
- **Entendimos:** todos los comités comparten **un formato idéntico**; la banda indica el idioma.
- **Se aplica:** en la página Committees, cada comité tiene la misma estructura (foto de la mesa, logo del comité, nombre) y las 4 secciones separan los comités por idioma. El fondo es el del sitio, no plata; la banda de idioma no se usó.

### 4.3 Referencias web

**Imagen 5 — The New Yorker.** Foto grande a la izquierda y texto serif display a la derecha, centrado verticalmente, con filetes finos.
- **Se aplica:** composición del **hero** y de bloques "imagen + texto"; filetes finos. **No** se toma el header, el banner ni el rojo.

**Imagen 6 — Reporter (plantilla web).** Header con logo a la izquierda, navegación pequeña al centro, botón con contorno, lupa y menú; fondo casi blanco cálido; grilla "Top News" con una nota grande y cuatro pequeñas, con fecha y titular debajo de cada foto.
- **Se aplica:** **header**, tono sutil y tipografía sans de interfaz, color de fondo, y la idea de **1 elemento grande + elementos pequeños** para la grilla. **No** se toma la etiqueta roja.

**Imagen 7 — MUNIO 16th (sitio anterior).** Franjas azules degradadas, logo centrado, hero con formas geométricas azules y titular "WE ARE WAITING FOR YOU…".
- **Se aplica:** solo **contenido y código** (textos, estructura de enlaces). **No** es referencia de estilo: es justo lo que se quiere dejar atrás.

### 4.4 Maquetas y bocetos del desarrollador

- **Revista polaca (maqueta "Kalendarium Designu"):** una foto alta con texto bajo ella, un título con mapa, y debajo tres tarjetas con foto, título y texto corto, separadas por filetes finos verticales/horizontales. → inspira la **grilla de "More about our model"**: dos tarjetas medianas y tres pequeñas, con filetes.
- **Boceto "Free tool or resource":** tarjeta con título, dos líneas de texto, botón "DOWNLOAD +" con contorno y una imagen a la derecha (recuadro con X). → patrón de **tarjeta de acción**: texto a la izquierda, imagen a la derecha, botón con "+" (Register CTA y futuras descargas, p. ej. guías de How to MUN).
- **Maqueta FAQ:** título a la izquierda con dos líneas, acordeón de preguntas con "+" a la derecha y un bloque con titular y texto breve. → **FAQ implementado**: título y texto a la izquierda, acordeón a la derecha.
- **Boceto de footer:** partido en dos mitades (MUNIO | colegio), cada una con logo, redes y aviso de privacidad. → **footer implementado**.
- **Boceto de mantenimiento:** fila de banderas hacia la derecha, texto centrado con redes y botón, fila de banderas hacia la izquierda, footer bajo el primer pantallazo. → **maintenance implementado**.
- **Boceto de 404:** imagen a la izquierda y texto alineado a la izquierda a la derecha, mismo botón. → implementado con la imagen a la derecha (decisión posterior del cliente).
- **Wireframe de About Us (nov 2026):** secciones About Us, Our Mission, líderes con 3 fotos verticales, carrusel de Sub-High Commands. → base de la página About Us construida (con los cambios de 2.7).

### 4.5 Referencias de interfaz para About Us y Gallery (dic 2026)

- **Carrusel "OHIO" (referencia de About Us).** Carrusel de tarjetas con desplazamiento. → origen del carrusel de Sub-High Commands (2 diapositivas en escritorio, una y media en móvil, botones).
- **"General Partners" de YC (capturas).** Retratos con nombre y cargo dentro de la foto. → proporciones y texto sin fondo dentro de la imagen en las tarjetas de High Command (más bajas y menos altas que el primer intento).
- **"Rich with History" (tarjetas de viaje en carrusel).** Título grande a la izquierda, tres tarjetas verticales con foto y texto abajo, y botones. → **se toma:** titular a la izquierda y carrusel de tarjetas verticales como portada de Gallery. **No se toma:** el fondo difuminado con degradado, el botón en píldora con degradado, la fila fija de 3 tarjetas idénticas (aquí son 8 en scroll horizontal), la placa de color bajo la foto, ni los botones.
- **"Santorini" (bento grid).** Cuadrícula asimétrica de fotos y celdas azules con título y texto breve, y botones Previous/Next. → **se toma:** la distribución asimétrica 4 × 3 con celdas de foto y de texto. **No se toma:** los degradados y brillos de las celdas, el botón de llamada a la acción ni Previous/Next. Se usó como bloque de contenido **debajo** de la portada con su propio título, para que no compita con ella.

### 4.6 Wireframes de Committees (dic 2026)

Tres wireframes del desarrollador:
1. **Hero + cards:** logo a la izquierda (1/3), "Committees" como título con una descripción de unas 4 líneas, y debajo las 4 cards de sección (la seleccionada en un color lleno, las demás en color claro). Siempre hay una sección seleccionada (Committees in English) para que el escenario tenga contenido; el escenario ocupa 2/3 de la altura de la pantalla y el tercio restante son las cards y el footer.
2. **Vista de todos los comités de una sección** (Main organs: 2 + 2; English: 3 + 2; Español: 2 + 1; Français: directo al detalle).
3. **Detalle de un comité:** foto de la mesa más grande a la izquierda con el nombre y los nombres de la mesa a su derecha, el topic con su descripción y un botón "Background" debajo, y a la derecha las fotos de los demás comités de la sección, más pequeñas.

→ **Decisión posterior (dic 2026): se eliminó la vista de todos los comités.** Al elegir una sección se muestra directamente un comité al azar en formato detalle; el escenario inicial muestra el video. Se mantuvieron del wireframe: hero, cards, escenario de altura fija, foto de la mesa a la izquierda con nombre y mesa a su derecha, topics con botón y riel de miniaturas a la derecha. Se adaptaron a esta identidad: cards con contorno y navy en la activa (no azul y celeste), botón `.btn-primary` (no píldora celeste), sin degradados.

---

## 5. Cómo construir una subpágina nueva (guía para IA y desarrolladores)

Objetivo: una página que **se sienta del mismo sitio** sin repetir la estructura de Home.

**Hacer**
1. Seguir `architecture.md` sección 11 (archivos, `data-root`, slots de header/footer, orden de CSS).
2. Abrir con un `h1` serif grande a la izquierda, bajada en `--munio-muted` y un filete. Sin etiqueta encima.
3. Usar el ritmo: secciones separadas por filetes o tintes planos y padding amplio; contenido dentro de `--max-w`.
4. **Variar la composición** según el contenido: lista editorial, ficha, línea de tiempo, mosaico, columnas con filete vertical. No clonar el hero imagen+texto en cada página.
5. Elegir **un** elemento protagonista por pantalla (una foto grande, un titular, una tabla) y dejar aire alrededor. Si una página combina dos bloques llamativos, darles roles y escalas distintas (portada + mosaico con su propio título).
6. Reutilizar `.btn-primary`, `.vcover`, acordeón, tarjeta con foto, carruseles y bento antes de crear algo nuevo.
7. Usar placeholders (lorem ipsum, SVG con texto centrado) hasta que el cliente entregue contenido real.
8. Probar a 360 px, 768 px y 1280 px, a 80 % (y 67 %) de zoom y a más de 1800 px de ancho; con teclado; con `prefers-reduced-motion`.

**No hacer**
- Etiquetas pequeñas en mayúsculas sobre títulos.
- Emojis, texturas de papel, sombras, degradados, píldoras, rojo.
- Más de 3 familias tipográficas; usar sans para titulares o serif para el menú.
- Centrar bloques de texto largos (salvo las excepciones deliberadas de About Us y el hero móvil de Committees).
- Copiar el estilo de MUNIO 16th.
- Animaciones o efectos ligados al scroll.
- Añadir JavaScript si HTML/CSS lo resuelve. Cuando sí se necesita, va en la carpeta de la página (`pages/<página>/<página>.js`) y no en `shared/js/`.
- Incrustar videos con música: usar la portada `.vcover` que abre YouTube.
- Rutas que empiezan con `/`.
- `!important`.

**Ideas de composición por página (sin romper la identidad)**
| Página | Idea |
|--------|------|
| About Us | **Construida:** What is MUNIO, High Commands (portada de video y tarjetas), Our Mission y carrusel de Sub-High Commands |
| Committees | **Construida:** hero, cards de sección y escenario de altura fija con un comité al azar en detalle y riel de miniaturas; video inicial |
| Gallery | **Construida:** portada con carrusel de carpetas por día y bento de agradecimientos |
| How to MUN | Artículo editorial por secciones con filetes, glosario plegable (acordeón) y tarjetas de descarga. Una opción es reutilizar el bento para fotos, explicaciones breves y manuales |
| Register | Pasos numerados, precio, botón primario y FAQ breve |
| Sign In | Formulario simple, campos con contorno de 1 px, botón primario |

---

## 6. Restricción de arquitectura por menú (vigente)

> El cliente pidió **no modificar la arquitectura de secciones ni el UI/UX de cada menú** definidos; las referencias son capa estética. Si algo implica un cambio estructural, se consulta antes.

| Menú | Estado | Referencia estética |
|------|--------|---------------------|
| Home | ✅ Publicado | Secciones 2.7 y 4 |
| Committees | ✅ Construido (placeholders) | Wireframes de Committees (4.6) + Imagen 4 |
| About Us | ✅ Construido (placeholders) | Wireframe + carrusel OHIO + YC (4.5) |
| Gallery | ✅ Construido (placeholders) | Rich with History + Santorini (4.5) |
| How to MUN | ✅ Construido | Tokens y tipografías globales; opcional bento |
| Register / Sign In | ✅ Construido (placeholders) | Tokens, botones y formularios sobrios |

---

## 7. Guías de activos y procesamiento visual

### 7.1 Registro de lotes recibidos
| Lote | Fecha | Activos | Estado |
|------|-------|---------|--------|
| 1 | 2026-11-14 | Pósters 1 y 2, fichas 3 y 4 | ✅ |
| 2 | 2026-11-17 | The New Yorker, Reporter, MUNIO 16th | ✅ |
| 3 | 2026-11-17/18 | Maquetas y bocetos (Home, FAQ, tarjeta de acción, footer, maintenance, 404) | ✅ |
| 4 | 2026-11-22 / 2026-12-03 | Wireframe de About Us, carrusel OHIO, capturas YC "General Partners", "Rich with History", "Santorini" | ✅ |
| 5 | 2026-12-06 | 3 wireframes de Committees; nombres y abreviaciones de los comités y de las mesas; videos (High Commands, Sub-High Commands y presentación de mesas) | ✅ |

### 7.2 Reglas de uso de activos
- **Formatos:** pedir logo en SVG/AI/PDF, logos de comités, fotos originales sin IA.
- **Peso:** WebP/JPG ~1600 px, 100–300 KB, antes de subir al repositorio. Originales en `zz_moodboard/` (ignorada por git).
- **Videos:** no se suben al repositorio. Van a YouTube como "No listado" y en el sitio se muestran como portada con icono de play que abre YouTube (`.vcover`), porque los videos llevan música y YouTube bloquea los embeds.
- **Nomenclatura:** kebab-case en minúsculas.
- **Accesibilidad:** `alt` en todas las imágenes (las portadas de video llevan el `aria-label` en el enlace y `alt=""` en la imagen); contraste AA; evitar blackletter en textos largos.
- **Privacidad:** las fichas muestran estudiantes reales (posibles menores): confirmar permiso de imagen y datos con ellos y sus tutores antes de publicar.
- **Licencias:** banderas de `flag-icons` (licencia incluida en `pages/maintenance/images/flags/`).
- **Entrega del cliente:** una sola carpeta compartida (Drive u OneDrive) con subcarpetas `logos/`, `fotos-high-command/`, `fotos-sub-high-command/`, `fotos-secciones/` y `documentos/`. Las fotos no se envían por WhatsApp normal.

### 7.3 Preguntas abiertas y pendientes con el cliente
1. Confirmar año real y fechas (2027, Feb 8–10).
2. Acento en "MÚNIO" del logo y logo vectorial del 17 (completo, blanco y solo letras).
3. Textos y datos reales: número de delegados, ponentes, costo de registro, correo oficial de contacto, "16 years" en Vision (¿17?), logos de los **9 patrocinadores** y su nivel (grande, mediano, chico). Verificar si se puede afirmar que MUNIO es "el más grande de Puebla".
4. Fotos reales de hero, secciones, 404, High Command y Sub-High Command (nombres incluidos), y las 8 portadas de días de Gallery con su título, fecha, número de fotos y enlace a su carpeta.
5. **Committees:** foto de la mesa y logo de cada uno de los 13 comités; enlaces de Background (por topic) y de Logo (por comité); topics y descripciones reales; abreviaciones por confirmar (Cámara de Senadores es `PLACEHOLDER`, SCJN, nombre largo de DAPCP); si otros comités además de General Assembly tienen 2 topics (sin descripción).
6. **Videos:** enlaces de YouTube "No listado" de High Commands, Sub-High Commands y la presentación de las mesas (Committees), y sus imágenes de portada (o usar la miniatura de YouTube).
7. Aviso de privacidad de MUNIO.
8. Referencias para How to MUN y Sign In.
9. ¿Se mantiene el blackletter como masthead opcional?
10. Control de pausa en marquesina de sponsors (WCAG 2.2.2).
11. Confirmación de derechos de imagen de los estudiantes que aparecen.
12. Texto real de las celdas de Photography, Acknowledgments y Video team en Gallery.
13. Animación del logo.
14. Documentos reales de How to MUN (PDF/PNG en Google Drive), horario real y embed del mapa en Sign In, y confirmar las opciones de Grade.

---

## 8. Restricciones de diseño y anti-patrones prohibidos

1. **Emojis:** prohibidos como iconos; usar SVG en línea.
2. **Degradados:** prohibidos (fondos, botones, superposiciones). Se permiten tintes y capas planas de una sola tonalidad.
3. **Tres tarjetas idénticas en una fila fija** como bloque de contenido. Excepciones aceptadas: carruseles de más de 3 tarjetas iguales con scroll horizontal (Gallery, Sub-High Commands) y jerarquías de personas (High Commands). _[Alcance de la excepción a confirmar con el desarrollador.]_
4. **Etiqueta o badge sobre un titular** (eyebrow/kicker).
5. **Animaciones ligadas al scroll** y cualquier efecto que detenga o secuestre el scroll vertical natural. Palabras del desarrollador: "detesto los scrolls que generan animaciones y detienen el scroll vertical natural e intuitivo de la página".
6. **Más de 3 familias tipográficas** y cambiar las definidas (Libre Caslon Text + Inter).
7. **`!important`:** prohibido; los conflictos se resuelven con selectores (ver `architecture.md`, sección 7).
8. **Videos incrustados con música:** YouTube los bloquea ("video unavailable"); usar la portada `.vcover`.

---

## Registro de cambios
| Versión | Fecha | Cambio |
|---------|-------|--------|
| 1.9 | 2026-12-09 | Sign In y How to MUN documentadas; componentes de formulario con líneas, tarjeta de recursos y fila de documento; excepción de esquina en tarjetas de recursos |
| 1.8 | 2026-12-07 | Committees construida y documentada (2.7: hero, cards con filete abierto, escenario de altura fija, comité al azar en detalle, riel con logo y abreviación, botones Background y Logo, excepción de Español, orden móvil, variables ajustables, video inicial); wireframes de Committees (4.6) y decisión de eliminar la vista de todos los comités; **videos como portada `.vcover` que abre YouTube** (About Us: High Commands y Sub-High Commands con tarjeta de video; Committees: video inicial; sin video en Home); Home sin video ni JS; sponsors: 9 logos en 3 niveles por tamaño; carrusel de Sub-High Commands: una tarjeta en tablet, dos desde 80rem, tarjetas al mismo nivel, video como portada arriba en teléfono; nuevos componentes en el catálogo; lecciones de layout (`hidden`, unidades de contenedor, tarjetas al mismo nivel); anti-patrones 7 y 8; lote 5; preguntas abiertas actualizadas; páginas hechas en otra conversación por confirmar |
| 1.7 | 2026-12-04 | About Us y Gallery construidas y documentadas (2.7); sección 8 de anti-patrones; decisión de mantener Inter; texto sobre foto sin placa y variables `--hc-text` / `--gl-text`; tintes planos permitidos; radios de fotos y tarjetas; nuevos componentes en el catálogo (portada de video, tarjeta de persona, carrusel con snap, carrusel de carpetas, bento); referencias de interfaz (4.5); lecciones de layout (2.8); formatos de material y política de video; lote 4; preguntas abiertas actualizadas; reglas de JS por página (incluye los cambios intermedios 1.5 y 1.6) |
| 1.4 | 2026-11-21 | Reescritura tras publicar el sitio: paleta y tipografía reales (`#FDFCF9`, serif + sans, blackletter opcional), lenguaje visual implementado, catálogo de componentes, regla "sin eyebrow", botones casi rectos, comprensión de cada imagen de referencia y de los bocetos, guía para construir subpáginas, estado por menú, pendientes del cliente |
| 1.3 | 2026-11-17 | Home visible en el menú de escritorio; secciones de Home; hero con byline y video comentado; filetes más oscuros |
| 1.2 | 2026-11-17 | Decisiones de Header y Hero confirmadas; entrega en un solo archivo |
| 1.1 | 2026-11-17 | Activos 5 a 7 (New Yorker, Reporter, MUNIO 16th); sección Header y Hero |
| 1.0 | 2026-11-14 | Activos 2, 3 y 4; paleta desde el logo; tokens; mapa de referencias; preguntas abiertas |
| 0.2 | 2026-11-14 | Activo 1 (póster "Munio News") |
| 0.1 | 2026-11-14 | Estructura base creada |