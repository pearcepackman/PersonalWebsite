<p align="left">
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Netlify-00C7B7?style=flat&logo=netlify&logoColor=white" />
</p>

# Personal Portfolio Website
Hi, I'm Pearce, this is my personal portfolio site, designed and built by me with React, Vite, and Tailwind CSS.

## Live Site
[pearcepackman.com](https://pearcepackman.com/)

## Tech Stack
- **React 19 + Vite**: component-based structure, fast dev/build tooling
- **Tailwind CSS v4**: the reset and cascade layers, with the site's own classes and design tokens in `src/index.css`
- **Plain CSS and canvas for motion**: no animation library. The sky is drawn on canvas, everything else is CSS
- **Geist**: self-hosted variable font, no third-party font requests
- **Prerendered at build time** (`scripts/build.mjs`): the production build ships real, readable HTML, not just an empty div for JS to fill in, so search engines and AI crawlers can actually read the page
- **Netlify**: hosting with continuous deployment on push to `main`

## Running Locally
```bash
npm install
npm run start
```
Runs on `http://localhost:5173` by default. There are no environment variables to set.

### Scripts
- `npm run start`: dev server
- `npm run build`: production build, including the prerender step
- `npm run preview`: preview the production build locally

## Features
- Fully responsive layout for desktop, tablet, and mobile
- Dark space theme with a small animated solar system behind the header
- Work cards and photos that flip for the longer story
- Animations pause when they're off screen or the tab is hidden, and turn off with reduced-motion
- Readable with JavaScript turned off
- SEO optimized with meta tags, Open Graph, Twitter Card, JSON-LD structured data, sitemap, robots.txt, and `llms.txt`
- Custom 404 page
- Resume self-hosted as a static PDF
- A couple of easter eggs

## Project Structure
```
index.html          meta tags, structured data, no-JS styles
scripts/build.mjs   client build + prerender
src/
  App.jsx           composition root
  index.css         design tokens and all component styles
  prerender.jsx     build-time prerender entry
  components/       one file per section, plus Nav and Footer
  components/sky/   stars, solar system, and other space art
  components/ui/    shared pieces (Section, Badge, Logo, icons)
  hooks/            usePageMotion.js
  lib/              canvas helpers
public/             404 page, fonts, favicons, resume, crawler files
docs/               design standards + pre-push checklist
```

## Contact
<p align="center">
  If you like this project and want to chat, here are my links!<br><br>
  <a href="https://pearcepackman.com/" target="_blank">🌐 Portfolio Website</a> |
  <a href="https://www.linkedin.com/in/pearce-packman/" target="_blank">🔗 LinkedIn</a> |
  <a href="mailto:pearcepackman@gmail.com">📧 Email</a>
</p>
