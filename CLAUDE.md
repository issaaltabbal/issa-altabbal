# Issa Altabbal — brand designer website

Static one-page site: plain HTML/CSS/JS, **no build step, no dependencies**.
Live on GitHub Pages: https://ismailaltabbal123.github.io/issa-altabbal/ (served from `main`, repo root).
The owner speaks Arabic (Libyan dialect) — reply in Arabic unless asked otherwise.

## Files
- `index.html` — page structure. Text elements carry `data-i18n="key"`; the actual words live in `js/main.js`.
- `css/style.css` — all styling, animations and responsive rules (mobile breakpoints at the bottom of each section).
- `js/main.js` — everything else:
  - `CONFIG` (top of file): contact form endpoint (Formspree etc.), email, WhatsApp, social links. Empty = hidden / fallback.
  - `DATA`: content — map countries, clients, partners, services, projects, featured, process, testimonials, products.
  - `I18N.en` / `I18N.ar`: every UI string in both languages. Add a key to **both**. Arabic switches the page to RTL.
- `assets/` — images (`img/`, `logos/` clients, `partners/`, `work/` project images).

## Common edits
- **Change text** → find its `data-i18n` key in `index.html`, edit it in `I18N.en` and `I18N.ar`.
- **Add a project** → put the image in `assets/work/`, add an entry to `DATA.projects` (copy an existing one).
- **Add a country to the map** → add to `DATA.map`: `{ x, y, count, en:[name, subtitle], ar:[name, subtitle] }`.
  `x`/`y` are percentages of `assets/img/map.png` (2148×870). `home:true` marks the home base (Libya).
- **Contact form / socials** → fill `CONFIG`.

## Run locally
```
python -m http.server 8765
```
then open http://localhost:8765. (Opening `index.html` directly mostly works too.)

## Deploy
Commit and `git push` to `main` — GitHub Pages rebuilds in about a minute. Hard-refresh the phone to see it.

## Things to keep working
- Test on mobile width (~375px) as well as desktop; most past bugs were mobile-only.
- Interactive map: `.map__stage` is moved with `transform` (fly/zoom in `flyMap`), pins are counter-scaled by `--s`. Keep the SVG arcs viewBox at `0 0 2148 870` to match the map image.
- Product cards ("Coming soon") scroll to the email field; only focus it for a real mouse click so the phone keyboard doesn't pop up.
- Respect `prefers-reduced-motion` (`reduced` flag in main.js).
