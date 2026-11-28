# Portfolio

Personal portfolio site presenting selected projects, an about section, and a contact form.

**Live site:** <https://portfolio-lovat-nine-74.vercel.app>

## Features

- Project gallery with category filters (HTML/CSS, JavaScript, React, Node & Express, Angular)
- Project cards linking to the live demo and the GitHub repository
- Animated sections and hero
- Contact form handled by Formspree

## Tech stack

- React 19
- Vite 7
- Motion (animation)
- Lottie React
- Formspree React

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>).

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Project structure

```
src/
  components/1-header/   Navigation
  components/2-hero/     Hero section
  components/3-main/     Project gallery and filters
  components/4-contact/  Contact form
  components/5-footer/   Footer
```

Projects are defined in `src/components/3-main/MyProjects.js`. Each entry has a title, category, description, preview image, demo URL, and repository URL.

## Notes

- Preview images are loaded from GitHub's Open Graph endpoint, with a local fallback.
- The contact form requires a Formspree form id to send messages.
