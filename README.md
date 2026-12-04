# MUNIO XVII

Sitio web oficial del **Modelo de Naciones Unidas del Instituto Oriente (MUNIO XVII)**, Puebla, México.

**Sitio:** https://liam03flores.github.io/munio17/

## Estado
En construcción. Disponibles: Home, About Us, Gallery, página de mantenimiento y página 404 (About Us y Gallery
con contenido placeholder). Las secciones restantes (How to MUN, Committees, Sign In, Register) llevan
temporalmente a `pages/maintenance/`.

| Página | Estado |
|---|---|
| Home | Publicada |
| About Us | Construida (placeholders) |
| Gallery | Construida (placeholders) |
| How to MUN | Pendiente |
| Committees | Pendiente |
| Register / Sign In | Pendiente |

## Tecnologías
HTML5, CSS3 y JavaScript mínimo, sin frameworks ni paso de compilación. Se publica en GitHub Pages.

## Cómo verlo en local
El header y el footer se cargan con `fetch`, así que **no funciona abriendo el archivo con doble clic**
(`file://`). Usa una de estas opciones desde la raíz del proyecto:

- Extensión **Live Server** o **Live Preview** de VS Code.
- `python -m http.server 3000` y abre http://localhost:3000

Para probar `404.html` en local, cambia temporalmente `<base href="/munio17/">` a `<base href="/">`
y devuélvelo antes de hacer commit.

## Estructura

```text
404.html            Página de error (debe estar en la raíz para GitHub Pages)
index.html          Home
assets/             Logos e imágenes globales
pages/<página>/     Cada página con su .html, .css, .js (si lo necesita) e images/
shared/components/  header.html y footer.html (se insertan con include.js)
shared/css/         Estilos del header, footer y componentes reutilizables
shared/js/          Solo lo que usan todas las páginas: include.js y header.js
styles/             Variables (tokens de diseño) y estilos base (global.css)
docs/               Documentación del proyecto
```

Convenciones: nombres en `kebab-case`. El JS de cada página vive en la carpeta de su página.

## Publicar cambios

```text
git status
git add <rutas específicas>
git commit -m "feat(página): resumen" -m "- detalle 1
- detalle 2"
git push
```

Nunca usar `--force`. Los archivos pesados (originales, videos, PDFs) no se suben: viven en carpetas `zz_*`
ignoradas por git. Los videos largos se publican en YouTube como "No listado".

## Documentación
- [`docs/design-system.md`](docs/design-system.md): identidad visual, tokens, componentes y referencias.
- [`docs/architecture.md`](docs/architecture.md): estructura, reglas técnicas y pendientes.

Antes de cambios estructurales lee `architecture.md`; antes de cambios visuales, `design-system.md`.

## Acuerdos de trabajo
- Respuestas en español; el texto del sitio va en inglés.
- Ahorrar créditos: fragmentos o solo el código modificado; si son 4 archivos o menos, se entregan uno por uno.
- Si una instrucción dice "como la imagen adjunta" y no hay imagen, no se ejecuta: se avisa que falta.
- Contenido placeholder (lorem ipsum, bloques SVG) hasta que el cliente entregue material real.

## Créditos
- Banderas: [flag-icons](https://github.com/lipis/flag-icons), licencia MIT
(ver `pages/maintenance/images/flags/LICENSE-flag-icons.txt`).
- Fuentes: Inter y Libre Caslon Text (Google Fonts).
- Fotografías y logos: © equipo organizador de MUNIO / Instituto Oriente.

## Contacto
Redes: [@munio.official](https://www.instagram.com/munio.official/) en Instagram y TikTok.