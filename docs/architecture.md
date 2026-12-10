# MUNIO XVII — Architecture Guide

**Project:** MUNIO XVII Website  
**Institution:** Instituto Oriente, Puebla, Mexico  
**Architecture:** Feature-Based + Shared Components + Hybrid Assets  
**Stack:** HTML5, CSS3, Minimal JavaScript  
**Deployment:** GitHub Pages (`https://liam03flores.github.io/munio17/`)  
**Repository:** `https://github.com/Liam03Flores/munio17`  
**Status:** Approved  
**Version:** 1.5  
**Last updated:** December 7, 2026

---

## 1. Architecture Overview

MUNIO XVII follows a Feature-Based architecture designed to keep the project organized, maintainable, and easy to debug.

The website is divided into five responsibilities:

1. **Pages:** Independent website sections and their resources (HTML, CSS, JS, images).
2. **Shared:** Reusable components, their CSS, and the JavaScript that every page needs.
3. **Assets:** Shared visual resources.
4. **Styles:** Global visual foundations (design tokens, reset, base rules).
5. **Docs:** Technical documentation and design references.

It is a static website: HTML5, CSS3, and minimal JavaScript. No frontend framework, no build step.

## 2. Current Directory Structure

```text
MUNIO_website/
│
├── .vscode/
│   └── launch.json
│
├── assets/                      (shared logos and images; optimized, see section 6)
│   ├── elements/
│   ├── logos/
│   └── logo-16.png ...          (provisional logos)
│
├── docs/
│   ├── references/              (light references only; heavy files stay in zz_moodboard/)
│   ├── architecture.md
│   ├── design-system.md         (visual source of truth; Spanish)
│   └── notes.md                 (personal notes, not project documentation)
│
├── pages/
│   ├── error-404/
│   │   └── error-404.css        (no HTML: the page is the root 404.html)
│   ├── maintenance/
│   │   ├── images/flags/        (20 SVG flags + LICENSE-flag-icons.txt)
│   │   ├── maintenance.css
│   │   └── maintenance.html
│   ├── home/
│   │   ├── images/
│   │   └── home.css             (its HTML is the root index.html; Home has no JS)
│   ├── about-us/
│   │   ├── about-us.html
│   │   ├── about-us.css
│   │   └── about-us.js          (images/ is created when real photos arrive)
│   ├── gallery/
│   │   ├── gallery.html
│   │   ├── gallery.css
│   │   └── gallery.js           (images/ is created when real photos arrive)
│   ├── committees/
│   │   ├── committees.html
│   │   ├── committees.css
│   │   └── committees.js        (images/ is created when real chair photos and committee logos arrive)
│   ├── how-to-mun/
│   │   ├── how-to-mun.html
│   │   └── how-to-mun.css       (no JS: native <details> accordion)
│   ├── sign-in/
│   │   ├── sign-in.html
│   │   ├── sign-in.css
│   │   └── sign-in.js           (validation + POST to Google Apps Script)
│
├── shared/
│   ├── components/
│   │   ├── header.html
│   │   └── footer.html
│   ├── css/
│   │   ├── components.css       (shared UI pieces: .btn-primary, --radius-btn, .vcover)
│   │   ├── header.css
│   │   └── footer.css
│   └── js/
│       ├── include.js           (loads header/footer into the page)
│       └── header.js            (popover polyfill + search)
│
├── styles/
│   ├── variables.css            (design tokens; linked by every page)
│   ├── global.css               (reset, body background, .visually-hidden, .skip-link; linked by every page)
│   └── typography.css           (empty, not linked yet)
│
├── zz_moodboard/                (IGNORED by git: references, originals, PDFs)
├── zz_munio16/                  (IGNORED by git: previous edition's code)
├── zz_sandbox/                  (IGNORED by git: tests and scratch files)
│
├── .gitignore
├── 404.html                     (root; required by GitHub Pages)
├── index.html                   (Home)
└── README.md
```

**Rules for this tree**

- Folders marked *planned* do not exist until their page is built. Do not create empty folders.
- `zz_*` folders are local only. Nothing in the website may reference a file inside them. They have **no backup in GitHub**: keep an external copy.
- `docs/` can hold lightweight Markdown; heavy references (PDFs, large images) live in `zz_moodboard/`.
- `header.html` and `footer.html` live directly in `shared/components/`. A folder named `{{root}}pages` inside `shared/components/` is a stray created by mistake: delete it and never commit it.
- **Note on pages built elsewhere:** two of the remaining pages (How to MUN, Register, Sign In) were worked on in a separate conversation. Their real state is not recorded here: update this tree, section 9.2 and section 13 when the documents are merged.

## 3. Directory Responsibilities

### 3.1 Root

- `index.html`: Home page and main entry point.
- `404.html`: Error page. It must be in the root: GitHub Pages serves it automatically for any missing URL. See section 9.
- `README.md`: Project introduction and run/deploy instructions.
- `.gitignore`: lists `zz_moodboard/`, `zz_munio16/`, `zz_sandbox/`.

### 3.2 assets/

Shared visual resources used by several sections (logos, brand elements). Feature-only images go in that feature's `images/`. Do not duplicate identical files.

### 3.3 pages/

Each feature owns its HTML, its CSS, its JavaScript and its exclusive images. Exceptions: Home (HTML is root `index.html`) and Error 404 (HTML is root `404.html`). Features must not contain resources that belong to another feature.

### 3.4 shared/

- `components/`: `header.html`, `footer.html` (single canonical copy each).
- `css/`: `header.css`, `footer.css`, `components.css` (buttons and other reusable UI such as the video cover `.vcover`, used by About Us and Committees).
- `js/`: only the scripts every page needs (`include.js`, `header.js`), each documented with purpose and dependent pages.

### 3.5 styles/

- `variables.css`: design tokens (colors, fonts, spacing). Loaded first on every page.
- `global.css`: reset, body background, `.visually-hidden`, `.skip-link`. Loaded second on every page.
- `typography.css`: reserved; currently empty and not linked. Link it only when it holds real rules.

### 3.6 docs/

Technical documentation. Update it when an architectural decision changes.

---

## 4. JavaScript Policy — Minimal JavaScript

Priority order: **1) native HTML, 2) CSS, 3) JavaScript**. If HTML or CSS can solve it, do not add JavaScript.

**Where it lives**

- Page-specific JS goes in the page's folder, next to its CSS: `pages/<feature>/<feature>.js`.
- `shared/js/` holds only what every page needs: `include.js` and `header.js`.
- Pages load their script with a relative path and `defer`: `<script src="about-us.js" defer></script>`.
- Avoid libraries and dependencies; the only external script is the popover polyfill (pinned version, section 5.3).
- A page script must do nothing (and throw no error) when its elements are missing, and must respect `prefers-reduced-motion`.
- No scroll-linked animations and no scroll hijacking (see `design-system.md`, section 8).
- Home has no JavaScript. Video covers (`.vcover`) are plain links and need no JS.

Current JS and what depends on it:

| File | Purpose | Pages |
|---|---|---|
| `shared/js/include.js` | Loads header and footer into the slots | Every page |
| `shared/js/header.js` | Popover polyfill for old browsers + page search | Every page (after `components:loaded`) |
| `pages/about-us/about-us.js` | Tap-to-open on the High Command cards (touch devices) and Sub-High Commands carousel buttons (they count only the visible slides, because the video card is hidden on phones) | About Us |
| `pages/gallery/gallery.js` | Mouse drag on the day carousel (touch scrolls natively). No arrows, no infinite scroll | Gallery |
| `pages/committees/committees.js` | Section cards as tabs. Shows the intro video cover until a section is chosen; choosing a section shows a **random** committee of it (never the current one after the first visit, tracked with `data-seen`); a small photo switches the committee; clicking the active section card goes back to the intro video; arrow keys / Home / End move between cards. The selected committee is the `.committee.is-selected` of each panel | Committees |
| `pages/sign-in/sign-in.js` | Validation on blur, committees cannot repeat, POST to Apps Script; "Thank you" only if the script confirms `ok: true` | Sign In |
Committees needs JS because the state (which committee is selected, the random pick, the return to the video) cannot be done with HTML or CSS alone.

The website must stay maintainable by developers with limited JavaScript experience.

---

## 5. Header, Footer and Component Loading

### 5.1 Canonical components

- `shared/components/header.html` and `footer.html`: one copy each.
- Styles in `shared/css/`. Behavior in `shared/js/`.
- The Home Hero is **not** a shared component; it belongs to Home.

### 5.2 How a page includes them (loader)

Every page has two slots and a `data-root` attribute on `<html>`. The value of `data-include` is the path of the component file, relative to the project root:

```html
<html lang="en" data-root="./">          <!-- root pages -->
<html lang="en" data-root="../../">      <!-- pages/<feature>/ pages -->
...
<div data-include="shared/components/header.html" class="header-slot"></div>
...
<div data-include="shared/components/footer.html" class="footer-slot"></div>
<script src="../../shared/js/include.js" defer></script>
```

`include.js`:

1. Reads `data-root` from `<html>`.
2. `fetch`es `data-root + data-include` for each slot.
3. Replaces every `{{root}}` in the fetched HTML with the `data-root` value, so the same links work from any depth.
4. Replaces each slot with the component (`outerHTML`), marks the current page with `aria-current="page"`, and dispatches `components:loaded`.

`.header-slot` has a minimum height (`var(--header-h)`) so the page does not jump while the header loads.

Consequences:

- **It needs a server.** Opening a page with `file://` fails (fetch is blocked). Use VS Code Live Preview or `python -m http.server`.
- Components are inserted by JavaScript, so any script that touches them (`header.js`) waits for `components:loaded`.
- All links inside components must be written as `{{root}}path/to/page.html`, never `/path` and never `../`.

### 5.3 Header behavior

- Sticky. Logo (Home) left · Gallery · How to MUN · About Us · Committees centered, separated by dots · search + Sign In right.
- Mobile menu and search use the native `popover` attribute. `header.js` loads `@oddbird/popover-polyfill@0.7.3` (pinned) for older browsers.
- Instagram and TikTok are inside the mobile menu and in the footer, not in the desktop header.
- When a page is built, change its link in `header.html` (menu **and** search item) from the maintenance page to the real file.

### 5.4 Footer

Two halves (MUNIO | Instituto Oriente), each with its logo, social links and privacy notice, on a navy background. The MUNIO privacy notice is temporarily commented out and replaced by a "404 page (temporary)" link.

---

## 6. Asset Management Rules

Hybrid assets: shared in `assets/`, exclusive in `pages/<feature>/images/`.

1. Do not duplicate identical images.
2. Use descriptive kebab-case names.
3. Verify references after moving files.
4. **Size limit:** compress before adding to the repo. WebP or JPG, about 1600 px on the long side, 100–300 KB. Prefer SVG for logos and icons.
5. **Never commit** originals, PSD/AI, PDFs or videos. Exception: a short, muted background MP4 under 3 MB. Originals stay in `zz_moodboard/` or an external drive.
6. Every `<img>` has `alt`, `width`, `height`, and `loading="lazy"` unless it is above the fold.
7. **Placeholders:** while real photos do not exist, use short inline SVG data-URIs (flat tint, same aspect ratio as the final photo, with a centered text such as `LOGO MUNIO`, `CHAIR PHOTO`, `LOGO` or `Video cover`) so the layout is already correct.

**Video policy.** Videos are uploaded to YouTube as **Unlisted** ("No listado", not "Private"); nothing is stored in the repo. Videos that have copyrighted music **cannot be embedded** (YouTube shows "This video is unavailable"), so they are shown as a **video cover**: a cover image with a play icon (`.vcover`, shared in `components.css`) that opens the video on YouTube in a new tab (`target="_blank" rel="noopener"`, with an `aria-label` that says so). The cover image can be a placeholder, a file in the page's `images/`, or the YouTube thumbnail (`https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg`). Google Drive is only for the client to hand over files. Videos currently exist only in About Us (High Commands and Sub-High Commands) and Committees (intro). Home has no video.

**Client material.** Logos: SVG, vector PDF or transparent PNG ≥ 2000 px, in three versions (full, white, letters only). Photos: original JPG/PNG, ≥ 1600 px on the long side (2400 px for covers), never sent through regular WhatsApp (it compresses). Names in lowercase with hyphens (`secretary-general.jpg`). Videos: MP4 1080p, uploaded to YouTube as Unlisted; only the link is sent.

Why: the first push was 402 MiB because originals were tracked. After moving them to ignored folders and resetting history, the repository weighs under 200 KiB. Keep it that way.

---

## 7. CSS Architecture

| Layer | Location | Responsibility |
|---|---|---|
| Tokens | `styles/variables.css` | Colors, fonts, gutter, max width, header height |
| Base | `styles/global.css` | Reset, body background, `.visually-hidden`, `.skip-link` |
| Shared components | `shared/css/` | Header, footer, buttons, video cover and other reusable UI |
| Feature | `pages/<feature>/<feature>.css` | Only that page |

Load order in every page `<head>`: `variables.css` → `global.css` → `header.css` → `components.css` → `footer.css` → page CSS.

Rules:

- Use tokens (`var(--munio-navy)`), never repeated hex values.
- Do not define the same component in two files (a duplicate `.btn-primary` once caused a conflict). A component used by two or more pages lives in `components.css` (example: `.vcover`).
- **No `!important`.** Fix conflicts with selectors (parent + class, `:not()`), never with `!important`.
- **The `hidden` attribute and `display`:** an author rule such as `.panel { display: grid }` with the same specificity as `.panel[hidden] { display: none }` wins if it comes later. Give the `[hidden]` rule more specificity, or put `:not([hidden])` in the display rule.
- BEM-like class names: `block__element--modifier` (`faq__item`, `site-nav__item`).
- Each page wraps its content in a class (`.about`, `.gallery`, `.committees`) and scopes its rules to it.
- **Specificity:** a scoped reset such as `.about p { margin: 0 }` beats a single class like `.mission__text { margin-inline: auto }`. Use parent + class (`.about .mission__text`).
- **Wide screens:** side margins of a centered layout go on the container, never as padding of a grid column. Otherwise the column collapses on wide screens or at 80% zoom (this broke Gallery once).
- **Fixed-height blocks:** the Committees stage on desktop has a fixed height and is a size container (`container-type: size`); its content is sized with container units (`cqh`, `cqw`) so it looks the same at any browser zoom. On mobile the same block has only a `min-height` and grows with its content (no inner scroll). Container units are wrapped in `@supports (width: 1cqw)` when a fallback matters.
- **Level sibling cards:** to keep sibling cards of different text length at the same level, make them all as tall as the tallest and let their row fill that height (`grid-template-rows: 1fr`, `align-items: end`); do not let each card size its own row.
- **Local color variables** for text over photos: `--hc-text` (High Command cards), `--gl-text` (Gallery cards) and `--cm-text` (Committees), defined on the component wrapper so the color can change in one place. Other adjustable values (`--main-photo-w`, `--topic-text-size`, `--logo-lg/md/sm`) sit at the top of their rule with a comment.
- Useful techniques already in use: `grid-template-areas` (Gallery bento, hero of Committees), `scroll-snap` (carousels), `svh` + `--header-offset` (hero height), `text-wrap: balance` (long titles), `:has()` (Committees stage on mobile), `display: contents` (to order the pieces of a card on mobile).
- Mobile first; breakpoints with `min-width` in `rem` (`48rem` for page layouts, `56rem` is the header switch, `80rem` for the two-card carousel).
- Respect `prefers-reduced-motion` for every animation.

Current tokens:

```css
--munio-navy:  #151B4F;               /* ink and accent */
--munio-paper: #FDFCF9;               /* page background */
--munio-muted: #4B5078;               /* secondary text */
--munio-line:  rgb(21 27 79 / 0.32);  /* thin rules */
--font-serif:  "Libre Caslon Text", Georgia, serif;
--font-sans:   "Inter", system-ui, sans-serif;
--gutter:      clamp(1rem, 4vw, 2rem);
--max-w:       75rem;
--header-h:    4.25rem;  /* 4.75rem from 56rem up */
--header-offset: calc(var(--header-h) + 1px);
--radius-btn:  0.25rem;  /* in components.css */
```

---

## 8. Naming Conventions

`kebab-case` for every folder and file (`about-us.html`, `site-navigation.js`, `munio-logo.svg`). Hyphens are the URL convention and are read as word separators.

- GitHub Pages is **case-sensitive**: `Logo_IO.png` ≠ `logo_io.png`. Use lowercase for new files.
- Renaming existing files is done in a dedicated task with every reference updated. Pending: `Logo_IO.png`, `logo_MUNIO.png`.
- CSS classes: lowercase, hyphen and BEM underscores (`block__element`).

---

## 9. Routing, GitHub Pages and the 404 page

### 9.1 Subpath rule

The site lives under `/munio17/`, not at the domain root. **Never use paths starting with `/`** in components or pages; use relative paths evaluated from the file that contains them.

| From | To | Path |
|---|---|---|
| `index.html` | Gallery | `pages/gallery/gallery.html` |
| `pages/gallery/gallery.html` | Home | `../../index.html` |
| `pages/gallery/gallery.html` | Header CSS | `../../shared/css/header.css` |
| `pages/gallery/gallery.html` | Its own script | `gallery.js` |
| `header.html` (any page) | Gallery | `{{root}}pages/gallery/gallery.html` |

### 9.2 Route table

| Route | File | Status | Notes |
|---|---|---|---|
| `/` | `index.html` | Built | Home (9 sponsors in 3 size levels; no video) |
| any missing URL | `404.html` | Built | Served by GitHub Pages |
| `/pages/maintenance/maintenance.html` | `pages/maintenance/maintenance.html` | Built | "Under construction" page |
| `/pages/about-us/about-us.html` | `pages/about-us/about-us.html` | Built | Placeholder content; two video covers (links to YouTube) |
| `/pages/gallery/gallery.html` | `pages/gallery/gallery.html` | Built | Placeholder content and links (`href="#"`) |
| `/pages/committees/committees.html` | `pages/committees/committees.html` | Built | Placeholder content, links and video id; header, footer and Home links updated |
| `/pages/how-to-mun/how-to-mun.html` | `pages/how-to-mun/how-to-mun.html` | Built | Resources accordion; document links are `href="#"` ("Coming soon") until the PDFs exist |
| `/pages/sign-in/sign-in.html` | `pages/sign-in/sign-in.html` | Built | Sign In (registration) form → Google Sheets; header, search and Home links updated |
| Privacy notice | external | Temporary | MUNIO notice commented out; school notice: `https://ioriente.edu.mx/es/privacy` |

**Temporary redirection:** the links of unfinished pages (in `header.html`, `footer.html`, `index.html`) point to `pages/maintenance/maintenance.html`. When a page is built, change **only** its link (find/replace the old target; in `header.html` there are two places per page). Do not create a redirect mechanism.

### 9.3 How `404.html` works

GitHub Pages serves `404.html` from the repository root for any URL that does not exist. The browser keeps the wrong URL (for example `/munio17/foo/bar`), so relative paths would resolve from the wrong depth. Therefore `404.html`:

- has `<base href="/munio17/">` so every relative path resolves from the project root;
- has `data-root="./"` for the include loader;
- keeps its CSS in `pages/error-404/error-404.css`.

Caveats:

- Locally (Live Preview) `<base href="/munio17/">` breaks the page unless the server also serves under `/munio17/`. Comment it out for local tests, or test with the subpath trick (a symlink named `munio17` pointing to the project and `python -m http.server`).
- With a custom domain at the root, change the base to `/`.
- The `<base>` tag affects **every** relative URL in that file, including `#anchors`. Do not add anchor links to `404.html`.

### 9.4 Testing checklist

Local (server) → check at 360 px, 768 px and 1280 px → check at 80% zoom (and 67%) and at widths of 1800 px or more → push → open the live URL (Ctrl+Shift+R) → type a wrong URL (404) → test on a phone.

---

## 10. Git, Deploy and Maintenance Rules

### 10.1 Publishing

```text
git status
git add <specific paths>
git commit -m "feat(about-us): add About Us page" -m "- bullet 1
- bullet 2"
git push
```

- Commit style: `type(scope): summary` (`feat`, `fix`, `refactor`, `docs`, `chore`) with a short bulleted body.
- Use `git mv` to move files so history is kept, and `git rm` to delete files that are no longer used.
- `git status` must show nothing from `zz_*` and no heavy files before committing.
- GitHub Pages rebuilds in about a minute. **No `--force`**: history was reset once and is now stable.

### 10.2 Size guard

- `git count-objects -vH` before pushing. The repository should stay in the KiB–low MiB range.
- `git check-ignore` does not report files that are already tracked; use `git check-ignore --no-index -v <path>`. To untrack: `git rm -r --cached .` and add again.
- If PowerShell shows octal names for accented files: `git config core.quotepath false`.

### 10.3 Rules

1. Read this document before structural changes; read `design-system.md` before visual changes.
2. No frameworks. No JavaScript without a clear need. No `!important`.
3. One canonical header and footer.
4. Do not move or delete files without checking references.
5. Architecture-only migrations do not change visuals.
6. Update documentation when decisions change.

### 10.4 AI collaboration rules

Any AI assistant working on MUNIO must: inspect the real tree before creating files; follow the responsibilities above; not invent folders, files or content (if something is not in these documents, ask); not add JavaScript without need; preserve existing visual decisions; report affected references; and never assume a file exists without checking.

Working agreements with the developer (Liam):

- Answers in Spanish; site copy in English.
- Save credits: send snippets or only the changed code. When delivering 4 files or fewer, send each file individually in the chat (no zip). When only part of an HTML file changes, give the first and last line of the region to replace (and the new code); give CSS and JS complete when asked.
- Liam edits the files himself and sends them back: return the code **with his edits**, never from an older copy.
- If a request says "like the attached image" and no image is attached, do not execute it: remind that no image is attached.
- Do not read or process `docs/notes.md` (personal notes).
- Placeholders everywhere (lorem ipsum, SVG blocks) until the client delivers real content.
- When a page is finished: give the commit steps and update the context files that changed (not README unless asked).

---

## 11. Building a New Page (checklist)

1. Create `pages/<name>/<name>.html`, `<name>.css` and, only if needed, `<name>.js`.
2. In `<html>` set `lang="en"` and `data-root="../../"`.
3. In `<head>`: Google Fonts link (Inter + Libre Caslon Text, one request), then `variables.css`, `global.css`, `header.css`, `components.css`, `footer.css`, page CSS (relative paths with `../../`).
4. Scripts with `defer`: `../../shared/js/include.js`, `../../shared/js/header.js` and the page's own script (`<name>.js`, same folder).
5. `<body>`: skip link (`<a class="skip-link" href="#main">`), `<div data-include="shared/components/header.html" class="header-slot"></div>`, `<main id="main" class="<name>">`, `<div data-include="shared/components/footer.html" class="footer-slot"></div>`.
6. A single `<h1>`; wrap the page in its class and scope all rules to it.
7. Replace the page's link in `header.html` (menu and search), footer and Home (from maintenance to the real file).
8. Add the route to the table in section 9.2.
9. If the page has a video, use the shared `.vcover` (cover + play icon linking to YouTube); never embed videos with music.
10. Test with a server, at 360 / 768 / 1280 px, at 80% zoom (and 67%), and in the live URL. Check for horizontal overflow.
11. Update `architecture.md` and `design-system.md` when the page introduces a new pattern.

---

## 12. Future Architecture Changes

Possible, only with a concrete need: static-site generation for shared HTML, image optimization pipeline, automated link validation, Open Graph tags for link previews, a custom domain. Any significant change is documented and approved first.

Principles: **simplicity, maintainability, independence, consistency, minimal JavaScript, predictability, stability.**

---

## 13. Open Decisions and Pending Items

**Resolved since v1.4:** Committees built; videos are shown as covers that open YouTube (embeds are blocked by music rights); Home has no video or JS; `.vcover` is shared in `components.css`; no `!important`; Home sponsors are 9 logos in 3 size levels.

**Pending:**

| Item | Note |
|---|---|
| Pages not built | how-to-mun, register, sign-in. Two of the remaining pages were worked on in a separate conversation: record their real state when documents are merged |
| Video links and covers | Replace `VIDEO_ID_*` in the cover links (Committees intro, High Commands, Sub-High Commands; YouTube unlisted) and the placeholder cover images (a file or the YouTube thumbnail) |
| Committees content | Real chair photos, committee logos, Background and Logo links, topics and descriptions. Abbreviations: Cámara de Senadores is `PLACEHOLDER`, SCJN to confirm for Suprema Corte de Justicia, DAPCP full name to confirm. General Assembly has 2 topics without description; the others 1 topic with a 2-line description |
| Logo for MUNIO XVII | `logo-16.png` is provisional; request the vector logo (SVG) in three versions. The hero of Committees shows a `LOGO MUNIO` placeholder |
| Rename `Logo_IO.png`, `logo_MUNIO.png` | Dedicated task, update references, mind case |
| `.btn-outline` (Sign In) | Still a pill; change to `--radius-btn` |
| `typography.css` | Empty; fill or delete |
| Sponsors marquee | 9 placeholder logos (levels: 1,4,7 large · 2,5,8 medium · 3,6,9 small; keep a multiple of 3 per group). No pause control (WCAG 2.2.2); pauses only on hover/focus |
| Open Graph tags | Link previews for WhatsApp/Instagram |
| Backup of `zz_*` folders | Not in GitHub; keep an external copy |
| Placeholders | `mun@example.com`, `[Year]`, `[##]` speakers, "XXX MXN", "More than 400 delegates", sponsor logos, hero and 404 images, "16 years" in the Vision text, About Us, Gallery and Committees photos, names and links, topics text |
| Document links in How to MUN | Replace each `href="#"` with the Google Drive link (add `target="_blank" rel="noopener noreferrer"`); "Coming soon" becomes "PDF"/"PNG" by itself |
| Flags shared by two pages | Move `pages/maintenance/images/flags/` to `assets/flags/` (used by Maintenance and Sign In) in a dedicated task |
| Sign In placeholders | Real schedule, exact Google Maps embed, confirm Grade options and the "we will contact you" text |

---

**Technical source of truth:** `docs/architecture.md` · **Visual source of truth:** `docs/design-system.md`

**Primary rule:** Keep the architecture simple, organized, and understandable by every developer contributing to MUNIO XVII.

---

## 14. Sign In backend (Google Sheets)

- Sheet "Sign In Database", tab "Sign In" (if the tab is missing the script uses the first tab). Row 1: Date | Last names | First names | School | Grade | Email | Phone | 1st committee | 2nd committee | 3rd committee.
- Google Apps Script bound to the sheet (Extensions > Apps Script), deployed as a web app: execute as the owner (Liam), access "Anyone". The `/exec` URL is the `ENDPOINT` constant in `sign-in.js`.
- `doPost` validates (honeypot, empty fields, email, three different committees), appends one row as plain text and replies JSON `{ ok }`. `doGet` only answers a status message.
- The page reads the reply (no `no-cors`) and shows "Thank you" only when `ok` is true; on error or after 20 s it keeps the data and shows a message.
- After ANY change to the script: Deploy > Manage deployments > Edit > New version. Otherwise the old version keeps running.
- The sheet is private (owner and client only). It stores phone numbers of students: do not share it more widely.
- Known limit: a connection cut right after saving can lead to a duplicate row (filter by email).


## Changelog

| Version | Date | Change |
|---|---|---|
| 1.6 | 2026-12-09 | Sign In and How to MUN built; Register removed (Sign In is the registration page); Apps Script backend documented; routes, JS table and pending items updated |
| 1.5 | 2026-12-07 | Committees page built (HTML, CSS, JS; random committee per section, intro video cover, fixed-height desktop stage with container units); video policy changed: videos with music are covers that open YouTube (`.vcover` shared in `components.css`), About Us embeds removed; Home video and `home.js` removed; Home sponsors in 3 size levels; About Us carousel reworked (video card, tablet one card, same-height cards); CSS rules: no `!important`, `hidden` vs `display`, fixed-height blocks with container units, level sibling cards; working agreements updated; pending items refreshed |
| 1.4 | 2026-12-04 | About Us and Gallery built; page JS moved into page folders (policy unified, `shared/js` only `include.js` and `header.js`); `data-include` uses file path and `header-slot`/`footer-slot`; `global.css` real and in the load order; specificity and wide-screen CSS rules; local color variables; video policy and client-material formats; placeholder rule; git commit style; testing at 80% zoom; new-page checklist rewritten; working agreements; open items refreshed (includes the intermediate 1.3 changes) |
| 1.2 | 2026-11-21 | New tree (no `zz_ignore`; three ignored `zz_*` folders); routes table; loader adopted and documented; `404.html` and `<base>` strategy; maintenance page; asset size rules; git and deploy procedure; new-page checklist; open decisions refreshed |
| 1.1 | 2026-11-17 | Subpath rule, kebab-case rationale, open decisions section |
| 1.0 | 2026-11-14 | Initial approved architecture |