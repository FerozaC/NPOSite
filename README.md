# Alinsa Continua — NPO Website

A simple, single‑page site built with HTML, CSS, and a tiny bit of JavaScript (no build tools needed). It mirrors the provided design with sections for Hero, Pillars, Who We Are, Support Us, Events, News, and Contact.

## Run locally
Just open `index.html` in your browser. No server required.

## Structure
- `index.html` — The whole site in one page with anchor navigation.
- `css/styles.css` — Theme, layout, and responsive styles (Material‑inspired).
- `js/main.js` — Small interactions: smooth scroll, mobile nav, forms, toast.
- `assets/media/` — Put your images here (logo, photos, event/news thumbnails).

## Replacing images & logos
- Replace any placeholder files under `assets/media/` with your real assets (names can be anything; update the `src` paths in `index.html` if you change filenames).
- Suggested file locations:
  - `assets/media/logo-placeholder.svg` — Organisation logo
  - `assets/media/person-ketelo.jpg`, `assets/media/person-thabiso.jpg` — Team photos
  - `assets/media/event-*.jpg` — Event images
  - `assets/media/news-*.jpg` — News thumbnails

## Customising
- Colors are set as CSS variables at the top of `css/styles.css`.
- Navigation links jump to section anchors (IDs in the markup).
- Forms are demo‑only (no backend). They validate required fields and show a temporary toast. Hook them to your form backend or email service if needed.

## Notes on MUI
The site uses Material Symbols icons and Material‑inspired styling via CSS to keep things lightweight. If you prefer full MUI (React), we can upgrade this to a React app and swap cards/buttons to MUI components.
