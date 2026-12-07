# Portfolio — Hassen Khrouf

[![CI](https://github.com/hassenkhrouf/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/hassenkhrouf/portfolio/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Personal site for Hassen Khrouf, full-stack developer in Tunis. One page, two
languages (EN/FR), two themes, five selected projects with live links, and a CV
download.

**Live:** <https://portfolio-lovat-nine-74.vercel.app>

![The portfolio landing page](docs/preview.jpg)

## What is in it

| Section | Content |
| --- | --- |
| Hero | Positioning, core stack, hexagon portrait, headline numbers |
| About | Short profile, spoken languages, location and availability |
| Services | Four things I actually do, written without buzzwords |
| Work | Five projects with a real screenshot, live demo and source link |
| Journey | Six roles from 2013 to now, two degrees and four certifications |
| Skills | A two-row marquee plus seven groups, from languages to testing tools |
| Contact | Email with copy-to-clipboard, phone, LinkedIn, GitHub, CV |

## Tech decisions

- **React 19 + Vite 7** — no framework needed for a static page, and the build
  is a single 224 kB JS bundle (70 kB gzipped).
- **No UI library, no CSS framework.** The design is one stylesheet with custom
  properties: a 28px background grid, panel shells with a 14px radius, a sticky
  blurred header, and light/dark tokens. Nothing to fight, nothing to override.
- **Two themes that survive a reload.** A small inline script in `index.html`
  reads `localStorage` (or the system preference) and sets `data-theme` before
  the first paint, so the page never flashes the wrong theme.
- **Self-hosted fonts.** Inter and JetBrains Mono are 80 kB of `woff2` served
  from `public/fonts/` with `preload`, so there is no third-party request and no
  layout shift when they load.
- **All copy lives in `src/i18n.js`.** Switching language is a state change, not
  a route, so the URL stays shareable and the choice is remembered.
  `document.title`, `lang` and the meta description follow.
- **Scroll reveals use `IntersectionObserver`**, not a scroll listener, and they
  degrade to visible content when the API is missing or the user asks for
  reduced motion. The marquee pauses on hover and becomes a plain scroll strip
  under `prefers-reduced-motion`.
- **Screenshots are captured from the live deployments**, not mocked. They sit
  in `public/work/` so the cards never depend on a third-party image host.

## Accessibility and SEO

- axe-core reports **zero violations** against `wcag2a`, `wcag2aa`, `wcag21a`,
  `wcag21aa` and `best-practice`, checked at 1440px in both themes and at 390,
  360 and 320px.
- Skip link, focus-visible outlines, `aria-pressed` on the language switch,
  labelled sections, and a mobile menu with `aria-expanded`.
- No horizontal overflow down to 320px.
- Open Graph and Twitter cards use a dedicated 2400×1260 image (`public/og.jpg`).
- `Person` JSON-LD with `sameAs`, `knowsAbout` and address.
- `robots.txt` and `sitemap.xml` are shipped in `public/`.

## Tests

`npm test` runs six checks with the built-in Node test runner:

- both languages expose exactly the same content shape, so a key added in EN
  cannot be forgotten in FR;
- every project points at an existing screenshot and an `https` demo;
- no copy is left as a placeholder;
- titles and descriptions stay within the lengths search engines and social
  cards use;
- profile links, CV and portrait are present and valid.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview
npm run lint
npm test
npm run check:assets
```

## Structure

```
src/
  i18n.js            Profile data + all EN/FR copy
  App.jsx            Language and theme state, document title/lang, sections
  styles.css         Tokens, layout, themes, responsive rules
  components/
    Nav.jsx          Sticky nav, theme toggle, language switch, mobile menu
    Hero.jsx         Headline, CTAs, portrait, stats
    About.jsx        Profile text, languages, location
    Services.jsx     Four service cards
    Work.jsx         Project grid (odd counts get a full-width last card)
    Journey.jsx      Experience timeline plus degrees and certifications
    Skills.jsx       Marquee and grouped tool list
    Contact.jsx      Email copy, contact grid, CV
    Footer.jsx       Copyright and social links
    Reveal.jsx       IntersectionObserver wrapper
tests/
  content.test.mjs   i18n parity, assets, metadata
scripts/
  check-assets.mjs   Fails the build if a referenced file disappears
public/
  fonts/             Inter and JetBrains Mono (woff2)
  work/              Screenshots of the live deployments
  me.jpg, cv.pdf     Portrait and CV
  og.jpg             2400×1260 social card
docs/
  preview.jpg        Screenshot used at the top of this file
```

## Updating content

Everything a visitor reads lives in `src/i18n.js` — profile links in `profile`,
copy in `content.en` and `content.fr`. Adding a project means appending one
object to `work.items` in both languages and dropping its screenshot into
`public/work/`; `npm test` and `npm run check:assets` will tell you if a file or
a translation is missing.
