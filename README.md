# Portfolio — Hassen Khrouf

[![CI](https://github.com/hassenkhrouf/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/hassenkhrouf/portfolio/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Personal site for Hassen Khrouf, full-stack developer in Tunis. One page, two
languages (EN/FR), five selected projects with live links, and a CV download.

**Live:** <https://portfolio-lovat-nine-74.vercel.app>

![The portfolio landing page](docs/preview.jpg)

## What is in it

| Section | Content |
| --- | --- |
| Hero | Positioning, core stack, portrait, headline numbers |
| About | Short profile and spoken languages |
| Services | Four things I actually do, written without buzzwords |
| Work | Five projects with a real screenshot, live demo and source link |
| Experience | Six roles from 2013 to now, newest first |
| Education | Two degrees and four certifications |
| Skills | Seven groups, from languages to testing tools |
| Contact | Email with copy-to-clipboard, phone, LinkedIn, GitHub, CV |

## Tech decisions

- **React 19 + Vite 7** — no framework needed for a static page, and the build
  is a single 220 kB JS bundle (69 kB gzipped).
- **No UI library, no CSS framework.** The whole design is ~600 lines of CSS
  with custom properties. It keeps the page fast and avoids fighting a theme.
- **All copy lives in `src/i18n.js`.** Switching language is a state change, not
  a route, so the URL stays shareable and the choice is remembered in
  `localStorage`. `document.title`, `lang` and the meta description follow.
- **Scroll reveals use `IntersectionObserver`**, not a scroll listener, and they
  degrade to visible content when the API is missing or the user asks for
  reduced motion.
- **Screenshots are captured from the live deployments**, not mocked. They sit
  in `public/work/` so the cards never depend on a third-party image host.

## Accessibility and SEO

- Skip link, focus-visible outlines, `aria-pressed` on the language switch,
  labelled sections, and a mobile menu with `aria-expanded`.
- `prefers-reduced-motion` disables the reveal transitions.
- Open Graph and Twitter cards use a dedicated 1200×630 image (`public/og.jpg`).
- `Person` JSON-LD with `sameAs`, `knowsAbout` and address.
- `robots.txt` and `sitemap.xml` are shipped in `public/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview
npm run lint
```

## Structure

```
src/
  i18n.js            Profile data + all EN/FR copy
  App.jsx            Language state, document title/lang, section order
  styles.css         Design tokens, layout, responsive rules
  components/
    Nav.jsx          Sticky nav, language switch, mobile menu
    Hero.jsx         Headline, CTAs, portrait, stats
    About.jsx        Profile text and languages
    Services.jsx     Four service cards
    Work.jsx         Project grid (odd counts get a full-width last card)
    Experience.jsx   Timeline
    Education.jsx    Degrees and certifications
    Skills.jsx       Grouped tool list
    Contact.jsx      Email copy, contact grid, CV
    Footer.jsx       Copyright and social links
    Reveal.jsx       IntersectionObserver wrapper
public/
  work/              Screenshots of the live deployments
  me.jpg, cv.pdf     Portrait and CV
  og.jpg             1200×630 social card
```

## Updating content

Everything a visitor reads lives in `src/i18n.js` — profile links in `profile`,
copy in `content.en` and `content.fr`. Adding a project means appending one
object to `work.items` in both languages and dropping its screenshot into
`public/work/`.
