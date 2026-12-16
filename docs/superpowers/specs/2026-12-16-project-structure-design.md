# Project Structure Redesign

Date: 2026-12-16
Status: Draft, awaiting review

## Goal

Restructure `src/` into a feature-based layout that follows current React and Vite practice, and remove the duplication in the content pages. Rendered output, content and URLs stay the same.

## Current problems

- 16 game pages (`AcGames/GameDetails`) and 24 assassin pages (`Assassins/AssassinDetails`) are near-identical copies of one layout. All game pages share the same nine sections and the Release Date / Platform / Size fields. All assassin pages share one Biography section and the Born / Died / Affiliation / Rank fields.
- `main.jsx` has 49 imports and 45 hand-written routes, and eagerly loads every page and image.
- A RAWG API key is hardcoded in the game pages and is in git history.
- Game pages write ratings with `document.getElementById(...).innerHTML = ...` instead of React state.
- `Hero.jsx` repeats the same `<li>` ten times. `App.jsx` holds hero data inline.
- File names such as `Ac1`, `AcBH` are cryptic. `index.html` links a font-awesome stylesheet at a placeholder path that 404s.
- `npm run lint` reports 865 errors, mostly unescaped apostrophes in JSX text.

## Target structure

```
src/
  main.jsx                  mount only
  app/
    App.jsx                 root component, wraps the router
    router.jsx              routes generated from data, pages lazy-loaded
  pages/                    thin route components
    HomePage.jsx  GamesPage.jsx  GameDetailPage.jsx
    AssassinsPage.jsx  AssassinDetailPage.jsx  NewsPage.jsx  ContactPage.jsx
  features/
    home/                   Hero, HeroBackground, hero quotes data
    games/                  GameCard, GameDetail, data/*.js, useGameRatings
    assassins/              AssassinCard, AssassinDetail, data/*.js
    news/  contact/
  components/               Navbar, Footer, ScrollToTop, ImageViewer (was ShowImg), BackButton
  services/rawg.js          only module that calls the RAWG API
  styles/                   global.css and variables; component CSS sits next to its component
  assets/                   images grouped per game and per assassin, as now
```

Naming: components are `PascalCase.jsx`; hooks, data and services are `camelCase.js`. Route URLs are unchanged. `Ac1`-style names become readable slugs.

## Data and templates

- Each game and each assassin is one JS module exporting a single object. JS is used instead of JSON so images can be imported and still processed by Vite.
- Paragraphs and list items are arrays of strings. Items with a bold lead-in are `{ title, text }`.
- `GameDetail` renders the nine game sections. `AssassinDetail` renders the info fields and Biography.
- `GamesPage` and `AssassinsPage` build their card grids from the data lists. `Hero` renders its dots from the quotes array.
- `router.jsx` loops over the game and assassin lists to create routes, and lazy-loads each page.

## Ratings and API key

- `services/rawg.js` performs the fetch. `useGameRatings(gameId)` returns `{ ratings, loading, error }`, and React renders the values.
- The key moves to `VITE_RAWG_API_KEY` in `.env`. A `.env.example` is committed and `.env` is gitignored.
- The key is already in git history and any key in a client-side Vite app is visible in the browser. The old key should be regenerated on rawg.io. This is flagged to the owner at the end, not automated.
- The one game page without an API call renders without ratings.

## Small fixes made along the way

Add missing `alt` text, remove the broken font-awesome link in `index.html`, remove unused imports, fix the remaining lint errors, and keep the ESLint 9 flat config.

## Migration and verification

1. Capture a baseline first: render every route in the current app and save each page's visible text.
2. Convert content with a throwaway Node script that reads the old page files and writes the data files. Nothing is retyped by hand, and the script is not committed.
3. Build the shared components, templates, hook, service and data-driven router. Use `git mv` where a file only moves.
4. Render the same routes in the new app and diff the visible text against the baseline. Spot-check layout, the image viewer, ratings and back buttons in the browser.
5. Gates: `npm run build` passes, `npm run lint` is clean or near clean, and old URLs still work.
6. Work on branch `refactor/project-structure`, one commit per step. The dependency upgrade and the `AcLib` rename are committed first as their own commit.

## Out of scope

TypeScript, automated tests beyond the text-diff check, a CSS rewrite (styles move but keep their rules), and any change to visual design or content.

## Risks

- The old pages have inconsistent markup, such as `<br />` placement. The shared template normalizes it, so spacing may shift slightly on some pages.
- Images and layout are verified by spot-check screenshots, not automatically.
