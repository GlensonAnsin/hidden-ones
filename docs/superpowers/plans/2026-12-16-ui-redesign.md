# UI/UX Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Invoke the `frontend-design` and `modern-web-guidance` skills before writing any CSS or HTML in a task.

**Goal:** Redesign every page in a dark cinematic style that is responsive, accessible and easy to navigate.

**Architecture:** Global design tokens plus a small base stylesheet; every redesigned component gets a CSS Module. Shared pieces (`PosterCard`, `CatalogGrid`, `SearchField`, `Breadcrumbs`, `DetailHero`, `SectionNav`, `PrevNext`, `Lightbox`) replace the duplicated list and detail markup. Route-level lazy loading is enabled at the end, once no global class names remain.

**Tech Stack:** React 19, React Router 7, Vite 8, CSS Modules, ESLint 9. No new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-16-ui-redesign-design.md`

## Global Constraints

- Branch `feature/ui-redesign`, created from `refactor/project-structure`. Commit after every task, ending messages with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- URLs, data modules (`src/features/*/data`) and API services do not change.
- Mobile first. Breakpoints are `@media (min-width: 30em | 48em | 64em)`. No horizontal scroll at 360px.
- Text contrast at least 4.5:1. Crimson `--color-accent` is for fills and borders only. Accent-coloured text uses `--color-accent-text`.
- Every interactive element is a real `<button>` or `<a>`, has an accessible name, and shows a `:focus-visible` ring. No click handlers on `<div>`, `<li>` or `<img>`.
- Respect `prefers-reduced-motion`: no auto-advancing slideshow, no parallax, transitions reduced to opacity.
- No hard-coded personal details. Contact links come only from `VITE_CONTACT_EMAIL` and `VITE_CONTACT_GITHUB`.
- Use `&apos;` in JSX text. Components are `PascalCase.jsx` with a sibling `PascalCase.module.css`.
- Each task ends with: `npm run lint` (no output), `npm run build` (succeeds), and screenshots of the affected routes at 360, 768 and 1280 px using the Chrome tools (`resize_window`), checked for horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`) and console errors. Start a dev server with `npx vite --port 5199 --bypass-lock`, and stop only that process afterwards.

## Task order

Each task leaves the app building and rendering.

---

### Task 1: Tokens, base styles, document head

**Files:** Create `src/styles/tokens.css`, `src/styles/base.css`, `public/favicon.svg`; Modify `src/styles/global.css` (becomes imports only), `index.html`, `src/main.jsx`.

- [ ] **Step 1: `tokens.css`**

```css
:root {
  --color-bg: #0e0f11;
  --color-surface: #16181b;
  --color-surface-2: #1d2024;
  --color-border: #2b2f35;
  --color-text: #ecebe8;
  --color-text-muted: #a3a8af;
  --color-accent: #b11318;
  --color-accent-hover: #d11a20;
  --color-accent-text: #e5484d;

  --font-display: 'Cinzel', serif;
  --font-body: 'Poppins', system-ui, sans-serif;

  --step--1: clamp(0.8rem, 0.78rem + 0.1vw, 0.875rem);
  --step-0: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --step-1: clamp(1.25rem, 1.1rem + 0.7vw, 1.6rem);
  --step-2: clamp(1.6rem, 1.3rem + 1.5vw, 2.4rem);
  --step-3: clamp(2rem, 1.4rem + 3vw, 3.5rem);

  --space-1: 0.25rem; --space-2: 0.5rem; --space-3: 0.75rem; --space-4: 1rem;
  --space-6: 1.5rem; --space-8: 2rem; --space-12: 3rem; --space-16: 4rem;

  --radius-sm: 8px;
  --radius-md: 14px;
  --shadow-1: 0 2px 8px rgb(0 0 0 / 0.35);
  --shadow-2: 0 10px 30px rgb(0 0 0 / 0.45);
  --shadow-3: 0 20px 50px rgb(0 0 0 / 0.55);
  --content-width: 72rem;
  --reading-width: 70ch;
  --header-height: 4rem;
  --z-header: 50;
  --z-dialog: 100;
}
```

- [ ] **Step 2: `base.css`** covering: `*, *::before, *::after { box-sizing: border-box; margin: 0 }`, `html { color-scheme: dark; scroll-behavior: smooth; scroll-padding-top: calc(var(--header-height) + 1rem) }`, `body { background: var(--color-bg); color: var(--color-text); font: var(--step-0)/1.6 var(--font-body) }`, headings in `--font-display`, `img, video { max-width: 100%; display: block }`, `a { color: var(--color-accent-text) }`, `:focus-visible { outline: 3px solid var(--color-accent-text); outline-offset: 3px }`, a `.visually-hidden` utility, and `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important } }`.
- [ ] **Step 3:** `global.css` becomes `@import './tokens.css'; @import './base.css';`. Remove the old `.not-found` rules (Task 2 replaces them).
- [ ] **Step 4: `index.html`**: load only Cinzel (500..700) and Poppins (400, 500, 600) with `display=swap`, drop Outfit, add `<meta name="description" content="Games, assassins and news from the Assassin's Creed universe.">`, `<meta name="theme-color" content="#0e0f11">`, and `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`. Design `public/favicon.svg` (crimson Assassin emblem on charcoal, plain SVG, no external fonts). Delete `public/vite.svg` if unused.
- [ ] **Step 5:** verify, screenshot home at 3 widths (old components still use old CSS; the page must still render), commit `feat(ui): add design tokens, base styles and document head`.

---

### Task 2: App shell (navbar, footer, landmarks, titles)

**Files:** Rewrite `src/components/Navbar/Navbar.jsx` + `Navbar.module.css`, `src/components/Footer/Footer.jsx` + `.module.css`, `src/components/PageLayout/PageLayout.jsx` + `.module.css`; Create `src/components/SkipLink/SkipLink.jsx`, `src/components/BackToTop/BackToTop.jsx`, `src/components/Breadcrumbs/Breadcrumbs.jsx`, `src/components/PageTitle/PageTitle.jsx`; Rewrite `src/pages/NotFoundPage.jsx`. Delete old `Navbar.css`, `Footer.css`.

**Interfaces:**
- `PageLayout({ children, title, description })`: renders `SkipLink`, `ScrollToTop`, `Navbar`, `<main id="main" tabIndex={-1}>`, `Footer`, `BackToTop`, and `<PageTitle>`.
- `PageTitle({ title, description })`: renders `<title>{title ? `${title} · Hidden Ones` : 'Hidden Ones'}</title>` and `<meta name="description" content={description} />` (React 19 hoists both to `<head>`).
- `Breadcrumbs({ items })`: `items = [{ label, to? }]`, last item has no `to` and gets `aria-current="page"`; wrapped in `<nav aria-label="Breadcrumb"><ol>`.
- `Navbar`: links Home `/`, AC Games `/acgames`, Assassins `/assassins`, News `/news`, Contact `/contactdev`, via `NavLink` (end on `/`) with an active style; sticky, `position: sticky; top: 0; z-index: var(--z-header)`, translucent `backdrop-filter: blur(12px)` background.

- [ ] **Step 1: Mobile menu logic** in `Navbar.jsx`:

```jsx
const [open, setOpen] = useState(false)
const location = useLocation()
useEffect(() => { setOpen(false) }, [location.pathname])
useEffect(() => {
  if (!open) return undefined
  const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
  document.addEventListener('keydown', onKey)
  return () => document.removeEventListener('keydown', onKey)
}, [open])
// <button aria-expanded={open} aria-controls="site-menu" aria-label="Menu" onClick={() => setOpen(!open)}> (hidden at >= 48em)
// <ul id="site-menu" data-open={open}> drawer below 48em, inline row at >= 48em
```
(If the lint rule `react-hooks/set-state-in-effect` flags the first effect, close the menu inside the `NavLink` `onClick` instead.)

- [ ] **Step 2:** Footer: brand, the five links, "Assassin's Creed is a trademark of Ubisoft. Hidden Ones is an unofficial fan site." and the year. `BackToTop`: a button appearing after 600px scroll (use a scroll listener with `requestAnimationFrame`), `aria-label="Back to top"`, instant scroll when reduced motion.
- [ ] **Step 3:** `NotFoundPage`: heading, short text, buttons to Games, Assassins, Home.
- [ ] **Step 4:** Every page passes `title`/`description` to `PageLayout` (Games: "AC Games", Assassins: "Assassins", News: "News", Contact: "Contact", detail pages: the game title or assassin name). `HomePage` renders `<PageTitle>` itself.
- [ ] **Step 5:** Verify with keyboard only: Tab reaches the skip link first and it moves focus to `main`; menu opens, traps nothing it should not, closes with Esc. Screenshots at 3 widths. Commit `feat(ui): add responsive app shell with accessible navigation`.

---

### Task 3: Catalog lists (games and assassins)

**Files:** Create `src/components/PosterCard/PosterCard.jsx`, `src/components/CatalogGrid/CatalogGrid.jsx`, `src/components/SearchField/SearchField.jsx` (each with `.module.css`), `src/components/PageHeader/PageHeader.jsx`; Rewrite `GamesList.jsx`, `GameCard.jsx` (delete, replaced by `PosterCard`), `AssassinsList.jsx`, `AssassinCard.jsx` (delete); Delete `games.css`, `assassins.css`.

**Interfaces:**
- `PosterCard({ to, image, title, subtitle, alt })`: one `<a>` wraps the card (image with fixed `aspect-ratio: 2 / 3`, `loading="lazy"`, `decoding="async"`, title and subtitle always visible; hover and focus lift and a crimson underline).
- `CatalogGrid({ children })`: `display: grid; grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr))` (min 12rem at >= 48em), gap `var(--space-6)`.
- `SearchField({ value, onChange, label, resultCount })`: `<label>` plus `<input type="search">`, a `role="status"` live region announcing `"{n} results"`.
- `PageHeader({ eyebrow, title, intro })`: page title block with `<h1>`.

- [ ] **Step 1:** In `GamesList`, hold `query` state, filter `games` by case-insensitive `title`/`cardTitle` match, show `PosterCard` with `subtitle` = release year (last 4 digits of `releaseDate`), and an empty state ("No games match "{query}"") with a clear button.
- [ ] **Step 2:** `AssassinsList`: same, plus a checkbox "Only with a story" filtering `hasDetail`; cards without a story render a non-link card with a "No story yet" badge instead of linking back to the list.
- [ ] **Step 3:** Verify filter behaviour in the browser (type "unity", expect 1 game; clear restores 16; assassins 36 → toggle → 24). Commit `feat(ui): redesign catalog pages with search and shared poster cards`.

---

### Task 4: Detail pages

**Files:** Create `src/components/DetailHero/`, `src/components/SectionNav/`, `src/components/PrevNext/`, `src/components/Lightbox/`, `src/components/RatingBars/`, `src/components/Trailer/`, `src/hooks/useScrollSpy.js` (each component with `.module.css`); Rewrite `GameDetail.jsx`, `AssassinDetail.jsx`, `ContentBlocks.jsx` (+ `.module.css`); Delete `ImageViewer/`, `BackButton/`, `gameDetail.css`, `assassinDetail.css`.

**Interfaces:**
- `DetailHero({ image, alt, title, eyebrow, facts })`: `facts = [{ label, value }]` rendered as a `<dl>` of chips; poster has `width`/`height` attributes.
- `SectionNav({ sections })`: `sections = [{ id, label }]`; sticky below the header at >= 64em (left column), horizontal scroll strip at the top on mobile; highlights the active section.
- `useScrollSpy(ids) -> activeId`:

```js
import { useEffect, useState } from 'react'

export function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [ids])
  return activeId
}
```
- `PrevNext({ prev, next, basePath })`: `prev`/`next` are `{ slug, title }` or `undefined`; computed from the order of the `games` / `assassins` arrays (assassins: only `hasDetail` entries).
- `Trailer({ videoId, title })`: `aspect-ratio: 16 / 9` wrapper, `<iframe loading="lazy" title allowFullScreen>`; uses `youtube-nocookie.com`.
- `RatingBars({ ratings, available })`: four `<meter>`-style bars (`role="img"` with an `aria-label` such as "Exceptional 62%") and the total count; skeleton shimmer while loading; "Ratings unavailable" when `available` is false or the request failed. The API hook `useGameRatings` is unchanged but now also returns `loading` and `error`, which the component uses.
- `Lightbox({ images, index, onClose, onIndexChange })`: uses `<dialog>` with `showModal()` (native focus trap and Esc), arrow keys change the image, buttons for previous, next and close with accessible names, focus returns to the thumbnail that opened it, backdrop click closes; thumbnails are `<button>` elements.

- [ ] **Step 1:** Build the components above, then `GameDetail`: breadcrumbs, `DetailHero` (facts: Release Date, Platform, Size), `SectionNav` (Overview, Trailer, Characters, Plot, Setting, Gameplay, Themes, Reception, Gallery, Reviews), `ContentSection` cards with `id` and `<h2>`, `PrevNext`. Section content stays in `ContentBlocks`, restyled with `max-width: var(--reading-width)`, list markers in the accent colour, and `<br />` blocks rendered as spacing (skip them: `break` blocks render nothing).
- [ ] **Step 2:** `AssassinDetail`: breadcrumbs, `DetailHero` (facts: Born, Died, Affiliation, Rank), Biography with `SectionNav` generated from the `heading` blocks (give each heading an `id` derived from its text), `PrevNext`.
- [ ] **Step 3:** Browser checks: scroll-spy updates the highlighted section; the lightbox opens, Esc closes, ←/→ navigate, focus returns; previous/next links work at the first and last items (the missing side is omitted); trailer iframe does not load until near the viewport. Commit `feat(ui): redesign detail pages with section navigation and lightbox`.

---

### Task 5: Home

**Files:** Rewrite `src/pages/HomePage.jsx`, `src/features/home/Hero.jsx`, `Background.jsx` (+ `.module.css`), `useSlideshow.js`; Delete `Hero.css`, `Background.css`.

- [ ] **Step 1:** `useSlideshow(length, intervalMs, { paused })` stops the timer when `paused` or when `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. `HomePage` sets `paused` while the pointer is over or focus is inside the hero, or the video is playing.
- [ ] **Step 2:** `Background` crossfades between slides (two stacked images, opacity transition 800ms), always overlaid with a dark gradient scrim so text is readable. `Hero`: eyebrow "Hidden Ones", the quote in `--step-3` Cinzel, two CTA links ("Explore the games" → `/acgames`, "Meet the assassins" → `/assassins`), slide dots as `<button aria-label="Show quote 3" aria-current>` in a `role="group"`, a play/pause `<button aria-pressed>` labelled "Play background video"/"Pause background video".
- [ ] **Step 3:** Verify at 360 px the quote wraps without overflow and the CTAs stack. Commit `feat(ui): redesign home hero`.

---

### Task 6: News and Contact

**Files:** Rewrite `src/features/news/News.jsx` (+ `.module.css`), `useNews.js` (add `reload`), `src/pages/ContactPage.jsx`; Create `src/components/Skeleton/Skeleton.jsx`, `src/features/contact/ContactLinks.jsx` (+ modules); Delete `news.css`.

- [ ] **Step 1:** News: card grid (`image` with `aspect-ratio: 16/9` and `loading="lazy"`, source name, formatted `publishedAt` via `Intl.DateTimeFormat`, title as a link opening in a new tab with `rel="noopener noreferrer"`, excerpt clamped to 3 lines). Loading shows 6 `Skeleton` cards. Error shows the message, "Try again" button calling `reload`, and, when `import.meta.env.VITE_NEWS_API_KEY` is empty, the line "News needs an API key. See the README.". Empty list shows an empty state. Articles whose `title` is `[Removed]` are skipped. The article image is part of the link and there is no lightbox on News.
- [ ] **Step 2:** Contact: `PageHeader` plus `ContactLinks` reading the two env variables; a card per configured link (mail uses `mailto:`), and the fallback text "Contact details have not been set up yet." when neither is set. Add both variables, empty, to `.env.example` and a line to the README.
- [ ] **Step 3:** Verify with and without a key (ask the owner to create `.env`; never read it). Commit `feat(ui): redesign news and add contact page`.

---

### Task 7: Lazy routes, performance and final audit

**Files:** Modify `src/app/routes.jsx`, `src/pages/*` as needed.

- [ ] **Step 1:** Confirm no global (non-module) CSS remains except `tokens.css`/`base.css`: `grep -rn "import '.*\.css'" src` should list only `main.jsx`/`global.css`. Then switch routes to React Router's `lazy: () => import('../pages/XPage').then((m) => ({ Component: m.default }))`, keep the not-found route eager, and add a minimal route-level pending UI (a top progress bar or `Skeleton`).
- [ ] **Step 2:** Images: all `<img>` below the fold have `loading="lazy"`, all have `decoding="async"`, and the main posters have `width`/`height` (or CSS `aspect-ratio`) to avoid layout shift.
- [ ] **Step 3:** Final audit. For each of the 8 routes at 360/768/1280 px: no horizontal scroll, no console errors, screenshot reviewed. Keyboard pass on Home, one list, one game page (skip link, menu, search, section nav, lightbox, prev/next). Check contrast of muted text and accent text against `--color-bg` and `--color-surface` with the values in `tokens.css` (muted on surface at least 4.5:1). Run `npm run lint` and `npm run build`; report the build output sizes before and after.
- [ ] **Step 4:** Update the README (design tokens, CSS Modules convention, new env variables). Commit `feat(ui): lazy-load routes and finish accessibility and performance pass`.

---

## Wrap-up

Invoke superpowers:finishing-a-development-branch. Tell the owner which items need their decision or input: Contact env variables, anything judged by eye that they should review, and that the structure branch (`refactor/project-structure`) must be merged first because this branch builds on it.
