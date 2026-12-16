# Frontend Standards

How this site is styled and why. Match these patterns instead of inventing new ones inline.

This is the dark space theme from December 2026. It fully replaced the previous design (olive palette, serif headings, light mode, Framer Motion, contact form). Don't bring pieces of that back.

## Stack
- React 19 + Vite. `index.html` → `src/index.jsx` → `src/App.jsx`, with one file per section in `src/components/`.
- All styles live in `src/index.css` as named classes. Tailwind v4 provides the reset, the layers, and utilities for small one-offs. Glass, masks and keyframes don't fit utilities, so don't force them. No per-component CSS files.
- No animation library, no icon font, no Google Fonts. Think hard before adding a runtime dependency.
- Geist is self-hosted at `public/fonts/geist-latin.woff2` and preloaded in `index.html`. "Geist Fallback" is Arial resized to match, so text barely moves when the font loads.
- `public/404.html` is standalone and repeats a few tokens. If the palette changes, change it there too, along with `theme-color` in `index.html` and the colors in `public/manifest.json`.

## Build and Prerendering

### App runs in Node
`npm run build` renders `<App />` to HTML in Node, where `window`, `document` and `localStorage` don't exist. Touching a browser API during render or at import time crashes the build.
- Browser APIs go in effects and event handlers only.
- No `Math.random()` or `Date` during render. The server and client output would differ and hydration would break. Canvases draw in effects, using `seeded()` from `src/lib/canvas.js`.
- The `<title>` and meta tags are static in `index.html`. A previous head-tag library printed duplicates into the body during prerender.
- `scripts/build.mjs` looks for the exact string `<div id="root"></div>`. Don't reformat it.

### Why there's no prerender plugin
`vite-prerender-plugin` hung after finishing, and it leaked all of `react-dom/server` (327KB, bigger than the app) into the client bundle. `scripts/build.mjs` runs two separate Vite builds instead: the client, then a temporary SSR bundle the client never references. Keep them separate.

### No-JS styles
`index.html` has a `<noscript>` style block that unfolds flip cards, photo tiles and the write-up. If you rename one of those classes or add something that only JS can open, update that block.

## Cascade Layers
Tailwind v4 puts its utilities in `@layer`. **CSS outside a layer beats everything inside one, whatever the specificity.** An unlayered `* { margin: 0; padding: 0 }` once wiped out every spacing utility on the site.
- Element styles go in `@layer base`, classes in `@layer components`.
- Only tokens, `@font-face`, `@keyframes` and the reduced-motion override stay unlayered.
- The reset already handles margin, padding and box-sizing. It also strips list bullets and dialog centering, so restate those where needed.

## Tokens
Defined on `:root` in `src/index.css`. Use them instead of raw values.

| Token | Use |
|---|---|
| `--bg` `#010107` | page background |
| `--ink` `#eeecf8` | main text, solid buttons |
| `--dim` `#a2a3c6` | secondary text |
| `--acc` `#b3bcff` | the only accent: icons, bullets, focus rings |
| `--line` | hairlines, tag and chip borders |
| `--g1` `--g2` `--rim` `--rim2` `--spec` `--sh` | glass fill, rim and shadow |
| `--a` `--b` `--c` `--neb` `--star` | background glow and stars |
| `--photo` `--tint` | filter and overlay that make photos sit in the dark page |
| `--ls` `--ease` `--gap` `--edge` | heading tracking, easing, grid gap, page side padding |

Dark only. No second accent color.

## Type
- Geist everywhere. Headings are weight 500 with tight tracking, and labels are 500 or 600.
- Headings, buttons and labels are in Title Case, typed that way. **Never use CSS `uppercase`.** Pearce tried it and didn't like it.
- Display sizes use `clamp()`. Body text runs from 15px on phones to 17px on very large screens. Don't go below 13px anywhere.

## Glass
- **`.glass`** is the gradient, rim and shadow. It's cheap, so use it on any panel, badge, orb or pill.
- **`.frost`** adds real `backdrop-filter` blur. It's expensive because the browser blurs whatever is behind it again whenever that changes, and for a sticky nav that's every scroll frame. Only the nav, large cards and the hero frame get it.
- The blur sits on `::after` so animations inside the panel don't trigger it, and it's weaker on touch devices. Before raising it, check scrolling at 4x CPU throttle.

## Components
- `Section`: wrapper for every section with a heading row (all but the hero and Contact). Takes `id`, `title`, optional `art`. Handles the heading, its icon, the label and pausing.
- `Badge`: small glass tile with a looping icon from `BADGES`. `small` for rows and toolbox cards.
- `Logo`: tech logos, one path each in `logos.js`, colored by `currentColor`.
- `icons.jsx`: every other icon. They're all `aria-hidden`, so the link or button around them needs the name.
- `.pill` for buttons, `.pill.solid` for the main one. `.tags` for plain labels, `.chip` for toolbox items.

Layout rules:
- Don't size a grid item by `aspect-ratio` alone when its content is absolutely positioned. Chrome stretches it, Safari collapses it to nothing. This hid the project videos on every iPhone. Use a block parent (`.proj` on phones).
- Cards in a set are the same size. Use the `.grid2`, `.grid3` and `.grid4` grids and let the rows stretch.
- No stat boxes or count-up numbers. Numbers go in sentences.
- No cursor effects: no custom cursors, trails or spotlights. The slight tilt on the hero photo is the one exception.

## Sky
Everything in `src/components/sky/` is decoration: `aria-hidden`, behind the content and unclickable. Hubble is the one real button.
- Space details stay small and dim. If one competes with the text, shrink it or fade it.
- The hero sky is a single canvas, capped at 20fps and DPR 2, and stopped when it's off screen or the tab is hidden. It replaced hundreds of animated DOM nodes.
- The galaxy and black hole are drawn once with `whenIdle()`, then CSS turns them.
- Under reduced motion, draw one still frame.
- The hero sky has a 2 second intro on every page load. It's background only. Never make text, the photo or scrolling wait for it, and don't add a loading screen: the page is prerendered, so there's nothing to wait for.

## Motion
`usePageMotion` runs once in `App` and covers the whole page with a few shared observers. Creating one `IntersectionObserver` per element was measurably slower, so don't.

### Reveal: `.rv`
Add `rv` to fade something up the first time it scrolls into view. It plays once.
- The HTML ships visible. The hook sets `data-reveal` only on elements that are off screen, so nothing on screen blinks and the page stays readable if JS fails. An older version prerendered hidden content and delayed the largest paint by over a second.
- **Never set `data-reveal` from React.** The hook owns it, and React doesn't know it's there.
- **Never put `rv` on an element that sets its own transform**, such as a flip card or the hero frame. The two transforms fight. Wrap it (`.cell rv`) instead.
- **Never fade or move a `.frost` panel on reveal, or fade anything around it.** Opacity below 1 cuts `backdrop-filter` off from the page behind, so the glass shows as flat grey and snaps into place when the fade ends. Moving it makes the top edge shimmer. The reveal keeps frosted panels still and animates only their contents.

### Pause: `data-pause`
Anything with looping animation needs a `data-pause` ancestor. It gets `data-off` while off screen, which pauses every CSS animation inside. `Section` already does this. JS loops have to stop themselves.

### Cost
- Animate `transform` and `opacity` only.
- Put looping animation on an HTML element, not on an `<svg>` or a shape inside one. SVG-internal animation redraws on the CPU at 60fps for as long as it plays. That's why Hubble and Voyager rotate through a `.tumble` wrapper.
- Badge icons are the exception. `usePageMotion` pauses them and steps them at 15fps, so new icon animations need to sit inside `.badge`.
- Don't animate anything with `mix-blend-mode` or a blur on it.
- Reading `offsetTop`, `scrollHeight` or `getBoundingClientRect` can force a full layout. One of these on a short timer used to land mid-animation and make the hero stutter. Use `whenIdle()` or tie it to a real event.
- Reduced motion turns off all CSS animation and transitions globally. Canvas, video and `element.animate()` ignore that, so check `prefersStill()`.

## Flip Cards and iOS Safari
Work cards swap sides while edge-on, so they never rely on `backface-visibility`. Photo tiles do a real 3D flip, and iOS gets that wrong in three ways:
1. `backface-visibility` needs the `-webkit-` prefix.
2. It breaks on an element that also has `overflow` set. Put the overflow on a child.
3. Even then, the mirrored front can show through mid-flip. The faces cross-fade so both are nearly invisible at the halfway point. That fade is the real fix, so keep it.

In both, the hidden side has `inert` and stays in the HTML for crawlers.

## Photos and Video
- Resize photos before importing: about 1000px on the long side, WebP, metadata stripped (`magick in.jpg -auto-orient -resize '1000x1000>' -quality 78 -strip out.webp`).
- Set `width` and `height` or a fixed aspect ratio so nothing shifts.
- Demo clips are compressed MP4s, not GIFs, with a still as the poster. Use `preload="none"` and no `autoPlay`. Play only in view, and never under reduced motion. Phones can refuse to autoplay, so the still has to make sense alone and playback retries after a tap.

## Accessibility
- One `<h1>` (the name), an `<h2>` per section, `<h3>` inside. Don't skip levels.
- Landmarks: `<nav>`, `<header>` for the hero, `<main>`, `<footer>`. Keep the skip link first.
- Use real `<button>`, `<a>` and `<dialog>` elements. Flipping a card moves focus to the side that's showing, and closing the dialog returns it.
- The mobile menu keeps `aria-expanded`, closes on Escape, and closes when a link is tapped.
- Icon-only buttons need an `aria-label`. Photos need real alt text.
- Don't remove the `:focus-visible` outline. Keep touch targets around 44px.
