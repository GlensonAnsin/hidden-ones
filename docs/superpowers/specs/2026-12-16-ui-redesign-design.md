# UI/UX Redesign

Date: 2026-12-16
Status: Draft, awaiting review
Builds on: `2026-12-16-project-structure-design.md` (branch `refactor/project-structure`)

## Goal

Make Hidden Ones beautiful, responsive and easy to navigate, in a **dark cinematic** style that keeps the site's Assassin's Creed mood: deep charcoal surfaces, a restrained crimson accent, Cinzel headings, large poster artwork.

## What is wrong today

- No responsiveness: zero media queries, a navbar with fixed `margin: 40px 120px` and `gap: 90px`, fixed pixel font sizes. It breaks on phones and small laptops.
- Navigation: no mobile menu, no active-page indication, navbar scrolls away, no breadcrumbs, no way to go from one game or assassin to the next, no search in lists of 16 and 36 cards.
- The Contact page is empty (a navbar only).
- Visual system: about six colors repeated by hand, no tokens, flat dark panels, little hierarchy. Crimson `#b11318` on the dark background is only about 2.9:1 contrast, below the AA minimum for text.
- Accessibility: clickable `<li>` and `<div>` elements, no focus styles, no landmarks (`main`), no skip link, generic or empty alt text, no reduced-motion handling, every page has the same `<title>`, default Vite favicon.
- Feedback: no loading skeletons, News shows a bare "Loading..." or error text, ratings appear as plain numbers.
- Unused font loaded (Outfit), images without dimensions or lazy loading.

## Design system

- **Tokens** (`src/styles/tokens.css`, CSS custom properties): `--color-bg #0e0f11`, `--color-surface #16181b`, `--color-surface-2 #1d2024`, `--color-border #2b2f35`, `--color-text #ecebe8`, `--color-text-muted #a3a8af`, `--color-accent #b11318` (fills, borders), `--color-accent-hover #d11a20`, `--color-accent-text #e5484d` (accent used as text, at least 4.5:1 on `--color-bg`). A 4px spacing scale, radii 8px and 14px, three shadow levels, fluid type steps using `clamp()`, `--font-display: Cinzel`, `--font-body: Poppins`.
- **Base** (`src/styles/base.css`): box-sizing reset, `color-scheme: dark`, fluid typography, visible `:focus-visible` ring, `prefers-reduced-motion` support, `scroll-behavior`, image defaults.
- **Breakpoints** (min-width, mobile first): 30em, 48em, 64em. No horizontal scroll at 360px.
- **CSS Modules** (`*.module.css`) for every redesigned component. This removes the global class-name collisions (`.image-container`, `.poster`, `.hover-content` exist in two files today), so route-level lazy loading becomes safe and is part of this work.
- Contrast target WCAG AA for text and interactive elements.

## Pages and components

**App shell.** Semantic landmarks: `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`. A skip-to-content link. Sticky navbar with a translucent blurred background, `NavLink` active state, and below 48em a hamburger button that opens a drawer (focus moves into it, Esc and link click close it). New footer with site links and credit. A back-to-top button. Per-route `<title>` and meta description (React 19 hoists `<title>` rendered in components). Custom SVG favicon and `theme-color`.

**Home.** Full-bleed hero with crossfading background, readable text over a gradient scrim, two calls to action ("Explore the games", "Meet the assassins"), slide dots as real `<button>`s with labels, a play/pause video button with an accessible name, the slideshow pauses on hover and focus and does not auto-advance under `prefers-reduced-motion`.

**Games and Assassins lists.** One shared `PosterCard` and `CatalogGrid` (responsive `auto-fill` grid, hover lift, visible title and year always shown, not only on hover) and a `SearchField`. Games: search by title. Assassins: search by name and a "Only with a story" toggle. Result count, empty state, lazy-loaded images with fixed aspect ratio.

**Game and assassin details.** Breadcrumbs (Home / AC Games / Title), a hero block with poster and metadata shown as labelled chips, a sticky in-page section menu with scroll-spy (games; collapses to a horizontal scroller on mobile), sections as consistent cards with a comfortable reading width (about 70ch), responsive 16:9 lazy trailer, gallery as a responsive grid, ratings as accessible bars with skeleton and an "unavailable" state, previous/next links to the neighbouring game or assassin. The image viewer becomes a proper dialog: Esc closes, arrow keys move between pictures, focus is trapped and returned, swipe-friendly on touch.

**News.** Responsive card grid (image, source, date, excerpt), skeleton loading, an error state with a retry button and a clear message when the API key is missing, an empty state.

**Contact.** Real page built from `VITE_CONTACT_EMAIL` and `VITE_CONTACT_GITHUB` (links appear only for the ones that are set; no personal details are hard-coded). Friendly message if none are configured.

**Not found.** Styled page with links to the main sections.

## Out of scope

Light theme, translations, a backend or server-side search, new content, changes to URLs or to the data modules, TypeScript. Any copy changes beyond labels and empty/error messages.

## Verification

The HTML snapshot check from the structure work no longer applies, because markup changes on purpose. Instead, for every route check in a real browser at 360, 768 and 1280 px: no horizontal scroll, no console errors, keyboard-only navigation works (skip link, menu, search, dialog), focus is always visible. Run `npm run lint` and `npm run build`. Compare against the colour-contrast targets above. Check `prefers-reduced-motion` handling by inspection.

## Risks

- Moving to CSS Modules touches every stylesheet, so tasks are ordered so the app builds and renders after each one.
- Visual quality is judged by eye. Each task ends with screenshots at the three widths for the owner to review.
- The Contact page cannot show real contact details until the owner sets the two env variables.
